/* India River Pollution Map — standalone Leaflet build.
   Data: local GeoJSON/CSV under data/. Basemaps: OSM streets + Esri World
   Imagery satellite (free, attribution only) with Esri reference overlays. */
'use strict';

/* ============================== config ============================== */
const RIVERS = {
  ganga: {
    label: 'Ganga',
    dir: 'data/ganga',
    files: { drains: 'drains.geojson', stps: 'stp_accountability.geojson', wq: 'water_quality.geojson',
             people: 'people.geojson', courses: 'drain_courses.geojson', industries: 'industries.geojson',
             river: 'ganga_river.geojson', corridor: 'ganga_corridor_buffer.geojson', population: 'population.json' },
    center: [26.0, 82.6], zoom: 6,
    maxDrainLoad: 260.67, maxStpCap: 320,
    stateAgency: { 'Uttarakhand': 'Uttarakhand Peyjal Nigam', 'Uttar Pradesh': 'UP Jal Nigam',
                   'Bihar': 'BUIDCO', 'Jharkhand': 'JUIDCO', 'West Bengal': 'KMDA' },
  },
  yamuna: {
    label: 'Yamuna',
    dir: 'data/yamuna',
    files: { drains: 'drains.geojson', stps: 'stps.geojson', wq: 'water_quality.geojson',
             people: 'people.geojson', courses: 'drain_courses.geojson', industries: 'industries.geojson',
             river: 'yamuna_river.geojson', corridor: 'yamuna_corridor_buffer.geojson', population: 'population.json' },
    center: [27.7, 78.4], zoom: 6,
    maxDrainLoad: 111.77, maxStpCap: 320,
    stateAgency: { 'Delhi': 'Delhi Jal Board', 'Haryana': 'Haryana State Pollution Control Board + municipal body',
                   'Uttar Pradesh': 'UP Jal Nigam', 'Himachal Pradesh': 'HP State Pollution Control Board', 'Uttarakhand': 'Uttarakhand Peyjal Nigam' },
  },
  sabarmati: {
    label: 'Sabarmati',
    dir: 'data/sabarmati',
    files: { drains: 'drains.geojson', stps: 'stps.geojson', wq: 'water_quality.geojson',
             people: 'people.geojson', courses: 'drain_courses.geojson', industries: 'industries.geojson',
             river: 'sabarmati_river.geojson', corridor: 'sabarmati_corridor_buffer.geojson', population: 'population.json' },
    center: [23.4, 72.85], zoom: 7,
    maxDrainLoad: 45.5, maxStpCap: 240,
    stateAgency: {},
  },
  cauvery: {
    label: 'Cauvery',
    dir: 'data/cauvery',
    files: { drains: 'drains.geojson', stps: 'stps.geojson', wq: 'water_quality.geojson',
             people: 'people.geojson', courses: 'drain_courses.geojson', industries: 'industries.geojson',
             river: 'cauvery_river.geojson', corridor: 'cauvery_corridor_buffer.geojson', population: 'population.json' },
    center: [12.0, 77.8], zoom: 7,
    maxDrainLoad: 53.75, maxStpCap: 150,
    stateAgency: {},
  },
  godavari: {
    label: 'Godavari',
    dir: 'data/godavari',
    files: { drains: 'drains.geojson', stps: 'stps.geojson', wq: 'water_quality.geojson',
             people: 'people.geojson', courses: 'drain_courses.geojson', industries: 'industries.geojson',
             river: 'godavari_river.geojson', corridor: 'godavari_corridor_buffer.geojson', population: 'population.json' },
    center: [18.8, 78.1], zoom: 7,
    maxDrainLoad: 13.75, maxStpCap: 200,
    stateAgency: {},
  },
  hindon: {
    label: 'Hindon',
    dir: 'data/hindon',
    files: { drains: 'drains.geojson', stps: 'stps.geojson', wq: 'water_quality.geojson',
             people: 'people.geojson', courses: 'drain_courses.geojson', industries: 'industries.geojson',
             river: 'hindon_river.geojson', corridor: 'hindon_corridor_buffer.geojson', population: 'population.json' },
    center: [29.23, 77.49], zoom: 7,
    maxDrainLoad: 98.6, maxStpCap: 137,
    stateAgency: { 'Uttar Pradesh': 'UP Jal Nigam' },
  },
  gomti: {
    label: 'Gomti',
    dir: 'data/gomti',
    files: { drains: 'drains.geojson', stps: 'stps.geojson', wq: 'water_quality.geojson',
             people: 'people.geojson', courses: 'drain_courses.geojson', industries: 'industries.geojson',
             river: 'gomti_river.geojson', corridor: 'gomti_corridor_buffer.geojson', population: 'population.json' },
    center: [26.94, 81.66], zoom: 7,
    maxDrainLoad: 32.74, maxStpCap: 345,
    stateAgency: { 'Uttar Pradesh': 'UP Jal Nigam' },
  },
  musi: {
    label: 'Musi',
    dir: 'data/musi',
    files: { drains: 'drains.geojson', stps: 'stps.geojson', wq: 'water_quality.geojson',
             people: 'people.geojson', courses: 'drain_courses.geojson', industries: 'industries.geojson',
             river: 'musi_river.geojson', corridor: 'musi_corridor_buffer.geojson', population: 'population.json' },
    center: [17.07, 78.79], zoom: 7,
    maxDrainLoad: 12.5, maxStpCap: 339,
    stateAgency: {},
  },
  chambal: {
    label: 'Chambal',
    dir: 'data/chambal',
    files: { drains: 'drains.geojson', stps: 'stps.geojson', wq: 'water_quality.geojson',
             people: 'people.geojson', courses: 'drain_courses.geojson', industries: 'industries.geojson',
             river: 'chambal_river.geojson', corridor: 'chambal_corridor_buffer.geojson', population: 'population.json' },
    center: [24.68, 77.26], zoom: 7,
    maxDrainLoad: 2.08, maxStpCap: 245,
    stateAgency: {},
  },
  damodar: {
    label: 'Damodar',
    dir: 'data/damodar',
    files: { drains: 'drains.geojson', stps: 'stps.geojson', wq: 'water_quality.geojson',
             people: 'people.geojson', courses: 'drain_courses.geojson', industries: 'industries.geojson',
             river: 'damodar_river.geojson', corridor: 'damodar_corridor_buffer.geojson', population: 'population.json' },
    center: [23.06, 86.4], zoom: 7,
    maxDrainLoad: 10.53, maxStpCap: 75,
    stateAgency: {},
  },
  krishna: {
    label: 'Krishna',
    dir: 'data/krishna',
    files: { drains: 'drains.geojson', stps: 'stps.geojson', wq: 'water_quality.geojson',
             people: 'people.geojson', courses: 'drain_courses.geojson', industries: 'industries.geojson',
             river: 'krishna_river.geojson', corridor: 'krishna_corridor_buffer.geojson', population: 'population.json' },
    center: [16.97, 77.39], zoom: 7,
    maxDrainLoad: 0.89, maxStpCap: 42,
    stateAgency: {},
  },
  brahmaputra: {
    label: 'Brahmaputra',
    dir: 'data/brahmaputra',
    files: { drains: 'drains.geojson', stps: 'stps.geojson', wq: 'water_quality.geojson',
             people: 'people.geojson', courses: 'drain_courses.geojson', industries: 'industries.geojson',
             river: 'brahmaputra_river.geojson', corridor: 'brahmaputra_corridor_buffer.geojson', population: 'population.json' },
    center: [27.5, 92.69], zoom: 7,
    maxDrainLoad: 0, maxStpCap: 65,
    stateAgency: {},
  },
  narmada: {
    label: 'Narmada',
    dir: 'data/narmada',
    files: { drains: 'drains.geojson', stps: 'stps.geojson', wq: 'water_quality.geojson',
             people: 'people.geojson', courses: 'drain_courses.geojson', industries: 'industries.geojson',
             river: 'narmada_river.geojson', corridor: 'narmada_corridor_buffer.geojson', population: 'population.json' },
    center: [22.37, 77.18], zoom: 7,
    maxDrainLoad: 15, maxStpCap: 124,
    stateAgency: {},
  },
  periyar: {
    label: 'Periyar',
    dir: 'data/periyar',
    files: { drains: 'drains.geojson', stps: 'stps.geojson', wq: 'water_quality.geojson',
             people: 'people.geojson', courses: 'drain_courses.geojson', industries: 'industries.geojson',
             river: 'periyar_river.geojson', corridor: 'periyar_corridor_buffer.geojson', population: 'population.json' },
    center: [9.74, 76.74], zoom: 7,
    maxDrainLoad: 2.07, maxStpCap: 55,
    stateAgency: { 'Kerala': 'Kerala Water Authority' },
  },
  subarnarekha: {
    label: 'Subarnarekha',
    dir: 'data/subarnarekha',
    files: { drains: 'drains.geojson', stps: 'stps.geojson', wq: 'water_quality.geojson',
             people: 'people.geojson', courses: 'drain_courses.geojson', industries: 'industries.geojson',
             river: 'subarnarekha_river.geojson', corridor: 'subarnarekha_corridor_buffer.geojson', population: 'population.json' },
    center: [22.52, 86.29], zoom: 7,
    maxDrainLoad: 7.5, maxStpCap: 265,
    stateAgency: { 'Jharkhand': 'JUIDCO' },
  },
  mahanadi: {
    label: 'Mahanadi',
    dir: 'data/mahanadi',
    files: { drains: 'drains.geojson', stps: 'stps.geojson', wq: 'water_quality.geojson',
             people: 'people.geojson', courses: 'drain_courses.geojson', industries: 'industries.geojson',
             river: 'mahanadi_river.geojson', corridor: 'mahanadi_corridor_buffer.geojson', population: 'population.json' },
    center: [21.02, 84.04], zoom: 7,
    maxDrainLoad: 2.72, maxStpCap: 150,
    stateAgency: {},
  },
  tapi: {
    label: 'Tapi',
    dir: 'data/tapi',
    files: { drains: 'drains.geojson', stps: 'stps.geojson', wq: 'water_quality.geojson',
             people: 'people.geojson', courses: 'drain_courses.geojson', industries: 'industries.geojson',
             river: 'tapi_river.geojson', corridor: 'tapi_corridor_buffer.geojson', population: 'population.json' },
    center: [21.44, 75.43], zoom: 7,
    maxDrainLoad: 18.75, maxStpCap: 277,
    stateAgency: {},
  },
  betwa: {
    label: 'Betwa',
    dir: 'data/betwa',
    files: { drains: 'drains.geojson', stps: 'stps.geojson', wq: 'water_quality.geojson',
             people: 'people.geojson', courses: 'drain_courses.geojson', industries: 'industries.geojson',
             river: 'betwa_river.geojson', corridor: 'betwa_corridor_buffer.geojson', population: 'population.json' },
    center: [24.49, 78.89], zoom: 7,
    maxDrainLoad: 5.0, maxStpCap: 26,
    stateAgency: { 'Uttar Pradesh': 'UP Jal Nigam' },
  },
  mahi: {
    label: 'Mahi',
    dir: 'data/mahi',
    files: { drains: 'drains.geojson', stps: 'stps.geojson', wq: 'water_quality.geojson',
             people: 'people.geojson', courses: 'drain_courses.geojson', industries: 'industries.geojson',
             river: 'mahi_river.geojson', corridor: 'mahi_corridor_buffer.geojson', population: 'population.json' },
    center: [23.07, 73.9], zoom: 7,
    maxDrainLoad: 4.1, maxStpCap: 130,
    stateAgency: {},
  },
  son: {
    label: 'Son',
    dir: 'data/son',
    files: { drains: 'drains.geojson', stps: 'stps.geojson', wq: 'water_quality.geojson',
             people: 'people.geojson', courses: 'drain_courses.geojson', industries: 'industries.geojson',
             river: 'son_river.geojson', corridor: 'son_corridor_buffer.geojson', population: 'population.json' },
    center: [24.22, 82.94], zoom: 7,
    maxDrainLoad: 0.92, maxStpCap: 21,
    stateAgency: { 'Uttar Pradesh': 'UP Jal Nigam', 'Bihar': 'BUIDCO' },
  },
  gandak: {
    label: 'Gandak',
    dir: 'data/gandak',
    files: { drains: 'drains.geojson', stps: 'stps.geojson', wq: 'water_quality.geojson',
             people: 'people.geojson', courses: 'drain_courses.geojson', industries: 'industries.geojson',
             river: 'gandak_river.geojson', corridor: 'gandak_corridor_buffer.geojson', population: 'population.json' },
    center: [26.54, 84.51], zoom: 7,
    maxDrainLoad: 0.42, maxStpCap: 22,
    stateAgency: { 'Uttar Pradesh': 'UP Jal Nigam', 'Bihar': 'BUIDCO' },
  },
  kosi: {
    label: 'Kosi',
    dir: 'data/kosi',
    files: { drains: 'drains.geojson', stps: 'stps.geojson', wq: 'water_quality.geojson',
             people: 'people.geojson', courses: 'drain_courses.geojson', industries: 'industries.geojson',
             river: 'kosi_river.geojson', corridor: 'kosi_corridor_buffer.geojson', population: 'population.json' },
    center: [25.97, 86.85], zoom: 7,
    maxDrainLoad: 0.02, maxStpCap: 18.69,
    stateAgency: { 'Bihar': 'BUIDCO' },
  },
  pennar: {
    label: 'Pennar',
    dir: 'data/pennar',
    files: { drains: 'drains.geojson', stps: 'stps.geojson', wq: 'water_quality.geojson',
             people: 'people.geojson', courses: 'drain_courses.geojson', industries: 'industries.geojson',
             river: 'pennar_river.geojson', corridor: 'pennar_corridor_buffer.geojson', population: 'population.json' },
    center: [14.28, 78.73], zoom: 7,
    maxDrainLoad: 0, maxStpCap: 55,
    stateAgency: {},
  },
  vaigai: {
    label: 'Vaigai',
    dir: 'data/vaigai',
    files: { drains: 'drains.geojson', stps: 'stps.geojson', wq: 'water_quality.geojson',
             people: 'people.geojson', courses: 'drain_courses.geojson', industries: 'industries.geojson',
             river: 'vaigai_river.geojson', corridor: 'vaigai_corridor_buffer.geojson', population: 'population.json' },
    center: [9.72, 78.19], zoom: 7,
    maxDrainLoad: 0, maxStpCap: 125,
    stateAgency: {},
  },
  ghaggar: {
    label: 'Ghaggar',
    dir: 'data/ghaggar',
    files: { drains: 'drains.geojson', stps: 'stps.geojson', wq: 'water_quality.geojson',
             people: 'people.geojson', courses: 'drain_courses.geojson', industries: 'industries.geojson',
             river: 'ghaggar_river.geojson', corridor: 'ghaggar_corridor_buffer.geojson', population: 'population.json' },
    center: [30.13, 76.01], zoom: 7,
    maxDrainLoad: 6.12, maxStpCap: 46,
    stateAgency: {},
  },
  cooum: {
    label: 'Cooum',
    dir: 'data/cooum',
    files: { drains: 'drains.geojson', stps: 'stps.geojson', wq: 'water_quality.geojson',
             people: 'people.geojson', courses: 'drain_courses.geojson', industries: 'industries.geojson',
             river: 'cooum_river.geojson', corridor: 'cooum_corridor_buffer.geojson', population: 'population.json' },
    center: [13.07, 80.03], zoom: 7,
    maxDrainLoad: 0, maxStpCap: 120,
    stateAgency: {},
  },
  adyar: {
    label: 'Adyar',
    dir: 'data/adyar',
    files: { drains: 'drains.geojson', stps: 'stps.geojson', wq: 'water_quality.geojson',
             people: 'people.geojson', courses: 'drain_courses.geojson', industries: 'industries.geojson',
             river: 'adyar_river.geojson', corridor: 'adyar_corridor_buffer.geojson', population: 'population.json' },
    center: [12.94, 80.13], zoom: 7,
    maxDrainLoad: 0, maxStpCap: 54,
    stateAgency: {},
  },
  brahmani: {
    label: 'Brahmani',
    dir: 'data/brahmani',
    files: { drains: 'drains.geojson', stps: 'stps.geojson', wq: 'water_quality.geojson',
             people: 'people.geojson', courses: 'drain_courses.geojson', industries: 'industries.geojson',
             river: 'brahmani_river.geojson', corridor: 'brahmani_corridor_buffer.geojson', population: 'population.json' },
    center: [21.40, 85.90], zoom: 7,
    maxDrainLoad: 0, maxStpCap: 40,
    stateAgency: {},
  },
  bharathapuzha: {
    label: 'Bharathapuzha',
    dir: 'data/bharathapuzha',
    files: { drains: 'drains.geojson', stps: 'stps.geojson', wq: 'water_quality.geojson',
             people: 'people.geojson', courses: 'drain_courses.geojson', industries: 'industries.geojson',
             river: 'bharathapuzha_river.geojson', corridor: 'bharathapuzha_corridor_buffer.geojson', population: 'population.json' },
    center: [10.80, 76.23], zoom: 7,
    maxDrainLoad: 0, maxStpCap: 1.5,
    stateAgency: {},
  },
};
const ANCHOR_TOWNS = ['Haridwar', 'Kanpur', 'Prayagraj', 'Varanasi', 'Patna', 'Bhagalpur', 'Kolkata'];
const PARTY_COLORS = { 'BJP': '#f97316', 'SP': '#cf4444', 'INC': '#38bdf8', 'AITC': '#16a34a',
  'BSP': '#2563eb', 'JD(U)': '#9333ea', 'BJP-led NDA': '#f97316', 'NDA': '#f97316', 'JMM-led': '#65a30d' };
const STATE_AGENCY_DEFAULT = 'state executing agency + State Pollution Control Board';

const state = {
  riverFilter: 'all',   // 'all' | 'ganga' | 'yamuna' | 'sabarmati' | 'cauvery' | 'godavari' | 'hindon' | 'gomti' | 'musi' | 'chambal' | 'damodar' | 'krishna' | 'brahmaputra' | 'narmada' | 'periyar' | 'subarnarekha' | 'mahanadi' | 'tapi' | 'betwa' | 'mahi' | 'son' | 'gandak' | 'kosi' | 'pennar' | 'vaigai' | 'ghaggar' | 'cooum' | 'adyar' | 'brahmani' | 'bharathapuzha' — the map shows ALL rivers at once by default
  basemap: 'streets',
  activeLayers: ['drains', 'stps', 'wq', 'towns', 'courses', 'industries', 'corridor'], // selected layers; every key = all layers shown
  shortcomingsOnly: false,
  data: {},                 // per-river cache: { drains, stps, wq, people, courses, industries, river, corridor, population }
  layers: {},               // leaflet layer objects for the current scope
  townIndex: {},            // "Town · River" -> { river, props }
  stpBudgetById: {},        // yamuna + sabarmati + cauvery + godavari + hindon + gomti + musi + chambal + damodar + krishna + brahmaputra + narmada + periyar + subarnarekha + mahanadi + tapi + betwa + mahi + son + gandak + kosi + pennar + vaigai + ghaggar + cooum + adyar + brahmani + bharathapuzha budgets
  religionRuling: null,
  standards: null,
  treatmentGap: null, // data/treatment_gap.json, fetched once at init (PR #33)
  sourceDocuments: null, // data/source_documents.json, fetched once at init — direct links for card sources
  stdParam: 'BOD',
  userLoc: null,            // { lat, lng } once the user taps "Near me"
};
function activeRivers() { return state.riverFilter === 'all' ? Object.keys(RIVERS) : [state.riverFilter]; }
function riverLabel(river) { return RIVERS[river].label; }

/* ============================== helpers ============================== */
const $ = (s) => document.querySelector(s);
const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = (v, d = 1) => (v == null || v === '' || isNaN(+v)) ? '—' : (+v).toLocaleString('en-IN', { maximumFractionDigits: d, minimumFractionDigits: 0 });
const num0 = (v) => num(v, 0);
const pct = (v) => (v == null || isNaN(+v)) ? '—' : Math.round(+v) + '%';
function fmtCrore(v) { return (v == null || v === '' || isNaN(+v)) ? null : '₹' + (+v).toLocaleString('en-IN', { maximumFractionDigits: 2 }) + ' crore'; }
function partyColor(p) {
  if (!p) return '#6b7280';
  for (const k of Object.keys(PARTY_COLORS)) if (String(p).includes(k)) return PARTY_COLORS[k];
  return '#6b7280';
}
/* Minimal robust CSV parser (handles quoted fields, embedded commas/newlines). */
function parseCSV(text) {
  const rows = []; let row = [], cur = '', inQ = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQ) {
      if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else inQ = false; }
      else cur += c;
    } else if (c === '"') inQ = true;
    else if (c === ',') { row.push(cur); cur = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(cur); cur = ''; rows.push(row); row = [];
    } else cur += c;
  }
  if (cur !== '' || row.length) { row.push(cur); rows.push(row); }
  const head = rows.shift().map((h) => h.trim());
  return rows.filter((r) => r.some((c) => String(c).trim() !== '')).map((r) => {
    const o = {}; head.forEach((h, i) => { o[h] = r[i] == null ? '' : r[i]; }); return o;
  });
}
async function fetchJSON(p) { const r = await fetch(p); if (!r.ok) throw new Error('Failed to load ' + p); return r.json(); }
async function fetchText(p) { const r = await fetch(p); if (!r.ok) throw new Error('Failed to load ' + p); return r.text(); }

/* ---------- shared chart tooltip: one component, every chart ----------
   Any element with a data-tip attribute shows the tooltip on hover (and on
   tap/click, which pins it for touch). Charts also get a visible hover state
   via CSS. Elements that represent a real item get a data-open attribute
   ("kind|river|key") — clicking opens that item's detail card. */
const chartTip = document.getElementById('chartTip');
let tipPinned = null;
function showTip(text, x, y) {
  chartTip.textContent = text;
  chartTip.hidden = false;
  const pad = 12, w = chartTip.offsetWidth, h = chartTip.offsetHeight;
  chartTip.style.left = Math.min(window.innerWidth - w - pad, Math.max(pad, x + 14)) + 'px';
  chartTip.style.top = Math.max(pad, Math.min(window.innerHeight - h - pad, y + 14)) + 'px';
}
function hideTip() { chartTip.hidden = true; tipPinned = null; }
document.addEventListener('mouseover', (e) => {
  if (tipPinned) return;
  const t = e.target.closest ? e.target.closest('[data-tip]') : null;
  if (t) showTip(t.getAttribute('data-tip'), e.clientX, e.clientY);
});
document.addEventListener('mousemove', (e) => {
  if (tipPinned || chartTip.hidden) return;
  const t = e.target.closest ? e.target.closest('[data-tip]') : null;
  if (t) showTip(t.getAttribute('data-tip'), e.clientX, e.clientY);
  else hideTip();
});
document.addEventListener('mouseout', (e) => {
  if (tipPinned) return;
  const t = e.target.closest ? e.target.closest('[data-tip]') : null;
  if (t && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('[data-tip]') === t)) hideTip();
});
document.addEventListener('click', (e) => {
  const t = e.target.closest ? e.target.closest('[data-tip]') : null;
  if (t && e.target.closest('[data-open]') == null) {
    // tap pins the tooltip (touch); a second tap dismisses it
    if (tipPinned === t) { hideTip(); return; }
    tipPinned = t;
    showTip(t.getAttribute('data-tip'), e.clientX, e.clientY);
    return;
  }
  if (!t) hideTip();
});
document.addEventListener('click', (e) => {
  const opener = e.target.closest ? e.target.closest('[data-open]') : null;
  if (!opener) return;
  const parts = opener.getAttribute('data-open').split('|');
  const kind = parts[0], river = parts[1], key = parts.slice(2).join('|');
  openItemCard(kind, river, key);
});

/* ---------- tiny SVG chart helpers ---------- */
function hbarRow(label, value, max, color, valText, tipText) {
  const w = max > 0 ? Math.max(2, Math.min(100, (value / max) * 100)) : 0;
  const tip = tipText ? ' data-tip="' + esc(tipText) + '"' : '';
  return '<div class="hbar-row"><span>' + esc(label) + '</span>' +
    '<div class="hbar-track"><div class="hbar-fill" style="width:' + w + '%;background:' + color + '"' + tip + '></div></div>' +
    '<span style="text-align:right;font-weight:700">' + esc(valText) + '</span></div>';
}
function donutSVG(parts, size, holeLabel) {
  // parts: [{label, value, color}]
  const total = parts.reduce((s, p) => s + p.value, 0) || 1;
  const R = 42, C = 2 * Math.PI * R; let off = 0, segs = '';
  for (const p of parts) {
    const frac = p.value / total;
    const tip = p.label + ' — ' + pct(p.value) + ' of workers';
    segs += '<circle cx="50" cy="50" r="' + R + '" fill="none" stroke="' + p.color + '" stroke-width="15" ' +
      'stroke-dasharray="' + (frac * C).toFixed(1) + ' ' + (C - frac * C).toFixed(1) + '" stroke-dashoffset="' + (-off * C).toFixed(1) + '" transform="rotate(-90 50 50)" data-tip="' + esc(tip) + '"/>';
    off += frac;
  }
  return '<div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap">' +
    '<svg width="' + size + '" height="' + size + '" viewBox="0 0 100 100">' + segs +
    '<text x="50" y="47" text-anchor="middle" font-size="15" font-weight="700" fill="#1a2b3c">' + esc(holeLabel) + '</text>' +
    '<text x="50" y="62" text-anchor="middle" font-size="8.5" fill="#6b7d90">of workers</text></svg>' +
    '<div class="donut-legend" style="font-size:13.5px">' + parts.map((p) => '<div style="margin:2px 0;padding:1px 4px" data-tip="' + esc(p.label + ' — ' + pct(p.value) + ' of workers') + '"><span style="display:inline-block;width:11px;height:11px;border-radius:3px;background:' + p.color + ';margin-right:6px"></span>' + esc(p.label) + ' — <b>' + pct(p.value) + '</b></div>').join('') + '</div></div>';
}
function sparkline(values, color, years) {
  const w = 260, h = 54, pad = 4;
  const pts = values.filter((v) => v != null && !isNaN(v));
  if (pts.length < 2) return '<p class="chart-sub">Not enough yearly readings to draw a trend.</p>';
  const min = Math.min.apply(null, pts), max = Math.max.apply(null, pts);
  const span = (max - min) || 1;
  const xy = values.map((v, i) => [pad + (i * (w - 2 * pad)) / (values.length - 1), (v == null || isNaN(v)) ? null : h - pad - ((v - min) / span) * (h - 2 * pad)]);
  const linePts = xy.filter((p) => p[1] != null);
  const line = linePts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
  const dots = xy.map((p, i) => {
    if (p[1] == null) return '';
    const yr = years ? years[i] : (2014 + i);
    return '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3.5" fill="' + color + '" data-tip="' + yr + ': BOD ' + num(values[i]) + ' mg/l (bathing standard 3 mg/l)"/>';
  }).join('');
  return '<svg width="100%" viewBox="0 0 ' + w + ' ' + h + '" style="max-width:280px"><path d="' + line + '" fill="none" stroke="' + color + '" stroke-width="2.5"/>' + dots + '</svg>';
}
function animateCountUps(root) {
  root.querySelectorAll('[data-count]').forEach((el) => {
    const target = parseFloat(el.getAttribute('data-count'));
    const dec = parseInt(el.getAttribute('data-dec') || '0', 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const t0 = performance.now(), dur = 900;
    function step(t) {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = (target * e).toLocaleString('en-IN', { maximumFractionDigits: dec, minimumFractionDigits: dec }) + suffix;
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

/* ============================== map + basemaps ============================== */
const map = L.map('map', { zoomControl: false, attributionControl: true }).setView(RIVERS.ganga.center, RIVERS.ganga.zoom);
// zoom buttons bottom-right — top-left sits under the control panel
L.control.zoom({ position: 'bottomright' }).addTo(map);
const OSM_ATTR = '© OpenStreetMap contributors';
const ESRI_ATTR = 'Imagery © Esri, Maxar, Earthstar Geographics, and the GIS User Community';
const ESRI_REF_ATTR = 'Esri, HERE, Garmin, © OpenStreetMap contributors';

const streetLayer = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: OSM_ATTR });
const satImagery = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
  maxZoom: 19, attribution: ESRI_ATTR });
const satTransport = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}', {
  maxZoom: 19, attribution: ESRI_REF_ATTR });
const satPlaces = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', {
  maxZoom: 19, attribution: ESRI_REF_ATTR });
const satelliteLayer = L.layerGroup([satImagery, satTransport, satPlaces]);
streetLayer.addTo(map);

function setBasemap(which) {
  state.basemap = which;
  if (which === 'satellite') {
    if (map.hasLayer(streetLayer)) map.removeLayer(streetLayer);
    if (!map.hasLayer(satelliteLayer)) satelliteLayer.addTo(map);
    $('#basemapAttr').textContent = ESRI_ATTR + ' · ' + ESRI_REF_ATTR;
  } else {
    if (map.hasLayer(satelliteLayer)) map.removeLayer(satelliteLayer);
    if (!map.hasLayer(streetLayer)) streetLayer.addTo(map);
    $('#basemapAttr').textContent = OSM_ATTR;
  }
  syncBasemapBtn();
  renderFlyoutControls();
}
/* The one basemap control: a labeled pill beside the top-right icon
   buttons. Its label names the basemap a tap switches TO. */
function syncBasemapBtn() {
  const btn = $('#basemapBtn');
  if (!btn) return;
  const onSat = state.basemap === 'satellite';
  $('#basemapBtnLabel').textContent = onSat ? 'Streets' : 'Satellite';
  btn.title = onSat ? 'Switch to street map' : 'Switch to satellite imagery';
  btn.setAttribute('aria-label', btn.title);
  btn.classList.toggle('active', onSat);
}
$('#basemapBtn').addEventListener('click', () => setBasemap(state.basemap === 'streets' ? 'satellite' : 'streets'));
syncBasemapBtn();

/* ============================== marker builders ============================== */
/* Encoding (strict): shape = type, size = magnitude, colour = status.
   Drains are NEVER green (except tapped/intercepted ones). Grey = never
   measured / not assessed. Faded = estimated load. */
function drainColor(p) {
  if (p.tapped === true || p.tapped_status === 'Tapped') return '#16a34a'; // tapped only
  const load = +p.bod_load_tpd;
  if (p.data_status === 'unmeasured' || load == null || isNaN(load)) return '#9ca3af';
  if (load < 1) return '#f59e0b';
  if (load < 10) return '#dd6b20';
  if (load < 50) return '#cf4444';
  return '#8f3535';
}
function drainSize(p, maxLoad) {
  const load = +p.bod_load_tpd;
  if (load == null || isNaN(load) || load <= 0) return 22;
  return Math.round(22 + 26 * Math.sqrt(load / maxLoad));
}
function pipeIcon(p, maxLoad) {
  const color = drainColor(p);
  const s = drainSize(p, maxLoad);
  const faded = p.data_status === 'estimated';
  // a horizontal pipe with the open end showing and water flowing out —
  // a drain is a pipe carrying wastewater into the river, not a drop of
  // water. The pipe body is red so it reads on the satellite basemap.
  // Bolder drawing (John's Nashik screenshot, 2026-11-30): taller body,
  // thicker streams, bigger droplet — the old fine lines read as a thin
  // dash next to the plant's solid disc. Floor 22px (was 18), max 48px.
  // the water still signals the status: red for a high load, green for
  // tapped. Three wavy streams flow out of the open end (one line read
  // as a single drop, not a flow), plus the falling droplet. Size still
  // means BOD load; estimated drains are faded with a dashed outline.
  const svg = '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24">' +
    '<rect x="1" y="7" width="14" height="10" rx="3" fill="#cf4444" ' +
    'fill-opacity="' + (faded ? 0.55 : 0.95) + '" stroke="#fff" stroke-width="1.2" ' + (faded ? 'stroke-dasharray="2.5 1.8"' : '') + '/>' +
    '<line x1="3" y1="9.5" x2="13" y2="9.5" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity="0.45"/>' +
    '<ellipse cx="15" cy="12" rx="2.1" ry="5" fill="#2f3640" fill-opacity="' + (faded ? 0.55 : 0.95) + '" stroke="#e5e7eb" stroke-width="1.1"/>' +
    '<path d="M17.2 9 Q18.6 8.2 20 9 Q21.4 9.8 22.8 9" stroke="' + color + '" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-opacity="' + (faded ? 0.55 : 0.95) + '"/>' +
    '<path d="M17.2 12 Q18.6 11.2 20 12 Q21.4 12.8 22.8 12" stroke="' + color + '" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-opacity="' + (faded ? 0.55 : 0.95) + '"/>' +
    '<path d="M17.2 15 Q18.6 14.2 20 15 Q21.4 15.8 22.8 15" stroke="' + color + '" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-opacity="' + (faded ? 0.55 : 0.95) + '"/>' +
    '<circle cx="20.8" cy="17" r="2" fill="' + color + '" fill-opacity="' + (faded ? 0.55 : 0.95) + '"/></svg>';
  return L.divIcon({ html: svg, className: 'mk-icon', iconSize: [s, s], iconAnchor: [s / 2, s / 2] });
}
function stpColor(p) {
  if (p.ngt_compliant === true) return '#16a34a';
  if (p.ngt_compliant === false) return '#cf4444';
  return '#9ca3af';
}
function stpSize(p, maxCap) {
  const cap = +p.capacity_mld;
  if (cap == null || isNaN(cap) || cap <= 0) return 16;
  return Math.round(15 + 25 * Math.sqrt(cap / maxCap));
}
function stpIcon(p, maxCap) {
  const color = stpColor(p);
  const s = stpSize(p, maxCap);
  // a clarifier basin seen from above — a round tank with a scraper arm,
  // which is what a treatment plant actually looks like (and what it looks
  // like on the satellite view). Not a factory: a plant cleans water, it
  // does not manufacture anything.
  const svg = '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24">' +
    '<circle cx="12" cy="12" r="9.4" fill="' + color + '" fill-opacity="0.95" stroke="#fff" stroke-width="1.4"/>' +
    '<circle cx="12" cy="12" r="6.1" fill="#fff" fill-opacity="0.30"/>' +
    '<line x1="12" y1="12" x2="12" y2="3.4" stroke="#fff" stroke-width="1.7"/>' +
    '<circle cx="12" cy="12" r="1.7" fill="#fff"/></svg>';
  return L.divIcon({ html: svg, className: 'mk-icon', iconSize: [s, s], iconAnchor: [s / 2, s / 2] });
}
// CPCB priority classes (Polluted River Stretches for Restoration of Water
// Quality, 2022, §1.4): a stretch is classed by its maximum BOD — I over
// 30 mg/l, II 20–30, III 10–20, IV 6–10, V 3–6. At or below the 3 mg/l
// bathing standard it is not a polluted stretch at all ('clean'). One
// helper for the icon, the card and the legend, so the three can never
// disagree. Size grows with the class: I is the biggest tube on the map.
function wqPriorityClass(bod) {
  const b = +bod;
  if (b == null || isNaN(b)) return null;
  if (b <= 3) return 'clean';
  if (b <= 6) return 'V';
  if (b <= 10) return 'IV';
  if (b <= 20) return 'III';
  if (b <= 30) return 'II';
  return 'I';
}
function wqPrioritySize(cls) {
  return { I: 38, II: 33, III: 29, IV: 25, V: 21 }[cls] || 17;
}
function wqIcon(p) {
  const bod = +p.bod_latest;
  const color = (bod == null || isNaN(bod)) ? '#9ca3af' : (bod <= 3 ? '#16a34a' : '#cf4444');
  const s = wqPrioritySize(wqPriorityClass(bod));
  // a test tube — the tool used to check water quality — reads as a
  // water station at a glance, unlike the old plain circle, which was
  // indistinguishable from a town. Colour still means BOD vs the
  // 3 mg/l limit; size now means CPCB priority class — bigger is worse.
  const svg = '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24">' +
    '<path d="M9 3.2 L15 3.2 L15 15 A3 3 0 0 1 9 15 Z" fill="' + color + '" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/>' +
    '<rect x="7.6" y="2" width="8.8" height="2.4" rx="1.2" fill="#fff" opacity="0.95"/></svg>';
  return L.divIcon({ html: svg, className: 'mk-icon', iconSize: [s, s], iconAnchor: [s / 2, s / 2] });
}
function townIcon(p) {
  const pop = +p.population_2011;
  const r = (pop && !isNaN(pop)) ? Math.max(5, Math.min(17, 4 + 13 * Math.sqrt(pop / 4500000))) : 6;
  const s = Math.round(r * 2);
  // a skyline with a tree — three buildings of different heights plus a
  // small green tree at the edge, which reads as a town/settlement at a
  // glance, unlike the old rounded square. Size still means population;
  // blue is unchanged. The tree stays green at every size so the
  // settlement reads even at the smallest towns.
  const svg = '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24">' +
    '<rect x="1" y="13" width="4.5" height="8" fill="#2563eb" stroke="#fff" stroke-width="1.2"/>' +
    '<rect x="6.5" y="7" width="5" height="14" fill="#2563eb" stroke="#fff" stroke-width="1.2"/>' +
    '<rect x="12.5" y="10" width="4" height="11" fill="#2563eb" stroke="#fff" stroke-width="1.2"/>' +
    '<rect x="2.2" y="15" width="1.3" height="1.3" fill="#fff" opacity="0.9"/>' +
    '<rect x="2.2" y="17.5" width="1.3" height="1.3" fill="#fff" opacity="0.9"/>' +
    '<rect x="8" y="10" width="1.3" height="1.3" fill="#fff" opacity="0.9"/>' +
    '<rect x="8" y="13" width="1.3" height="1.3" fill="#fff" opacity="0.9"/>' +
    '<rect x="8" y="16" width="1.3" height="1.3" fill="#fff" opacity="0.9"/>' +
    '<rect x="13.8" y="12.5" width="1.3" height="1.3" fill="#fff" opacity="0.9"/>' +
    '<rect x="13.8" y="15.5" width="1.3" height="1.3" fill="#fff" opacity="0.9"/>' +
    '<rect x="19.4" y="15" width="1.2" height="6" fill="#92400e"/>' +
    '<circle cx="20" cy="12" r="3" fill="#16a34a" stroke="#fff" stroke-width="0.9"/></svg>';
  return L.divIcon({ html: svg, className: 'mk-icon', iconSize: [s, s], iconAnchor: [s / 2, s / 2] });
}
function industryIcon(p) {
  const s = 20;
  return L.divIcon({ html: '<div style="width:' + (s - 6) + 'px;height:' + (s - 6) + 'px;background:#b45309;border:2px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,.4);transform:rotate(45deg) scale(var(--mk-scale,1));margin:3px"></div>',
    className: 'mk-icon', iconSize: [s, s], iconAnchor: [s / 2, s / 2] });
}
/* Cluster bubbles use the layer's icon shape (with the count inside), so
   the shape reads from page load instead of a plain circle. The shape is
   filled with the layer's cluster colour; details and the count are white.
   Industries cluster too (336 points) — their bubble is the same amber
   diamond as the single marker. */
function clusterShapeSVG(kind, color, size) {
  if (kind === 'pipe') return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24">' +
    '<rect x="1" y="7" width="14" height="10" rx="3" fill="' + color + '" stroke="#fff" stroke-width="1.2"/>' +
    '<ellipse cx="15" cy="12" rx="2.1" ry="5" fill="#374151" stroke="#fff" stroke-width="1.1"/>' +
    '<path d="M17.2 9 Q18.6 8.2 20 9 Q21.4 9.8 22.8 9" stroke="#fff" stroke-width="1.7" fill="none" stroke-linecap="round"/>' +
    '<path d="M17.2 12 Q18.6 11.2 20 12 Q21.4 12.8 22.8 12" stroke="#fff" stroke-width="1.7" fill="none" stroke-linecap="round"/>' +
    '<path d="M17.2 15 Q18.6 14.2 20 15 Q21.4 15.8 22.8 15" stroke="#fff" stroke-width="1.7" fill="none" stroke-linecap="round"/></svg>';
  if (kind === 'tube') return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24">' +
    '<path d="M9 3.2 L15 3.2 L15 15 A3 3 0 0 1 9 15 Z" fill="' + color + '" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/>' +
    '<rect x="7.6" y="2" width="8.8" height="2.4" rx="1.2" fill="#fff" opacity="0.95"/></svg>';
  if (kind === 'tank') return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24">' +
    '<circle cx="12" cy="12" r="9.4" fill="' + color + '" stroke="#fff" stroke-width="1.2"/>' +
    '<circle cx="12" cy="12" r="6.1" fill="#fff" fill-opacity="0.30"/>' +
    '<line x1="12" y1="12" x2="12" y2="3.4" stroke="#fff" stroke-width="1.7"/>' +
    '<circle cx="12" cy="12" r="1.7" fill="#fff"/></svg>';
  if (kind === 'diamond') return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24">' +
    '<rect x="6.5" y="6.5" width="11" height="11" fill="' + color + '" stroke="#fff" stroke-width="1.2" transform="rotate(45 12 12)"/></svg>';
  // skyline + tree (towns) — the default shape
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24">' +
    '<rect x="1" y="13" width="4.5" height="8" fill="' + color + '" stroke="#fff" stroke-width="1.2"/>' +
    '<rect x="6.5" y="7" width="5" height="14" fill="' + color + '" stroke="#fff" stroke-width="1.2"/>' +
    '<rect x="12.5" y="10" width="4" height="11" fill="' + color + '" stroke="#fff" stroke-width="1.2"/>' +
    '<rect x="2.2" y="15" width="1.3" height="1.3" fill="#fff" opacity="0.9"/>' +
    '<rect x="2.2" y="17.5" width="1.3" height="1.3" fill="#fff" opacity="0.9"/>' +
    '<rect x="8" y="10" width="1.3" height="1.3" fill="#fff" opacity="0.9"/>' +
    '<rect x="8" y="13" width="1.3" height="1.3" fill="#fff" opacity="0.9"/>' +
    '<rect x="8" y="16" width="1.3" height="1.3" fill="#fff" opacity="0.9"/>' +
    '<rect x="13.8" y="12.5" width="1.3" height="1.3" fill="#fff" opacity="0.9"/>' +
    '<rect x="13.8" y="15.5" width="1.3" height="1.3" fill="#fff" opacity="0.9"/>' +
    '<rect x="19.4" y="15" width="1.2" height="6" fill="#92400e"/>' +
    '<circle cx="20" cy="12" r="3" fill="#16a34a" stroke="#fff" stroke-width="0.9"/></svg>';
}
/* Cluster bubbles from different layers share the same town centroids, so
   at whole-India zoom their bubbles stack and hide each other's counts
   (Delhi: the red drains bubble under the purple plants bubble). Fan them
   out vertically — drains below, plants above, towns to the left — only at
   zoom <= 7, where the stacking happens. Vertical fanning is used because
   the layers' true centres already differ sideways, so a sideways offset
   can cancel out and leave the pair stacked. At zoom 8+ the bubbles are
   sparse enough to sit on their true point. The offset is on the inner
   div only, so the tap target stays on the cluster's real position. */
function clusterIcon(color, kind, dx, dy) {
  return function (cluster) {
    const n = cluster.getChildCount();
    const size = n < 10 ? 34 : n < 100 ? 42 : 52;
    const off = (dx || dy) && map.getZoom() <= 7 ? 'transform:translate(' + dx + 'px,' + dy + 'px);' : '';
    return L.divIcon({ html: '<div class="mk-cluster-shape" style="width:' + size + 'px;height:' + size + 'px;' + off + '">' + clusterShapeSVG(kind, color, size) + '<span>' + n + '</span></div>',
      className: 'mk-icon', iconSize: [size, size] });
  };
}

/* Low-zoom declutter: at whole-India zoom (<=6) ~4,000 point markers
   pile into an unreadable mess, so cluster hard — a 160 px radius folds
   each layer into a few big count bubbles and no single marker shows.
   The radius shrinks as the user zooms in (80 at zoom 7, 55 from zoom 8),
   so bubbles split progressively until the layers dissolve into single
   markers at zoom 10 (towns) / 12, as before. */
function clusterRadius(zoom) {
  if (zoom <= 6) return 160;
  if (zoom === 7) return 80;
  return 55;
}

/* ============================== zoom-relative marker size ============================== */
/* Markers are fixed pixel sizes at creation, so after clicking a cluster
   bubble the zoomed-in icons look tiny and are hard to tap (Kasganj).
   Instead of rebuilding ~2,000 icons on every zoom, scale them with a CSS
   variable: --mk-scale on the #map element, updated on zoomend. The CSS in
   styles.css scales each icon's inner graphic; shape = type, size =
   magnitude, colour = status are all preserved in relative terms, and the
   tap target grows with the visual (transforms affect hit-testing).
   Scale is 1 at the default zoom 6 and grows to a 1.75 cap by zoom 12,
   so the largest markers (48 px) reach ~84 px and never get absurd
   at very high zoom. Cluster bubbles are excluded: they are already
   34-52 px and dissolve at zoom 12 (towns 10). Markers created later
   (river switch, filter rebuild) inherit the current scale from #map,
   so no per-marker bookkeeping is needed. */
function markerScale() {
  return Math.min(1.75, Math.max(1, 1 + 0.125 * (map.getZoom() - 6)));
}
function updateMarkerScale() {
  map.getContainer().style.setProperty('--mk-scale', markerScale());
}
map.on('zoomend', () => { updateMarkerScale(); applyLayerVisibility(); updateLayerNote(); });
updateMarkerScale();

/* ============================== data loading ============================== */
async function loadRiverData(river) {
  if (state.data[river]) return state.data[river];
  const R = RIVERS[river], d = R.dir, F = R.files;
  const [drains, stps, wq, people, courses, industries, riverGeo, corridor, population] = await Promise.all([
    fetchJSON(d + '/' + F.drains), fetchJSON(d + '/' + F.stps), fetchJSON(d + '/' + F.wq),
    fetchJSON(d + '/' + F.people), fetchJSON(d + '/' + F.courses), fetchJSON(d + '/' + F.industries),
    fetchJSON(d + '/' + F.river), fetchJSON(d + '/' + F.corridor), fetchJSON(d + '/' + F.population),
  ]);
  const data = { drains, stps, wq, people, courses, industries, riverGeo, corridor, population };
  // normalise string booleans from the source GeoJSON ("True"/"False"/"")
  // to real booleans/null — the files carry them as strings, while every
  // downstream check uses strict === true / === false. Without this, no
  // plant ever matches "fails NGT" (the action list lost all 12 STP rows)
  // and no plant ever matches "meets NGT" (all markers render grey).
  const normBool = (v) => v === 'True' ? true : v === 'False' ? false : v === '' ? null : v;
  stps.features.forEach((f) => {
    f.properties.ngt_compliant = normBool(f.properties.ngt_compliant);
    f.properties.moefcc_compliant = normBool(f.properties.moefcc_compliant);
  });
  drains.features.forEach((f) => { f.properties.tapped = normBool(f.properties.tapped); });
  // stamp every plotted feature with its river id — cards and the action
  // list must know which river an item belongs to, whatever the filter is
  ['drains', 'stps', 'wq', 'people', 'courses', 'industries'].forEach((k) => {
    data[k].features.forEach((f) => { f.properties._river = river; });
  });
  // merge per-year water-quality series from the CSV (the geojson carries latest values only)
  try {
    const wqCsv = parseCSV(await fetchText(d + '/water_quality.csv'));
    const byCode = {};
    wqCsv.forEach((r) => { byCode[r.station_code] = r; });
    wq.features.forEach((f) => {
      const row = byCode[f.properties.station_code];
      if (!row) return;
      for (let y = 2014; y <= 2025; y++) {
        ['bod_', 'do_', 'ph_'].forEach((pfx) => {
          const v = row[pfx + y];
          if (v !== undefined && v !== '' && v != null) f.properties[pfx + y] = +v;
        });
      }
    });
  } catch (e) { /* series stays latest-only */ }
  if (river === 'yamuna' || river === 'sabarmati' || river === 'cauvery' || river === 'godavari' || river === 'hindon' || river === 'gomti' || river === 'musi' || river === 'chambal' || river === 'damodar' || river === 'krishna' || river === 'brahmaputra' || river === 'narmada' || river === 'periyar' || river === 'subarnarekha' || river === 'mahanadi' || river === 'tapi' || river === 'betwa' || river === 'mahi' || river === 'son' || river === 'gandak' || river === 'kosi' || river === 'pennar' || river === 'vaigai' || river === 'ghaggar' || river === 'cooum' || river === 'adyar' || river === 'brahmani' || river === 'bharathapuzha') {
    const budgets = parseCSV(await fetchText(d + '/stp_budgets.csv'));
    budgets.forEach((b) => { state.stpBudgetById[b.stp_id] = b; });
  }
  state.data[river] = data;
  return data;
}
function plottedCount(fc) { return fc.features.filter((f) => f.geometry).length; }

/* ============================== layer building ============================== */
function clearLayers() {
  Object.values(state.layers).forEach((l) => { if (l && map.hasLayer(l)) map.removeLayer(l); });
  state.layers = {};
}
function shortcomingFilter(kind, p) {
  if (!state.shortcomingsOnly) return true;
  if (kind === 'drain') return !(p.tapped === true || p.tapped_status === 'Tapped');
  if (kind === 'stp') return p.ngt_compliant === false;
  if (kind === 'wq') { const b = +p.bod_latest; return !isNaN(b) && b > 3; }
  if (kind === 'town') return townShortfall(p._river, p.town) > 0;
  if (kind === 'course') return p.tapped_status !== 'Tapped';
  return true;
}
function townStats(river, town) {
  const R = state.data[river];
  const drains = R.drains.features.filter((f) => f.properties.town === town);
  const stps = R.stps.features.filter((f) => f.properties.town === town);
  const untapped = drains.filter((f) => f.properties.tapped !== true)
    .reduce((s, f) => s + (+f.properties.flow_mld || 0), 0);
  const capacity = stps.reduce((s, f) => s + (+f.properties.capacity_mld || 0), 0);
  const utilised = stps.reduce((s, f) => s + (+f.properties.utilised_mld || 0), 0);
  const assessed = stps.filter((f) => f.properties.ngt_compliant === true || f.properties.ngt_compliant === false);
  const compliant = stps.filter((f) => f.properties.ngt_compliant === true).length;
  return { drains: drains.length, untapped, capacity, utilised, stps: stps.length, compliant, assessed: assessed.length };
}
function townShortfall(river, town) {
  const t = townStats(river, town);
  return Math.max(0, t.untapped - t.capacity);
}

function buildLayers() {
  clearLayers();
  const L_ = {};
  state.townIndex = {};
  // --- river lines (always on) + corridors (per layer rule) ---
  const riverLines = [], corridors = [];
  activeRivers().forEach((river) => {
    const data = state.data[river];
    riverLines.push(L.geoJSON(data.riverGeo, { style: { color: '#1d4ed8', weight: 3.5, opacity: 0.9 } }));
    corridors.push(L.geoJSON(data.corridor, { style: { color: '#1d4ed8', weight: 3, opacity: 0.9, dashArray: '7 5', fillColor: '#3b82f6', fillOpacity: 0.08 } }));
  });
  L_.river = L.layerGroup(riverLines).addTo(map);
  L_.corridor = L.layerGroup(corridors);
  // --- drains (clustered) ---
  const dc = L.markerClusterGroup({ iconCreateFunction: clusterIcon('#c04545', 'pipe', 0, 24), disableClusteringAtZoom: 12, maxClusterRadius: clusterRadius });
  activeRivers().forEach((river) => {
    const R = RIVERS[river], data = state.data[river];
    data.drains.features.forEach((f) => {
      if (!f.geometry || !shortcomingFilter('drain', f.properties)) return;
      const m = L.marker([f.geometry.coordinates[1], f.geometry.coordinates[0]], { icon: pipeIcon(f.properties, R.maxDrainLoad) });
      m.on('click', () => showDrain(f.properties));
      m.bindTooltip('<b>' + esc(f.properties.name) + '</b><br>' + esc(f.properties.town) + ' · ' + num(f.properties.bod_load_tpd) + ' t/day BOD');
      dc.addLayer(m);
    });
  });
  L_.drains = dc;
  // --- STPs (clustered) ---
  const sc = L.markerClusterGroup({ iconCreateFunction: clusterIcon('#7c53d6', 'tank', 0, -24), disableClusteringAtZoom: 12, maxClusterRadius: clusterRadius });
  activeRivers().forEach((river) => {
    const R = RIVERS[river], data = state.data[river];
    // plants at one town share a centroid — spread duplicates on a tiny
    // spiral (~20 m steps) so each marker, including a compliant plant
    // hidden behind failing ones, can be tapped
    const byCoord = {};
    data.stps.features.forEach((f) => {
      if (!f.geometry) return;
      const k = f.geometry.coordinates[0] + ',' + f.geometry.coordinates[1];
      (byCoord[k] = byCoord[k] || []).push(f);
    });
    Object.values(byCoord).forEach((group) => {
      group.forEach((f, i) => {
        if (!shortcomingFilter('stp', f.properties)) return;
        let lat = f.geometry.coordinates[1], lng = f.geometry.coordinates[0];
        if (group.length > 1) {
          const a = i * 2.399, r = 0.00018 * (1 + Math.floor(i / 2) * 0.6);
          lat += Math.sin(a) * r; lng += Math.cos(a) * r;
        }
        const m = L.marker([lat, lng], { icon: stpIcon(f.properties, R.maxStpCap) });
        /* Godavari properties carry no lat/lon — pass the geometry coords
           through so the card can show the plant's actual location. */
        m.on('click', () => showStp(Object.assign({}, f.properties, { _lat: f.geometry.coordinates[1], _lon: f.geometry.coordinates[0] })));
        m.bindTooltip('<b>' + esc(f.properties.plant_name) + '</b><br>' + esc(f.properties.town) + ' · ' + num(f.properties.capacity_mld, 0) + ' MLD');
        sc.addLayer(m);
      });
    });
  });
  L_.stps = sc;
  // --- water quality (clustered) ---
  const wc = L.markerClusterGroup({ iconCreateFunction: clusterIcon('#2f7ea8', 'tube'), disableClusteringAtZoom: 12, maxClusterRadius: clusterRadius });
  activeRivers().forEach((river) => {
    const data = state.data[river];
    data.wq.features.forEach((f) => {
      if (!f.geometry || !shortcomingFilter('wq', f.properties)) return;
      const m = L.marker([f.geometry.coordinates[1], f.geometry.coordinates[0]], { icon: wqIcon(f.properties) });
      m.on('click', () => showWq(f.properties));
      m.bindTooltip('<b>' + esc(f.properties.station) + '</b><br>BOD ' + num(f.properties.bod_latest) + ' mg/l (limit 3)');
      wc.addLayer(m);
    });
  });
  L_.wq = wc;
  // --- towns (clustered) ---
  const tc = L.markerClusterGroup({ iconCreateFunction: clusterIcon('#2563eb', 'skyline', -24, 0), disableClusteringAtZoom: 10, maxClusterRadius: 60 });
  activeRivers().forEach((river) => {
    const data = state.data[river];
    data.people.features.forEach((f) => {
      if (!f.geometry) return;
      state.townIndex[f.properties.town + ' · ' + riverLabel(river)] = { river, props: f.properties };
      if (!shortcomingFilter('town', f.properties)) return;
      const m = L.marker([f.geometry.coordinates[1], f.geometry.coordinates[0]], { icon: townIcon(f.properties) });
      m.on('click', () => showTown(f.properties));
      m.bindTooltip('<b>' + esc(f.properties.town) + '</b><br>pop. ' + num0(f.properties.population_2011) + ' (2011)');
      tc.addLayer(m);
    });
  });
  L_.towns = tc;
  // --- drain courses ---
  const courseLayers = [];
  activeRivers().forEach((river) => {
    const data = state.data[river];
    courseLayers.push(L.geoJSON(data.courses, { style: (f) => {
      const load = +f.properties.bod_load_tpd || 0;
      return { color: load > 50 ? '#991b1b' : load > 10 ? '#cf4444' : '#dd6b20',
               weight: Math.max(2, Math.min(6, 2 + load / 40)), opacity: 0.85,
               dashArray: (f.properties.course_status && /approx/i.test(f.properties.course_status)) ? '7 5' : null };
    }, onEachFeature: (f, l) => { l.on('click', () => showCourse(f.properties)); l.bindTooltip('<b>' + esc(f.properties.drain_name) + '</b><br>' + num(f.properties.bod_load_tpd) + ' t/day BOD · ' + num(f.properties.course_length_km) + ' km'); } }));
  });
  L_.courses = L.layerGroup(courseLayers);
  // --- industries (clustered — 336 individual diamonds were a large
  // part of the low-zoom pile-up) ---
  const ic = L.markerClusterGroup({ iconCreateFunction: clusterIcon('#b45309', 'diamond'), disableClusteringAtZoom: 12, maxClusterRadius: clusterRadius });
  activeRivers().forEach((river) => {
    const data = state.data[river];
    data.industries.features.forEach((f) => {
      if (!f.geometry) return;
      const m = L.marker([f.geometry.coordinates[1], f.geometry.coordinates[0]], { icon: industryIcon(f.properties) });
      m.on('click', () => showIndustry(f.properties));
      m.bindTooltip('<b>' + esc(f.properties.name) + '</b><br>' + esc(f.properties.industry_type || ''));
      ic.addLayer(m);
    });
  });
  L_.industries = ic;
  state.layers = L_;
  applyLayers();
}
/* Zoom-gated decluttering: at whole-India zoom (<=6) only river lines,
   corridor outlines, drain courses and the hard-clustered drain/plant
   bubbles show. Detail layers appear as the user zooms in — towns at 7,
   water quality and industries at 9 — and vanish again when zooming back
   out. A layer the user switched off stays off at every zoom; the gate
   only hides layers that are enabled. */
const MIN_ZOOM = { drains: 0, stps: 0, wq: 9, towns: 7, courses: 0, industries: 9, corridor: 0 };
function applyLayerVisibility() {
  const L_ = state.layers; if (!L_) return;
  const a = state.activeLayers, z = map.getZoom();
  const show = (key, layer) => {
    if (!layer) return;
    const want = a.indexOf(key) !== -1 && z >= (MIN_ZOOM[key] || 0);
    if (want && !map.hasLayer(layer)) layer.addTo(map);
    if (!want && map.hasLayer(layer)) map.removeLayer(layer);
  };
  show('drains', L_.drains);
  show('stps', L_.stps);
  show('wq', L_.wq);
  show('towns', L_.towns);
  show('courses', L_.courses);
  show('industries', L_.industries);
  show('corridor', L_.corridor);
}
function applyLayers() {
  applyLayerVisibility();
  renderFlyoutControls();
  updateLayerLegends();
  updateLayerNote();
}

/* ============================== layer UI ============================== */
const LAYER_DEFS = [
  { key: 'drains', label: 'Drains', color: '#cf4444' },
  { key: 'stps', label: 'Treatment plants', color: '#7c53d6' },
  { key: 'wq', label: 'Water quality', color: '#2f7ea8' },
  { key: 'towns', label: 'Towns & people', color: '#2563eb' },
  { key: 'courses', label: 'Drain courses', color: '#dd6b20' },
  { key: 'industries', label: 'Industries', color: '#b45309' },
  { key: 'corridor', label: '10 km corridor', color: '#3b82f6' },
];
const LAYER_LEGENDS = {
  drains: '<b>Drains</b> · size = BOD load · amber → red = worse · faded = estimated · green = tapped',
  stps: '<b>Plants</b> · size = capacity (MLD) · green meets NGT norms · red fails · grey not assessed',
  wq: '<b>Water quality</b> · colour = latest BOD vs the 3 mg/l bathing limit · green within · red over · grey no reading · size = CPCB priority class',
  towns: '<b>Towns</b> · size = population (2011) · tap for people &amp; MLA',
  courses: '<b>Drain courses</b> · the drain&rsquo;s full stretch to the river · dashed = approximate',
  industries: '<b>Industries</b> · diamond · letters = type · position approximate',
  corridor: '<b>10 km corridor</b> · bold-outlined land within 10 km of the river',
};
function allLayerKeys() { return LAYER_DEFS.map((d) => d.key); }
function toggleLayer(key) {
  const i = state.activeLayers.indexOf(key);
  if (i !== -1) state.activeLayers.splice(i, 1);
  else state.activeLayers.push(key);
  applyLayers();
}
/* Layers flyout (GNW mobile sheet): MAP SETTINGS as round buttons, then the
   layers as round icon buttons with the label beneath. One render keeps
   every button's active state in sync with the map. */
const RB_ICON = {
  corridor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="3 2"><rect x="4" y="4" width="16" height="16" rx="2"/></svg>',
  shortcomings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 2 20h20L12 3Z"/><line x1="12" y1="10" x2="12" y2="14"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  all: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>',
};
/* The Layers-panel toggle buttons use the same icon shapes as the map
   markers, in the button's own colour (currentColor): the layer colour
   when the layer is on, grey when it is off. clusterShapeSVG gives each
   layer's shape in a single colour with white details — the same shapes
   the cluster bubbles use — so the panel and the map always agree. The
   droplet for drains and the plain-circle fallback are gone: every layer
   now has its own shape here too. */
function layerIcon(key) {
  if (key === 'drains') return clusterShapeSVG('pipe', 'currentColor', 24);
  if (key === 'stps') return clusterShapeSVG('tank', 'currentColor', 24);
  if (key === 'wq') return clusterShapeSVG('tube', 'currentColor', 24);
  if (key === 'towns') return clusterShapeSVG('skyline', 'currentColor', 24);
  if (key === 'courses') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 16c3-6 6 6 9 0s6 6 9 0"/></svg>';
  if (key === 'industries') return '<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" fill="currentColor" transform="rotate(45 12 12)"/></svg>';
  if (key === 'corridor') return RB_ICON.corridor;
  return '';
}
function roundBtn(key, label, icon, color, active) {
  return '<button class="round-btn' + (active ? ' active' : '') + '" data-rb="' + key + '" type="button">' +
    '<span class="rb-circle" style="color:' + (active ? color : '#777') + '">' + icon + '</span>' +
    '<span class="rb-label">' + esc(label) + '</span></button>';
}
function renderFlyoutControls() {
  const allOn = state.activeLayers.length === LAYER_DEFS.length;
  $('#mapSettingsRow').innerHTML =
    roundBtn('corridor', '10 km corridor', RB_ICON.corridor, '#3b82f6', state.activeLayers.indexOf('corridor') !== -1) +
    roundBtn('shortcomings', 'Shortcomings', RB_ICON.shortcomings, '#b45309', state.shortcomingsOnly);
  $('#layerRoundBtns').innerHTML =
    roundBtn('all', 'All layers', RB_ICON.all, '#5f7d1a', allOn) +
    LAYER_DEFS.map((d) => roundBtn(d.key, d.label, layerIcon(d.key), d.color, state.activeLayers.indexOf(d.key) !== -1)).join('');
  $('#mapSettingsRow').querySelectorAll('.round-btn').forEach((b) => b.addEventListener('click', () => {
    const k = b.getAttribute('data-rb');
    if (k === 'corridor') toggleLayer('corridor');
    else if (k === 'shortcomings') { state.shortcomingsOnly = !state.shortcomingsOnly; buildLayers(); }
  }));
  $('#layerRoundBtns').querySelectorAll('.round-btn').forEach((b) => b.addEventListener('click', () => {
    const k = b.getAttribute('data-rb');
    if (k === 'all') { state.activeLayers = allLayerKeys(); applyLayers(); }
    else toggleLayer(k);
  }));
  syncSheetFades();
}
function updateLayerLegends() {
  const el = $('#layerLegends');
  if (state.activeLayers.length === LAYER_DEFS.length) { el.innerHTML = ''; return; }
  el.innerHTML = state.activeLayers.map((k) => '<div class="ll">' + (LAYER_LEGENDS[k] || '') + '</div>').join('');
}
function updateLayerNote() {
  const rivers = activeRivers().filter((r) => state.data[r]);
  if (!rivers.length) { $('#layerNote').textContent = ''; return; }
  const counts = { drains: 0, stps: 0, wq: 0, towns: 0, courses: 0, industries: 0 };
  rivers.forEach((river) => {
    const R = state.data[river];
    counts.drains += plottedCount(R.drains); counts.stps += plottedCount(R.stps); counts.wq += plottedCount(R.wq);
    counts.towns += plottedCount(R.people); counts.courses += R.courses.features.length; counts.industries += R.industries.features.length;
  });
  let txt;
  if (state.activeLayers.length === LAYER_DEFS.length) {
    txt = counts.drains + ' drains · ' + counts.stps + ' plants · ' + counts.wq + ' stations · ' + counts.towns + ' towns on the map';
  } else if (!state.activeLayers.length) {
    txt = 'No layers selected — tap a layer above to show it';
  } else {
    const labels = { drains: 'drains', stps: 'plants', wq: 'stations', towns: 'towns', courses: 'courses', industries: 'industries', corridor: '10 km corridor' };
    txt = state.activeLayers.map((k) => (counts[k] == null ? labels[k] : counts[k] + ' ' + (labels[k] || k))).join(' · ') + ' shown';
  }
  // some enabled layers only appear when zoomed in — say so, so a
  // sparse-looking low-zoom map doesn't read as broken
  if (state.activeLayers.some((k) => map.getZoom() < (MIN_ZOOM[k] || 0))) txt += ' — zoom in to reveal the hidden layers';
  $('#layerNote').textContent = txt;
}
/* Legend flyout (GNW Legend styling): sections split by 1px dividers, 16px
   charcoal headings in regular weight, 12px swatches, 14px labels. Each
   section has an info button (plain-English note) and an X that hides that
   layer — no dead controls. */
const LEGEND_INFO = {
  drains: 'Drains carry sewage and wastewater to the river. Size = BOD load.',
  stps: 'Treatment plants clean sewage before release. Size = capacity (MLD).',
  wq: 'Water-quality stations sample the river. Colour = latest BOD vs the 3 mg/l bathing limit. Size = CPCB priority class — bigger means worse.',
  towns: 'Towns on the river corridor. Size = population (2011).',
  industries: 'Industries near the river. Position approximate.',
};
function legendTools(key) {
  const off = state.activeLayers.indexOf(key) === -1;
  return '<span class="lg-tools">' +
    '<button class="lg-tool" type="button" title="' + esc(LEGEND_INFO[key] || '') + '" aria-label="About this layer">i</button>' +
    '<button class="lg-tool" type="button" data-hide-layer="' + key + '" title="' + (off ? 'Show this layer' : 'Hide this layer') + '" aria-label="' + (off ? 'Show this layer' : 'Hide this layer') + '">×</button></span>';
}
function renderLegend() {
  const secOff = (k) => state.activeLayers.indexOf(k) === -1 ? ' lg-off' : '';
  const maxLoad = Math.max.apply(null, activeRivers().map((r) => RIVERS[r].maxDrainLoad));
  const pipe = (fill, size, op) => '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24"><rect x="1" y="7" width="14" height="10" rx="3" fill="#cf4444"' + (op ? ' fill-opacity="' + op + '"' : '') + ' stroke="#fff" stroke-width="1.2"/><ellipse cx="15" cy="12" rx="2.1" ry="5" fill="#2f3640"' + (op ? ' fill-opacity="' + op + '"' : '') + ' stroke="#e5e7eb" stroke-width="1.1"/><path d="M17.2 9 Q18.6 8.2 20 9 Q21.4 9.8 22.8 9" stroke="' + fill + '" stroke-width="1.7" fill="none" stroke-linecap="round"' + (op ? ' stroke-opacity="' + op + '"' : '') + '/><path d="M17.2 12 Q18.6 11.2 20 12 Q21.4 12.8 22.8 12" stroke="' + fill + '" stroke-width="1.7" fill="none" stroke-linecap="round"' + (op ? ' stroke-opacity="' + op + '"' : '') + '/><path d="M17.2 15 Q18.6 14.2 20 15 Q21.4 15.8 22.8 15" stroke="' + fill + '" stroke-width="1.7" fill="none" stroke-linecap="round"' + (op ? ' stroke-opacity="' + op + '"' : '') + '/><circle cx="20.8" cy="17" r="2" fill="' + fill + '"' + (op ? ' fill-opacity="' + op + '"' : '') + '/></svg>';
  const tank = (fill, size) => '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.4" fill="' + fill + '"/><circle cx="12" cy="12" r="6.1" fill="#fff" fill-opacity="0.3"/><line x1="12" y1="12" x2="12" y2="3.4" stroke="#fff" stroke-width="1.7"/><circle cx="12" cy="12" r="1.7" fill="#fff"/></svg>';
  const tube = (fill, size) => '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24"><path d="M9 3.2 L15 3.2 L15 15 A3 3 0 0 1 9 15 Z" fill="' + fill + '" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/><rect x="7.6" y="2" width="8.8" height="2.4" rx="1.2" fill="#fff" opacity="0.95"/></svg>';
  const skyline = (fill, size) => '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24"><rect x="1" y="13" width="4.5" height="8" fill="' + fill + '" stroke="#fff" stroke-width="1.2"/><rect x="6.5" y="7" width="5" height="14" fill="' + fill + '" stroke="#fff" stroke-width="1.2"/><rect x="12.5" y="10" width="4" height="11" fill="' + fill + '" stroke="#fff" stroke-width="1.2"/><rect x="2.2" y="15" width="1.3" height="1.3" fill="#fff" opacity="0.9"/><rect x="2.2" y="17.5" width="1.3" height="1.3" fill="#fff" opacity="0.9"/><rect x="8" y="10" width="1.3" height="1.3" fill="#fff" opacity="0.9"/><rect x="8" y="13" width="1.3" height="1.3" fill="#fff" opacity="0.9"/><rect x="8" y="16" width="1.3" height="1.3" fill="#fff" opacity="0.9"/><rect x="13.8" y="12.5" width="1.3" height="1.3" fill="#fff" opacity="0.9"/><rect x="13.8" y="15.5" width="1.3" height="1.3" fill="#fff" opacity="0.9"/><rect x="19.4" y="15" width="1.2" height="6" fill="#92400e"/><circle cx="20" cy="12" r="3" fill="#16a34a" stroke="#fff" stroke-width="0.9"/></svg>';
  $('#legendBody').innerHTML =
    '<div class="lg-section' + secOff('drains') + '"><div class="lg-head"><span class="lg-name">Drains</span>' + legendTools('drains') + '</div>' +
    '<div class="lg-row"><span class="swatch">' + pipe('#cf4444', 20) + '</span><span><span class="lg-minis">' +
    '<span class="lg-mini">' + pipe('#f59e0b', 14) + '<i>low load</i></span>' +
    '<span class="lg-mini">' + pipe('#cf4444', 22) + '<i>high load</i></span>' +
    '<span class="lg-mini">' + pipe('#cf4444', 18, 0.35) + '<i>estimated</i></span>' +
    '<span class="lg-mini">' + pipe('#16a34a', 18) + '<i>tapped</i></span></span>' +
    '<span class="lg-cap">Size = BOD load &middot; green = tapped, never &ldquo;clean&rdquo;</span></span></div></div>' +
    '<div class="lg-section' + secOff('stps') + '"><div class="lg-head"><span class="lg-name">Treatment plants</span>' + legendTools('stps') + '</div>' +
    '<div class="lg-row"><span class="swatch">' + tank('#9ca3af', 20) + '</span><span><span class="lg-minis">' +
    '<span class="lg-mini">' + tank('#16a34a', 20) + '<i>meets NGT</i></span>' +
    '<span class="lg-mini">' + tank('#cf4444', 20) + '<i>fails</i></span>' +
    '<span class="lg-mini">' + tank('#9ca3af', 20) + '<i>not assessed</i></span></span>' +
    '<span class="lg-cap">Size = capacity (MLD)</span></span></div></div>' +
    '<div class="lg-section' + secOff('wq') + '"><div class="lg-head"><span class="lg-name">Water quality</span>' + legendTools('wq') + '</div>' +
    '<div class="lg-row"><span class="swatch">' + tube('#16a34a', 18) + '</span><span><span class="lg-minis">' +
    '<span class="lg-mini">' + tube('#16a34a', 16) + '<i>within 3 mg/l</i></span>' +
    '<span class="lg-mini">' + tube('#cf4444', 16) + '<i>over limit</i></span>' +
    '<span class="lg-mini">' + tube('#9ca3af', 16) + '<i>no reading</i></span></span>' +
    '<span class="lg-cap">Colour = BOD vs the 3 mg/l bathing limit</span></span></div>' +
    '<div class="lg-row"><span class="swatch">' + tube('#cf4444', 21) + '</span><span><span class="lg-minis">' +
    '<span class="lg-mini">' + tube('#cf4444', 38) + '<i>I · over 30 mg/l · over 10×</i></span>' +
    '<span class="lg-mini">' + tube('#cf4444', 33) + '<i>II · 20–30 · 7–10×</i></span>' +
    '<span class="lg-mini">' + tube('#cf4444', 29) + '<i>III · 10–20 · 3–7×</i></span>' +
    '<span class="lg-mini">' + tube('#cf4444', 25) + '<i>IV · 6–10 · 2–3×</i></span>' +
    '<span class="lg-mini">' + tube('#cf4444', 21) + '<i>V · 3–6 · 1–2×</i></span></span>' +
    '<span class="lg-cap">Size = CPCB priority class (Polluted River Stretches 2022) — bigger = worse</span></span></div></div>' +
    '<div class="lg-section' + secOff('towns') + '"><div class="lg-head"><span class="lg-name">Towns</span>' + legendTools('towns') + '</div>' +
    '<div class="lg-row"><span class="swatch">' + skyline('#2563eb', 18) + '</span><span><span class="lg-minis">' +
    '<span class="lg-mini">' + skyline('#2563eb', 10) + '<i>small</i></span>' +
    '<span class="lg-mini">' + skyline('#2563eb', 22) + '<i>large</i></span></span>' +
    '<span class="lg-cap">Size = population (2011) &middot; tap for people &amp; MLA</span></span></div></div>' +
    '<div class="lg-section' + secOff('industries') + '"><div class="lg-head"><span class="lg-name">Industries</span>' + legendTools('industries') + '</div>' +
    '<div class="lg-row"><span class="swatch">◆</span><span>Diamond, position approximate</span></div></div>' +
    '<div class="lg-section">' +
    '<div class="legend-scale">' +
    [1, 10, 50, 260].map((v) => {
      const s = Math.round(22 + 26 * Math.sqrt(Math.min(v, maxLoad) / maxLoad));
      return '<span class="sc">' + pipe('#cf4444', s) + '<br>' + v + ' t/day</span>';
    }).join('') + '</div>' +
    '<p class="lg-note">Drain load, tonnes per day. Zoom in: clusters split into single points. Plant locations: 222 of 1,375 plants are now plotted at their actual sites, verified on satellite imagery; the rest are town centroids.</p></div>';
  syncSheetFades();
}
/* The Legend × toggles the layer — off, then back on again. It shares the
   same toggle as the Layers sheet, so both controls (and the footer counts)
   stay in sync in both directions. */
$('#legendBody').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-hide-layer]');
  if (!btn) return;
  toggleLayer(btn.getAttribute('data-hide-layer'));
  renderLegend();
});

/* ============================== flyouts: left drawers on desktop, bottom sheets on phones ============================== */
/* Layers and Legend open ONLY from the main nav. On wide screens they are
   left drawers docked right of the sidebar; on phones they are bottom
   sheets docked just above the bottom bar. Tapping the same nav item
   again (or Close, or Escape) closes; tapping the other item swaps the
   content. Nothing opens by default. */
function openFlyout(which) {
  $('#detailPanel').hidden = true;
  $('#glossaryPanel').hidden = true;
  hideLayersHintForLoad();
  if (which === 'layers') { $('#controlPanel').classList.add('open'); $('#legendPanel').hidden = true; }
  else { $('#controlPanel').classList.remove('open'); $('#legendPanel').hidden = false; renderLegend(); }
  syncMainNav();
  requestAnimationFrame(syncSheetFades);
}
function closeFlyouts() {
  $('#controlPanel').classList.remove('open');
  $('#legendPanel').hidden = true;
  $('#glossaryPanel').hidden = true;
  syncMainNav();
}
function toggleFlyout(which) {
  const isOpen = which === 'layers' ? $('#controlPanel').classList.contains('open') : !$('#legendPanel').hidden;
  if (isOpen) closeFlyouts(); else openFlyout(which);
}
/* ============================== glossary: one list, two places ============================== */
/* The glossary lives in one array and is rendered into BOTH the fly-out
   card (#glossaryBody) and the Data view (#dataGlossary), so the two can
   never drift apart. COD, pH and faecal coliform are here because they
   appear on every water-quality panel; COD was missing from the old
   static Data-view list. */
const GLOSSARY = [
  ['BOD — Biochemical Oxygen Demand', 'The oxygen that microbes need to break down the organic pollution in water. Higher BOD means more polluted water. The bathing standard is 3 mg/l or less.'],
  ['COD — Chemical Oxygen Demand', 'The oxygen needed to chemically break down all the pollution in water — not just what microbes can eat, so COD is always higher than BOD. It is a discharge standard, not a bathing standard: the NGT metro-tier limit for treated sewage is 50 mg/l.'],
  ['DO — Dissolved Oxygen', 'The oxygen dissolved in the water — the oxygen fish breathe. Higher is better; below about 5 mg/l, fish struggle. The bathing standard is 5 mg/l or more.'],
  ['pH', 'How acidic or alkaline the water is, on a scale of 0 to 14 — 7 is neutral. The bathing standard is 6.5 to 8.5.'],
  ['Faecal coliform', 'Bacteria from human and animal waste. Finding them in river water means sewage is reaching the river. The bathing standard is 500 MPN/100 ml or less.'],
  ['STP — Sewage Treatment Plant', 'A plant that treats sewage before it is released into the river. Its size is given in MLD (million litres per day). Its outlet water is judged against NGT (2019) and MoEFCC (2017) norms.'],
  ['Water-quality station', 'A monitoring point, usually run by the CPCB, where river water is sampled regularly for BOD, DO, pH and faecal coliform.'],
  ['MLD — million litres per day', 'The unit for flows: how much water a drain carries, or how much sewage a plant can treat, each day.'],
  ['TPD — tonnes per day', 'The unit for pollution load: how many tonnes of BOD a drain adds to the river each day.'],
  ['Tapped / untapped drain', 'A tapped drain is intercepted — its sewage is diverted into the sewer network and (in theory) to a treatment plant. An untapped drain flows straight into the river.'],
  ['NGT norms', 'The discharge limits set by the National Green Tribunal in 2019 (metro tier: BOD 10 mg/l). The binding notified rule is the looser MoEFCC 2017 standard.'],
];
function renderGlossary() {
  const html = GLOSSARY.map(([term, def]) => '<dt>' + esc(term) + '</dt><dd>' + esc(def) + '</dd>').join('');
  const card = $('#glossaryBody'), data = $('#dataGlossary');
  if (card) card.innerHTML = html;
  if (data) data.innerHTML = html;
}
/* Glossary fly-out card: opens from the top-right icon row. Unlike the
   Layers/Legend drawers it docks RIGHT, below the icon buttons (see
   .glossary-panel in styles.css); on phones it is a bottom sheet like
   the detail panel. Opening it closes the flyouts and the detail panel;
   opening any of those closes it; Escape closes it too (via
   closeFlyouts). */
function openGlossary() {
  $('#detailPanel').hidden = true;
  $('#walkthroughPanel').hidden = true;
  $('#walkthroughHighlight').hidden = true;
  closeFlyouts();
  $('#glossaryPanel').hidden = false;
}
function closeGlossary() { $('#glossaryPanel').hidden = true; }
function toggleGlossary() {
  if ($('#glossaryPanel').hidden) openGlossary(); else closeGlossary();
}

function syncMainNav() {
  $('#navLayers').classList.toggle('active', $('#controlPanel').classList.contains('open'));
  $('#navLegend').classList.toggle('active', !$('#legendPanel').hidden);
}
/* Layers "Start here" hint: a bubble beside the Layers button + a gentle
   pulse on the button. It shows on EVERY fresh page load (map view only)
   until the user explicitly dismisses it with the bubble's × — that is
   the only path that sets the localStorage flag `layersHintSeen`. Opening
   the Layers drawer or any other sheet only hides the cue for that load
   (hideLayersHintForLoad), so it comes back on the next visit. If
   localStorage is unavailable the flag cannot persist, so the hint shows
   on that one page load (maybeShowLayersHint runs once, at init).
   Reduced motion disables the pulse in CSS; the bubble alone still
   shows. The hint never reappears on view switches or after a sheet is
   closed — it is only ever shown from init. */
const LAYERS_HINT_KEY = 'layersHintSeen';
function layersHintSeen() {
  try { return localStorage.getItem(LAYERS_HINT_KEY) === '1'; } catch (e) { return false; }
}
function hideLayersHintForLoad() {
  const hint = $('#layersHint');
  if (hint) hint.hidden = true;
  $('#navLayers').classList.remove('layers-pulse');
}
function markLayersHintSeen() {
  try { localStorage.setItem(LAYERS_HINT_KEY, '1'); } catch (e) { /* storage unavailable: this load only */ }
  hideLayersHintForLoad();
}
function maybeShowLayersHint() {
  if (layersHintSeen()) return;
  if (!$('#walkthroughPanel').hidden) return; // tour is showing: one onboarding element at a time
  const hint = $('#layersHint');
  if (!hint) return;
  hint.hidden = false;
  $('#navLayers').classList.add('layers-pulse');
}
$('#layersHintDismiss').addEventListener('click', markLayersHintSeen);
/* Onboarding walkthrough: a 5-step tour on first load, with a "Don't show
   this again" checkbox. The card MOVES to the control each step describes
   and draws a highlight ring around it (John's feedback on v1, which was
   a static card in one place). Storage is localStorage, NOT cookies — the flag
   `walkthroughSeen` lives in the visitor's own browser, no server is
   involved and no consent banner is needed; clearing site data resets
   it. The checkbox is a live preference: checking it sets the flag at
   once, unchecking clears it. Finish ("Start exploring"), Skip and
   Escape also set the flag — dismissing means "I'm familiar, don't show
   it again". Anyone can re-open the tour any time with the "?" button in
   the top-right icon row. Opening the tour hides the Layers hint for
   that load, so only one onboarding element shows at a time; the hint
   returns on the next load unless it was dismissed. If localStorage is
   unavailable the flag cannot persist, so the tour shows on that one
   page load. */
const WALKTHROUGH_KEY = 'walkthroughSeen';
const WALKTHROUGH_STEPS = [
  // target: the control this step describes (null = welcome card, docked
  // right). place: where the card goes on desktop — 'dock' (default
  // right-dock), 'below' (under the control), 'right' (beside it),
  // 'center' (centred on the control). On phones the card is always a
  // bottom sheet and only the highlight ring moves.
  { title: 'Welcome', body: 'This map shows where India\u2019s rivers are polluted \u2014 and who is responsible. This quick tour takes 30 seconds.', target: null, place: 'dock' },
  { title: 'Search a town', body: 'Tap the magnifier at the top right and type a town name \u2014 Kanpur, Varanasi, Prayagraj \u2014 to jump straight to it.', target: '#searchBtn', place: 'below', align: 'right' },
  { title: 'Layers', body: 'Layers chooses what the map shows: drains, treatment plants, water-quality stations, towns and industries. Find it in the bar at the bottom on phones, and the sidebar on desktop.', target: '#navLayers', place: 'right' },
  { title: 'Tap any marker', body: 'Every drain, plant and town on this map opens a panel with the details: how much pollution, and what needs to happen about it. Try this one.', target: 'marker', cardAnchor: '#map', place: 'center' },
  { title: 'Worst first', body: 'The Action list shows the worst problems first. The Data view shows every number with its source. That is the whole map \u2014 start exploring.', target: '#navAction', place: 'right' },
];
let walkthroughStep = 0;
function walkthroughSeen() {
  try { return localStorage.getItem(WALKTHROUGH_KEY) === '1'; } catch (e) { return false; }
}
function markWalkthroughSeen() {
  try { localStorage.setItem(WALKTHROUGH_KEY, '1'); } catch (e) { /* storage unavailable: this load only */ }
}
function showWalkthroughStep(i) {
  walkthroughStep = i;
  const s = WALKTHROUGH_STEPS[i];
  $('#walkthroughTitle').textContent = s.title;
  $('#walkthroughBody').textContent = s.body;
  $('#walkthroughBack').style.visibility = i === 0 ? 'hidden' : 'visible';
  $('#walkthroughNext').textContent = i === WALKTHROUGH_STEPS.length - 1 ? 'Start exploring' : 'Next';
  $('#walkthroughDots').innerHTML = WALKTHROUGH_STEPS.map((_, j) => '<span class="' + (j === i ? 'on' : '') + '"></span>').join('');
  placeWalkthrough();
}
/* Moves the card to the current step's control and draws the highlight ring
   around it. The card is measured live (it must be visible first — see
   openWalkthrough), so positions track the real layout on desktop and
   phone. If the target is hidden (e.g. the visitor switched views
   mid-tour), the ring hides and the card falls back to its docked spot.
   The ring div lives at body level at z-1500 (see styles.css): inside
   the map section it sat behind the sidebar and header (z-1100), and a
   ring around the whole map sat off-screen under the header — so step 4
   rings one real marker near the map centre instead. */
function walkthroughTargetEl(step, cardRect) {
  if (step.target === 'marker') return nearestMarkerToMapCenter(cardRect);
  return step.target ? $(step.target) : null;
}
function nearestMarkerToMapCenter(excludeRect) {
  const mapEl = $('#map');
  if (!mapEl) return null;
  const mr = mapEl.getBoundingClientRect();
  const cx = mr.left + mr.width / 2, cy = mr.top + mr.height / 2;
  let best = null, bestD = Infinity;
  document.querySelectorAll('.leaflet-marker-icon').forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.width === 0) return;
    // skip markers hidden under the card (the card sits over the map
    // centre, so the nearest marker to the centre is usually covered)
    if (excludeRect && r.left < excludeRect.right + 12 && r.right > excludeRect.left - 12
        && r.top < excludeRect.bottom + 12 && r.bottom > excludeRect.top - 12) return;
    const dx = r.left + r.width / 2 - cx, dy = r.top + r.height / 2 - cy;
    const d = dx * dx + dy * dy;
    if (d < bestD) { bestD = d; best = el; }
  });
  return best;
}
function placeWalkthrough() {
  const panel = $('#walkthroughPanel');
  const hl = $('#walkthroughHighlight');
  const s = WALKTHROUGH_STEPS[walkthroughStep];
  const vw = window.innerWidth, vh = window.innerHeight;
  // PASS 1 — place the card. Its anchor is cardAnchor when given (step 4:
  // the map), else the target control, else nothing (welcome step docks).
  const anchorEl = s.cardAnchor ? $(s.cardAnchor) : (s.target && s.target !== 'marker' ? $(s.target) : null);
  const r = anchorEl ? anchorEl.getBoundingClientRect() : null;
  const dock = () => { panel.classList.remove('placed'); panel.style.left = ''; panel.style.top = ''; };
  if (!r || r.width === 0 || r.height === 0) { dock(); hl.hidden = true; return; }
  // phones: the card stays a bottom sheet; only the ring moves
  if (vw <= 760) { dock(); }
  else {
    const cw = panel.offsetWidth, ch = panel.offsetHeight;
    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    let left, top;
    if (s.place === 'right') {
      left = r.right + 14;
      top = clamp(r.top + r.height / 2 - ch / 2, 64, vh - ch - 12);
      if (left + cw > vw - 12) { left = clamp(r.left, 12, vw - cw - 12); top = r.bottom + 10; }
    } else if (s.place === 'center') {
      left = clamp(r.left + r.width / 2 - cw / 2, 12, vw - cw - 12);
      top = clamp(r.top + r.height / 2 - ch / 2, 64, vh - ch - 12);
    } else if (s.place === 'dock') { dock(); }
    else { // 'below'
      left = s.align === 'right' ? Math.max(12, vw - cw - 12) : clamp(r.left, 12, vw - cw - 12);
      top = r.bottom + 10;
      if (top + ch > vh - 12) top = Math.max(64, r.top - ch - 10);
    }
    if (s.place !== 'dock') {
      panel.style.left = left + 'px';
      panel.style.top = top + 'px';
      panel.classList.add('placed');
    }
  }
  // PASS 2 — the ring, drawn around the target AFTER the card is placed,
  // so a marker step can avoid the card. The ring is clamped to the
  // viewport: sidebar buttons sit flush to the left edge, so an
  // unclamped ring's left side fell off-screen.
  const ringEl = walkthroughTargetEl(s, panel.getBoundingClientRect());
  const ringRect = ringEl ? ringEl.getBoundingClientRect() : null;
  if (!ringRect || ringRect.width === 0 || ringRect.height === 0) { hl.hidden = true; return; }
  const rl = Math.max(2, ringRect.left - 6);
  const rt = Math.max(2, ringRect.top - 6);
  const rr = Math.min(vw - 2, ringRect.right + 6);
  const rb = Math.min(vh - 2, ringRect.bottom + 6);
  hl.style.left = rl + 'px';
  hl.style.top = rt + 'px';
  hl.style.width = (rr - rl) + 'px';
  hl.style.height = (rb - rt) + 'px';
  hl.hidden = false;
}
function openWalkthrough() {
  closeFlyouts();
  $('#detailPanel').hidden = true;
  $('#glossaryPanel').hidden = true;
  hideLayersHintForLoad();
  $('#walkthroughNever').checked = walkthroughSeen();
  $('#walkthroughPanel').hidden = false;
  showWalkthroughStep(0);
  $('#walkthroughNext').focus();
}
function closeWalkthrough() {
  $('#walkthroughPanel').hidden = true;
  $('#walkthroughHighlight').hidden = true;
  markWalkthroughSeen();
}
function maybeShowWalkthrough() {
  if (walkthroughSeen()) return;
  openWalkthrough();
}
/* Bottom sheets must never slice text mid-line at their bottom edge: a fade
   shows only while more content sits below the fold, and bottom padding lets
   the last line scroll fully into view. */
function syncSheetFade(el) {
  if (!el) return;
  el.classList.toggle('has-more', el.scrollHeight - el.scrollTop - el.clientHeight > 2);
}
function syncSheetFades() {
  syncSheetFade($('#controlPanel'));
  syncSheetFade($('#legendBody'));
}
$('#controlPanel').addEventListener('scroll', () => syncSheetFade($('#controlPanel')));
$('#legendBody').addEventListener('scroll', () => syncSheetFade($('#legendBody')));
window.addEventListener('resize', syncSheetFades);

/* ============================== detail panel ============================== */
function openPanel(html) {
  $('#panelContent').innerHTML = html;
  $('#detailPanel').hidden = false;
  closeFlyouts();
}
$('#panelClose').addEventListener('click', () => { $('#detailPanel').hidden = true; });
/* Direct source links (data/source_documents.json): a record's source string
   is split on "; " — each segment naming a document in the registry renders
   as a link straight to that document (new tab); segments with no registry
   entry stay plain text, and the whole line is unchanged when the registry
   failed to load. Matching is on a normalised form (lowercase, month names
   shortened, punctuation stripped) so "Mar 2021" and "March 2021 (data as
   of 30.06.2020)" match the same entry. */
function normalizeSource(s) {
  return String(s || '').toLowerCase()
    .replace(/\bjanuary\b/g, 'jan').replace(/\bfebruary\b/g, 'feb').replace(/\bseptember\b/g, 'sep')
    .replace(/\bsept\b/g, 'sep').replace(/\boctober\b/g, 'oct').replace(/\bnovember\b/g, 'nov')
    .replace(/\bdecember\b/g, 'dec').replace(/\baugust\b/g, 'aug').replace(/\bapril\b/g, 'apr')
    .replace(/\bjune\b/g, 'jun').replace(/\bjuly\b/g, 'jul').replace(/\bmarch\b/g, 'mar')
    .replace(/[^a-z0-9]+/g, ' ').replace(/\s+/g, ' ').trim();
}
function findSourceDoc(segment) {
  const docs = state.sourceDocuments && state.sourceDocuments.documents;
  if (!docs) return null;
  const norm = normalizeSource(segment);
  if (!norm) return null;
  for (const d of docs) {
    for (const alt of (d.match || [])) {
      if (alt.every((phrase) => norm.indexOf(phrase) !== -1)) return d;
    }
  }
  return null;
}
function srcLine(source, asOf) {
  const text = source || '—';
  let body;
  if (state.sourceDocuments) {
    body = text.split('; ').map((seg) => {
      const doc = findSourceDoc(seg);
      return doc ? '<a href="' + esc(doc.url) + '" target="_blank" rel="noopener" title="Open the source document (new tab)">' + esc(seg) + ' &#8599;</a>' : esc(seg);
    }).join('; ');
  } else {
    body = esc(text);
  }
  return '<p class="src">Source: ' + body + (asOf ? ' · as of ' + esc(asOf) : '') + '. <a href="#" onclick="switchTab(\'data\');return false;">See methodology &amp; sources</a></p>';
}
function takeaway(text) { return '<p class="takeaway">' + text + '</p>'; }
function actionBox(what, who) {
  return '<div class="callout"><strong>What needs to happen:</strong> ' + esc(what) +
    '<br><strong>Who is responsible:</strong> ' + esc(who) + '</div>';
}
function explainerBOD() {
  return '<p class="note-box"><b>BOD</b> — Biochemical Oxygen Demand: the oxygen microbes need to break down the organic pollution in water. Higher BOD = more polluted. Bathing standard: 3 mg/l or less.</p>';
}
/* Prominent type label at the top of every detail card, so the card always
   says what kind of thing it is about (drain, STP, monitoring station...).
   The layer's map icon sits inside the chip, next to the label, so the
   card carries the same shape as the map marker. */
/* Small inline copy of a layer icon for cards and headings. Reuses the map
   icon builders (or the cluster shape for a bare layer shape) so the card
   icon is always the same shape as the map marker; only the size is forced
   to chip size. */
function chipIcon(html, size) {
  return html.replace(/width="\d+(\.\d+)?"/, 'width="' + size + '"').replace(/height="\d+(\.\d+)?"/, 'height="' + size + '"');
}
function typeChip(label, desc, color, icon) {
  return '<div class="type-chip" style="--chip:' + color + '">' + (icon ? '<span class="type-chip-icon">' + icon + '</span>' : '') + '<span class="type-chip-label">' + esc(label) + '</span><span class="type-chip-desc">' + esc(desc) + '</span></div>';
}
/* Location line for an STP card, driven by coord_accuracy. Coordinates come
   from latitude/longitude where the file carries them (Ganga) or from _lat/_lon
   wired through from the feature geometry at the call site (Godavari, whose
   properties carry no lat/lon). Never invents coordinates: no coords, no coords shown. */
function stpLocationLine(p) {
  const lat = p.latitude != null ? +p.latitude : (p._lat != null ? +p._lat : null);
  const lon = p.longitude != null ? +p.longitude : (p._lon != null ? +p._lon : null);
  const coords = (lat != null && lon != null && !isNaN(lat) && !isNaN(lon))
    ? ' (' + lat.toFixed(4) + ', ' + lon.toFixed(4) + ')' : '';
  if (p.coord_accuracy === 'satellite-verified') {
    return '<p class="note-box"><span class="badge green">Satellite-verified location</span>' +
      (p.coord_confidence ? ' <span class="badge grey">' + esc(p.coord_confidence) + ' confidence</span>' : '') +
      '<br>This plant is plotted at its actual site, found on satellite imagery' + esc(coords) +
      ', not at the town centre.</p>';
  }
  return '<p class="note-box"><span class="badge grey">Town centroid — approximate location</span>' +
    '<br>This plant is plotted at the town centre — no plant-site coordinate has been verified yet.</p>';
}
function showDrain(p) {
  const R = RIVERS[p._river];
  const load = +p.bod_load_tpd;
  const measured = p.data_status === 'measured';
  const statusBadge = p.tapped === true ? '<span class="badge green">Tapped — intercepted</span>'
    : p.tapped_status === 'Partially tapped' ? '<span class="badge amber">Partially tapped</span>'
    : '<span class="badge red">Untapped — flows straight into the river</span>';
  const take = !measured
    ? 'This drain has never been measured. Its load is ' + (p.data_status === 'estimated' ? 'estimated from the town&rsquo;s population' : 'unknown') + ' — the gap itself is a finding.'
    : load >= 50 ? 'One of the worst drains on this river — ' + num(load) + ' tonnes of BOD a day, ' + (p.tapped === true ? 'partly intercepted' : 'entirely untapped') + '.'
    : load >= 10 ? 'A large drain — ' + num(load) + ' tonnes of BOD a day into the river.'
    : 'A small drain by load — ' + num(load) + ' tonnes of BOD a day. Small, but still raw sewage: a drain is never green.';
  let html = typeChip('Drain', 'Carries sewage and wastewater into the river.', '#cf4444', chipIcon(pipeIcon(p, R.maxDrainLoad).options.html, 17)) + '<h2>' + esc(p.name) + '</h2><p class="sub">' + esc(p.town) + ' · ' + esc(p.state) + ' · ' + esc(p.source_type || '') + ' · ' + esc(p.river || '') + '</p>';
  html += takeaway(take);
  html += '<p>' + statusBadge + ' <span class="badge ' + (measured ? 'green' : p.data_status === 'estimated' ? 'amber' : 'grey') + '">' + esc(p.data_status || 'unknown') + '</span></p>';
  html += '<div class="kv">' +
    '<div class="cell"><div class="k">Flow</div><div class="v">' + num(p.flow_mld) + ' <small>MLD</small></div></div>' +
    '<div class="cell"><div class="k">BOD load added</div><div class="v">' + num(load) + ' <small>t/day</small></div></div>' +
    '<div class="cell"><div class="k">BOD concentration</div><div class="v">' + num(p.bod_mg_l) + ' <small>mg/l</small></div></div>' +
    '<div class="cell"><div class="k">COD</div><div class="v">' + num(p.cod_mg_l) + ' <small>mg/l</small></div></div></div>';
  if (measured) html += '<div class="chart-title">Load vs the biggest drain on this river (' + num(R.maxDrainLoad) + ' t/day)</div>' + hbarRow('This drain', load, R.maxDrainLoad, '#cf4444', num(load) + ' t/day', 'This drain adds ' + num(load) + ' tonnes of BOD a day · biggest drain on the ' + R.label + ': ' + num(R.maxDrainLoad) + ' t/day');
  if (p.data_status === 'estimated') html += '<p class="flag">Estimated load — ' + esc(p.estimation_method || 'apportioned from the town\u2019s estimated sewage (population × 185 litres per person per day × 0.8), shared equally across the town\u2019s unmeasured drains.') + '</p>';
  if (p.data_status === 'unmeasured') html += '<p class="flag">Never measured — the CPCB drain report lists this drain with no flow and no load. Its pollution is unquantified.</p>';
  html += actionBox(
    p.tapped === true ? 'Keep the interception working and make sure the diverted sewage actually reaches a working treatment plant.'
      : 'Intercept and tap this drain into the sewer network, and treat the flow before it reaches the river.',
    p.town + ' municipal body + ' + (R.stateAgency[p.state] || STATE_AGENCY_DEFAULT) + ' + State Pollution Control Board');
  html += explainerBOD();
  html += srcLine(p.source, p.as_of);
  openPanel(html);
}
function complianceBadge(p) {
  if (p.ngt_compliant === true) return '<span class="badge green">Meets NGT norms</span>';
  if (p.ngt_compliant === false) return '<span class="badge red">Fails NGT norms</span>';
  return '<span class="badge grey">Not assessed</span>';
}
function effluentBars(p) {
  const lim = [['BOD', +p.effluent_bod_mg_l, 10, 'mg/l'], ['COD', +p.effluent_cod_mg_l, 50, 'mg/l'],
    ['TSS', +p.effluent_tss_mg_l, 20, 'mg/l'], ['Faecal coliform', +p.effluent_fc_mpn_100ml, 230, 'MPN/100 ml']];
  let h = '<div class="chart-title">Outlet quality vs NGT metro-tier limits</div>';
  lim.forEach(([label, v, l, unit]) => {
    if (v == null || isNaN(v)) { h += '<div class="hbar-row"><span>' + label + '</span><span style="color:var(--muted);font-size:13px">not published</span><span></span></div>'; return; }
    const verdict = v > l ? 'OVER the limit by ' + num(v - l) + ' ' + unit : 'within the limit';
    h += hbarRow(label + ' (limit ' + l + ')', Math.min(v, l * 3), l * 3, v > l ? '#cf4444' : '#16a34a', num(v) + ' ' + unit,
      label + ': ' + num(v) + ' ' + unit + ' at the outlet vs the NGT metro-tier limit of ' + l + ' ' + unit + ' — ' + verdict);
  });
  h += '<p class="chart-sub">No per-plant total nitrogen value is published anywhere.</p>';
  return h;
}
function showStp(p) {
  const R = RIVERS[p._river];
  const isNew = p.is_new_plant === true;
  const util = p.utilisation_pct != null ? +p.utilisation_pct : (p.capacity_mld && p.utilised_mld != null ? (+p.utilised_mld / +p.capacity_mld) * 100 : null);
  let html = typeChip('Sewage treatment plant', 'Treats sewage before it reaches the river.', '#7c53d6', chipIcon(stpIcon(p, R.maxStpCap).options.html, 17)) + '<h2>' + esc(p.plant_name) + (p.notes ? ' *' : '') + '</h2><p class="sub">' + esc(p.town) + ' · ' + esc(p.state) + ' · ' + esc(p.technology || '') + (isNew ? ' · <b>commissioned 2024–2026</b>' : '') + '</p>';
  if (p.notes) html += '<p class="flag">* ' + esc(p.notes) + '</p>';
  const take = p.ngt_compliant === true ? 'One of the few plants that meets NGT norms — ' + (p._river === 'ganga' ? 'only 19 of 151 plants on the Ganga do.' : p._river === 'yamuna' ? 'only 3 of 100 plants on the Yamuna do.' : p._river === 'sabarmati' ? 'the first on the Sabarmati to do so.' : p._river === 'cauvery' ? 'the first on the Cauvery to do so.' : p._river === 'hindon' ? 'none of the 35 Hindon plants meets NGT norms — 0 of 35, partly a data limit (see the Data tab).' : p._river === 'gomti' ? 'none of the 21 Gomti plants meets NGT norms — 0 of 21, partly a data limit (see the Data tab).' : p._river === 'musi' ? 'none of the 108 Musi plants meets NGT norms — 0 of 108, entirely a data limit (see the Data tab).' : p._river === 'chambal' ? 'only 6 of 62 plants on the Chambal do — all six in Kota, on lab evidence (Oxizone Park 2 MLD, Balita 6 and 15 MLD, Kala Talab 15 MLD, Dhakadkeri 40 and 20 MLD).' : p._river === 'damodar' ? 'none of the 14 Damodar plants meets NGT norms — 0 of 14, entirely a data limit (see the Data tab).' : p._river === 'krishna' ? 'none of the 73 Krishna plants meets NGT norms — 0 of 73, entirely a data limit (see the Data tab).' : p._river === 'brahmaputra' ? 'none of the 43 Brahmaputra plants meets NGT norms — 0 of 43, entirely a data limit (see the Data tab).' : p._river === 'narmada' ? 'none of the 51 Narmada plants meets NGT norms — 0 of 51, entirely a data limit (see the Data tab).' : p._river === 'periyar' ? 'the only plant on the Periyar to do so — Elamkulam STP 5 MLD, Kochi.' : p._river === 'subarnarekha' ? 'none of the 14 Subarnarekha plants can be shown meeting NGT norms — 0 of 14, and none can be shown failing either: no per-plant effluent value is published, so compliance cannot be graded at all.' : p._river === 'mahanadi' ? 'none of the 40 Mahanadi plants can be shown meeting NGT norms — 0 of 40, and none can be shown failing either: no per-plant effluent value is published, so compliance cannot be graded at all.' : p._river === 'tapi' ? 'none of the 84 Tapi plants can be shown meeting NGT norms — 0 of 84, and none can be shown failing either: no per-plant effluent value is published, so compliance cannot be graded at all.' : p._river === 'betwa' ? 'none of the 24 Betwa plants can be shown meeting NGT norms — 0 of 24, and none can be shown failing either: no per-plant effluent value is published, so compliance cannot be graded at all.' : p._river === 'mahi' ? '9 of the 54 Mahi plants do — all nine are Vadodara plants, which drain to the Vishwamitri, not the Mahi, so no plant on the Mahi itself can be shown meeting NGT norms.' : p._river === 'son' ? 'none of the 49 Son plants meets NGT norms — 0 of 49, because no per-plant lab value is published for any of them (see the Data tab).' : p._river === 'gandak' ? 'none of the 4 Gandak plants meets NGT norms — 0 of 4, because no per-plant lab value is published for any of them (see the Data tab).' : p._river === 'kosi' ? 'none of the 3 Kosi plants meets NGT norms — 0 of 3, because no per-plant lab value is published for any of them (see the Data tab).' : p._river === 'pennar' ? 'none of the 21 Pennar plants has an NGT grade — 0 of 21 assessed, because no per-plant lab value is published for any of them (see the Data tab).' : p._river === 'vaigai' ? 'none of the 7 Vaigai plants meets NGT norms — 0 of 7, because no per-plant lab value is published for any of them (see the Data tab).' : p._river === 'ghaggar' ? 'none of the 146 Ghaggar plants meets NGT norms — 0 of 146, partly a data limit (see the Data tab).' : p._river === 'cooum' ? 'none of the 6 Cooum plants meets NGT norms — 0 of 6, partly a data limit (see the Data tab).' : p._river === 'adyar' ? 'none of the 6 Adyar plants meets NGT norms — 0 of 6, partly a data limit (see the Data tab).' : p._river === 'brahmani' ? 'none of the 3 Brahmani plants meets NGT norms — 0 of 3, partly a data limit (see the Data tab).' : p._river === 'bharathapuzha' ? 'none of the 3 Bharathapuzha plants meets NGT norms — 0 of 3, partly a data limit (see the Data tab).' : 'one of only 3 plants on the Godavari that do — Shirdi (16 MLD), Pathanpura (45 MLD) and Rehmat Nagar (25 MLD).')
    : p.ngt_compliant === false ? 'Fails NGT norms' + (p.noncompliance_reason ? ' — ' + esc(p.noncompliance_reason) : '.') + ' Treated sewage that is still too dirty to meet the standard.'
    : 'Never assessed against NGT norms — its outlet quality is not publicly graded.';
  html += takeaway(take);
  html += '<p>' + complianceBadge(p) + ' <span class="badge ' + (p.operational_status === 'operational' ? 'green' : 'grey') + '">' + esc(p.operational_status || 'status unknown') + '</span></p>';
  html += '<div class="kv">' +
    '<div class="cell"><div class="k">Capacity</div><div class="v">' + num(p.capacity_mld, 0) + ' <small>MLD</small></div></div>' +
    '<div class="cell"><div class="k">Actually treated</div><div class="v">' + num(p.utilised_mld, 0) + ' <small>MLD</small></div></div>' +
    '<div class="cell"><div class="k">Utilisation</div><div class="v">' + (util != null ? Math.round(util) + '<small>%</small>' : '—') + '</div></div>' +
    '<div class="cell"><div class="k">Meets MoEFCC 2017</div><div class="v" style="font-size:14px">' + (p.moefcc_compliant === true ? 'Yes' : p.moefcc_compliant === false ? 'No' : 'Not assessed') + '</div></div></div>';
  if (util != null) html += hbarRow('Utilisation', Math.min(util, 100), 100, util < 50 ? '#cf4444' : util < 75 ? '#dd6b20' : '#16a34a', Math.round(util) + '% of capacity',
    'Utilisation: ' + Math.round(util) + '% of ' + num(p.capacity_mld, 0) + ' MLD capacity — ' + num(p.utilised_mld, 0) + ' MLD actually treated');
  if (p.effluent_bod_mg_l != null || p.effluent_cod_mg_l != null) html += effluentBars(p);
  else if (p._river === 'ganga') html += '<p class="note-box">No effluent values published for this plant.</p>';
  else if (p._river === 'sabarmati') html += '<p class="note-box">No effluent values are published for Sabarmati plants — the one exception is Vasna 126 (outlet BOD 44.8 mg/l, World Bank ESIA). Compliance here is graded only from the March 2021 MPR flag.</p>';
  else if (p._river === 'cauvery') html += '<p class="note-box">No effluent values are published for any Cauvery plant — no per-plant outlet BOD is available, so NGT compliance cannot be shown for any of the 68 plants. This is a data limit, not a finding that plants fail. Compliance is graded only from the MPR &ldquo;Complied&rdquo; flag, which means the plant meets the consent standard (BOD 20 mg/l, MoEFCC 2017).</p>';
  else if (p._river === 'godavari') html += '<p class="note-box">No per-plant total nitrogen or faecal coliform value is published anywhere, and 124 of the 150 plants have no effluent value at all — so the 3-meets-NGT count is partly a data limit. NGT compliance here was graded from the effluent values in the Maharashtra MPR March 2026 annexure where published; those values were not carried into the plant rows, so no outlet-quality bars can be shown.</p>';
  else if (p._river === 'hindon') html += '<p class="note-box">No per-plant effluent values are published for any Hindon plant in the data files — except the 8 plants in the Oct 2026 joint CPCB–UPPCB inspection table (outlet BOD/COD/TSS/FC/TC in stps_NOTES.md). NGT compliance is graded from that inspection and the CPCB Dec 2023 status report; 0 plants can be shown meeting NGT norms, partly a data limit.</p>';
  else if (p._river === 'gomti') html += '<p class="note-box">No per-plant effluent values are carried in the plant rows — the JJM Nov 2026 effluent actuals (outlet BOD/COD/TSS/FC) are quoted in each plant&rsquo;s source line and tabulated in stps_NOTES.md. NGT compliance was graded per-parameter from those actuals; 0 plants can be shown meeting NGT norms, partly a data limit. The JJM portal&rsquo;s own &ldquo;Compliant&rdquo; flag reflects MoEFCC-style limits, not an NGT verdict.</p>';
  else if (p._river === 'musi') html += '<p class="note-box">No per-plant effluent values are published for any Musi plant — no outlet BOD/COD/TSS/FC exists in the plant rows, and no per-plant NGT/MoEFCC grading exists either, so 0 plants can be shown meeting NGT norms, entirely a data limit. The state&rsquo;s single Complied/Meeting flag is recorded per plant in stps_NOTES.md.</p>';
  else if (p._river === 'chambal') html += '<p class="note-box">No per-plant effluent values are published for any Chambal plant in the data files — except the 10 Kota/Jhalawar/Jhalrapatan plants graded from RSPCB lab sampling (outlet BOD/COD in stps_NOTES.md). NGT compliance is graded from that lab evidence only; 52 of 62 plants have never been graded, partly a data limit.</p>';
  else if (p._river === 'damodar') html += '<p class="note-box">No per-plant effluent values are published for any Damodar plant — no outlet BOD/COD/TSS/FC exists anywhere, so NGT compliance cannot be graded for any of the 14 plants. This is a data limit, not a finding that plants fail.</p>';
  else if (p._river === 'krishna') html += '<p class="note-box">No per-plant effluent values are published for any Krishna plant — no outlet BOD/COD/TSS/FC exists anywhere, so NGT compliance cannot be graded for any of the 73 plants. This is a data limit, not a finding that plants fail. The 23 MoEFCC &ldquo;meet&rdquo; grades rest on a single self-reported state-return flag.</p>';
  else if (p._river === 'brahmaputra') html += '<p class="note-box">No per-plant effluent values are published for any Brahmaputra plant — no outlet BOD/COD/TSS/FC exists anywhere, and the Nov 2025 MPR publishes no compliance statement at all for Assam STPs, so NGT compliance cannot be graded for any of the 43 plants. This is a data limit, not a finding that plants fail.</p>';
  else if (p._river === 'narmada') html += '<p class="note-box">No per-plant effluent values are published for any Narmada plant — no outlet BOD/COD/TSS/FC exists anywhere, so NGT compliance cannot be graded for any of the 51 plants. This is a data limit, not a finding that plants fail. The MPRs&rsquo; blanket &ldquo;compliant&rdquo; flags are single self-reported state-return flags with no lab evidence.</p>';
  else if (p._river === 'periyar') html += '<p class="note-box">No per-plant effluent values are carried in the plant rows — NGT/MoEFCC grades rest only on the published per-plant lab values in the cPeriyar mapping report (Oct–Dec 2024); 8 of the 11 plants have no grade at all.</p>';
  else if (p._river === 'subarnarekha') html += '<p class="note-box">No per-plant effluent values are published for any Subarnarekha plant — NGT and MoEFCC compliance cannot be graded at all; the MPR&rsquo;s self-reported &ldquo;40 complying / 0 non-complying&rdquo; statewide flag is recorded as an artefact in stps_NOTES.md, not a grade.</p>';
  else if (p._river === 'mahanadi') html += '<p class="note-box">No per-plant effluent values are published for any Mahanadi plant — NGT and MoEFCC compliance cannot be graded at all; the MPRs&rsquo; self-reported &ldquo;12/12 complying&rdquo; (Odisha) and &ldquo;25/25 Complied&rdquo; (Chhattisgarh) flags are recorded as artefacts in stps_NOTES.md, not grades.</p>';
  else if (p._river === 'tapi') html += '<p class="note-box">No per-plant effluent values are published for any Tapi plant — no inspection date anywhere; Surat&rsquo;s MPR &ldquo;Compliance&rdquo; flags are unverifiable and recorded as artefacts in stps_NOTES.md, not grades.</p>';
  else if (p._river === 'betwa') html += '<p class="note-box">No per-plant effluent values are published for any Betwa plant — Vidisha&rsquo;s MPR &ldquo;Compliant&rdquo; and Jhansi&rsquo;s &ldquo;Not-Achieving&rdquo; flags are recorded as artefacts in stps_NOTES.md, not grades.</p>';
  else if (p._river === 'mahi') html += '<p class="note-box">No per-plant effluent values are carried in the plant rows — NGT compliance was graded from the August 2026 GPCB lab tables (Dhadhar results table primary where the two tables conflict); 38 of the 54 plants have no lab data at all, so compliance cannot be graded for them. This is a data limit, not a finding that plants fail.</p>';
  else if (p._river === 'son') html += '<p class="note-box">No per-plant effluent values are published for any Son plant in the data files — no per-plant lab value exists anywhere, so NGT compliance cannot be graded for any of the 49 plants. This is a data limit, not a finding that plants fail.</p>';
  else if (p._river === 'gandak') html += '<p class="note-box">No per-plant effluent values are published for any Gandak plant in the data files — no per-plant lab value exists anywhere, so NGT compliance cannot be graded for any of the 4 plants. This is a data limit, not a finding that plants fail.</p>';
  else if (p._river === 'kosi') html += '<p class="note-box">No per-plant effluent values are published for any Kosi plant in the data files — no per-plant lab value or technology exists anywhere, so NGT compliance cannot be graded for any of the 3 plants. This is a data limit, not a finding that plants fail.</p>';
  else if (p._river === 'pennar') html += '<p class="note-box">No per-plant effluent values are published for any Pennar plant in the data files — no NGT grade is published for any of the 21 plants. Compliance is graded only from the MPR &ldquo;Complied&rdquo; flag, which means the plant meets the consent standard (MoEFCC 2017); 4 plants meet it. This is a data limit, not a finding that plants fail.</p>';
  else if (p._river === 'vaigai') html += '<p class="note-box">No per-plant effluent values are published for any Vaigai plant in the data files — no per-plant lab value exists anywhere, so NGT compliance cannot be graded for any of the 7 plants. This is a data limit, not a finding that plants fail.</p>';
  else if (p._river === 'ghaggar') html += '<p class="note-box">No per-plant effluent values are published for any Ghaggar plant — no outlet BOD, COD, TSS or faecal coliform value exists in the data files, so NGT compliance cannot be shown for any of the 146 plants. This is a data limit, not a finding that plants fail. Only one plant carries a published pass/fail grade at all (Hanumangarh railway-bridge 5 MLD, graded against the NGT-order standard in the Rajasthan MPR).</p>';
  else if (p._river === 'cooum') html += '<p class="note-box">No per-plant effluent values are published for any Cooum plant — no outlet BOD, COD, TSS or faecal coliform value exists in the data files, so NGT compliance cannot be shown for any of the 6 plants. This is a data limit, not a finding that plants fail. The MPR&rsquo;s &ldquo;Complied&rdquo; flag is general TNPCB status, not an NGT grade.</p>';
  else if (p._river === 'adyar') html += '<p class="note-box">No per-plant effluent values are published for any Adyar plant — no outlet BOD, COD, TSS or faecal coliform value exists in the data files, so NGT compliance cannot be shown for any of the 6 plants. This is a data limit, not a finding that plants fail. The MPR&rsquo;s &ldquo;Complied&rdquo; flag is general TNPCB status, not an NGT grade.</p>';
  else if (p._river === 'brahmani') html += '<p class="note-box">No per-plant effluent values are published for any Brahmani plant — no outlet BOD, COD, TSS or faecal coliform value exists in the data files, so NGT compliance cannot be shown for any of the 3 plants. This is a data limit, not a finding that plants fail. The Rourkela 40 MLD outlet readings (BOD 3.8, FC &lt;1.8) are lab values in the MPR drain table, not a per-plant grade.</p>';
  else if (p._river === 'bharathapuzha') html += '<p class="note-box">No per-plant effluent values are published for any Bharathapuzha plant — no outlet BOD, COD, TSS or faecal coliform value exists in the data files, so NGT compliance cannot be shown for any of the 3 plants. This is a data limit, not a finding that plants fail.</p>';

  if (p._river === 'ganga') {
    /* ---- Ganga accountability (stp_accountability.csv fields) ---- */
    const opFlag = p.operator_name ? '' : ' <span class="badge grey">operator undisclosed</span>';
    const unconfirmed = (p.data_flags && /state-pattern|HAM-scope|unconfirmed/i.test(p.data_flags)) || p.operator_type === 'state-pattern';
    html += '<h4>Who operates it</h4>';
    html += '<p>' + (p.operator_name ? '<b>' + esc(p.operator_name) + '</b>' : 'Not publicly disclosed') + opFlag +
      (unconfirmed ? ' <span class="badge amber">per-plant unconfirmed — state pattern</span>' : '') + '</p>';
    if (p.concessionaire) html += '<p style="font-size:13.5px">Concession: ' + esc(p.concessionaire) + (p.concession_years ? ' · ' + esc(p.concession_years) + '-year O&amp;M' : '') + '</p>';
    html += '<h4>What it cost &amp; what it costs to run</h4>';
    const cost = fmtCrore(p.sanctioned_cost_crore);
    html += '<div class="kv">' +
      '<div class="cell"><div class="k">Sanctioned build cost</div><div class="v" style="font-size:14px">' + (cost || 'Not publicly disclosed') + '</div></div>' +
      '<div class="cell"><div class="k">Annual running budget (O&amp;M)</div><div class="v" style="font-size:14px">' + (fmtCrore(p.annual_om_crore) || 'Not publicly disclosed') + '</div></div></div>';
    if (!p.annual_om_crore) html += '<p class="note-box">Only 27 of the 151 plants publish an annual O&amp;M figure — all of them in Uttar Pradesh. The other 124 do not disclose one.</p>';
    html += '<p style="font-size:13.5px"><b>Funds released vs utilised:</b> published for <b>0 of 151</b> plants. That non-disclosure is itself a finding — the money trail cannot be checked from public sources.</p>';
    if (p.contractor_name) html += '<p style="font-size:13.5px"><b>Contractor:</b> ' + esc(p.contractor_name) + (p.award_date ? ' · awarded ' + esc(p.award_date) : '') + '</p>';
    else html += '<p style="font-size:13.5px"><b>Contractor:</b> not published (only 5 of 151 plants name one).</p>';
    if (p.project_status) html += '<p style="font-size:13.5px"><b>Project status:</b> ' + esc(p.project_status) + (p.scheduled_completion ? ' · scheduled completion ' + esc(p.scheduled_completion) : '') + '</p>';
    html += '<h4>Who built it · who runs it now</h4>';
    const built = p.build_year ? (p.build_basis === 'sanctioned' ? 'sanctioned ' : '') + p.build_year : 'year not published';
    html += '<p style="font-size:14px"><b>Built under:</b> ' + esc(p.built_party_state || 'party not established') + ', ' + esc(built) +
      (p.built_party_centre ? ' · Centre: ' + esc(p.built_party_centre) : '') + '<br><b>Managed now:</b> ' + esc(p.operator_name || 'operator undisclosed') + ' under ' + esc(p.managed_party_state || 'party not established') + ' (2026)</p>';
    html += actionBox(
      p.ngt_compliant === false ? 'Bring the outlet within NGT norms — fix the failing parameter (' + esc(p.noncompliance_reason || 'see effluent readings') + ') — and publish the plant\u2019s O&M spending.'
        : p.ngt_compliant === true ? 'Keep it compliant, and publish its O&M spending so the good performance can be checked.'
        : 'Assess this plant against NGT norms and publish its outlet readings.',
      (p.operator_name || 'Plant operator') + ' · ' + (R.stateAgency[p.state] || STATE_AGENCY_DEFAULT) + ' · State Pollution Control Board enforces outlet norms set by CPCB');
    html += srcLine(p.cpcb_source || 'CPCB National Inventory of STPs, Mar 2021 + NGRBA state reports', p.as_of);
  } else {
    /* ---- Yamuna budget (stp_budgets.csv; NO party attribution exists) ---- */
    const b = state.stpBudgetById[p.id] || {};
    const cost = fmtCrore(b.sanctioned_cost_crore);
    html += '<h4>Budget &amp; contract</h4>';
    html += '<p style="font-size:14px"><b>Sanctioned build cost:</b> ' + (cost || 'Not publicly disclosed') + '</p>';
    if (b.contractor_name) html += '<p style="font-size:13.5px"><b>Contractor:</b> ' + esc(b.contractor_name) + '</p>';
    else html += '<p style="font-size:13.5px"><b>Contractor:</b> not published.</p>';
    html += '<p style="font-size:13.5px"><b>Funds released vs utilised:</b> ' + (b.funds_released_crore || b.funds_utilised_crore ? 'released ' + fmtCrore(b.funds_released_crore) + ' · utilised ' + fmtCrore(b.funds_utilised_crore) : 'not published per plant') + '</p>';
    html += '<p class="note-box">' + (p._river === 'sabarmati'
      ? 'None of the 24 Sabarmati plants discloses any budget figure — no sanctioned cost, funds released/utilised, contractor or award date is published for any of them. No party attribution (who built it / who manages it now) has been compiled for Sabarmati plants either — those lines are shown only for Ganga plants, never guessed.'
      : p._river === 'cauvery'
      ? 'None of the 68 Cauvery plants discloses any budget figure — no sanctioned cost, funds released/utilised, contractor or award date is published for any of them. No party attribution (who built it / who manages it now) has been compiled for Cauvery plants either — those lines are shown only for Ganga plants, never guessed.'
      : p._river === 'godavari'
      ? 'Only 6 of the 150 Godavari plants disclose a budget figure (₹516.26 crore across the six); 13 partially, 131 not at all. Funds released vs utilised are disclosed for 0 of 150 plants, and no annual O&amp;M figure is published anywhere. No party attribution (who built it / who manages it now) has been compiled for Godavari plants either — those lines are shown only for Ganga plants, never guessed.'
      : p._river === 'hindon'
      ? 'Only 6 of the 35 Hindon plants disclose any budget figure (₹1,119.33 crore sanctioned across the six under-construction NMCG projects); funds released vs utilised are disclosed for 0 of 35 plants, and no annual O&amp;M figure is published anywhere. No party attribution (who built it / who manages it now) has been compiled for Hindon plants either — those lines are shown only for Ganga plants, never guessed.'
      : p._river === 'gomti'
      ? 'Only 8 of the 21 Gomti plants disclose any budget figure (₹1,132.86 crore sanctioned across the five projects that publish a cost); funds released are disclosed for 0 of 21 plants, and no annual O&amp;M figure is published anywhere. No party attribution (who built it / who manages it now) has been compiled for Gomti plants either — those lines are shown only for Ganga plants, never guessed.'
      : p._river === 'musi'
      ? 'Only 3 of the 108 Musi plants disclose any budget figure (₹278.33 crore sanctioned across the three — Peddacheruvu ₹74.81 crore, Miryalaguda Ramnagar ₹85.52 crore, Suryapet Nalla Cheruvu ₹118.00 crore); funds released are disclosed for 0 of 108 plants, and no annual O&amp;M figure is published anywhere. No party attribution (who built it / who manages it now) has been compiled for Musi plants either — those lines are shown only for Ganga plants, never guessed.'
      : p._river === 'chambal'
      ? 'None of the 62 Chambal plants discloses any budget figure — no sanctioned cost, funds released/utilised, contractor or award date is published for any of them. No party attribution (who built it / who manages it now) has been compiled for Chambal plants either — those lines are shown only for Ganga plants, never guessed.'
      : p._river === 'damodar'
      ? 'None of the 14 Damodar plants discloses any budget figure — no sanctioned cost, funds released/utilised, contractor or award date is published for any of them. No party attribution (who built it / who manages it now) has been compiled for Damodar plants either — those lines are shown only for Ganga plants, never guessed.'
      : p._river === 'krishna'
      ? 'Only 1 of the 73 Krishna plants discloses any budget figure (₹14.89 crore sanctioned for the Vijayawada Jakkampudi APTIDCO I–IV project, 3.3 MLD, AMRUT list, Project Completed); funds released are disclosed for 0 of 73 plants, and no annual O&amp;M figure is published anywhere. No party attribution (who built it / who manages it now) has been compiled for Krishna plants either — those lines are shown only for Ganga plants, never guessed.'
      : p._river === 'brahmaputra'
      ? 'None of the 43 Brahmaputra plants discloses any budget figure — no sanctioned cost, funds released/utilised, contractor or award date is published for any of them. No party attribution (who built it / who manages it now) has been compiled for Brahmaputra plants either — those lines are shown only for Ganga plants, never guessed.'
      : p._river === 'narmada'
      ? 'None of the 51 Narmada plants discloses any budget figure — no sanctioned cost, funds released/utilised, contractor or award date is published for any of them. No party attribution (who built it / who manages it now) has been compiled for Narmada plants either — those lines are shown only for Ganga plants, never guessed.'
      : p._river === 'periyar'
      ? 'Only 1 of the 11 Periyar plants discloses any budget figure (₹193.32 crore for the Elamkulam AMRUT 2.0 scheme — STP + network + allied works, not the STP alone); funds released vs utilised are disclosed for 0 of 11 plants, and no annual O&amp;M figure is published anywhere. No party attribution (who built it / who manages it now) has been compiled for Periyar plants either — those lines are shown only for Ganga plants, never guessed.'
      : p._river === 'subarnarekha'
      ? 'Only 1 of the 14 Subarnarekha plants discloses any budget figure (₹255.15 crore for the whole Adityapur Sewerage Scheme — STPs + network, 2020 vintage, not the STPs alone); funds released vs utilised are disclosed for 0 of 14 plants, and no annual O&amp;M figure is published anywhere. No party attribution (who built it / who manages it now) has been compiled for Subarnarekha plants either — those lines are shown only for Ganga plants, never guessed.'
      : p._river === 'mahanadi'
      ? 'Only 3 of the 40 Mahanadi plants disclose any budget figure (₹688.29 crore sanctioned across the three — all whole-scheme totals, STP + network); funds released vs utilised are disclosed for 0 of 40 plants, and no annual O&amp;M figure is published anywhere. No party attribution (who built it / who manages it now) has been compiled for Mahanadi plants either — those lines are shown only for Ganga plants, never guessed.'
      : p._river === 'tapi'
      ? 'Only 3 of the 84 Tapi plants disclose a budget figure (₹335.35 crore across the three — two AMRUT scheme totals and one SMC tender estimate, not STP-alone costs); funds released vs utilised are disclosed for 0 of 84 plants, and no annual O&amp;M figure is published anywhere. One more plant names a contractor (Surjit Construction, Chopda) with no cost attached. No party attribution (who built it / who manages it now) has been compiled for Tapi plants either — those lines are shown only for Ganga plants, never guessed.'
      : p._river === 'betwa'
      ? 'Only 1 of the 24 Betwa plants discloses any budget figure (₹22.00 crore for the whole-town Vidisha AMRUT sewerage scheme, not the STP alone); funds released vs utilised are disclosed for 0 of 24 plants, and no annual O&amp;M figure is published anywhere. No party attribution (who built it / who manages it now) has been compiled for Betwa plants either — those lines are shown only for Ganga plants, never guessed.'
      : p._river === 'mahi'
      ? 'Only 3 of the 54 Mahi plants disclose any budget figure (₹242.31 crore sanctioned across the three, all AMRUT-portal whole-scheme figures); funds released vs utilised are disclosed for 0 of 54 plants, and no annual O&amp;M figure is published anywhere. No party attribution (who built it / who manages it now) has been compiled for Mahi plants either — those lines are shown only for Ganga plants, never guessed.'
      : p._river === 'son'
      ? 'Only 5 of the 49 Son plants disclose any budget figure (₹304.29 crore sanctioned across the five); funds released are disclosed for 0 of 49 plants and funds utilised for 2 (₹50.94 crore across Dehri-on-Sone and Maner), and no annual O&amp;M figure is published anywhere. No party attribution (who built it / who manages it now) has been compiled for Son plants either — those lines are shown only for Ganga plants, never guessed.'
      : p._river === 'gandak'
      ? 'Only 1 of the 4 Gandak plants discloses any budget figure (Hajipur, ₹305.19 crore sanctioned; funds utilised ₹312.54 crore as published — above the sanctioned figure — and contractor Toshiba Water Solutions Pvt. Ltd. (JV)); funds released are disclosed for 0 of 4 plants, and no annual O&amp;M figure is published anywhere. No party attribution (who built it / who manages it now) has been compiled for Gandak plants either — those lines are shown only for Ganga plants, never guessed.'
      : p._river === 'kosi'
      ? 'Only 1 of the 3 Kosi plants discloses any budget figure (Supaul, ₹57.09 crore sanctioned; funds utilised ₹0.00 crore as published, contractor M/s SG Construction &amp; M/s SN Invirotech Pvt. Ltd. (JV)); funds released are disclosed for 0 of 3 plants, and no annual O&amp;M figure is published anywhere. No party attribution (who built it / who manages it now) has been compiled for Kosi plants either — those lines are shown only for Ganga plants, never guessed.'
      : p._river === 'pennar'
      ? 'None of the 21 Pennar plants discloses a per-plant budget figure — 6 rows are partially disclosed (joint figures only: ₹13.86 crore Nellore APTIDCO trio, ₹8.04 crore Kadapa APTIDCO pair, and a ₹36.50 crore contract bid for Kadapa Nanepally 20 MLD); funds released vs utilised are disclosed for 0 of 21 plants, and no annual O&amp;M figure is published anywhere. No party attribution (who built it / who manages it now) has been compiled for Pennar plants either — those lines are shown only for Ganga plants, never guessed.'
      : p._river === 'vaigai'
      ? 'None of the 7 Vaigai plants discloses any budget figure — no sanctioned cost, funds released/utilised, contractor or award date is published for any of them. No annual O&amp;M figure is published anywhere either (the ₹917 crore PPR is river-level, not plant-level). No party attribution (who built it / who manages it now) has been compiled for Vaigai plants either — those lines are shown only for Ganga plants, never guessed.'
      : p._river === 'ghaggar'
      ? 'None of the 146 Ghaggar plants discloses any budget figure — no sanctioned cost, funds released/utilised, contractor or award date is published for any of them. No party attribution (who built it / who manages it now) has been compiled for Ghaggar plants either — those lines are shown only for Ganga plants, never guessed.'
      : p._river === 'cooum'
      ? 'None of the 6 Cooum plants discloses any budget figure — no sanctioned cost, funds released/utilised, contractor or award date is published for any of them. The CRRT ₹735.08 crore admin sanction is scheme-level, never a per-plant cost. No party attribution (who built it / who manages it now) has been compiled for Cooum plants either — those lines are shown only for Ganga plants, never guessed.'
      : p._river === 'adyar'
      ? 'None of the 6 Adyar plants discloses any budget figure — no sanctioned cost, funds released/utilised, contractor or award date is published for any of them. Scheme-level money (CRRT Adyar restoration ₹744.60 crore admin sanction; ₹2,371 crore principal approval for Cooum + Adyar + Buckingham Canal) is never a per-plant cost. No party attribution (who built it / who manages it now) has been compiled for Adyar plants either — those lines are shown only for Ganga plants, never guessed.'
      : p._river === 'brahmani'
      ? 'Only 1 of the 3 Brahmani plants discloses any budget figure — the SAIL Rourkela township STP, at ~₹96 crore reported project cost (Newsmantra / Ministry of Steel), not a government sanction figure; a ₹96.63 crore alternate (ProjectX India) is recorded, not re-verified. Funds released vs utilised are disclosed for 0 of 3 plants, and no annual O&amp;M figure is published anywhere. No party attribution (who built it / who manages it now) has been compiled for Brahmani plants either — those lines are shown only for Ganga plants, never guessed.'
      : p._river === 'bharathapuzha'
      ? 'None of the 3 Bharathapuzha plants discloses any budget figure — no sanctioned cost, funds released/utilised or works contractor is published for any of them. IMPACT Kerala Ltd is named only as the implementing agency for the Ottappalam plant, not as a works contractor. No party attribution (who built it / who manages it now) has been compiled for Bharathapuzha plants either — those lines are shown only for Ganga plants, never guessed.'
      : 'Only 4 of the 100 Yamuna plants fully disclose their budget, 36 partially, 60 not at all. No party attribution (who built it / who manages it now) has been compiled for Yamuna plants — those lines are shown only for Ganga plants, never guessed.') + '</p>';
    html += actionBox(
      p.ngt_compliant === false ? 'Bring the outlet within NGT norms and publish the plant\u2019s budget and O&M spending.'
        : 'Keep it compliant, and publish its budget and O&M spending so the performance can be checked.',
      'Plant operator under ' + (p.state === 'Delhi' ? 'Delhi Jal Board' : R.stateAgency[p.state] || STATE_AGENCY_DEFAULT) + ' · State Pollution Control Board enforces outlet norms set by CPCB');
    html += srcLine(p.source, p.as_of);
  }
  html += stpLocationLine(p);
  openPanel(html);
}
function showWq(p) {
  const bod = +p.bod_latest, doV = +p.do_latest;
  const over = !isNaN(bod) && bod > 3;
  let html = typeChip('Water-quality monitoring station', 'Where river water is sampled and tested.', '#2f7ea8', chipIcon(wqIcon(p).options.html, 17)) + '<h2>' + esc(p.station) + '</h2><p class="sub">' + esc(p.state) + ' · water-quality station · ' + esc(p.source || 'Ganga Knowledge Portal') + '</p>';
  html += takeaway(isNaN(bod) ? 'No recent BOD reading published for this station.'
    : over ? 'Latest BOD ' + num(bod) + ' mg/l — ' + Math.round(bod / 3 * 10) / 10 + '× the 3 mg/l bathing standard. This stretch is not safe for bathing.'
    : 'Latest BOD ' + num(bod) + ' mg/l — within the 3 mg/l bathing standard.');
  html += '<div class="kv">' +
    '<div class="cell"><div class="k">BOD — latest (' + esc(p.bod_latest_year || '') + ')</div><div class="v">' + num(bod) + ' <small>mg/l</small></div></div>' +
    '<div class="cell"><div class="k">DO — latest (' + esc(p.do_latest_year || '') + ')</div><div class="v">' + num(doV) + ' <small>mg/l</small></div></div>' +
    '<div class="cell"><div class="k">pH — latest</div><div class="v">' + num(p.ph_latest) + '</div></div>' +
    '<div class="cell"><div class="k">Faecal coliform — latest</div><div class="v" style="font-size:14px">' + num(p.fc_latest, 0) + ' <small>MPN/100 ml</small></div></div></div>';
  {
    const cls = wqPriorityClass(bod);
    const clsRange = { I: 'over 30 mg/l', II: '20–30 mg/l', III: '10–20 mg/l', IV: '6–10 mg/l', V: '3–6 mg/l' }[cls];
    const clsText = isNaN(bod) ? '—'
      : cls === 'clean' ? 'Not a polluted stretch — BOD within the 3 mg/l standard'
      : 'Priority ' + cls + ' — BOD ' + clsRange + ' (CPCB, Polluted River Stretches 2022)';
    const timesText = isNaN(bod) ? '—' : over ? (Math.round(bod / 3 * 10) / 10 + '×') : 'within the limit';
    html += '<div class="kv">' +
      '<div class="cell"><div class="k">CPCB priority class</div><div class="v" style="font-size:14px">' + esc(clsText) + '</div></div>' +
      '<div class="cell"><div class="k">Times over the 3 mg/l limit</div><div class="v">' + esc(timesText) + '</div></div></div>';
  }
  if (!isNaN(bod)) html += '<div class="chart-title">BOD vs the 3 mg/l bathing standard</div>' + hbarRow('BOD', Math.min(bod, 12), 12, over ? '#cf4444' : '#16a34a', num(bod) + ' mg/l',
    'BOD ' + num(bod) + ' mg/l vs the 3 mg/l bathing standard — ' + (over ? Math.round(bod / 3 * 10) / 10 + '× the limit' : 'within the limit'));
  if (!isNaN(doV)) html += hbarRow('DO (fish need ≥ 5)', Math.min(doV, 10), 10, doV < 5 ? '#cf4444' : '#16a34a', num(doV) + ' mg/l',
    'Dissolved oxygen ' + num(doV) + ' mg/l — fish need 5 mg/l or more, ' + (doV < 5 ? 'this stretch is below it' : 'this stretch is above it'));
  if (p.bod_earliest != null && p.bod_latest != null) {
    html += '<div class="chart-title">Change since ' + esc(p.bod_earliest_year) + '</div>' +
      hbarRow('Then (' + p.bod_earliest_year + ')', +p.bod_earliest, Math.max(+p.bod_earliest, +p.bod_latest, 3), '#94a3b8', num(p.bod_earliest) + ' mg/l',
        'BOD in ' + p.bod_earliest_year + ': ' + num(p.bod_earliest) + ' mg/l') +
      hbarRow('Now (' + p.bod_latest_year + ')', +p.bod_latest, Math.max(+p.bod_earliest, +p.bod_latest, 3), over ? '#cf4444' : '#16a34a', num(p.bod_latest) + ' mg/l',
        'BOD in ' + p.bod_latest_year + ': ' + num(p.bod_latest) + ' mg/l — ' + esc(p.bod_trend || '')) +
      '<p class="chart-sub">Trend: <b>' + esc(p.bod_trend || '—') + '</b> (' + (p.bod_change_pct != null ? (+p.bod_change_pct > 0 ? '+' : '') + p.bod_change_pct + '%' : 'change not computed') + ')</p>';
  }
  {
    const years = p._river === 'yamuna' ? [2021, 2022, 2023, 2024, 2025] : p._river === 'sabarmati' ? [2018, 2020, 2023] : p._river === 'cauvery' ? [2009, 2022, 2023, 2025] : p._river === 'godavari' ? [2021, 2025] : p._river === 'hindon' ? [2022, 2023, 2024] : p._river === 'gomti' ? [2021, 2022, 2023, 2024, 2025] : p._river === 'musi' ? [2017, 2018, 2019, 2020, 2021] : p._river === 'chambal' ? [2020, 2021] : p._river === 'damodar' ? [] : p._river === 'krishna' ? [2023, 2024, 2025] : p._river === 'brahmaputra' ? [2016, 2017, 2018, 2019, 2024] : p._river === 'narmada' ? [2014, 2021, 2022, 2023, 2024, 2025] : p._river === 'periyar' ? [2024] : p._river === 'subarnarekha' ? [2024] : p._river === 'mahanadi' ? [2024] : p._river === 'tapi' ? [2024] : p._river === 'betwa' ? [2024] : p._river === 'mahi' ? [2024] : p._river === 'son' ? [2024] : p._river === 'gandak' ? [2024] : p._river === 'kosi' ? [2024] : p._river === 'pennar' ? [2014, 2024] : p._river === 'vaigai' ? [] : p._river === 'ghaggar' ? [2024] : p._river === 'cooum' ? [2024] : p._river === 'adyar' ? [2024] : p._river === 'brahmani' ? [2024] : p._river === 'bharathapuzha' ? [2024] : [2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];
    const vals = years.map((y) => { const v = +p['bod_' + y]; return isNaN(v) ? null : v; });
    if (vals.some((v) => v != null)) {
      html += '<div class="chart-title">BOD by year, ' + years[0] + '–' + years[years.length - 1] + '</div>' + sparkline(vals, '#cf4444', years) +
        '<p class="chart-sub">' + years.map((y, i) => y + ': ' + (vals[i] == null ? '—' : num(vals[i]))).join(' · ') + ' mg/l.' +
        (p._river === 'yamuna' ? ' No usable 2014–2020 series exists publicly.' : p._river === 'sabarmati' ? ' Three non-comparable snapshots: 2018 stretch maxima, 2020 lockdown-month samples, 2023 yearly averages — no continuous series.' : p._river === 'cauvery' ? ' Four non-comparable snapshots: 2009 CPCB values (Tamil Nadu stations only — shown in the &ldquo;Change since&rdquo; comparison; no per-year column exists for 2009), 2022 and 2023 KSPCB March samples, 2025 MPR single-month samples — no continuous series.' : p._river === 'godavari' ? ' Two non-comparable snapshots: 2021 values are CPCB 2019–21 stretch maxima plus Telangana June–July 2021 monthly samples; 2025 values are Andhra Pradesh January 2025 single-month samples — no continuous series.' : p._river === 'hindon' ? ' Snapshots, not a series — 2022 UPPCB annual averages, 2022–23 CPCB snapshot maxima, one 2024 reading. No continuous series exists publicly.' : p._river === 'gomti' ? ' Snapshots, not a series — 2021 full-year averages, single winter months (Oct 2021, Nov 2022, Dec 2023, Dec 2024), a Sep 2023–Aug 2024 mean, one Sep 2024 inspection day and single research samples. No continuous series exists publicly.' : p._river === 'musi' ? ' Snapshots, not a series — 2017–2020 TSPCB annual values (the report never states mean vs max), November 2021 single-month grabs. No continuous series exists publicly.' : p._river === 'chambal' ? ' Snapshots, not a series — CPCB 2022 station maxima, single-day April 2020 &amp; 2021 samples, one 2009 maximum. No continuous series exists publicly.' : p._river === 'damodar' ? ' No per-year values exist — 2010 values are CPCB annual maxima and the 2022 figures are 2019 &amp; 2021 window maxima, not method-comparable, so no per-year chart can be drawn.' : p._river === 'krishna' ? ' Snapshots, not a series — 2023 KSPCB single-month samples, 2024 NWMP annual means, 2025 TGPCB 12-month means and APPCB January single-month samples. No continuous series exists publicly.' : p._river === 'brahmaputra' ? ' Six stations have a genuine multi-year series — 2016–2019 annual means plus the 2024 NWMP annual mean; the other 10 stations are snapshots only. No trend is computed — the 2024 table&rsquo;s ~2 mg/l floor against frequent 0.4–1.5 mg/l values in 2016–2019 would make a single trend label misleading.' : p._river === 'narmada' ? ' Snapshots, not a series — CPCB 2014 annual means and NWMP 2024 annual means, ten years apart, plus the three Gujarat stations&rsquo; monthly series (Jun 2021–Jan 2026). No continuous series exists publicly.' : p._river === 'periyar' ? ' Snapshots, not a series — 2024 annual means only (NWMP 2024); no annual values for 2021–2023 for any station, and no 2014 snapshot. No continuous series exists publicly.' : p._river === 'subarnarekha' ? ' Snapshots, not a series — 2024 annual means only (NWMP 2024); no annual values for 2021–2023 for any station, and no 2014 snapshot. A 2012 snapshot is in wq_NOTES.md only. No continuous series exists publicly.' : p._river === 'mahanadi' ? ' Snapshots, not a series — 2024 annual means/medians/minima only (NWMP 2024); no annual values for any other year. No continuous series exists publicly.' : p._river === 'tapi' ? ' Snapshots, not a series — 2024 annual means/medians/minima only (CPCB NWMP 2024); no annual values for any other year. A 2013 vs 2024 comparison is in wq_NOTES.md only, not a trend. No continuous series exists publicly.' : p._river === 'betwa' ? ' Snapshots, not a series — 2024 annual means/medians/minima only (CPCB NWMP 2024); no annual values for any other year. NWMP 2023 was not retrievable. No continuous series exists publicly.' : p._river === 'mahi' ? ' 2024 snapshots only — NWMP 2024 annual means/medians; Gujarat BOD is unreadable below the 1.0 mg/l reporting floor at 11 of 12 stations, and J-Point (MHI-18) carries effluent figures only, in its source string. The Sevalia GPCB monthly series (Jun 2021–Nov 2025) is in the source string, not in per-year cells. No continuous series exists publicly.' : p._river === 'son' ? ' 2024 snapshots only — NWMP 2024 annual means/medians at all 22 stations; no multi-year series exists. NWMP 2023 was not retrievable. No continuous series exists publicly.' : p._river === 'gandak' ? ' 2024 snapshots only — NWMP 2024 annual means/medians at all 5 stations (n=11–12); no multi-year series exists. NWMP 2023 was not retrievable. No continuous series exists publicly.' : p._river === 'kosi' ? ' 2024 snapshots only — NWMP 2024 annual means/medians at all 3 stations (n=11–12); no multi-year series exists. NWMP 2023 was not retrievable. No continuous series exists publicly.' : p._river === 'pennar' ? ' A sparse series, not a continuous one — 2014 CPCB ENVIS annual means and 2024 NWMP annual means; the 2012/2013 ENVIS means are in the source strings only (no per-year columns exist for them), and NWMP 2023 was not retrievable, so the series jumps 2014 to 2024.' : p._river === 'vaigai' ? ' No water-quality stations are mapped for the Vaigai — the TN MPR Aug 2026 lists 2 monitoring locations, both &ldquo;No Flow&rdquo;. The only figures are IJRSR single-month snapshots (Aug 2015 vs Aug 2025), not a series.' : p._river === 'ghaggar' ? ' Snapshots, not a series — 2024 annual means, medians and minima for all 28 stations, plus 2013 annual means for 15 matched stations as a 2013→2024 two-point comparison. No continuous series exists publicly.' : p._river === 'cooum' ? ' Snapshots, not a series — 2024 annual means, medians and minima only. The PRS maxima (345 in 2019+2021, 180 in 2022–23, 54 in 2024) are maxima at three different worst stations, not a series. No continuous series exists publicly.' : p._river === 'adyar' ? ' Snapshots, not a series — 2024 annual means, medians and minima only. The PRS maxima (40 in 2019+2021, 62 in 2022–23, 52 in 2024) are maxima at different stations, not a series. The 2023 annual-mean series was not pulled. No continuous series exists publicly.' : p._river === 'brahmani' ? ' Snapshots, not a series — 2024 annual means, medians and minima only, for 20 main-stem and 23 tributary stations. No station has a genuine multi-year series; the only history is the stretch-level annual-max series in the Odisha MPR. No continuous series exists publicly.' : p._river === 'bharathapuzha' ? ' Snapshots, not a series — 2024 annual means, medians and minima only, for 2 stations. No station has a genuine multi-year series; the only history is the PRS stretch-level maxima (2018 / 2022–23 / 2024). No continuous series exists publicly.' : '') + ' Hover a dot for that year&rsquo;s reading.</p>';
    }
  }
  html += explainerBOD();
  html += '<p class="note-box"><b>DO</b> — Dissolved Oxygen: the oxygen fish breathe. Below about 5 mg/l, fish struggle. Bathing standard: 5 mg/l or more.</p>';
  html += srcLine(p.source, p.as_of);
  openPanel(html);
}
function showCourse(p) {
  const R = RIVERS[p._river];
  let html = typeChip('Drain course', 'The path this drain takes to the river.', '#b45309', chipIcon(pipeIcon(p, R.maxDrainLoad).options.html, 17)) + '<h2>' + esc(p.drain_name) + '</h2><p class="sub">' + esc(p.town) + ' · ' + esc(p.state) + ' · drain course to the river</p>';
  html += takeaway('This drain runs ' + num(p.course_length_km) + ' km to the river, adding ' + num(p.bod_load_tpd) + ' tonnes of BOD a day — ' + (p.tapped_status === 'Tapped' ? 'intercepted' : 'untapped') + '.');
  html += '<div class="kv">' +
    '<div class="cell"><div class="k">Length</div><div class="v">' + num(p.course_length_km) + ' <small>km</small></div></div>' +
    '<div class="cell"><div class="k">Flow</div><div class="v">' + num(p.flow_mld) + ' <small>MLD</small></div></div>' +
    '<div class="cell"><div class="k">BOD load</div><div class="v">' + num(p.bod_load_tpd) + ' <small>t/day</small></div></div>' +
    '<div class="cell"><div class="k">Status</div><div class="v" style="font-size:14px">' + esc(p.tapped_status || '') + '</div></div></div>';
  if (p.course_status && /approx/i.test(p.course_status)) html += '<p class="flag">Course line is approximate — drawn from the published description, not a surveyed channel.</p>';
  html += actionBox('Intercept and tap this drain along its course, and treat the flow before it reaches the river.',
    p.town + ' municipal body + State Pollution Control Board');
  html += srcLine(p.source, p.as_of);
  openPanel(html);
}
function showIndustry(p) {
  let html = typeChip('Industry', 'Industrial unit in the river catchment.', '#475569', industryIcon(p).options.html.replace('margin:3px', 'margin:0')) + '<h2>' + esc(p.name) + '</h2><p class="sub">' + esc(p.industry_type || '') + ' · ' + esc(p.town) + ' · ' + esc(p.state) + '</p>';
  html += takeaway('Industry on the ' + esc(p.drain_name || 'river') + ' catchment. ' + (p.effluent_mld ? 'Consented/design effluent: ' + num(p.effluent_mld) + ' MLD.' : 'No effluent figure published for this unit.'));
  if (p.effluent_mld) html += '<div class="kv"><div class="cell"><div class="k">Effluent (consented/design)</div><div class="v">' + num(p.effluent_mld) + ' <small>MLD</small></div></div>' +
    '<div class="cell"><div class="k">Linked drain</div><div class="v" style="font-size:13px">' + esc(p.drain_name || 'catchment only') + '</div></div></div>';
  html += '<p class="flag">Position approximate — town/locality level. No plant-gate coordinate is published. Effluent figures are consented limits or design figures, never measurements, and are never added to a drain&rsquo;s load.</p>';
  html += actionBox('Enforce zero liquid discharge / treated-effluent standards at this unit and publish its monitoring results.',
    'State Pollution Control Board + CPCB (grossly polluting industries programme)');
  html += srcLine(p.source_name || p.source || 'CPCB grossly polluting industries lists / state board consent lists', p.as_of);
  openPanel(html);
}

/* ============================== town flyout ============================== */
function showTown(p) {
  const river = p._river;
  const t = townStats(river, p.town);
  const anchor = river === 'ganga' && ANCHOR_TOWNS.includes(p.town);
  const rr = anchor && state.religionRuling ? state.religionRuling[p.town] : null;
  let html = typeChip('Town', 'Town on the river corridor.', '#2563eb', chipIcon(townIcon(p).options.html, 17)) + '<h2>' + esc(p.town) + '</h2><p class="sub">' + esc(p.state) + ' · Census 2011 town · ' + esc(p.population_basis || '') + '</p>';
  if (state.userLoc) {
    const feat = state.data[river].people.features.find((f) => f.properties.town === p.town);
    if (feat && feat.geometry) {
      const d = haversineKm(state.userLoc.lat, state.userLoc.lng, feat.geometry.coordinates[1], feat.geometry.coordinates[0]);
      html += '<p class="you-are">You are about ' + Math.round(d) + ' km from ' + esc(p.town) + '.</p>';
    }
  }
  html += '<div class="folder-tabs" role="tablist">' +
    '<button class="folder-tab active" data-ftab="treat" type="button">Treatment &amp; MLD</button>' +
    '<button class="folder-tab" data-ftab="earn" type="button">Earnings</button>' +
    '<button class="folder-tab" data-ftab="people" type="button">People</button>' +
    '<button class="folder-tab" data-ftab="rules" type="button">Who rules</button></div>';
  html += '<div class="folder-body" id="folderBody"></div>';
  openPanel(html);
  const body = $('#folderBody');
  function renderTab(which) {
    document.querySelectorAll('.folder-tab').forEach((b) => b.classList.toggle('active', b.getAttribute('data-ftab') === which));
    if (which === 'treat') body.innerHTML = townTabTreat(p, t, river);
    else if (which === 'earn') body.innerHTML = townTabEarn(p, anchor, river);
    else if (which === 'people') body.innerHTML = townTabPeople(p, anchor, rr);
    else body.innerHTML = townTabRules(p, anchor, rr);
  }
  document.querySelectorAll('.folder-tab').forEach((b) => b.addEventListener('click', () => renderTab(b.getAttribute('data-ftab'))));
  renderTab('treat');
}
function townTabTreat(p, t, river) {
  const shortfall = Math.max(0, t.untapped - t.capacity);
  const shortfallPct = (t.untapped + t.capacity) > 0 ? Math.round((shortfall / (t.untapped + t.capacity)) * 100) : 0;
  let h = '<div class="kv">' +
    '<div class="cell"><div class="k">Drains listed (CPCB 2023)</div><div class="v">' + t.drains + '</div></div>' +
    '<div class="cell"><div class="k">Untapped flow</div><div class="v">' + num(t.untapped) + ' <small>MLD</small></div></div>' +
    '<div class="cell"><div class="k">Treatment plants</div><div class="v">' + t.stps + ' <small>· ' + num(t.capacity, 0) + ' MLD capacity</small></div></div>' +
    '<div class="cell"><div class="k">Plants meeting NGT norms</div><div class="v">' + t.compliant + ' <small>of ' + t.assessed + ' assessed</small></div></div></div>';
  h += '<div class="chart-title">Untapped flow vs treatment capacity</div>';
  h += hbarRow('Untapped drains', t.untapped, Math.max(t.untapped, t.capacity, 1), '#cf4444', num(t.untapped) + ' MLD',
    'Untapped drains carry ' + num(t.untapped) + ' MLD straight into the river — no treatment at all');
  h += hbarRow('Treatment capacity', t.capacity, Math.max(t.untapped, t.capacity, 1), '#2563eb', num(t.capacity, 0) + ' MLD',
    'Treatment capacity: ' + num(t.capacity, 0) + ' MLD across ' + t.stps + ' plant' + (t.stps === 1 ? '' : 's'));
  h += '<div class="big-pct">' + shortfallPct + '%</div><div class="big-pct-label">shortfall — the share of the town&rsquo;s sewage flow with no treatment capacity behind it</div>';
  h += '<div class="chart-title"><span class="h-ico">' + clusterShapeSVG('tank', '#7c53d6', 16) + '</span>Plants vs NGT norms — one dot per plant</div><div class="dot-row">' +
    Array.from({ length: t.stps }, (_, i) => {
      const st = state.data[river].stps.features.filter((f) => f.properties.town === p.town)[i];
      const c = !st ? '#9ca3af' : st.properties.ngt_compliant === true ? '#16a34a' : st.properties.ngt_compliant === false ? '#cf4444' : '#9ca3af';
      const status = !st ? 'unknown' : st.properties.ngt_compliant === true ? 'meets NGT norms' : st.properties.ngt_compliant === false ? 'fails NGT norms' : 'not assessed';
      const tip = st ? st.properties.plant_name + ' — ' + num(st.properties.capacity_mld, 0) + ' MLD · ' + status + ' · tap to open its card' : 'Plant ' + (i + 1);
      const open = st ? ' data-open="stp|' + river + '|' + esc(st.properties.plant_name) + '|' + esc(p.town) + '"' : '';
      return '<span class="d" style="background:' + c + '" data-tip="' + esc(tip) + '"' + open + '></span>';
    }).join('') + '</div>';
  h += '<p class="chart-sub">Green = meets NGT norms · red = fails · grey = not assessed. Tap a dot to open that plant&rsquo;s card.</p>';
  if (t.stps === 0) h += '<p class="note-box">No treatment plant is listed for this town in the CPCB inventory — all of its drain flow is untreated unless a neighbouring town&rsquo;s plant serves it.</p>';
  // Treatment gap from published sewage generation (data/treatment_gap.json) —
  // a different measure from the shortfall % above (untapped drain flow vs
  // capacity). A gap can be computed only where a generation figure is
  // published; where it is not, the gap is unknown, not zero.
  const gapRow = state.treatmentGap && state.treatmentGap.towns.find((g) => g.town === p.town && g.river === river);
  if (gapRow) {
    h += '<div class="chart-title">Treatment gap — published sewage generation</div>';
    if (gapRow.sewage_generated_mld != null && gapRow.treated_measured) {
      const gap = gapRow.gap_mld;
      const gapLine = gap >= 0
        ? '<b>' + num(gap, 2) + ' MLD</b> of the sewage this town generates has no treatment behind it'
        : 'treated flow exceeds the published generation figure by <b>' + num(-gap, 2) + ' MLD</b> — the generation figure may be out of date';
      h += '<div class="kv">' +
        '<div class="cell"><div class="k">Sewage generated</div><div class="v">' + num(gapRow.sewage_generated_mld, 2) + ' <small>MLD</small></div></div>' +
        '<div class="cell"><div class="k">Installed capacity</div><div class="v">' + num(gapRow.installed_mld, 2) + ' <small>MLD</small></div></div>' +
        '<div class="cell"><div class="k">Actually treated</div><div class="v">' + num(gapRow.treated_mld, 2) + ' <small>MLD</small></div></div>' +
        '<div class="cell"><div class="k">Gap</div><div class="v">' + num(gapRow.gap_mld, 2) + ' <small>MLD</small></div></div></div>' +
        '<p>' + gapLine + '.</p>' +
        '<p class="chart-sub">Generation: ' + esc(gapRow.generation_source || '') + (gapRow.generation_year ? ' (' + gapRow.generation_year + ')' : '') + '. Treated flow is the sum of reported plant flows in the repo.</p>';
    } else if (gapRow.sewage_generated_mld != null) {
      h += '<p class="note-box">Sewage generation is published for this town (' + num(gapRow.sewage_generated_mld, 2) + ' MLD, ' + esc(gapRow.generation_source || '') + (gapRow.generation_year ? ' ' + gapRow.generation_year : '') + '), but no plant here reports a measured treated flow, so the gap cannot be computed.</p>';
    } else {
      h += '<p class="note-box">No sewage generation figure is published for this town, so the treatment gap cannot be computed from public figures — the gap is unknown, not zero. Installed capacity is ' + num(gapRow.installed_mld, 2) + ' MLD across ' + gapRow.plants_total + ' plant' + (gapRow.plants_total === 1 ? '' : 's') + '.</p>';
    }
  }
  return h;
}
function townTabEarn(p, anchor, river) {
  let lv = p.livelihoods;
  if (typeof lv === 'string' && lv.trim().startsWith('{')) { try { lv = JSON.parse(lv); } catch (e) { /* keep as plain text */ } }
  let h = '';
  if (lv && typeof lv === 'object' && lv.cultivators_pct != null) {
    h += donutSVG([
      { label: 'Cultivators', value: +lv.cultivators_pct || 0, color: '#65a30d' },
      { label: 'Farm labourers', value: +lv.agricultural_labourers_pct || 0, color: '#ca8a04' },
      { label: 'Household industry', value: +lv.household_industry_pct || 0, color: '#9333ea' },
      { label: 'Other work', value: +lv.other_workers_pct || 0, color: '#2563eb' },
    ], 120, 'workers');
    h += '<p style="margin-top:10px">' + esc(lv.plain_language || '') + '</p>';
    h += '<p class="chart-sub">' + esc(lv.basis || 'Census 2011') + '</p>';
  } else if (typeof lv === 'string' && lv.trim()) {
    h += '<p>' + esc(lv) + '</p>';
  } else if (lv && typeof lv === 'object' && lv.plain_language) {
    h += '<p>' + esc(lv.plain_language) + '</p><p class="chart-sub">' + esc(lv.basis || '') + '</p>';
  } else {
    h += '<p>How people earn a living here has not been compiled for this town.</p>';
  }
  if (!anchor && river === 'ganga') h += '<p class="note-box">Livelihood charts are compiled for the seven anchor towns; other towns show the district-level split where the Census record carries it.</p>';
  return h;
}
function townTabPeople(p, anchor, rr) {
  let h = '<div class="kv">' +
    '<div class="cell"><div class="k">Population (2011)</div><div class="v">' + num0(p.population_2011) + '</div></div>' +
    '<div class="cell"><div class="k">Literacy</div><div class="v">' + num(p.literacy_pct) + '<small>%</small></div></div>' +
    '<div class="cell"><div class="k">Sex ratio</div><div class="v">' + num0(p.sex_ratio) + ' <small>females / 1,000 males</small></div></div>' +
    '<div class="cell"><div class="k">Urban share</div><div class="v">' + num(p.urban_pct) + '<small>%</small></div></div></div>';
  if (rr && rr.religion) {
    h += '<div class="chart-title">Religion — ' + esc(rr.religion_basis) + '</div>';
    const max = Math.max.apply(null, rr.religion.map((r) => r[1]));
    rr.religion.forEach(([name, v]) => {
      h += hbarRow(name, v, max, name === 'Hindu' ? '#dd6b20' : name === 'Muslim' ? '#16a34a' : '#94a3b8', v.toFixed(2) + '%',
        name + ': ' + v.toFixed(2) + '% of the district population (Census of India 2011)');
    });
    h += '<p class="chart-sub">District-level shares, Census of India 2011. The two large groups are shown prominently; small slices are grouped legibly.</p>';
  } else {
    h += '<p class="note-box">Religion shares are compiled for the seven anchor towns only — not compiled for this town.</p>';
  }
  return h;
}
function townTabRules(p, anchor, rr) {
  let h = '<p><b>Current MLA:</b> ' + esc(p.mla_name || '—') + ' · ' + esc(p.mla_party || '') +
    ' · ' + esc(p.constituency || '') + ' · elected ' + esc(p.mla_election_year || '') + '</p>';
  if (p.mla_source) h += '<p class="chart-sub">Source: ' + esc(p.mla_source) + '</p>';
  if (rr && rr.elections) {
    h += '<div class="chart-title">Who won this seat — last 20+ years</div><div class="timeline">' +
      rr.elections.map(([yr, party, name]) =>
        '<div class="tl-row"><span class="tl-year">' + yr + '</span><span class="tl-chip" style="background:' + partyColor(party) + '">' + esc(party) + ' — ' + esc(name) + '</span></div>'
      ).join('') + '</div>';
    h += '<p class="chart-sub">Assembly election winners, ' + esc(rr.constituency) + ' constituency. Sources: ECI results via constituency records (see Data tab).</p>';
    h += '<p><b>State government now:</b> ' + esc(rr.state_govt) + '</p>';
  } else {
    h += '<p class="note-box">The 20-year ruling history is compiled for the seven anchor towns only — not compiled for this town.</p>';
  }
  return h;
}

/* ============================== action list ============================== */
function findFeature(river, kind, key) {
  const d = state.data[river];
  if (!d) return null;
  if (kind === 'drain') {
    const [name, town] = key.split('|');
    return d.drains.features.find((f) => f.properties.name === name && f.properties.town === town) || null;
  }
  if (kind === 'stp') {
    const [name, town] = key.split('|');
    return d.stps.features.find((f) => f.properties.plant_name === name && f.properties.town === town) || null;
  }
  if (kind === 'town') return d.people.features.find((f) => f.properties.town === key) || null;
  if (kind === 'wq') return d.wq.features.find((f) => f.properties.station === key) || null;
  return null;
}
function flashAt(latlng) {
  const ring = L.circleMarker(latlng, { radius: 22, color: '#2563eb', weight: 3, fill: false, className: 'locate-ring', interactive: false });
  ring.addTo(map);
  setTimeout(() => { if (map.hasLayer(ring)) map.removeLayer(ring); }, 5000);
}
function openItemCard(kind, river, key) {
  const f = findFeature(river, kind, key);
  if (!f) return;
  const p = f.properties;
  if (kind === 'drain') showDrain(p);
  else if (kind === 'stp') showStp(Object.assign({}, p, { _lat: f.geometry ? f.geometry.coordinates[1] : null, _lon: f.geometry ? f.geometry.coordinates[0] : null }));
  else if (kind === 'town') showTown(p);
  else if (kind === 'wq') showWq(p);
}
function locateActionItem(it) {
  switchTab('map');
  state.activeLayers = allLayerKeys();
  applyLayers();
  const f = findFeature(it.river, it.targetKind, it.targetKey);
  let ll = null;
  if (f && f.geometry) ll = [f.geometry.coordinates[1], f.geometry.coordinates[0]];
  if (!ll && it.town) {
    const tf = findFeature(it.river, 'town', it.town);
    if (tf && tf.geometry) ll = [tf.geometry.coordinates[1], tf.geometry.coordinates[0]];
  }
  if (ll) {
    map.flyTo(ll, 13, { duration: 1.2 });
    flashAt(ll);
  }
  if (f) openItemCard(it.targetKind, it.river, it.targetKey);
  else if (it.town) {
    const tf = findFeature(it.river, 'town', it.town);
    if (tf) showTown(tf.properties);
  }
}
function buildActionList() {
  const rivers = activeRivers();
  const items = [];
  // worst drains by measured BOD — merged across rivers, worst first
  const allDrains = [];
  rivers.forEach((river) => {
    const R = RIVERS[river], data = state.data[river];
    data.drains.features
      .filter((f) => f.properties.data_status === 'measured' && +f.properties.bod_load_tpd > 0)
      .forEach((f) => allDrains.push({ river, f }));
  });
  allDrains.sort((a, b) => (+b.f.properties.bod_load_tpd) - (+a.f.properties.bod_load_tpd)).slice(0, 12)
    .forEach(({ river, f }) => {
      const p = f.properties, R = RIVERS[river];
      items.push({ kind: 'Drain', river, town: p.town, targetKind: 'drain', targetKey: p.name + '|' + p.town,
        score: +p.bod_load_tpd,
        title: p.name + ' — ' + p.town + ', ' + p.state,
        fig: num(p.bod_load_tpd) + ' tonnes of BOD a day · ' + num(p.flow_mld) + ' MLD · ' + (p.tapped === true ? 'partially tapped' : 'untapped'),
        barValue: +p.bod_load_tpd, barMax: 260.67, barLabel: num(p.bod_load_tpd) + ' t/day BOD',
        what: 'Intercept and tap this drain into the sewer network and treat the flow before it reaches the river.',
        who: p.town + ' municipal body · ' + (R.stateAgency[p.state] || STATE_AGENCY_DEFAULT) + ' · State Pollution Control Board' });
    });
  // worst failing STPs by capacity — merged across rivers
  const allStps = [];
  rivers.forEach((river) => {
    const data = state.data[river];
    data.stps.features.filter((f) => f.properties.ngt_compliant === false)
      .forEach((f) => allStps.push({ river, f }));
  });
  allStps.sort((a, b) => (+b.f.properties.capacity_mld || 0) - (+a.f.properties.capacity_mld || 0)).slice(0, 12)
    .forEach(({ river, f }) => {
      const p = f.properties, R = RIVERS[river];
      const worst = river === 'ganga' && p.effluent_bod_mg_l ? ' · outlet BOD ' + num(p.effluent_bod_mg_l) + ' mg/l (limit 10)' : '';
      const maxCap = Math.max.apply(null, allStps.map((s) => +s.f.properties.capacity_mld || 0));
      items.push({ kind: 'Treatment plant', river, town: p.town, targetKind: 'stp', targetKey: p.plant_name + '|' + p.town,
        score: +p.capacity_mld || 0,
        title: p.plant_name + ' — ' + p.town + ', ' + p.state,
        fig: num(p.capacity_mld, 0) + ' MLD capacity · fails NGT norms' + worst,
        barValue: +p.capacity_mld || 0, barMax: maxCap || 1, barLabel: num(p.capacity_mld, 0) + ' MLD capacity',
        what: 'Bring the outlet within NGT norms — fix the failing parameter — and publish the plant\u2019s O&M spending.',
        who: (p.operator_name || 'Plant operator') + ' · ' + (R.stateAgency[p.state] || STATE_AGENCY_DEFAULT) + ' · State Pollution Control Board enforces outlet norms set by CPCB' });
    });
  // towns with the biggest untreated gap — merged across rivers
  const allTowns = [];
  rivers.forEach((river) => {
    const data = state.data[river];
    data.people.features.forEach((f) => {
      const gap = townShortfall(river, f.properties.town);
      if (gap > 0) allTowns.push({ river, town: f.properties.town, state: f.properties.state, gap });
    });
  });
  allTowns.sort((a, b) => b.gap - a.gap).slice(0, 6)
    .forEach((t) => {
      const R = RIVERS[t.river];
      const maxGap = allTowns.length ? allTowns[0].gap : 1;
      items.push({ kind: 'Town', river: t.river, town: t.town, targetKind: 'town', targetKey: t.town,
        score: t.gap,
        title: t.town + ' — ' + t.state,
        fig: num(t.gap) + ' MLD of sewage flow with no treatment capacity behind it',
        barValue: t.gap, barMax: maxGap, barLabel: num(t.gap) + ' MLD untreated gap',
        what: 'Close the treatment gap: add treatment capacity and connect households to sewers so untreated flow stops reaching the river.',
        who: t.town + ' municipal body · ' + (R.stateAgency[t.state] || STATE_AGENCY_DEFAULT) + ' · State Pollution Control Board' });
    });
  const ordered = items.slice(0, 30);
  state.actionItems = ordered;
  const scope = state.riverFilter === 'all' ? 'all twenty-nine rivers' : 'the ' + RIVERS[state.riverFilter].label;
  $('#actionIntro').innerHTML = state.riverFilter === 'all'
    ? 'The worst problems across all twenty-nine rivers, worst first — drawn from <b>1,417</b> drains carrying <b>1,226.68 tonnes</b> of BOD a day, while only <b>41 of 1,386</b> treatment plants meet NGT norms. Each one says what must happen and who is responsible. Tap any row to fly the map to it.'
    : 'The worst problems on ' + scope + ', worst first — the biggest untapped drains, the biggest failing treatment plants, and the towns with the largest untreated gap. Each one says what must happen and who is responsible. Tap any row to fly the map to it.';
  $('#actionList').innerHTML = ordered.map((it, i) => {
    const bw = it.barMax > 0 ? Math.max(2, Math.min(100, (it.barValue / it.barMax) * 100)) : 0;
    return '<li data-act="' + i + '" tabindex="0"><h3>' + esc(it.title) + '</h3>' +
      '<div class="where"><b>' + esc(riverLabel(it.river)) + '</b> · ' + esc(it.town) + ' · ' + esc(it.kind) + '</div>' +
      '<div class="fig">' + esc(it.fig) + '</div>' +
      '<div class="action-bar"><div class="hbar-track"><div class="hbar-fill" style="width:' + bw + '%;background:#cf4444" data-tip="' + esc(it.barLabel + ' — ' + it.kind + ' in ' + it.town + ', ' + riverLabel(it.river)) + '"></div></div></div>' +
      '<p class="what"><b>What must happen:</b> ' + esc(it.what) + '</p>' +
      '<p class="who"><b>Who is responsible:</b> ' + esc(it.who) + '</p>' +
      '<button class="locate-btn" type="button">⌖ Show on map</button></li>';
  }).join('');
}
$('#actionList').addEventListener('click', (e) => {
  const li = e.target.closest ? e.target.closest('li[data-act]') : null;
  if (!li || !state.actionItems) return;
  locateActionItem(state.actionItems[+li.getAttribute('data-act')]);
});
$('#actionList').addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;
  const li = e.target.closest ? e.target.closest('li[data-act]') : null;
  if (!li || !state.actionItems) return;
  locateActionItem(state.actionItems[+li.getAttribute('data-act')]);
});

/* ============================== data tab ============================== */
function treatmentGapHTML(river) {
  const G = state.treatmentGap;
  if (!G) return '<p class="note-box">Treatment-gap data could not be loaded.</p>';
  const towns = G.towns.filter((g) => g.river === river);
  const withGen = towns.filter((g) => g.sewage_generated_mld != null);
  const withGap = towns.filter((g) => g.gap_mld != null).sort((a, b) => b.gap_mld - a.gap_mld);
  const metro = G.metro_aggregates.find((m) => m.river === river);
  let h = '<p>Sewage generation is published for only <b>' + withGen.length + ' of ' + towns.length + '</b> towns on this river. A gap can be computed only where a generation figure is published — for the other towns the gap is unknown, not zero.</p>';
  if (withGap.length) {
    h += '<div class="table-scroll"><table class="std-table"><thead><tr><th>Town</th><th>Generated (MLD)</th><th>Installed (MLD)</th><th>Treated (MLD)</th><th>Gap (MLD)</th></tr></thead><tbody>' +
      withGap.map((g) => '<tr><td>' + esc(g.town) + '</td><td>' + num(g.sewage_generated_mld, 2) + '</td><td>' + num(g.installed_mld, 2) + '</td><td>' + num(g.treated_mld, 2) + '</td><td><b>' + num(g.gap_mld, 2) + '</b></td></tr>').join('') +
      '</tbody></table></div>';
    h += '<p class="chart-sub">Generation figures are published sources (see the table notes in data/treatment_gap.json); treated flow is the sum of reported plant flows. A negative gap means treated flow exceeds the published generation figure — the generation figure may be out of date.</p>';
  } else {
    h += '<p>No town on this river has both a published generation figure and a measured treated flow, so no gap can be computed here yet.</p>';
  }
  if (metro) {
    h += '<p><b>' + esc(metro.metro) + ' metro:</b> ' + num(metro.sewage_generated_mld, 2) + ' MLD generated, ' + num(metro.installed_mld, 2) + ' MLD installed, ' + num(metro.treated_mld, 2) + ' MLD treated — a gap of <b>' + num(metro.gap_mld, 2) + ' MLD</b> (' + esc(metro.generation_source || '') + (metro.generation_year ? ', ' + metro.generation_year : '') + '). The metro figure is separate from the town rows above, which cover only the locality plants.</p>';
  }
  return h;
}
function renderDataTabSingle(river) {
  const data = state.data[river];
  const kpi = $('#kpiGrid'), R = RIVERS[river];
  if (river === 'ganga') {
    kpi.innerHTML =
      '<div class="kpi"><div class="n"><span data-count="588" data-dec="0">588</span></div><div class="l">drains listed by CPCB (2023)</div><div class="s">364 measured · 62 estimated · 162 never measured</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="584.85" data-dec="2">584.85</span> t/day</div><div class="l">measured BOD load into the river</div><div class="s">~96% of measured flow is untapped</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="19" data-dec="0">19</span> of 151</div><div class="l">treatment plants meet NGT norms</div><div class="s">104 fail · 28 not assessed</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="28" data-dec="0">28</span>%</div><div class="l">of sewage actually treated (national)</div><div class="s">20,235 of 72,368 MLD — CPCB 2021</div></div>' +
      '<div class="kpi"><div class="n">76.9M</div><div class="l">people in the 10 km corridor (2020)</div><div class="s">GHSL 76.9M — WorldPop cross-check pending (74.2M was summed over the old buffer)</div></div>' +
      '<div class="kpi"><div class="n">₹7,466 cr</div><div class="l">verified sanctioned build cost</div><div class="s">across 60 distinct projects · funds released/utilised: disclosed for 0 of 151 plants</div></div>';
    $('#findingsText').innerHTML =
      '<p><b>About 96% of the measured drain flow is untapped</b> — it goes straight into the river. The single biggest drain is the Slaughter House / Odean Nallah in Meerut at 260.67 tonnes of BOD a day.</p>' +
      '<p><b>Only 19 of 151 treatment plants meet NGT norms.</b> The worst value for money is Pankha (30 MLD, Kanpur): a ₹967.23 crore project whose outlet BOD is still 40.6 mg/l. At Badrinath, the outlet BOD is 1,237 mg/l — 124× the limit, essentially raw sewage.</p>' +
      '<p><b>Utilisation is bimodal:</b> 42 plants run under 50% of capacity, while 18 run over 100%. Brajghat runs at 0.4% of capacity — effectively idle. Faecal coliform is the most common failure (80 of the 104 failing plants).</p>' +
      '<p><b>46 of the 101 plants with a confirmed build party were built under a different state party than the one managing them now</b> — West Bengal 26 of 26, Uttar Pradesh 14 of 33, Bihar 6 of 6.</p>';
    $('#accountabilityText').innerHTML =
      '<p><b>Operator named</b> for 132 of 151 plants (54 of them state-pattern / HAM-scope, per-plant unconfirmed); 19 undisclosed. <b>Build cost disclosed</b> for 113 (₹7,466.16 crore verified across 60 distinct projects — each shared project counted once, never summed down the column); 38 not publicly disclosed. <b>Annual O&amp;M figure</b> for only 27 plants, all in Uttar Pradesh; 124 undisclosed. <b>Funds released vs utilised: disclosed for 0 of 151 plants.</b> Contractor named for only 5 plants; award date for 4; cost-overrun figure for 2.</p>' +
      '<p>HAM concessions cover 18 plants / 918 MLD (34.8% of capacity), all with 15-year O&amp;M. The largest operator is KMDA (29 plants / 470 MLD). Kanpur&rsquo;s six plants sit with Kanpur River Management Pvt Ltd (Shapoorji Pallonji + SSG); Prayagraj&rsquo;s nine with Prayagraj Water Pvt Ltd.</p>';
    $('#unknownsText').innerHTML =
      '<ul class="gaps-list">' +
      '<li><b>Budgets undisclosed for 38 of 151 plants</b> — 32 marked &ldquo;not publicly disclosed&rdquo;, and the 6 plants commissioned 2024–2026 carry no budget status at all. A sanctioned cost is published for 113 plants (₹7,466.16 crore across 60 distinct projects). Source: data/ganga/stp_accountability.csv (budget_status).</li>' +
      '<li><b>28 of 151 plants never assessed for NGT norms</b> — no effluent value exists for them, so compliance cannot be judged; 19 meet the norms, 104 fail. Source: data/ganga/stp_accountability.csv (ngt_compliant).</li>' +
      '<li><b>162 of 588 drains never measured</b> — no published flow or BOD; a further 62 carry estimated loads, labelled as estimates. Source: data/ganga/drains.csv (data_status).</li>' +
      '<li><b>Sewage generation unpublished for 61 of 68 towns</b> — only 7 towns have a published figure, so no treatment gap can be computed for the other 61. Kolkata&rsquo;s figure exists only as a metro aggregate (3,461 MLD, 2019). Source: data/treatment_gap.json.</li>' +
      '<li><b>Funds released vs utilised: disclosed for 0 of 151 plants</b> — even where a build cost is published, the money trail cannot be checked from public sources. Source: data/ganga/stp_accountability.csv.</li>' +
      '</ul>';
    $('#methodText').innerHTML =
      '<p><b>Drains (588):</b> extracted from the CPCB report &ldquo;Status of drains, Pre-Monsoon 2023&rdquo; (437 main stem + 172 tributaries). Measured totals for the 588 drains in this file are 14,083.31 MLD flow and 584.85 TPD BOD (the full 609-row CPCB inventory was 14,097.51 MLD / 585.17 TPD — the 21-row &ldquo;UP — Yamuna&rdquo; section was moved out of this file, since those drains discharge to the Yamuna, not the Ganga). 62 drains were estimated in the report; their loads were estimated by apportioning each town&rsquo;s estimated sewage (population × 185 litres per person per day × 0.8) equally across that town&rsquo;s unmeasured drains — 1,697.02 MLD / 424.25 TPD across 62 drains — and every estimated value is labelled as estimated with the method. Note: the CPCB PDF itself could not be downloaded (its host returned errors), so extraction used a search-engine full-text copy of the PDF; re-check against the original when the host recovers.</p>' +
      '<p><b>Treatment plants (145 + 6 new):</b> CPCB National Inventory of STPs (Mar 2021) plus NGRBA state reports 2022–23, joined to budgets, operators, O&amp;M and effluent measurements. 35 of the 151 plants are now plotted at their actual sites, verified on satellite imagery (Prayagraj, Varanasi, Kanpur, Patna, Haridwar, Nabadwip); the rest remain town centroids. Four of the six plants commissioned or expanded in 2024–2026 (Assi-BHU, Shuklaganj, North Barrackpore, Chakdah) are listed with no coordinates and are never plotted; the other two (Kankarbagh, Digha) now have satellite-verified sites.</p>' +
      '<p><b>Water quality (115 stations):</b> Ganga Knowledge Portal (gyanganga.ai), BOD/DO/pH series 2014–2025; 112 stations current to 2025. Five stations have no coordinates and are never plotted.</p>' +
      '<p><b>Population:</b> a 10 km buffer around the river centreline, summed from GHSL GHS-POP R2023A (2020) — 76.9 million. The WorldPop 2020 cross-check is pending: its 74.2M figure was summed over the old buffer and is not carried forward as a range end. The &gt;500 million figure sometimes quoted is the whole Ganga basin, not the corridor, and is never used as the corridor figure. Town populations are Census of India 2011.</p>';
    $('#sourceList').innerHTML =
      '<li>CPCB — Status of drains, Pre-Monsoon 2023 (drains, flows, BOD loads)</li>' +
      '<li>CPCB — National Inventory of Sewage Treatment Plants, March 2021 (plant list, capacities, utilisation)</li>' +
      '<li>NMCG / Ganga Knowledge Portal — gyanganga.ai (water-quality series 2014–2025)</li>' +
      '<li>NMCG progress reports, CPCB reports, CAG audit, Jal Nigam tables, inauguration releases (plant build years, operators, budgets)</li>' +
      '<li>Census of India 2011 (town populations, demographics, livelihoods, religion — district level)</li>' +
      '<li>Election Commission of India / MyNeta (ADR) (MLAs, election winners)</li>' +
      '<li>State pollution control boards — UP, Bihar, Jharkhand, West Bengal, Uttarakhand (consents, inspections, grossly polluting industries)</li>' +
      '<li>GHSL GHS-POP R2023A and WorldPop 2020 (corridor population — non-government, labelled as such)</li>' +
      '<li>OpenStreetMap (river centrelines) — non-government, labelled as such</li>';
    $('#gapsList').innerHTML =
      '<li><b>62 drains estimated</b> in the CPCB report — their loads are estimated, not measured, and labelled so.</li>' +
      '<li><b>Most plant points are still town centroids</b> — 35 of 151 plants are now plotted at their actual sites, verified on satellite imagery; 5 plants (incl. 4 commissioned 2024–2026) have no coordinates at all and are never plotted, and 2 more (Phaphamau, Jhunsi) could not be confirmed on satellite and stay at the town centroid.</li>' +
      '<li><b>5 water-quality stations</b> have no coordinates and are never plotted.</li>' +
      '<li><b>Funds released vs utilised: disclosed for 0 of 151 plants.</b> The money trail cannot be checked from public sources.</li>' +
      '<li><b>Annual O&amp;M disclosed for only 27 plants</b> (all in Uttar Pradesh); Bihar and Jharkhand publish no O&amp;M figure at all.</li>' +
      '<li><b>No per-plant total nitrogen value</b> is published anywhere.</li>' +
      '<li><b>41 plants have no published build year</b> — their &ldquo;built under&rdquo; party cannot be established and is stated as such, never guessed.</li>' +
      '<li><b>10.6 km gap at the Farakka bifurcation</b> in the river line — left open rather than inventing a connector.</li>';
  } else if (river === 'yamuna') {
    kpi.innerHTML =
      '<div class="kpi"><div class="n"><span data-count="56" data-dec="0">56</span></div><div class="l">drains listed</div><div class="s">41 measured · 2 estimated · 13 never measured</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="368.07" data-dec="2">368.07</span> t/day</div><div class="l">measured BOD load into the river</div><div class="s">Delhi carries 271.58 of it</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="3" data-dec="0">3</span> of 100</div><div class="l">treatment plants meet NGT norms</div><div class="s">88 fail · 9 not assessed · 11 meet MoEFCC 2017</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="76" data-dec="0">76</span>%</div><div class="l">plant utilisation</div><div class="s">3,501.30 of 4,610.56 MLD actually treated</div></div>' +
      '<div class="kpi"><div class="n">34.3–36.6M</div><div class="l">people in the 10 km corridor (2020)</div><div class="s">GHSL 36.6M vs WorldPop 34.3M — a range, not one number</div></div>' +
      '<div class="kpi"><div class="n">60 of 100</div><div class="l">plants disclose no budget at all</div><div class="s">only 4 fully disclosed · 36 partially</div></div>';
    $('#findingsText').innerHTML =
      '<p><b>Delhi carries 271.58 of the 368.07 measured tonnes of BOD a day.</b> The top drain is Najafgarh + Supplementary at 111.77 TPD, then Panipat (61.84) and Shahdara (52.71).</p>' +
      '<p><b>The worst stretch is Wazirabad–Okhla:</b> dissolved oxygen was nil at ISBT, ITO, Nizamuddin and Asagarpur in September–October 2023. Only Palla and Wazirabad met bathing criteria.</p>' +
      '<p><b>Only 3 of 100 treatment plants meet NGT norms</b> (Coronation Pillar New, Nilothi Phase II, Behrampur II) under the strict all-parameters test including faecal coliform. Delhi&rsquo;s 13 common effluent treatment plants run at 34% of capacity; a CPCB 2024 inspection found 49 of 189 grossly polluting industries non-compliant.</p>';
    $('#accountabilityText').innerHTML =
      '<p><b>Budgets:</b> only 4 of 100 plants fully disclose their budget, 36 partially, 60 not at all. Where undisclosed, the card says so plainly — never guessed. <b>No party attribution</b> (who built each plant / who manages it now) has been compiled for Yamuna plants; those lines appear only on Ganga plant cards.</p>';
    $('#unknownsText').innerHTML =
      '<ul class="gaps-list">' +
      '<li><b>Budgets undisclosed for 60 of 100 plants</b> — only 4 fully disclose, 36 partially. Source: data/yamuna/stp_budgets.csv (budget_status).</li>' +
      '<li><b>9 of 100 plants never assessed for NGT norms</b> — 3 meet them, 88 fail. Source: data/yamuna/stps.csv (ngt_compliant).</li>' +
      '<li><b>13 of 56 drains never measured</b> — a further 2 carry estimated loads. Source: data/yamuna/drains.csv (data_status).</li>' +
      '<li><b>Sewage generation unpublished for 46 of 49 towns</b> — only Agra, Faridabad and Ghaziabad have a published figure. Delhi&rsquo;s figure exists only as a metro aggregate (3,637 MLD, DPCC Aug 2026). Source: data/treatment_gap.json.</li>' +
      '<li><b>Funds released vs utilised: disclosed for 0 of 100 plants.</b> Source: data/yamuna/stp_budgets.csv.</li>' +
      '</ul>';
    $('#methodText').innerHTML =
      '<p><b>Drains (56):</b> CPCB drain data for the Yamuna. Measured and estimated totals are always shown separately and never summed: measured 4,961.64 MLD / 368.07 TPD (41 drains); estimated 164.66 MLD / 41.16 TPD (2 drains, apportioned from town population the same way as the Ganga estimates); 13 drains unmeasured.</p>' +
      '<p><b>Treatment plants (100):</b> CPCB inventory, 4,610.56 MLD designed capacity, 97 operational. Utilisation known for 95 plants (3,501.30 MLD). 31 of the 100 plants are now plotted at their actual sites, verified on satellite imagery (Delhi, Agra, Mathura and Gurugram campuses); the rest remain town centroids. Budgets from state/NMCG publications, joined by plant ID.</p>' +
      '<p><b>Water quality (35 stations):</b> series 2021–2025 only — no usable 2014–2020 annual Yamuna series exists publicly, so earlier years are never charted. DO values are midpoints of reported min–max ranges.</p>' +
      '<p><b>Population:</b> a 10 km buffer around the Yamuna centreline (OSM relation 326077, 1,504.4 km), summed from GHSL GHS-POP R2023A (2020) with a WorldPop 2020 cross-check — presented as a range (34.3–36.6 million). Town populations are Census of India 2011; 5 towns have no verified 2011 figure.</p>';
    $('#sourceList').innerHTML =
      '<li>CPCB — drain data and STP inventory (drains, plants, capacities, utilisation)</li>' +
      '<li>CPCB 2024 inspection of grossly polluting industries (189 GPIs; 49 non-compliant)</li>' +
      '<li>Delhi Jal Board / DPCC / Haryana State Pollution Control Board (plant and drain data)</li>' +
      '<li>NMCG / Ganga Knowledge Portal (water-quality series 2021–2025)</li>' +
      '<li>Census of India 2011 (town populations, demographics, livelihoods)</li>' +
      '<li>Election Commission of India / MyNeta (ADR) (MLAs)</li>' +
      '<li>GHSL GHS-POP R2023A and WorldPop 2020 (corridor population — non-government, labelled as such)</li>' +
      '<li>OpenStreetMap (river centreline, relation 326077) — non-government, labelled as such</li>';
    $('#gapsList').innerHTML =
      '<li><b>13 drains unmeasured</b> and 2 estimated — their loads are not measured, and are labelled so.</li>' +
      '<li><b>Most plant points are still town centroids</b> — 31 of 100 plants are now plotted at their actual sites, verified on satellite imagery; 2 approved plants (Rithala 159 MLD and Sen Nursing Home Drain 91 MLD) have no location yet and are never plotted.</li>' +
      '<li><b>Budgets undisclosed for 60 of 100 plants;</b> only 4 fully disclosed.</li>' +
      '<li><b>No party attribution compiled for Yamuna plants</b> — built/managed party lines are not shown, never guessed.</li>' +
      '<li><b>No 2014–2020 water-quality series</b> exists publicly; charts start in 2021.</li>' +
      '<li><b>Yamuna towns have no religion shares and no 20-year ruling history</b> compiled — the flyout says so plainly; livelihoods are district-level Census 2011 shares in 4 categories (cultivators / agricultural labourers / household industry / other workers).</li>' +
      '<li><b>Only 3 drain courses</b> (Najafgarh 122.48 km, Barapulla 2.76 km, Shahdara 12.54 km, approximate) have named waterways in OSM; the other top drains are not named waterways.</li>' +
      '<li><b>Delhi&rsquo;s 13 common effluent treatment plants are now individual rows</b> with locations; the 189-unit aggregate row (grossly polluting industries) has no coordinates and is not plotted.</li>';
  } else if (river === 'sabarmati') {
    kpi.innerHTML =
      '<div class="kpi"><div class="n"><span data-count="11" data-dec="0">11</span></div><div class="l">drains listed</div><div class="s">1 measured · 8 estimated · 2 never measured</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="10.8" data-dec="1">10.8</span> t/day</div><div class="l">measured BOD load into the river</div><div class="s">one measured drain only (Danilimda); estimated 80.78 t/day kept separate</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="0" data-dec="0">0</span> of 24</div><div class="l">treatment plants shown meeting NGT norms</div><div class="s">3 fail · 21 not assessed · 9 meet MoEFCC 2017 — a data limit, not a finding</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="92.7" data-dec="1">92.7</span>%</div><div class="l">plant utilisation</div><div class="s">991.0 of 1,069.61 MLD assessed capacity actually treated</div></div>' +
      '<div class="kpi"><div class="n">9.4M</div><div class="l">people in the 10 km corridor (2020)</div><div class="s">GHSL only — WorldPop cross-check pending</div></div>' +
      '<div class="kpi"><div class="n">0 of 24</div><div class="l">plants disclose any budget figure</div><div class="s">no sanctioned cost, funds, contractor or award date published for any plant</div></div>';
    $('#findingsText').innerHTML =
      '<p><b>The Raysan–Vautha stretch is the second most polluted stretch in India</b> (CPCB 2022, Priority I) — BOD peaked at 292 mg/l in 2023. The worst station is Vasna–Narol Bridge: BOD 48.18 mg/l, dissolved oxygen 1.73 mg/l in 2023.</p>' +
      '<p><b>The biggest drain is the Old Pirana pumping station, Ahmedabad</b> — 182 MLD, an estimated 45.5 tonnes of BOD a day, untapped. All 11 drains are untapped.</p>' +
      '<p><b>Three plants fail both NGT and MoEFCC norms</b> (Pirana 180, Vasna 126, Vasna 240). Vasna 126&rsquo;s outlet BOD is 44.8 mg/l — the only per-plant effluent value published for the whole river. Nine plants meet MoEFCC 2017; none can be shown meeting NGT norms because no other outlet values are published.</p>';
    $('#accountabilityText').innerHTML =
      '<p><b>Budgets:</b> 0 of 24 plants disclose any budget figure — no sanctioned cost, funds released/utilised, contractor or award date is published for any Sabarmati plant. <b>No operator names</b> are published per plant either. <b>No party attribution</b> (who built each plant / who manages it now) has been compiled for Sabarmati plants; those lines appear only on Ganga plant cards.</p>';
    $('#unknownsText').innerHTML =
      '<ul class="gaps-list">' +
      '<li><b>Budgets undisclosed for 24 of 24 plants</b> — no sanctioned cost, funds, contractor or award date is published for any Sabarmati plant. Source: data/sabarmati/stp_budgets.csv (budget_status).</li>' +
      '<li><b>21 of 24 plants never assessed for NGT norms</b> — only Vasna 126 has a published outlet value; 3 plants fail. Source: data/sabarmati/stps.csv (ngt_compliant).</li>' +
      '<li><b>2 of 11 drains never measured</b> — a further 8 carry estimated loads; no per-drain BOD is published for any Sabarmati drain. Source: data/sabarmati/drains.csv (data_status).</li>' +
      '<li><b>Sewage generation unpublished for 4 of 5 towns</b> — only Ahmedabad has a published figure (1,599 MLD). Source: data/treatment_gap.json.</li>' +
      '<li><b>Funds released vs utilised: disclosed for 0 of 24 plants.</b> Source: data/sabarmati/stp_budgets.csv.</li>' +
      '</ul>';
    $('#methodText').innerHTML =
      '<p><b>Drains (11):</b> Gujarat Monthly Progress Reports, April 2020 (PRS action plan) and April 2021 — no CPCB drain inventory exists for the Sabarmati. One drain is measured (Danilimda storm drain, 30 MLD / 10.8 TPD, BOD 360 mg/l from a February 2023 drone survey); 8 are estimated as published flow × 250 mg/l raw-sewage BOD, the same method as the Ganga estimates; 2 are unmeasured (the Vasna Barrage outfalls, no published flow). Measured and estimated totals are always shown separately and never summed.</p>' +
      '<p><b>Treatment plants (24):</b> CPCB National Inventory of STPs, March 2021 — primary where it disagrees with the MPR — plus Gujarat MPR April 2021 Annexure-I(A). Capacity 1,324.61 MLD (Ahmedabad 1,263); utilisation known for 22 plants (991.0 MLD). 12 of the 24 plants are now plotted at their actual sites, verified on satellite imagery (Pirana, Vasna, Vinzol, Jalvihar campuses); the rest remain town centroids. Budgets from state/NMCG publications, joined by plant ID — every row is undisclosed.</p>' +
      '<p><b>Water quality (10 stations):</b> three snapshots, not a continuous series — 2018 stretch maxima, 2020 lockdown-month samples, 2023 yearly averages (GPCB Annual Report 2022-23). The years are never compared as if they were the same kind of measurement. No faecal coliform series, no TN/P, no real-time stations.</p>' +
      '<p><b>Population:</b> a 10 km buffer around the Sabarmati centreline (OSM relation 7717294, 383.1 km), summed from GHSL GHS-POP R2023A (2020) — 9.42 million. The WorldPop 2020 cross-check is pending. Town populations are Census of India 2011; Chiloda has no verified 2011 figure.</p>';
    $('#sourceList').innerHTML =
      '<li>Gujarat Monthly Progress Reports, April 2020 + April 2021 (drains, STPs, action plan)</li>' +
      '<li>CPCB — National Inventory of Sewage Treatment Plants, March 2021 (plant list, capacities)</li>' +
      '<li>GPCB Annual Report 2022-23 (2023 water-quality averages)</li>' +
      '<li>CPCB — polluted river stretches, 2022 (Raysan–Vautha, Priority I)</li>' +
      '<li>World Bank ESIA for the new 375 MLD Vasna STP (Vasna 126 outlet BOD 44.8 mg/l)</li>' +
      '<li>NMCG CMC minutes, January 2023; Gujarat High Court suo motu PIL C/WPPIL/98/2021 (2024)</li>' +
      '<li>Census of India 2011 (town populations, demographics)</li>' +
      '<li>Election Commission of India / MyNeta (ADR) (MLAs)</li>' +
      '<li>GHSL GHS-POP R2023A 2020 (corridor population — non-government, labelled as such); WorldPop cross-check pending</li>' +
      '<li>OpenStreetMap (river centreline, relation 7717294) — non-government, labelled as such</li>';
    $('#gapsList').innerHTML =
      '<li><b>No per-drain BOD is published for any Sabarmati drain</b> — 8 of 11 loads are estimated, 2 unmeasured, and all are labelled so.</li>' +
      '<li><b>No per-plant effluent values</b> except Vasna 126 — hence 0 plants shown meeting NGT norms, a data limit, not a finding. The March 2021 MPR compliance flag is contradicted by 2024 High Court / GPCB findings that 9 of 14 Ahmedabad STPs were not meeting standards.</li>' +
      '<li><b>Budgets undisclosed for all 24 plants;</b> no operator names published per plant.</li>' +
      '<li><b>No party attribution compiled for Sabarmati plants</b> — built/managed party lines are not shown, never guessed.</li>' +
      '<li><b>Water quality is three non-comparable snapshots</b> (2018 / 2020 / 2023); no faecal coliform series, no TN/P, no real-time stations.</li>' +
      '<li><b>No drain courses;</b> tributary (Khari / Meshwo) drains missing; no Rajasthan STPs.</li>' +
      '<li><b>Sabarmati towns have no religion shares, no 20-year ruling history and no livelihood splits</b> compiled — the flyout says so plainly.</li>' +
      '<li><b>Most plant points are still town centroids</b> — 12 of 24 plants are now plotted at their actual sites, verified on satellite imagery; drain points are all town centroids, no public source gives drain-site coordinates. River length is 383.1 km on the OSM centreline vs 371 km published (Government of Gujarat) — the OSM line runs longer, likely the estuary meander.</li>';
  } else if (river === 'cauvery') {
    kpi.innerHTML =
      '<div class="kpi"><div class="n"><span data-count="14" data-dec="0">14</span></div><div class="l">drains listed</div><div class="s">0 measured · 12 estimated · 2 never measured</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="66.75" data-dec="2">66.75</span> t/day</div><div class="l">estimated BOD load into the river</div><div class="s">0 measured — every drain is estimated or unmeasured; biggest is Vrishabhavathi (Bengaluru), 53.75 TPD, a 2017 estimate</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="0" data-dec="0">0</span> of 68</div><div class="l">treatment plants shown meeting NGT norms</div><div class="s">65 meet MoEFCC 2017 · 3 unassessed · no per-plant effluent value published — a data limit, not a finding</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="69.7" data-dec="1">69.7</span>%</div><div class="l">plant utilisation</div><div class="s">907.87 of 1,303.19 MLD assessed capacity actually treated</div></div>' +
      '<div class="kpi"><div class="n">9.0M</div><div class="l">people in the 10 km corridor (2020)</div><div class="s">GHSL only — WorldPop cross-check pending</div></div>' +
      '<div class="kpi"><div class="n">0 of 68</div><div class="l">plants disclose any budget figure</div><div class="s">no sanctioned cost, funds, contractor or award date published for any plant</div></div>';
    $('#findingsText').innerHTML =
      '<p><b>No Cauvery drain has ever been measured.</b> The 66.75 tonnes-a-day figure is an estimate, and 53.75 of it — four-fifths — is a single 2017 estimate for the Vrishabhavathi valley outflow from Bengaluru; treatment capacity there has since risen to 390 MLD, so the figure is very likely overstated today. All 14 drains are untapped.</p>' +
      '<p><b>The worst stretch is Mettur to Mayiladuthurai (200 km), Priority II</b> — BOD peaked at 24 mg/l (CPCB, October 2025 revision). The worst station with a published value is Erode near Chirapalayam: BOD 17.0 mg/l, dissolved oxygen 1.5 mg/l — but that reading is from 2009, the most recent per-station value for the whole Tamil Nadu reach.</p>' +
      '<p><b>65 of 68 plants meet the MoEFCC 2017 consent standard, but not one can be shown meeting NGT norms</b> — no per-plant effluent BOD is published for any Cauvery plant, so NGT compliance cannot be assessed at all. Utilisation is 69.7% of assessed capacity.</p>';
    $('#accountabilityText').innerHTML =
      '<p><b>Budgets:</b> 0 of 68 plants disclose any budget figure — no sanctioned cost, funds released/utilised, contractor or award date is published for any Cauvery plant. <b>No party attribution</b> (who built each plant / who manages it now) has been compiled for Cauvery plants; those lines appear only on Ganga plant cards.</p>' +
      '<p><b>Operators:</b> no operator is named per plant in the Tamil Nadu MPR; Karnataka plants list only the implementing agency — BWSSB in Bengaluru, KUWS&amp;DB / concerned ULB elsewhere.</p>';
    $('#unknownsText').innerHTML =
      '<ul class="gaps-list">' +
      '<li><b>Budgets undisclosed for 68 of 68 plants</b> — no sanctioned cost, funds, contractor or award date is published for any Cauvery plant. Source: data/cauvery/stp_budgets.csv (budget_status).</li>' +
      '<li><b>68 of 68 plants never assessed for NGT norms</b> — no per-plant effluent value is published for any Cauvery plant, so NGT compliance cannot be judged at all. 65 meet the looser MoEFCC 2017 consent standard; 3 are unassessed even for that. Source: data/cauvery/stps.csv (ngt_compliant, moefcc_compliant).</li>' +
      '<li><b>2 of 14 drains never measured</b> — the other 12 carry estimated loads; not one Cauvery drain has ever been measured. Source: data/cauvery/drains.csv (data_status).</li>' +
      '<li><b>Sewage generation unpublished for 32 of 35 towns</b> — only Bengaluru, Coimbatore and Mysuru have a published figure. Source: data/treatment_gap.json.</li>' +
      '<li><b>Funds released vs utilised: disclosed for 0 of 68 plants.</b> Source: data/cauvery/stp_budgets.csv.</li>' +
      '</ul>';
    $('#methodText').innerHTML =
      '<p><b>Drains (14):</b> Karnataka and Tamil Nadu Monthly Progress Reports — no CPCB drain inventory exists for the Cauvery, and no drain has a published measured flow with a measured BOD. 12 are estimated as published untreated flow × 250 mg/l raw-sewage BOD, the same method as the Ganga estimates; 2 are unmeasured (Srirangapatna, T Narasipura — no flow published). Measured and estimated totals are always shown separately and never summed.</p>' +
      '<p><b>Treatment plants (68):</b> Karnataka MPR November 2025 Annexure-1 and Tamil Nadu MPR August 2026, cross-checked against the CPCB National Inventory of STPs, March 2021. Capacity 1,464.19 MLD (Karnataka 830.19, Tamil Nadu 634.00); utilisation known for 65 plants (907.87 MLD). Compliance is mapped from the MPRs&rsquo; single &ldquo;Complied&rdquo; flag, which means the plant meets the consent standard (BOD 20 mg/l, MoEFCC 2017) — NGT compliance (BOD 10 mg/l) cannot be inferred from it and is left unassessed. 15 of the 68 plants are now plotted at their actual sites, verified on satellite imagery (Bengaluru, Mysuru, Coimbatore, Tiruchirappalli, Thanjavur, Karur and Kollegala campuses); the rest remain town centroids.</p>' +
      '<p><b>Water quality (22 stations):</b> four snapshots, not a continuous series — 2009 CPCB annual-summary values (Tamil Nadu stations only), 2022 and 2023 KSPCB March monthly samples, 2025 single-month samples from the Karnataka MPR. The years are never compared as if they were the same kind of measurement. The 2009 values sit in the earliest/latest readings only — the per-year columns start at 2014, so no 2009 column exists. No pH values are published for any Cauvery station.</p>' +
      '<p><b>Population:</b> a 10 km buffer around the Cauvery centreline (OSM relation 2704746, 807.07 km), summed from GHSL GHS-POP R2023A (2020) — 9.02 million. The WorldPop 2020 cross-check is pending. Town populations are Census of India 2011; Poompuhar has no verified 2011 figure.</p>';
    $('#sourceList').innerHTML =
      '<li>Karnataka Monthly Progress Reports, January 2025 + November 2025 (drains, STPs, water quality)</li>' +
      '<li>Tamil Nadu Monthly Progress Reports, February 2021 + August 2026 (drains, STPs, water quality)</li>' +
      '<li>CPCB — National Inventory of Sewage Treatment Plants, March 2021 (plant list, capacities)</li>' +
      '<li>CPCB — polluted river stretches, 2022 + October 2025 revision (Mettur–Mayiladuthurai, Priority II; Ranganathittu–Satyagala, Priority IV)</li>' +
      '<li>KSPCB — Water Quality of Polluted River Stretches, March 2022 + March 2023 (station values)</li>' +
      '<li>IISc / CSIR-NEERI — Vrishabhavathi valley sewage estimate, 2017 (Bengaluru untreated flow)</li>' +
      '<li>Census of India 2011 (town populations); Election Commission of India / MyNeta (ADR) (MLAs — Karnataka 2023, Tamil Nadu 2026)</li>' +
      '<li>GHSL GHS-POP R2023A 2020 (corridor population — non-government, labelled as such); WorldPop cross-check pending</li>' +
      '<li>OpenStreetMap (river centreline, relation 2704746) — non-government, labelled as such</li>';
    $('#gapsList').innerHTML =
      '<li><b>No measured drains</b> — not one Cauvery drain has a published measured flow with a measured BOD; the 66.75 TPD total is an estimate dominated by one 2017 Bengaluru figure.</li>' +
      '<li><b>No per-plant effluent values</b> — NGT compliance cannot be assessed for any of the 68 plants; the 0-meets-NGT figure must never be quoted as a finding.</li>' +
      '<li><b>Budgets undisclosed for all 68 plants;</b> no operator named per plant in Tamil Nadu.</li>' +
      '<li><b>Tamil Nadu water quality is 2009-only</b> — the most recent per-station values for the entire Tamil Nadu reach are 17 years old; the August 2026 MPR gives only a range (BOD 2.0–4.7 mg/l across 19 stations).</li>' +
      '<li><b>No drain data for most towns</b> — Mysuru, Mandya, Trichy, Karur, Mettur, Thanjavur, Kumbakonam, Mayiladuthurai and others have no drain rows: no published drain flow or count, not zero drains.</li>' +
      '<li><b>No drain courses</b> — no drain alignment is published for any drain.</li>' +
      '<li><b>WorldPop cross-check pending.</b></li>' +
      '<li><b>Cauvery towns have no religion shares, no 20-year ruling history and no livelihood splits</b> compiled — the flyout says so plainly.</li>' +
      '<li><b>Most plant points are still town centroids</b> — 15 of 68 plants are now plotted at their actual sites, verified on satellite imagery; drain points are all town centroids, no public source gives drain-site coordinates. River length is 807.07 km on the OSM centreline; a ~2.1 km anabranch near Mysuru is excluded from the centreline.</li>';
  } else if (river === 'hindon') {
    kpi.innerHTML =
      '<div class="kpi"><div class="n"><span data-count="76" data-dec="0">76</span></div><div class="l">drains listed</div><div class="s">29 measured · 19 estimated · 28 never measured</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="203.61" data-dec="2">203.61</span> t/day</div><div class="l">measured BOD load into the river</div><div class="s">direct only — 4 subsidiary drains (21.95 t/day) join another drain, not the river; estimated 29.88 t/day kept separate</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="0" data-dec="0">0</span> of 35</div><div class="l">treatment plants meet NGT norms</div><div class="s">23 fail · 12 not assessed · 10 meet MoEFCC 2017 — a data limit, not a finding</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="69.6" data-dec="1">69.6</span>%</div><div class="l">plant utilisation</div><div class="s">870.12 of 1,250.00 MLD assessed capacity actually treated</div></div>' +
      '<div class="kpi"><div class="n">10.5M</div><div class="l">people in the 10 km corridor (2020)</div><div class="s">GHSL only — WorldPop cross-check pending</div></div>' +
      '<div class="kpi"><div class="n">6 of 35</div><div class="l">plants disclose any budget figure</div><div class="s">₹1,119.33 crore sanctioned · funds released: 0 of 35 · no O&amp;M figure anywhere</div></div>';
    $('#findingsText').innerHTML =
      '<p><b>The biggest drain is Dhandera, Muzaffarnagar — 98.60 tonnes of BOD a day</b> (130.16 MLD of paper-mill effluent), then Dasna (30.08 TPD) and Kishanpur (19.57 TPD). 67 of 76 drains are untapped.</p>' +
      '<p><b>The worst station is Janta Bridge, Saharanpur — BOD 369 mg/l, dissolved oxygen nil</b> (~37× the NGT discharge norm). Dissolved oxygen was nil at 12 of the 25 stations. The highest faecal coliform is 834,167 MPN/100 ml at Chijarsi (~330× the bathing limit). Priority I continuously since 2015.</p>' +
      '<p><b>Not one of the 35 treatment plants can be shown meeting NGT norms — 23 fail, 12 not assessed.</b> That is partly a data limit: the 6 Greater Noida / Modinagar plants are graded MoEFCC-True on JJM portal data with NGT left null, and 12 of the 20 plants inspected in Sep–Oct 2026 are unnamed in the filed affidavit. Four plants report treating more than their design capacity, as published.</p>';
    $('#accountabilityText').innerHTML =
      '<p><b>Budgets:</b> only 6 of 35 plants disclose any budget figure — all six under-construction NMCG projects, ₹1,119.33 crore sanctioned combined. Funds released is blank for all 35 plants; the only money-in-the-ground figure is ₹199.30 crore of financial progress on the six ongoing projects. The Noida / Greater Noida plants (590 MLD) are the largest undisclosed block. No party attribution (who built each plant / who manages it now) has been compiled for Hindon plants; those lines appear only on Ganga plant cards.</p>' +
      '<p><b>Operators:</b> only two are published — Saharanpur 38 MLD and Muzaffarnagar old 32.5 MLD, both under Va Tech Wabag O&amp;M. No operator is published for the other 33 plants.</p>';
    $('#methodText').innerHTML =
      '<p><b>Drains (76):</b> CPCB source-mapping report (monitoring Nov 2022–Mar 2023) and the UP NGT OA 593/2017 state-wide drain table (2025 status). 29 measured (direct 1,030.94 MLD / 203.61 TPD; 4 subsidiary drains, 53.95 MLD / 21.95 TPD, join another drain and are kept separate from the river total); 19 estimated as published flow × 250 mg/l raw-sewage BOD, the same method as the Ganga estimates; 28 unmeasured. Measured and estimated totals are always shown separately and never summed.</p>' +
      '<p><b>Treatment plants (35):</b> CPCB National Inventory of STPs, March 2021 (primary on capacity/technology), CPCB Dec 2023 status report, UPPCB affidavit in NGT OA 859/2022 (31-Oct-2026, joint inspection of 20 plants), JJM UP portal Existing STP Details (Nov 2026) and UP Jal Nigam weekly progress (23-Nov-2026). Capacity 1,475.00 MLD; utilisation known for 28 plants (870.12 MLD). 14 of the 35 plants are now plotted at their actual sites, verified on satellite imagery (Ghaziabad, Noida, Greater Noida and Muzaffarnagar campuses); the rest remain town centroids. Budgets from state/NMCG publications, joined by plant ID — 29 of 35 rows undisclosed.</p>' +
      '<p><b>Water quality (25 stations):</b> snapshots, not a continuous series — 2022 UPPCB annual averages (7 stations), 2022–23 CPCB snapshot maxima (16 stations), one 2024 reading. No faecal coliform series, no TN/TP, no real-time stations. Six stations are estimated centreline points (labelled &ldquo;Estimated&rdquo;).</p>' +
      '<p><b>Population:</b> a 10 km buffer around the Hindon centreline (OSM relation 10303405, 323.9 km; published length 400 km — the 76 km gap is unresolved), summed from GHSL GHS-POP R2023A (2020) — 10.51 million. The WorldPop 2020 cross-check is pending. Town populations are Census of India 2011; all 20 towns have a verified figure.</p>';
    $('#sourceList').innerHTML =
      '<li>CPCB — &ldquo;Pollution Source Mapping of River Hindon &amp; its Tributaries&rdquo; (monitoring Nov 2022–Mar 2023; filed in NGT OA 569/2023 and OA 512/2024) — drain flows, BOD/COD, GPI inventory</li>' +
      '<li>Secretary, Environment, Forest &amp; Climate Change, UP — submissions in NGT OA 593/2017 (state-wide 1,385-drain table, 2025 status)</li>' +
      '<li>CPCB — National Inventory of Sewage Treatment Plants, March 2021 (plant list, capacities)</li>' +
      '<li>UPPCB affidavit in NGT OA 859/2022, 31-Oct-2026 (joint CPCB–UPPCB inspection of 20 STPs, Sep–Oct 2026)</li>' +
      '<li>JJM UP portal — &ldquo;Existing STP Details&rdquo; per district (Nov 2026); UP Jal Nigam — &ldquo;Weekly Progress of Namami Gange Ongoing Projects&rdquo; (23-Nov-2026)</li>' +
      '<li>UPPCB — &ldquo;Water Quality of River Hindon in UP, Year-2022&rdquo; (annual averages)</li>' +
      '<li>Census of India 2011 (town populations); Election Commission of India / MyNeta (ADR) (MLAs)</li>' +
      '<li>GHSL GHS-POP R2023A 2020 (corridor population — non-government, labelled as such); WorldPop cross-check pending</li>' +
      '<li>OpenStreetMap (river centreline, relation 10303405) — non-government, labelled as such</li>';
    $('#gapsList').innerHTML =
      '<li><b>28 drains unmeasured and 19 estimated</b> — their loads are not measured, and are labelled so. The 4 subsidiary measured drains (21.95 TPD) are excluded from the river total: their flow joins another drain, not the river.</li>' +
      '<li><b>Dasna drain flow conflict unresolved:</b> CPCB measured 412.06 MLD at the mouth; the OA 593 state table says 40.17 MLD. The CPCB figure is used (direct measurement with BOD/COD); if the state figure were right the Dasna load would fall from 30.08 to ~3.0 TPD.</li>' +
      '<li><b>Most plant points are still town centroids</b> — 14 of 35 plants are now plotted at their actual sites, verified on satellite imagery; the rest remain town centroids. Hindon plant ids were remapped from STP-UP-001…035 to STP-HIN-001…035 at wiring because Yamuna already occupies STP-UP-001…040.</li>' +
      '<li><b>Budgets undisclosed for 29 of 35 plants;</b> funds released blank for all 35; no operator named for 33 of 35 plants.</li>' +
      '<li><b>Water quality is snapshots, not a series;</b> no faecal coliform series, no TN/TP, no real-time stations; 6 stations are estimated centreline points.</li>' +
      '<li><b>No drain courses</b> — no named Hindon drain has a drawable waterway in OSM.</li>' +
      '<li><b>100 OA 593 micro-nalas are not rowed individually</b> — Saharanpur Nagar Nigam landmark nalas (140.04 MLD combined) are recorded in drains_NOTES.md, not plotted.</li>' +
      '<li><b>WorldPop cross-check pending;</b> river length is 323.9 km on the OSM centreline vs 400 km published — the 76 km gap is unresolved.</li>' +
      '<li><b>Hindon towns have no religion shares and no 20-year ruling history compiled</b> — the flyout says so plainly; livelihoods are qualitative only (no worker-category split).</li>';
  } else if (river === 'gomti') {
    kpi.innerHTML =
      '<div class="kpi"><div class="n"><span data-count="98" data-dec="0">98</span></div><div class="l">drains listed</div><div class="s">2 measured · 55 estimated · 41 never measured</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="0.02" data-dec="2">0.02</span> t/day</div><div class="l">measured BOD load into the river</div><div class="s">measured only — both measured drains reach the river directly; estimated 107.36 t/day kept separate</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="0" data-dec="0">0</span> of 21</div><div class="l">treatment plants meet NGT norms</div><div class="s">12 fail · 9 not assessed · 12 meet MoEFCC 2017 — a data limit, not a finding</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="92.4" data-dec="1">92.4</span>%</div><div class="l">plant utilisation</div><div class="s">620.62 of 671.50 MLD assessed capacity actually treated</div></div>' +
      '<div class="kpi"><div class="n">14.7M</div><div class="l">people in the 10 km corridor (2020)</div><div class="s">GHSL only — WorldPop cross-check pending</div></div>' +
      '<div class="kpi"><div class="n">8 of 21</div><div class="l">plants disclose any budget figure</div><div class="s">₹1,132.86 crore sanctioned · funds released: 0 of 21 · no O&amp;M figure anywhere</div></div>';
    $('#findingsText').innerHTML =
      '<p><b>The biggest drain is GH Canal Nala, Lucknow — 32.74 tonnes of BOD a day</b> (130.97 MLD, estimated), then Sarkata Nala (13.55 TPD) and Nilmatha Drain (10.12 TPD). Only 2 of 98 drains have a published BOD reading at all — the other 55 loads are estimated from published flow × 250 mg/l raw-sewage BOD, and 41 drains have no load. 53 of 98 drains are untapped.</p>' +
      '<p><b>The worst station is Bharwara, Lucknow (GOM-15) — dissolved oxygen 1.2 mg/l in Dec 2023, BOD 13.0 mg/l in Dec 2024, faecal coliform 94,000–130,000 MPN/100 ml</b> (~38–52× the bathing limit). The highest single BOD reading is 26.0 mg/l at Sitapur–Hardoi Bypass (GOM-10, pre-monsoon 2022). The worst stretch is Lucknow city, Kudiyaghat → Pipraghat/Bharwara — every reading since 2021 is Category E / Below E. The river recovers downstream (Jaunpur DO ~7.5–7.9, BOD ~3). Priority III, Sitapur–Varanasi stretch.</p>' +
      '<p><b>Not one of the 21 treatment plants can be shown meeting NGT norms — 12 fail, 9 not assessed.</b> That is partly a data limit: the JJM portal flags all 12 operational plants &ldquo;Compliant&rdquo;, but that flag is judged against MoEFCC-style limits, not NGT norms; the 12 were graded per-parameter from JJM Nov 2026 effluent actuals. No STP at all exists in Sitapur, Hardoi, Barabanki, Lakhimpur Kheri, Shahjahanpur city, Jagdishpur or Kerakat — their sewage is untreated.</p>';
    $('#accountabilityText').innerHTML =
      '<p><b>Budgets:</b> only 8 of 21 plants disclose any budget figure — ₹1,132.86 crore sanctioned combined across the five projects that publish a cost. Funds released is blank for all 21 plants; the only money-in-the-ground figure is ₹162.38 crore of financial progress on 3 ongoing Lucknow projects. Bharwara 345 MLD has three conflicting published cost figures (₹360 cr, ₹400 cr, ₹263.04 cr) and none is recorded as the per-plant sanction. No party attribution (who built each plant / who manages it now) has been compiled for Gomti plants; those lines appear only on Ganga plant cards.</p>' +
      '<p><b>Operators:</b> only a few maintaining bodies are published — Bharwara 345 MLD under M/s SUEZ (Suez India), Daulatganj 56 under UP Jal Nigam, the Vrindavan plants under Awas Vikas / Jal Kal Vibhag, Hathi Park under the Smart City mission and CG City under the LDA. No operator is published for the other plants.</p>';
    $('#methodText').innerHTML =
      '<p><b>Drains (98):</b> UP government OA 593 1,385-drain table (2026) and JJM UP portal drains tables (Lucknow riverwise summary, Jul–Nov 2026). 2 measured (0.25 MLD / 0.02 TPD — the only two Gomti drains anywhere with a published BOD reading, Bajrang Ghat Drains 1 and 2, Jaunpur, NGT OA 1044/2024 joint inspection, Sep 2024); 55 estimated as published flow × 250 mg/l raw-sewage BOD, the same method as the Ganga estimates; 41 unmeasured. Partially tapped drains carry load on the untapped residual only; shares assigned to a proposed STP still count as reaching the river. Measured and estimated totals are always shown separately and never summed.</p>' +
      '<p><b>Treatment plants (21):</b> CPCB National Inventory of STPs, March 2021 (primary on capacity/technology), JJM UP portal Existing STP Details (Nov 2026 — utilisation and effluent actuals) and the Jalkal reply in NGT OA 403/2024 (Lucknow status and costs). Capacity 1,233.00 MLD; utilisation known for 12 plants (620.62 MLD). 8 of the 21 plants are now plotted at their actual sites, verified on satellite imagery (Bharwara, Gaughat, GH Canal, Vrindavan and CG City campuses in Lucknow, plus Jaunpur and Sultanpur); the rest remain town centroids. Budgets from state/NMCG publications, joined by plant ID — 13 of 21 rows undisclosed.</p>' +
      '<p><b>Water quality (29 stations):</b> snapshots, not a continuous series — 2021 full-year averages, single winter months (Oct 2021, Nov 2022, Dec 2023, Dec 2024), a Sep 2023–Aug 2024 mean, one Sep 2024 inspection day, single research samples and Jan–Jun 2025 averages. No values before 2021; no pH before 2022; no faecal streptococci data anywhere. 9 stations have estimated coordinates.</p>' +
      '<p><b>Population:</b> a 10 km buffer around the Gomti centreline (OSM relation 325822, 902.3 km; published length 940 km — the 37.7 km gap is unresolved), summed from GHSL GHS-POP R2023A (2020) — 14.75 million. The WorldPop 2020 cross-check is pending. Town populations are Census of India 2011; all 36 towns have a verified figure.</p>';
    $('#sourceList').innerHTML =
      '<li>UP government — NGT OA 593/2017 state-wide 1,385-drain table (2026) + JJM UP portal drains tables (Lucknow riverwise summary, Jul–Nov 2026) — drain flows and tapped splits</li>' +
      '<li>NGT OA 1044/2024 joint inspection (19 Sep 2024) — the only two measured drain BOD readings in the basin</li>' +
      '<li>CPCB — National Inventory of Sewage Treatment Plants, March 2021 (plant list, capacities)</li>' +
      '<li>JJM UP portal — &ldquo;Existing STP Details&rdquo; (Nov 2026) — STP utilisation and effluent actuals</li>' +
      '<li>NGT OA 403/2024 (Jalkal reply, 13-Sep-2025) — Lucknow STP status and costs</li>' +
      '<li>UPPCB — &ldquo;Action Plan for Restoration of Polluted Stretch of River Gomti, Sitapur to Kaithi&rdquo; (NGT OA 673/2018) — industry aggregates (Appendix-3/3A) and the 2019-vintage basin picture</li>' +
      '<li>UPPCB monthly advisories (Oct 2021, Nov 2022, Dec 2023, Dec 2024) + UPPCB &ldquo;Water Quality of River Gomti in UP, Year 2025&rdquo; — water-quality stations</li>' +
      '<li>CPCB polluted river stretches reports — Priority III, Sitapur–Varanasi stretch</li>' +
      '<li>Census of India 2011 (town populations); MyNeta (ADR) UP 2022 winners list + ECI-compiled results (MLAs)</li>' +
      '<li>GHSL GHS-POP R2023A 2020 (corridor population — non-government, labelled as such); WorldPop cross-check pending</li>' +
      '<li>OpenStreetMap (river centreline, relation 325822) — non-government, labelled as such</li>';
    $('#gapsList').innerHTML =
      '<li><b>Almost no measured drain data</b> — only 2 of 98 drains have a published BOD reading (0.25 MLD / 0.02 TPD). The entire 107.36 TPD estimated load rests on the 250 mg/l raw-sewage assumption.</li>' +
      '<li><b>Partial-tap residual method</b> — partially tapped drains carry load on the untapped residual only; shares assigned to a proposed STP still count as reaching the river. The judgement is worth 134.42 MLD / 33.60 TPD; both alternates are recorded in drains_NOTES.md.</li>' +
      '<li><b>Pilibhit unresolved</b> — JJM attributes 100 MLD via 4 unnamed &ldquo;Drain-1…4&rdquo; placeholders; OA 593 assigns all named Pilibhit drains to the Deva River. No Pilibhit rows were added.</li>' +
      '<li><b>Jamuria Drain flow disagreement</b> — 30 vs 18 vs 14 MLD; OA 593&rsquo;s 30 MLD used, the others recorded in drains_NOTES.md.</li>' +
      '<li><b>Sai River drains excluded</b> — notably Lucknow Kila Mohammadi, 56.44 MLD. The Sai is a Gomti tributary; its drains need a separate tributary pass.</li>' +
      '<li><b>No STP in seven towns</b> — Sitapur, Hardoi, Barabanki, Lakhimpur Kheri, Shahjahanpur city, Jagdishpur and Kerakat have no plant at all; their sewage is untreated.</li>' +
      '<li><b>Budgets undisclosed for 13 of 21 plants;</b> funds released blank for all 21; Bharwara 345 MLD has three conflicting published costs (₹360 cr / ₹400 cr / ₹263.04 cr); Jaunpur&rsquo;s components sum ₹13.88 cr short of its published sanction.</li>' +
      '<li><b>NGT OA 298/2022 filings not retrieved</b> — the single most valuable follow-up source for both STPs and water quality.</li>' +
      '<li><b>Water quality is snapshots, not a series;</b> bod_trend is blank for all 29 stations; 9 stations have estimated coordinates; UPPCB&rsquo;s annual tables have the Gaughat and Manjhighat columns transposed (the build follows the monthly advisories).</li>' +
      '<li><b>13 Census towns could not be geocoded</b> (5 Sultanpur CTs cluster near the river and could plausibly be IN; Obaree, a Barabanki-city CT, is the most likely missing 37th row). 5 medium-confidence AC mappings need confirmation.</li>' +
      '<li><b>Most plant points are still town centroids</b> — 8 of 21 plants are now plotted at their actual sites, verified on satellite imagery; the rest remain town centroids. Gomti plant ids are STP-GOM-001…021, a new prefix that does not collide with Yamuna or Hindon.</li>' +
      '<li><b>No drain courses</b> — no named Gomti drain has a drawable waterway in OSM.</li>' +
      '<li><b>WorldPop cross-check pending;</b> river length is 902.3 km on the OSM centreline vs 940 km published — the 37.7 km gap is unresolved.</li>' +
      '<li><b>Industries are 2019 vintage;</b> Appendix-3 and 3A disagree on 18 of 30 units; no CETP exists in the sources used.</li>' +
      '<li><b>Gomti towns have no religion shares and no 20-year ruling history compiled</b> — the flyout says so plainly.</li>';
  } else if (river === 'musi') {
    kpi.innerHTML =
      '<div class="kpi"><div class="n"><span data-count="14" data-dec="0">14</span></div><div class="l">drains listed</div><div class="s">0 measured · 1 estimated · 13 never measured</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="0" data-dec="2">0</span> t/day</div><div class="l">measured BOD load into the river</div><div class="s">no measured drain at all — estimated 12.50 t/day (Kukatpally nala, upper bound, subsidiary) kept separate</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="0" data-dec="0">0</span> of 108</div><div class="l">treatment plants meet NGT norms</div><div class="s">0 fail · 108 not assessed · 0 meet MoEFCC 2017 — entirely a data limit, not a finding</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="72.7" data-dec="1">72.7</span>%</div><div class="l">plant utilisation</div><div class="s">1,364.44 of 1,876.96 MLD assessed capacity actually treated</div></div>' +
      '<div class="kpi"><div class="n">8.5M</div><div class="l">people in the 10 km corridor (2020)</div><div class="s">GHSL only — WorldPop cross-check pending</div></div>' +
      '<div class="kpi"><div class="n">3 of 108</div><div class="l">plants disclose any budget figure</div><div class="s">₹278.33 crore sanctioned · funds released: 0 of 108 · no O&amp;M figure anywhere</div></div>';
    $('#findingsText').innerHTML =
      '<p><b>The Musi has no measured drain load at all</b> — not one of its 14 drains has a published BOD. The single estimated row is Kukatpally nala, Hyderabad — 12.5 tonnes of BOD a day (50 MLD × 250 mg/l), an upper bound: it is a Hussain Sagar feeder that reaches the Musi only via the lake&rsquo;s surplus channel, I&amp;D diverts much of its flow to STPs, and the 50 MLD is a published peak-hour excess rate, not a daily average. The other 13 drains have no load at all. 8 of 14 drains are untapped, 6 partially tapped.</p>' +
      '<p><b>The worst station is Moosarambagh Bridge, Hyderabad (MUS-03) — BOD 44.0 mg/l in 2019, CPCB maximum 66.0 mg/l</b> (~22× the bathing limit); latest BOD 11.0 mg/l, dissolved oxygen 0.3 mg/l (Nov 2021). Dissolved oxygen was nil at 4 of the 12 stations at least once in 2017–2019 (Bapughat, Moosarambagh, Nagole, Pratapasingaram). The worst stretch is Bapughat to Rudravelly, Kasaniguda to Valigonda. Priority I continuously since at least 2010.</p>' +
      '<p><b>Not one of the 108 treatment plants can be shown meeting NGT norms — 0 fail, 108 not assessed.</b> That is entirely a data limit: no per-plant NGT/MoEFCC grading exists for any Musi plant. 47 plants are operational (1,879.46 MLD), 42 under construction (1,027.45 MLD — of which 39 AMRUT 2.0 HAM plants are 972 MLD), 17 proposed and 2 not in operation. Hyderabad dominates: 84 of the 108 plants (2,850.3 MLD) share a single Hyderabad town-centroid point. Largest plants: Amberpet 339 MLD, Nagole 320 MLD, Amberpet 212.5 MLD.</p>';
    $('#accountabilityText').innerHTML =
      '<p><b>Budgets:</b> only 3 of 108 plants disclose any budget figure — ₹278.33 crore sanctioned combined (Peddacheruvu ₹74.81 crore, Miryalaguda Ramnagar ₹85.52 crore, Suryapet Nalla Cheruvu ₹118.00 crore). Funds released is blank for all 108 plants. The ₹7,345.12 crore Musi rejuvenation project (G.O.Rt.No.664, 09-07-2026) has no per-STP allocation published, so it appears in the notes only, not on any budget row. No party attribution (who built each plant / who manages it now) has been compiled for Musi plants; those lines appear only on Ganga plant cards.</p>' +
      '<p><b>Operators:</b> no operator is published for any of the 108 plants. Technology is unpublished for 80 of 108 plants.</p>';
    $('#methodText').innerHTML =
      '<p><b>Drains (14):</b> TSPCB compliance report 19.06.2020, filed in NGT OA 426/2018 — the only government source naming individual Musi drains. 0 measured; 1 estimated (Kukatpally nala, 50 MLD peak-hour excess × 250 mg/l raw-sewage BOD, the same method as the Ganga estimates, kept in a separate subtotal because it is a subsidiary Hussain Sagar feeder); 13 unmeasured. Measured and estimated totals are always shown separately and never summed.</p>' +
      '<p><b>Treatment plants (108):</b> Telangana Monthly Progress Reports in NGT OA 673/2018 (Jun 2025–Feb 2026), cross-checked against the CPCB National Inventory of STPs, March 2021. Capacity 2,971.76 MLD (Hyderabad town 84 plants / 2,850.3 MLD); utilisation known for 46 plants (1,364.44 MLD). 21 of the 108 plants are now plotted at their actual sites, verified on satellite imagery (12 Hyderabad campuses — Attapur, Amberpet, Nagole, Nallacheruvu, Mir Alam, Fathenagar, Pedda Cheruvu, Ramacheruvu, Rainbow Vista, Mullakathuva Cheruvu, Necklace Road and Pattigadda); the rest remain town centroids. 63 plants still share a single Hyderabad centroid point. Budgets from state/NMCG publications, joined by plant ID — 105 of 108 rows undisclosed.</p>' +
      '<p><b>Water quality (12 stations):</b> snapshots, not a continuous series — 2017–2020 TSPCB annual values (the report never states mean vs max), November 2021 single-month grabs. No values for 2014–2016 or 2022–2025; no pH before 2021; no faecal coliform before 2021 (only total coliform 2017–2020); no faecal streptococci or TN/TP anywhere. All 12 stations are snapped to the centreline near the named place.</p>' +
      '<p><b>Population:</b> a 10 km buffer around the Musi centreline (OSM relation 11083180, 295.7 km; published length 250 km — the ~46 km gap is unresolved), summed from GHSL GHS-POP R2023A (2020) — 8.50 million. The WorldPop 2020 cross-check is pending. Town populations are Census of India 2011; all 30 towns have a verified figure.</p>';
    $('#sourceList').innerHTML =
      '<li>TSPCB compliance report 19.06.2020, filed in NGT OA 426/2018 — drain names, water-quality annual values 2017–2020</li>' +
      '<li>Telangana Monthly Progress Reports in NGT OA 673/2018 (NMCG), Jun 2025–Feb 2026 — STP inventory, AMRUT 2.0 HAM and SBM 2.0 programmes</li>' +
      '<li>CPCB — National Inventory of Sewage Treatment Plants, March 2021 (plant list, capacities)</li>' +
      '<li>CPCB — polluted river stretches, November 2022, Table 28 and Annexure I (worst stretch, Priority I, BOD maxima 2019 &amp; 2021)</li>' +
      '<li>HMWSSB (2021) + HMDA/JICA Hussain Sagar project — Kukatpally nala flows</li>' +
      '<li>G.O.Rt.No.664, MA&amp;UD Dept, 09-07-2026 — ₹7,345.12 crore Musi rejuvenation project</li>' +
      '<li>CPCB National Water Quality Monitoring Programme (NWMP) data via TSPCB — water-quality stations</li>' +
      '<li>Census of India 2011 (town populations); MyNeta (ADR) Telangana 2023 winners list + Telangana Legislature members list (MLAs)</li>' +
      '<li>GHSL GHS-POP R2023A 2020 (corridor population — non-government, labelled as such); WorldPop cross-check pending</li>' +
      '<li>OpenStreetMap (river centreline, relation 11083180) — non-government, labelled as such</li>';
    $('#gapsList').innerHTML =
      '<li><b>Zero measured drain load</b> — no CPCB drain-monitoring report for the Musi exists; no drain anywhere has a published BOD, so no measured load can ever be computed until drain-quality monitoring exists.</li>' +
      '<li><b>20 of the official 27 drains are unnamed</b> in any retrievable public source. No drain inventory at all exists for Nalgonda, Suryapet, Bhongir, Vikarabad, Ghatkesar, Bibinagar or Valigonda.</li>' +
      '<li><b>Kukatpally flow conflicts, unresolved:</b> 70 MLD (2018 JICA table) vs ~155 MLD (HMWSSB 2021); the row load uses only the published ~50 MLD reaching flow.</li>' +
      '<li><b>No per-plant NGT/MoEFCC grading anywhere</b> — both compliance columns are blank on all 108 plants. The state&rsquo;s single Complied/Meeting flag is recorded per plant in stps_NOTES.md, including a direct conflict for Amberpet 339 MLD (Annex-I &ldquo;Complied&rdquo; vs Annex-IIIA: COD/BOD/F-Coli exceeding standards Nov 2025–Feb 2026).</li>' +
      '<li><b>Technology unpublished for 80 of 108 plants;</b> no operator names published for any plant.</li>' +
      '<li><b>Budgets undisclosed for 105 of 108 plants;</b> funds released blank for all 108; the ₹7,345.12 crore rejuvenation project has no per-STP allocation published.</li>' +
      '<li><b>Water quality is snapshots, not a series;</b> bod_trend is blank for all 12 stations; no values for 2014–2016 or 2022–2025; no pH before 2021; no faecal coliform before 2021.</li>' +
      '<li><b>Most plant points are still town centroids</b> — 21 of 108 plants are now plotted at their actual sites, verified on satellite imagery (12 Hyderabad campuses); 63 plants still share a single Hyderabad centroid point. Musi plant ids are STP-MUS-001…108, a new prefix that does not collide with any other river file.</li>' +
      '<li><b>No drain courses</b> — Nominatim has no entry for any named Musi nala; Overpass is unreachable from this VM (HTTP 406).</li>' +
      '<li><b>WorldPop cross-check pending;</b> river length is 295.7 km on the OSM centreline vs 250 km published — the ~46 km gap is unresolved.</li>' +
      '<li><b>Industries are 2019–2020 vintage;</b> JETL (Jeedimetla) and PETL (Patancheru) are geographically in Nakkavagu/Manjira drainage but counted in Musi watershed reporting — rowed here with the caveat in industries_NOTES.md.</li>' +
      '<li><b>13 STP towns and 4 industry towns named in other layers have no people.csv row</b> (basin towns outside the 10 km corridor; listed in COVERAGE_AND_GAPS.md, no rows added).</li>' +
      '<li><b>MUS-12 is the Krishna at Wadapally</b> — the confluence reference point at the end of TSPCB&rsquo;s Musi monitoring run, not a Musi station. No station exists upstream of Osman Sagar, so no origin row was invented.</li>' +
      '<li><b>Musi towns have no religion shares and no 20-year ruling history compiled</b> — the flyout says so plainly.</li>';
  } else if (river === 'chambal') {
    kpi.innerHTML =
      '<div class="kpi"><div class="n"><span data-count="40" data-dec="0">40</span></div><div class="l">drains listed</div><div class="s">0 measured · 11 estimated · 29 never measured</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="0" data-dec="2">0</span> t/day</div><div class="l">measured BOD load into the river</div><div class="s">no measured drain at all — estimated 9.26 t/day (1996 Ujjain flows) kept separate</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="6" data-dec="0">6</span> of 62</div><div class="l">treatment plants meet NGT norms</div><div class="s">4 fail · 52 not assessed · 36 meet MoEFCC 2017 — partly a data limit</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="67.8" data-dec="1">67.8</span>%</div><div class="l">plant utilisation</div><div class="s">641.81 of 946.20 MLD assessed capacity actually treated</div></div>' +
      '<div class="kpi"><div class="n">6.1M</div><div class="l">people in the 10 km corridor (2020)</div><div class="s">GHSL only — WorldPop cross-check pending</div></div>' +
      '<div class="kpi"><div class="n">0 of 62</div><div class="l">plants disclose any budget figure</div><div class="s">no sanctioned cost, funds, contractor or award date published for any plant</div></div>';
    $('#findingsText').innerHTML =
      '<p><b>The Chambal has no measured drain load at all</b> — no government source publishes a per-drain flow for any main-stem drain, not Kota, Nagda, Dholpur, Morena or anywhere else. The biggest load in the file is Somwaria Nallah, Ujjain — 2.08 tonnes of BOD a day, estimated from 1996 observed flows × 250 mg/l. All 11 estimated drains are Kshipra/Ujjain (37.08 MLD / 9.26 TPD), a lower-bound snapshot of a 1996 system that must not be presented as the current load. The other 29 drains have no load — 21 of them are Kota main-stem drains (8 with RSPCB BOD/COD, highest Kishorepura Gurjar Mohallah BOD 37.4 mg/l). 39 of 40 drains are untapped.</p>' +
      '<p><b>The worst station is Chambal at Nagda D/S (CHA-01) — BOD 72.0 mg/l</b> (~24× the bathing standard, ~7× the NGT STP-discharge norm), ~100 m downstream of the Grasim industrial effluent nalla confluence; no DO, pH or coliform value is published for it. The worst stretch is Nagda to Gandhisagar, Priority I. Second-worst reach: Keshoraipatan D/S (CHA-06) — BOD 5.56 mg/l (Apr 2020), lowest DO in the dataset 2.59 mg/l (Apr 2021). The only faecal coliform value in the file is Etawah, 270,000 MPN/100 ml (2009 maximum — 17 years old).</p>' +
      '<p><b>Only 6 of the 62 treatment plants meet NGT norms — all six in Kota, on lab evidence;</b> 4 fail and 52 have never been assessed. Indore dominates capacity (747.50 MLD, 52%): Kabitkhedi 245/78/12 MLD plus 8 newer Khan/Saraswati plants. Kota: 8 STPs, 158 MLD, treating 102.60 of 236.17 MLD generated — ~134 MLD untreated; NGT fine ₹7.20 crore (₹3.6 crore Nagar Nigam Kota + ₹3.6 crore Kota Super Thermal Power Station), OA 189/2023(CZ), 16 Oct 2025. 5 rows are grouped aggregates covering 10 physical plants.</p>';
    $('#accountabilityText').innerHTML =
      '<p><b>Budgets:</b> 0 of 62 plants disclose any budget figure — no sanctioned cost, funds released/utilised, contractor or award date is published for any plant. Scheme-level figures are recorded in the notes only: Kota RUIDP ₹584 crore (5 STPs, 78 MLD), Kota Namami Gange ₹258.48 crore, Indore Namami Gange ₹416 crore, Ujjain AMRUT sewerage ₹305.80 crore. Funds released is blank for all 62 plants. No party attribution (who built each plant / who manages it now) has been compiled for Chambal plants; those lines appear only on Ganga plant cards.</p>' +
      '<p><b>Operators:</b> operator known only for Indore&rsquo;s 3 Kabitkhedi plants; no operator is published for the other 59 plants.</p>';
    $('#methodText').innerHTML =
      '<p><b>Drains (40):</b> NGT judgment OA 189/2023(CZ) (Kota drains, RSPCB BOD/COD table), CPCB polluted river stretches 2022, Rajasthan and MP Monthly Progress Reports. 0 measured — no per-drain flow exists for the main stem; 11 estimated as 1996 observed Ujjain flows × 250 mg/l raw-sewage BOD, the same method as the Ganga estimates; 29 unmeasured. Measured and estimated totals are always shown separately and never summed.</p>' +
      '<p><b>Treatment plants (62):</b> CPCB National Inventory of STPs, March 2021, Rajasthan MPRs (Jul 2020, Oct 2021, OA 606 filing Jan 2025) and MP MPRs (Mar 2025 / Mar 2026). Capacity 1,441.18 MLD (Madhya Pradesh 41 rows, Rajasthan 21; Indore 747.50 MLD, 52%); utilisation known for 36 plants (641.81 MLD). 5 rows are grouped aggregates covering 10 physical plants; headline capacity counts each aggregate once. 3 of the 62 plants are now plotted at their actual sites, verified on satellite imagery (Kabit Khedi campus, Indore); the rest remain town centroids. Budgets from state/NMCG publications, joined by plant ID — all 62 rows undisclosed.</p>' +
      '<p><b>Water quality (9 stations):</b> snapshots, not a continuous series — CPCB 2022 station maxima (2019 &amp; 2021 window), single-day April 2020 &amp; 2021 samples (MDPI Water 2022), one 2009 maximum (Etawah). No pH series and no faecal streptococci anywhere; faecal coliform exists for one station only (Etawah, 2009). bod_trend is blank for every station.</p>' +
      '<p><b>Population:</b> a 10 km buffer around the Chambal centreline (OSM relation 8385364, 1,014.3 km; published figures span 960–1,050 km — the gap is unresolved), summed from GHSL GHS-POP R2023A (2020) — 6.15 million. The WorldPop 2020 cross-check is pending. Town populations are Census of India 2011; Janapav has no verified 2011 figure.</p>';
    $('#sourceList').innerHTML =
      '<li>NGT judgment OA 189/2023(CZ), 16 Oct 2025 — ₹7.20 crore fine, Kota drains, RSPCB BOD/COD table, Kota STP capacities and utilisation</li>' +
      '<li>CPCB — Polluted River Stretches for Restoration of Water Quality, 2022 (Annexure I station maxima; Tables 17/26 — Nagda–Gandhisagar Priority I); CPCB 2010 report (Etawah 2009 maximum)</li>' +
      '<li>CPCB — National Inventory of Sewage Treatment Plants, March 2021 (plant list, capacities)</li>' +
      '<li>Rajasthan MPR July 2020; Rajasthan MPR Oct 2021; Rajasthan OA 606 filing Jan 2025 (Kota STP utilisation, generation conflict)</li>' +
      '<li>MP MPRs Mar 2025 / Mar 2026 (MP STP capacities, utilisation, self-reported compliance flag)</li>' +
      '<li>MDPI Water 2022, 14, 4040 Table 1 — 7 Rajasthan water-quality stations, single-day April 2020 &amp; 2021 samples</li>' +
      '<li>NGT orders OA 15/2024 (Shriram Rayons) and OA 02/2023 (Grasim, Nagda) — industrial discharge and ZLD findings</li>' +
      '<li>Census of India 2011 (town populations); MyNeta (ADR) Rajasthan 2023 / MP 2023 / UP 2022 winners lists + ECI-compiled results (MLAs)</li>' +
      '<li>GHSL GHS-POP R2023A 2020 (corridor population — non-government, labelled as such); WorldPop cross-check pending</li>' +
      '<li>OpenStreetMap (river centreline, relation 8385364) — non-government, labelled as such</li>';
    $('#gapsList').innerHTML =
      '<li><b>Zero measured drains</b> — no per-drain flow for any main-stem drain. The RSPCB&rsquo;s one-time monitoring of 33 Kota drains is the likeliest source for a future worker; MPPCB action plans (Chambal-Nagda, Khan, Kshipra) could not be read.</li>' +
      '<li><b>Kshipra flows are 1996 vintage</b> — the 9.26 TPD estimated total rests on 1996 observed flows × 250 mg/l, a lower-bound snapshot of a 1996 system; it must not be presented as the current load.</li>' +
      '<li><b>Tapping claim vs inspection:</b> the State claimed 22 of 28 Kota drains tapped under Namami Gange; the Aug 2025 inspection photographed untreated flow from every inspected drain. Rows are Untapped (except Sajidheda partial); the claim is recorded in drains_NOTES.md.</li>' +
      '<li><b>Budgets: 0 of 62 disclosed</b> — no per-plant sanctioned cost, funds released/utilised, contractor, award date or overrun for any plant. The largest undisclosed blocks are Indore (747.50 MLD) and Kota (158 MLD).</li>' +
      '<li><b>NGT compliance is a data limit, not a finding:</b> 52 of 62 plants have NGT blank — the 36 MP plants on a single self-reported MPR flag (which has flipped before: Kabitkhedi 12/78 MLD were Non-Compliant in Apr 2023, Compliant since Mar 2025), and the rest with no lab evidence in the sources used. No TN/TP values for any plant; no effluent values at all for the 41 MP plants; technology blank for 38 rows; operator known only for Indore&rsquo;s 3 Kabitkhedi plants.</li>' +
      '<li><b>No water-quality time series:</b> per-year columns are non-comparable snapshots; no pH series and no faecal streptococci anywhere; faecal coliform exists for one station only (Etawah, 2009). Tal village NWMP station (max BOD 5.8) could not be placed — no geocoder hit, no published coordinates.</li>' +
      '<li><b>Most plant points are still town centroids</b> — 3 of 62 plants are now plotted at their actual sites, verified on satellite imagery; the rest remain town centroids. Chambal plant ids are STP-CHA-001…062, a new prefix that does not collide with any other river file.</li>' +
      '<li><b>No drain courses</b> — no published drain geometry; two Overpass lookups for Kansua Nallah / Chandraloi / Alania failed HTTP 502.</li>' +
      '<li><b>WorldPop cross-check pending;</b> river length is 1,014.3 km on the OSM centreline vs 960 km published (published figures span 960–1,050 km) — unresolved.</li>' +
      '<li><b>Kota generation conflict unresolved:</b> 236.17 MLD (NGT) vs 140.54 MLD (OA 606 filing).</li>' +
      '<li><b>Etawah also appears in the Yamuna dataset</b> (town, and its 10.445 MLD STP discharges to the Yamuna, so the plant stays only in the Yamuna file — no double-counting).</li>' +
      '<li><b>Shamgarh excluded by the method</b> (15.57 km from the centreline) despite being task-named; Janapav has no verified 2011 population (blank). The Banas basin is excluded by judgement call — it deserves its own dataset.</li>' +
      '<li><b>No Uttar Pradesh STP in the file</b> — all 62 plants are in Madhya Pradesh (41) or Rajasthan (21).</li>' +
      '<li><b>Chambal towns have no religion shares and no 20-year ruling history compiled</b> — the flyout says so plainly.</li>';
  } else if (river === 'damodar') {
    kpi.innerHTML =
      '<div class="kpi"><div class="n"><span data-count="81" data-dec="0">81</span></div><div class="l">drains listed</div><div class="s">3 measured · 55 estimated · 23 never measured</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="0.76" data-dec="2">0.76</span> t/day</div><div class="l">measured BOD load into the river</div><div class="s">3 measured drains, all in Phusro — estimated 43.82 t/day kept separate</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="0" data-dec="0">0</span> of 14</div><div class="l">treatment plants meet NGT norms</div><div class="s">0 fail · 14 not assessed · 5 meet MoEFCC 2017 — a data limit, not a finding</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="69.4" data-dec="1">69.4</span>%</div><div class="l">plant utilisation</div><div class="s">32.91 of 47.44 MLD assessed capacity actually treated</div></div>' +
      '<div class="kpi"><div class="n">13.5M</div><div class="l">people in the 10 km corridor (2020)</div><div class="s">GHSL only — WorldPop cross-check pending</div></div>' +
      '<div class="kpi"><div class="n">0 of 14</div><div class="l">plants disclose any budget figure</div><div class="s">no sanctioned cost, funds, contractor or award date published for any plant</div></div>';
    $('#findingsText').innerHTML =
      '<p><b>The biggest drain is Joriya Nalla, Dhanbad — 10.53 tonnes of BOD a day</b> (42.102 MLD, estimated), then Matkuria System (8.16 TPD) and Bachra Colliery drain (3.99 TPD). Only 3 of 81 drains have a published BOD reading at all — all in Phusro (17.91 MLD / 0.76 TPD); the other 55 loads are estimated from published flow × 250 mg/l raw-sewage BOD, and 23 drains have no load. All 81 drains are untapped. The 11 Damodar + 7 Barakar outfalls counted in the WB ADDA MPR (June 2020) have no rows at all — they are unnamed.</p>' +
      '<p><b>The worst station is Damodar near Mujher Mana village, after the confluence of Tamla Nallah (DAM-15) — BOD max 5.8 mg/l (2010), 5.2 mg/l (2019 &amp; 2021 window).</b> The highest latest BOD is 5.5 mg/l at Haldia D/S (DAM-17, 2010 maximum), where faecal coliform hit 1,000,000 MPN/100 ml (400× the bathing limit). The worst stretch is Dishergarh to Burdwan, Priority V; the Jharkhand stretch (Telmucho/Jarangdih/Ramgarh) is also Priority V (max BOD 3.5).</p>' +
      '<p><b>Not one of the 14 treatment plants can be shown meeting NGT norms — 0 fail, 14 not assessed.</b> No per-plant effluent lab values exist for any Damodar STP, so NGT compliance is ungradeable. 6 plants are operational (48.44 MLD), 7 under construction (232.00 MLD — including Dhanbad&rsquo;s 5 NMCG STPs, 192 MLD) and 1 proposed. 2 rows are grouped aggregates covering 18 physical plants (Bokaro 4 × 1.3 MLD, Dhanbad 14 × 0.64 MLD).</p>';
    $('#accountabilityText').innerHTML =
      '<p><b>Budgets:</b> 0 of 14 plants disclose any budget figure — no sanctioned cost, funds released/utilised, contractor or award date is published for any plant. Scheme-level figures exist but cannot be assigned to individual plants: Dhanbad NMCG ₹808.33 crore for 5 STPs + I&amp;D; Dhanbad AMRUT 2.0 ₹554.16 crore (overlap with the NMCG scheme unresolved); Phusro ~₹64 crore DPR for a superseded 15 MLD scheme; Asansol AMRUT 2.0 PPP ₹260.49 crore with no published capacity. No party attribution (who built each plant / who manages it now) has been compiled for Damodar plants; those lines appear only on Ganga plant cards.</p>' +
      '<p><b>Operators:</b> no operator is named per plant in the sources used.</p>';
    $('#methodText').innerHTML =
      '<p><b>Drains (81):</b> DC Dhanbad report, Jharkhand Monthly Progress Reports and the WB ADDA MPR (June 2020). 3 measured (all Phusro, 17.91 MLD / 0.76 TPD — Joriya BOD 54, Bodhi 35.25, Ghityatand 26.12 mg/l); 55 estimated as published flow × 250 mg/l raw-sewage BOD, the same method as the Ganga estimates; 23 unmeasured. Measured and estimated totals are always shown separately and never summed.</p>' +
      '<p><b>Treatment plants (14):</b> Jharkhand MPR Jul–Aug 2026 (NMCG, OA 673/2018) for Jharkhand rows and West Bengal MPR Dec 2025–Feb 2026, cross-checked against the CPCB National Inventory of STPs, March 2021. Capacity 284.44 MLD; utilisation known for 5 plants (32.91 MLD). 2 rows are grouped aggregates covering 18 physical plants; headline capacity counts each aggregate once. No plant could be confirmed on satellite imagery — all 14 plant points remain town centroids. Budgets from state/NMCG publications, joined by plant ID — all 14 rows undisclosed.</p>' +
      '<p><b>Water quality (19 stations):</b> snapshots, not a continuous series — 2010 CPCB annual maxima and 2022 figures that are 2019 &amp; 2021 window maxima; per-year columns are blank by design because the two vintages are not method-comparable, so no trend is computed. No post-2021 NWMP maxima published; no faecal streptococci anywhere; faecal coliform for 7 stations only, all 2010 maxima. 17 main-stem stations + 2 on the Barakar tributary.</p>' +
      '<p><b>Population:</b> a 10 km buffer around the Damodar centreline (OSM relation 12559153, 560.5 km; published length 592 km — the 31.5 km gap is unresolved), summed from GHSL GHS-POP R2023A (2020) — 13.45 million. The WorldPop 2020 cross-check is pending. Town populations are Census of India 2011; Rajrappa has no verified 2011 figure.</p>';
    $('#sourceList').innerHTML =
      '<li>DC Dhanbad report (2026 design flows) + Jharkhand Monthly Progress Reports — drain flows and loads</li>' +
      '<li>CPCB — Polluted River Stretches, 2022 (water quality, stretch priorities)</li>' +
      '<li>CPCB — National Inventory of Sewage Treatment Plants, March 2021 (plant list, capacities)</li>' +
      '<li>Jharkhand MPR, Jul–Aug 2026 (NMCG, OA 673/2018) — STP capacities, utilisation, compliance flag</li>' +
      '<li>West Bengal MPR, Dec 2025–Feb 2026 (NMCG, OA 673/2018) — Durgapur/Asansol STPs</li>' +
      '<li>NGT OA 200/2014 compliance affidavit, Govt. of Jharkhand, 27-Nov-2025 + UD&amp;HD report — Phusro/Ramgarh STP splits</li>' +
      '<li>NMCG 46th Executive Committee, 23-Dec-2022 — Dhanbad 5 STPs, 192 MLD, ₹808.33 crore</li>' +
      '<li>Islam et al. 2026 (Sci Rep 16:6972, WBPCB data 2011–2023) — Mujher Mana drinking-water suitability</li>' +
      '<li>Census of India 2011 (town populations); Election Commission of India / MyNeta (ADR) (MLAs — West Bengal 2026 winners)</li>' +
      '<li>GHSL GHS-POP R2023A 2020 (corridor population — non-government, labelled as such); WorldPop cross-check pending</li>' +
      '<li>OpenStreetMap (river centreline, relation 12559153) — non-government, labelled as such</li>';
    $('#gapsList').innerHTML =
      '<li><b>Almost no measured drain data</b> — no CPCB drain-monitoring report for the Damodar was found. Only 3 measured drains exist, all in Phusro, and the measured total (0.76 TPD) rests on the Joriya BOD-54 reading, which has a documented alternative interpretation (measured total would fall to 0.31 TPD).</li>' +
      '<li><b>The basin&rsquo;s biggest untreated loads after Dhanbad have no rows at all</b> — the WB ADDA MPR (June 2020) counts 11 Damodar + 7 Barakar outfalls in Asansol–Durgapur without naming them; they cannot be rowed honestly.</li>' +
      '<li><b>No STP effluent values anywhere</b> — NGT compliance is ungradeable for all 14 plants. The 5 MoEFCC &ldquo;meet&rdquo; rest on a single self-reported MPR flag — a data artefact, not a finding.</li>' +
      '<li><b>Budgets: 0 of 14 disclose anything.</b> Scheme-level figures exist (Dhanbad NMCG ₹808.33 crore; Dhanbad AMRUT 2.0 ₹554.16 crore — overlap with the NMCG scheme unresolved; Phusro ~₹64 crore DPR; Asansol AMRUT 2.0 PPP ₹260.49 crore) but cannot be assigned to individual plants.</li>' +
      '<li><b>No steel plant&rsquo;s actual discharge volume to the Damodar is published</b> — Bokaro Steel&rsquo;s own documents disagree ~40× (79.44 MLD generated vs ~1.6–2.3 MLD outfall spot flows). No basin aggregate exists (the Jharkhand MPR&rsquo;s 299.558 MLD / 379 industries is state-wide, not basin-specific).</li>' +
      '<li><b>Water quality is snapshots, not a series</b> — per-year columns are blank by design; no post-2021 NWMP maxima published; no faecal streptococci anywhere; faecal coliform for 7 stations only, all 2010 maxima. Telmucho Bridge station is unplaceable (no row).</li>' +
      '<li><b>Duplicate drain name kept as printed</b> — the DC Dhanbad report lists TWO &ldquo;Matkuria System&rdquo; rows (5.480 and 32.627 MLD, one shared 2026 design flow of 60 MLD); key on (name, flow), not name alone.</li>' +
      '<li><b>No plant-site coordinates</b> — a satellite check of the operational plants found no confirmable site; all 14 plant points remain town centroids. Damodar plant ids are STP-DAM-001…014, a new prefix that does not collide with any other river file.</li>' +
      '<li><b>No drain courses</b> — five Overpass lookups found no named OSM way for any drain (the only matches were the Garga and Katri rivers — tributary rivers, not drains).</li>' +
      '<li><b>WorldPop cross-check pending;</b> river length is 560.5 km on the OSM centreline vs 592 km published — the 31.5 km gap is unresolved (lower-course bifurcation at Beguahana).</li>' +
      '<li><b>West Bengal MLAs are the 2026 winners</b> (election 23/29 Apr 2026, results 4 May 2026); 63 AC mappings are medium-confidence.</li>' +
      '<li><b>Damodar towns have no religion shares and no 20-year ruling history compiled</b> — the flyout says so plainly.</li>';
  } else if (river === 'krishna') {
    kpi.innerHTML =
      '<div class="kpi"><div class="n"><span data-count="36" data-dec="0">36</span></div><div class="l">drains listed</div><div class="s">28 measured · 0 estimated · 8 never measured</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="3.18" data-dec="2">3.18</span> t/day</div><div class="l">measured BOD load into the river</div><div class="s">28 measured drains, all in Maharashtra — no estimated load exists</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="0" data-dec="0">0</span> of 73</div><div class="l">treatment plants meet NGT norms</div><div class="s">0 fail · 73 not assessed · 23 meet MoEFCC 2017 — a data limit, not a finding</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="88.9" data-dec="1">88.9</span>%</div><div class="l">plant utilisation</div><div class="s">196.38 of 220.95 MLD assessed capacity actually treated</div></div>' +
      '<div class="kpi"><div class="n">9.5M</div><div class="l">people in the 10 km corridor (2020)</div><div class="s">GHSL only — WorldPop cross-check pending</div></div>' +
      '<div class="kpi"><div class="n">1 of 73</div><div class="l">plants disclose any budget figure</div><div class="s">₹14.89 crore sanctioned · funds released: 0 of 73 · no O&amp;M figure anywhere</div></div>';
    $('#findingsText').innerHTML =
      '<p><b>The biggest drain is Sheri Nalla, Sangli — 0.89 tonnes of BOD a day</b> (27 MLD, BOD avg 33 mg/l), then Miraj Nalla (0.86 TPD) and Haripur Nalla (0.60 TPD). 28 of 36 drains are measured (100.10 MLD / 3.18 TPD, all in Maharashtra, from the MPCB 2019 action plan — the only per-drain flow+BOD table found for the whole basin, 2016–2018 vintage); 8 are unmeasured and none is estimated. All 36 drains are untapped. No per-drain data exists at all downstream of Sangli — Vijayawada (~157 MLD sewage), Kurnool, Amaravati and the other AP/TG towns are named as Krishna polluters in NGT OA 27/2016 with no named drain+flow in any public source found.</p>' +
      '<p><b>The worst station by BOD is Krishna-Venna Sangam, Mahuli (KRI-04) — 4.3 mg/l annual mean, 2024.</b> But BOD understates this river: five consecutive Karnataka stations sit at a faecal coliform median of 920 MPN/100 ml (2024 — very likely an MPN reporting cap, flagged as &ldquo;≥920&rdquo; in wq_NOTES.md), worst reach Ankali Bridge → D/S Narayanpura Dam; the highest single snapshot reached 1,840 (Mar 2023). PRS 2025: Karnataka Ankali→Devasagar Priority III; Maharashtra Ganpati Ghat→Kurundwad Priority IV; Telangana Gadwal→Wadapally Priority III. The Suryapet FC 160,000 figure (320×) could NOT be verified from the CWC bulletin itself — it is NOT in the dataset and must not be cited as verified.</p>' +
      '<p><b>Not one of the 73 treatment plants can be shown meeting NGT norms — 0 fail, 73 not assessed.</b> No per-parameter lab evidence exists for any plant. 28 plants are operational (220.95 MLD), 18 under construction, 23 proposed and 4 not in operation. Telangana has no operational Krishna STP at all (17 SBM 2.0 proposals, tenders drew no bidders 3×); Guntur has none either (124.50 MLD, all under construction / not in operation, due Mar 2026). Vijayawada flip: CPCB 2021 graded all seven plants &ldquo;Partially comply… except BOD&rdquo;; AP MPR Jan 2025 grades them &ldquo;Complied&rdquo; with utilised exactly equal to capacity at all seven (130/130 MLD) — implausible, needs APPCB lab data to re-grade.</p>';
    $('#accountabilityText').innerHTML =
      '<p><b>Budgets:</b> only 1 of 73 plants discloses any budget figure — ₹14.89 crore sanctioned for the Vijayawada Jakkampudi APTIDCO I–IV project (3.3 MLD, AMRUT list, Project Completed). Funds released is blank for all 73 plants. Scheme money exists but is un-split: Kurnool ₹131.84 crore AMRUT 2.0, Vijayawada ₹89.65 crore + ₹47.3 crore upgradations, AP small-ULB ₹1,372.68 crore, TG SBM ₹3,769.34 crore — recorded in stp_budgets_NOTES.md, never attributed to a plant. No party attribution (who built each plant / who manages it now) has been compiled for Krishna plants; those lines appear only on Ganga plant cards.</p>' +
      '<p><b>Operators:</b> technology is blank for 44 of 73 plants; no operator names for any of the 73 rows.</p>';
    $('#methodText').innerHTML =
      '<p><b>Drains (36):</b> MPCB 2019 action plan Tables 8 &amp; 9 (Maharashtra), NGT OA 27/2016 and state Monthly Progress Reports. 28 measured (100.10 MLD / 3.18 TPD, all Maharashtra, 2016–2018 vintage); 0 estimated — no drain has a published flow without a BOD, so the 250 mg/l estimation method was never invoked; 8 unmeasured. Measured and estimated totals are always shown separately and never summed.</p>' +
      '<p><b>Treatment plants (73):</b> Maharashtra MPR Aug 2025, Karnataka MPR Jul 2025, Telangana MPR Jun 2025–Feb 2026 and Andhra Pradesh MPR Jan 2025 (all NMCG, NGT OA 673/2018), cross-checked against the CPCB National Inventory of STPs, March 2021. Capacity 631.77 MLD (Andhra Pradesh 386.15, Maharashtra 165.30, Telangana 66.00, Karnataka 14.32); utilisation known for 28 plants (196.38 MLD). 3 rows are grouped aggregates covering 9 physical plants; headline capacity counts each aggregate once. 2 of the 73 plants are now plotted at their actual sites, verified on satellite imagery (Ajith Singh Nagar campus, Vijayawada); the rest remain town centroids. Budgets from state/NMCG publications, joined by plant ID — 72 of 73 rows undisclosed.</p>' +
      '<p><b>Water quality (35 stations):</b> snapshots, not a continuous series — 2023 KSPCB single-month samples (6 stations), 2024 NWMP annual means (34 stations), 2025 TGPCB means of 12 monthly readings (9 stations) and APPCB January single-month samples (8 stations). bod_trend is blank for every station. 34 stations carry CPCB NWMP 2024 published coordinates.</p>' +
      '<p><b>Population:</b> a 10 km buffer around the Krishna centreline (OSM relation 337204, 1,362.9 km; published ~1,400 km — the ~37 km gap is unresolved), summed from GHSL GHS-POP R2023A (2020) — 9.48 million. The WorldPop 2020 cross-check is pending. Town populations are Census of India 2011; 4 towns have no 2011 figure (Kirloskarwadi, Kupwad, Kudalasangama, Amaravati).</p>';
    $('#sourceList').innerHTML =
      '<li>MPCB 2019 action plan, Tables 8 &amp; 9 — per-drain flow+BOD (Maharashtra)</li>' +
      '<li>CPCB NWMP 2024, physicochemical + bectological tables — water-quality annual means/medians (34 stations)</li>' +
      '<li>CPCB — National Inventory of Sewage Treatment Plants, March 2021 (plant list, capacities)</li>' +
      '<li>Maharashtra MPR Aug 2025; Karnataka MPR Jul 2025; Telangana MPR Jun 2025–Feb 2026; Andhra Pradesh MPR Jan 2025 (all NMCG, NGT OA 673/2018) — STP capacities, utilisation, compliance flags</li>' +
      '<li>TGPCB Monthly Progress Report, Feb 2026, Annexure-VIII — 2025 monthly water quality (9 Telangana stations)</li>' +
      '<li>APPCB Monthly Progress Report, January 2025 — January 2025 water quality (8 AP stations)</li>' +
      '<li>KSPCB — Water Quality of Polluted River Stretches, March 2023 — March 2023 water quality (6 Karnataka stations)</li>' +
      '<li>CPCB — Polluted River Stretches, 2022 + 2025 (stretch priorities; Suryapet FC figure unverified — see wq_NOTES.md)</li>' +
      '<li>NGT OA 27/2016 (Krishna polluters) + NGT OA 13/2021 (Kurnool) — drain gaps, Kurnool STPs</li>' +
      '<li>AMRUT approved-projects list (amrut.mohua.gov.in) — Jakkampudi ₹14.89 crore, the only disclosed budget</li>' +
      '<li>Census of India 2011 (town populations); Election Commission of India / MyNeta (ADR) (MLAs)</li>' +
      '<li>GHSL GHS-POP R2023A 2020 (corridor population — non-government, labelled as such); WorldPop cross-check pending</li>' +
      '<li>OpenStreetMap (river centreline, relation 337204) — non-government, labelled as such</li>';
    $('#gapsList').innerHTML =
      '<li><b>Suryapet FC 160,000 (CWC Aug 2026) NOT retrievable from the bulletin itself</b> — reported by secondary sources only; it is in wq_NOTES.md only as unverified, NOT in the CSV. Do not cite it as verified. (The CPCB 2024 FC median at Vijayawada itself is 14.)</li>' +
      '<li><b>No per-drain data at all downstream of Sangli</b> — Vijayawada (~157 MLD sewage), Kurnool, Amaravati, Tadepalli, Macherla, Jaggayyapet, Avanigadda and Nagayalanka are all named in NGT OA 27/2016 as Krishna polluters, yet not one named drain with a flow exists for any of them in any public source found.</li>' +
      '<li><b>Kurnool&rsquo;s 14 Tungabhadra outfalls unnamed</b> (14 identified, 5 intercepted, 0 named — NGT OA 13/2021).</li>' +
      '<li><b>No TN/TP or per-plant effluent values for any plant</b> — NGT grading impossible for all 73 plants; all compliance is single-flag.</li>' +
      '<li><b>Technology blank for 44 of 73 plants;</b> no operator names for any of the 73 rows.</li>' +
      '<li><b>Budgets: 72 of 73 undisclosed.</b> Scheme money exists but is un-split: Kurnool ₹131.84 crore AMRUT 2.0, Vijayawada ₹89.65 crore + ₹47.3 crore upgradations, AP small-ULB ₹1,372.68 crore, TG SBM ₹3,769.34 crore.</li>' +
      '<li><b>Telangana has no operational Krishna STP at all</b> (17 SBM 2.0 proposals, tenders drew no bidders 3×); <b>Guntur has no operational STP at all</b> (124.50 MLD, all under construction / not in operation, due Mar 2026).</li>' +
      '<li><b>Vijayawada flip:</b> CPCB 2021 graded all seven plants &ldquo;Partially comply… except BOD&rdquo;; AP MPR Jan 2025 grades them &ldquo;Complied&rdquo; with utilised exactly equal to capacity at all seven (130/130 MLD) — implausible, needs APPCB lab data to re-grade.</li>' +
      '<li><b>Water quality is snapshots, not a series;</b> no per-station values for 2014–2022 except PRS maxima; no 2025 values for the 18 Karnataka/Maharashtra stations; no single pH value for 2024 (min–max only); no NWMP station upstream of Wai (Mahabaleshwar reach unmonitored).</li>' +
      '<li><b>Most plant points are still town centroids</b> — 2 of 73 plants are now plotted at their actual sites, verified on satellite imagery; the rest remain town centroids. Krishna plant ids are STP-KRI-001…073, a new prefix that does not collide with any other river file. Waddepalle (Musi confluence, 2.0 MLD proposed) is NOT in the Musi file, so it sits here (STP-KRI-030); Suryapet stays only in the Musi file.</li>' +
      '<li><b>No drain courses</b> — no published drain-course geometry or verifiable OSM way exists for any Krishna drain.</li>' +
      '<li><b>WorldPop cross-check pending;</b> river length is 1,362.9 km on the OSM centreline vs ~1,400 km published — the ~37 km gap is unresolved.</li>' +
      '<li><b>4 towns have no 2011 population figure</b> (Kirloskarwadi, Kupwad, Kudalasangama, Amaravati); Nandyal excluded by the method (59.62 km, sits on the Kunderu, not the Krishna main stem) despite being task-named.</li>' +
      '<li><b>Krishna towns have no religion shares and no 20-year ruling history compiled</b> — the flyout says so plainly.</li>';
  } else if (river === 'brahmaputra') {
    kpi.innerHTML =
      '<div class="kpi"><div class="n"><span data-count="27" data-dec="0">27</span></div><div class="l">drains listed</div><div class="s">0 measured · 0 estimated · 27 never measured</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="0" data-dec="2">0</span> t/day</div><div class="l">measured BOD load into the river</div><div class="s">no drain has a published flow — no load exists for any drain; 17 rows carry a published BOD only</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="0" data-dec="0">0</span> of 43</div><div class="l">treatment plants meet NGT norms</div><div class="s">0 fail · 43 not assessed · 0 meet MoEFCC 2017 — entirely a data limit, not a finding</div></div>' +
      '<div class="kpi"><div class="n">—</div><div class="l">plant utilisation</div><div class="s">no utilisation figure is published for either of the 2 operational plants (4 MLD)</div></div>' +
      '<div class="kpi"><div class="n">6.9M</div><div class="l">people in the 10 km corridor (2020)</div><div class="s">GHSL only — WorldPop cross-check pending</div></div>' +
      '<div class="kpi"><div class="n">0 of 43</div><div class="l">plants disclose any budget figure</div><div class="s">no sanctioned cost, funds, contractor or award date published for any plant</div></div>';
    $('#findingsText').innerHTML =
      '<p><b>No Brahmaputra drain has a published flow, so no BOD load exists for any of the 27 drains</b> — measured and estimated totals are both 0. 17 rows carry a published BOD (highest: Jonali Drain, Guwahati, 52.8 mg/l; Bharalu River 52.0 mg/l); 10 are name-only. All 27 drains are untapped. Guwahati&rsquo;s ~134.53 MLD city sewage cannot be split across drains without double-counting — the feeder drains flow into the Bharalu / Borsola / Silsako channels. Jorhat, Tezpur, Dhubri, Goalpara, Nagaon, Sualkuchi and North Guwahati have NO named drain in any source found.</p>' +
      '<p><b>The worst station is Bharalu at Guwahati (BRA-14) — BOD 31.9 mg/l annual mean 2024, dissolved oxygen 0.3 mg/l (effectively anoxic), faecal coliform median 2,800 MPN/100 ml.</b> The main stem itself is clean on annual means (BOD 2.0–2.5 mg/l, worst Pandu, Guwahati 2.5) — the pollution is concentrated in the Guwahati urban waters that drain into it. Worst stretch: main stem Bogibeel–Sualkuchi, 373 km, Priority IV (delisted in PRS 2025); Bharalu, Guwahati to Chilarai Nagar, Priority I (max BOD 76.0 in PRS 2022, 38.6 in PRS 2025).</p>' +
      '<p><b>The STP gap is the story: CPCB 2021 recorded zero STPs in Assam; 4.5 years later only 2 plants are operational (4 MLD — Nagaon 2 MLD, Aug 2024; Guwahati Borsola Beel 2 MLD, Jan 2025) against 435.53 MLD generated by the state&rsquo;s ULBs — a 99.1% gap on capacity alone.</b> 11 plants are under construction (25.80 MLD) and 30 proposed (217.00 MLD). No utilisation figure is published for either operational plant, and no compliance statement at all exists — 0 meet, 0 fail, 43 not assessed. 22 rows carry no capacity (SBM 2.0 Phase-III group totals, never split).</p>';
    $('#accountabilityText').innerHTML =
      '<p><b>Budgets:</b> 0 of 43 plants disclose any budget figure — no sanctioned cost, funds released/utilised, contractor or award date is published for any plant. One scheme-level figure exists: ₹1,460.37 crore approved for the three Guwahati JICA STPs (187 MLD combined) — kept at scheme level in stp_budgets_NOTES.md, never attributed to a single plant. No party attribution (who built each plant / who manages it now) has been compiled for Brahmaputra plants; those lines appear only on Ganga plant cards.</p>' +
      '<p><b>Operators:</b> no operator is named per plant in the sources used. No technology is published for any plant.</p>';
    $('#methodText').innerHTML =
      '<p><b>Drains (27):</b> Assam Action Plan for Brahmaputra (PCBA, 2020), Assam Monthly Progress Reports, CPCB polluted river stretches 2022/2025. 0 measured, 0 estimated, 27 unmeasured — no named drain has both a published flow and a published BOD, so no load is assigned to any row; 17 rows carry a published BOD. Guwahati&rsquo;s city sewage total (~134.53 MLD, 2021 MPR) is recorded in drains_NOTES.md, never as a load. Measured and estimated totals are always shown separately and never summed.</p>' +
      '<p><b>Treatment plants (43):</b> Assam MPR Aug–Nov 2025 (NMCG, OA 673/2018), cross-checked against the CPCB National Inventory of STPs, March 2021 (which recorded zero STPs in Assam). Capacity 246.80 MLD on the 21 rows with a published capacity; 22 rows carry no capacity (SBM 2.0 Phase-III group totals, never split). Utilisation is unknown — no figure is published for either operational plant. No plant could be confirmed on satellite imagery — all 43 plant points remain town centroids. Budgets from state/NMCG publications, joined by plant ID — all 43 rows undisclosed.</p>' +
      '<p><b>Water quality (16 stations):</b> 6 stations have a genuine multi-year series (2016–2019 annual means computed from the Action Plan&rsquo;s published monthly tables, plus the 2024 NWMP annual mean); the other 10 are snapshots only. bod_trend is blank throughout — the 2024 table shows an unexplained ~2 mg/l floor (no monthly BOD below 1.8 anywhere, vs frequent 0.4–1.5 values in 2016–2019) while exceedances moved the opposite way, so a single trend label would mislead. No flood-vs-lean split is published for the main-stem stations. 14 stations carry CPCB NWMP 2024 values; 2 (Borsola/Silsako) are 2020 snapshots.</p>' +
      '<p><b>Population:</b> a 10 km buffer around the Brahmaputra India-stretch centreline (OSM relation 1067987, 951.4 km; published India stretch 916 km — the 35.4 km gap is unresolved), summed from GHSL GHS-POP R2023A (2020) — 6.85 million. The WorldPop 2020 cross-check is pending. Town populations are Census of India 2011; Majuli has no Census town, so its row is a marker with a blank population.</p>';
    $('#sourceList').innerHTML =
      '<li>Assam Action Plan for Brahmaputra River, Priority-IV (PCBA, 2020) — station coordinates, monthly BOD Jan 2016–Mar 2020, worst stretch</li>' +
      '<li>CPCB NWMP 2024, physicochemical + bectological tables — water-quality annual means/medians (14 stations)</li>' +
      '<li>CPCB — National Inventory of Sewage Treatment Plants, March 2021 (Assam §4.4 — the zero baseline)</li>' +
      '<li>Govt. of Assam, Monthly Progress Report Aug–Nov 2025 (NMCG, NGT OA 673/2018) — STP inventory (primary for every row)</li>' +
      '<li>Action Taken Report, Govt. of Assam Dept of Housing &amp; Urban Affairs, 09/10/2024 (NGT) — ₹1,460.37 crore JICA approval; Nagaon 2 MLD operational</li>' +
      '<li>CPCB — Polluted River Stretches, 2022 + 2025 (Bharalu maxima; Borsola/Silsako delisted by 2025)</li>' +
      '<li>IIT Guwahati, Environmental Forensics (online 25 Apr 2026) + ACS ES&amp;T Water 2025 — discharge-point BOD, drinking-water THMs</li>' +
      '<li>Census of India 2011 (town populations); MyNeta (ADR) Assam 2026 winners list + ECI-compiled results (MLAs)</li>' +
      '<li>GHSL GHS-POP R2023A 2020 (corridor population — non-government, labelled as such); WorldPop cross-check pending</li>' +
      '<li>OpenStreetMap (river centreline, relation 1067987, India stretch only) — non-government, labelled as such</li>';
    $('#gapsList').innerHTML =
      '<li><b>No published per-drain inventory for the Brahmaputra</b> — not one named drain has both a published flow and a published BOD. The whole drains layer is 27 unmeasured rows; the measured and estimated load totals are both zero. A CPCB drain-monitoring round for the Brahmaputra would change this picture completely.</li>' +
      '<li><b>Guwahati&rsquo;s sewage cannot be split across drains</b> — the city sewage total (~134.53 MLD, 2021 MPR) cannot be apportioned: feeder drains flow into the Bharalu / Borsola / Silsako channels, so apportioning would double-count.</li>' +
      '<li><b>The STP gap is the story</b> — CPCB 2021 recorded zero STPs in Assam; 4.5 years later the state has 4 MLD operational against 435.53 MLD generated (99.1% gap on STP capacity alone). Guwahati has no citywide sewerage. No technology is published for any plant.</li>' +
      '<li><b>Utilisation and compliance are unknowable from the public record</b> — no utilisation figure for either operational plant; the MPR headline &ldquo;106.59 MLD utilised&rdquo; mixes STPs + hospital in-situ treatment + bioremediation and is not used. No compliance statement or lab evidence for any plant, either norm.</li>' +
      '<li><b>Budgets: 0 of 43 disclosed.</b> The only money figure is scheme-level (₹1,460.37 crore for the three Guwahati JICA STPs; original 2013 approval ₹1,178.75 crore for the whole project incl. 874 km sewers). The MPR&rsquo;s own gap arithmetic is internally inconsistent (see stps_NOTES.md).</li>' +
      '<li><b>Water quality is snapshots, not a series, for 10 of 16 stations;</b> bod_trend is blank throughout. No flood-vs-lean split for the main-stem stations; seasonal evidence is Guwahati-urban only (IIT Guwahati 2025). THMs 235.92–260.42 µg/l in drinking water (USEPA limit 80) are in wq_NOTES.md, not in the table.</li>' +
      '<li><b>CPCB NWMP 2024 scrambles longitudes for 9 of the 14 Assam stations</b> (e.g. Nimatighat plots in Bangladesh, Kacharighat in Nagaland) — plotted points use Action Plan coordinates, Nominatim place centroids, or the NWMP value where it checks out; every published-but-rejected value is recorded in wq_NOTES.md.</li>' +
      '<li><b>No plant-site coordinates</b> — a satellite check of the operational plants found no confirmable site; all 43 plant points remain town centroids. Brahmaputra plant ids are STP-BRA-001…043, a new prefix that does not collide with any other river file.</li>' +
      '<li><b>No drain courses</b> — no published drain-course geometry or verifiable OSM way exists for any Brahmaputra drain.</li>' +
      '<li><b>WorldPop cross-check pending;</b> river length is 951.4 km on the OSM centreline (India stretch) vs 916 km published — the 35.4 km gap is unresolved.</li>' +
      '<li><b>24 STP towns have no people.csv row</b> (smaller ULBs whose proposed/under-construction SBM 2.0 plants are plotted at town centroids; listed in COVERAGE_AND_GAPS.md, no rows added). Majuli is a marker row (no Census town).</li>' +
      '<li><b>Brahmaputra towns have no religion shares and no 20-year ruling history compiled</b> — the flyout says so plainly.</li>';
  } else if (river === 'narmada') {
    kpi.innerHTML =
      '<div class="kpi"><div class="n"><span data-count="47" data-dec="0">47</span></div><div class="l">drains listed</div><div class="s">0 measured · 41 estimated · 6 never measured</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="0" data-dec="2">0</span> t/day</div><div class="l">measured BOD load into the river</div><div class="s">no measured drain at all — estimated 41.60 t/day direct kept separate (Moti Nallah 8.00 TPD subsidiary excluded)</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="0" data-dec="0">0</span> of 51</div><div class="l">treatment plants meet NGT norms</div><div class="s">0 fail · 51 not assessed · 0 meet MoEFCC 2017 — entirely a data limit, not a finding</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="54.4" data-dec="1">54.4</span>%</div><div class="l">plant utilisation</div><div class="s">150.65 of 276.77 MLD assessed capacity actually treated</div></div>' +
      '<div class="kpi"><div class="n">7.2M</div><div class="l">people in the 10 km corridor (2020)</div><div class="s">GHSL only — WorldPop cross-check pending</div></div>' +
      '<div class="kpi"><div class="n">0 of 51</div><div class="l">plants disclose any budget figure</div><div class="s">no sanctioned cost, funds, contractor or award date published for any plant</div></div>';
    $('#findingsText').innerHTML =
      '<p><b>The biggest drain is Khandari Nallah, Jabalpur — 15.00 tonnes of BOD a day</b> (60 MLD, estimated), then Omti Nallah (12.50 TPD) and Moti Nallah (8.00 TPD). No measured drain load exists — no named Narmada drain has both a published flow and a published BOD. 41 drains are estimated (direct 188.43 MLD / 41.60 TPD; Moti Nallah 32 MLD / 8.00 TPD is subsidiary — it discharges into the Omti nala, not the river — and is kept separate), 6 are unmeasured. 45 of 47 drains are untapped. ~55 of the 102 nallahs still have no published names. The main stem looks mild on BOD — the pollution story is the nallahs and the 24 cities discharging without any treatment (NGT OA 71/2023).</p>' +
      '<p><b>The worst station is Hiran river after mixing the Pariyat river, Ganiyari (NAR-62) — BOD 3.1 mg/l (2024 mean), a tributary; worst on the main stem is 1.9 mg/l.</b> All 56 main-stem 2024 BOD means are ≤ 1.9 mg/l; the highest single 2024 main-stem reading is 2.9 mg/l (NAR-29, Shahganj). The worst stretch is Hanuwantia, Priority IV (PRS 2025, max BOD 7.4 in 2022–23); tributaries are worse (Hiran-after-Pariyat Priority III, max 14; Kunda Priority IV, max 10). Lowest DO annual minima: Shastradhara (Mandla) 0.4 mg/l — spot minima, flagged as such.</p>' +
      '<p><b>Not one of the 51 treatment plants can be shown meeting NGT norms — 0 fail, 51 not assessed.</b> No per-plant effluent/lab evidence exists anywhere. 31 plants are operational (276.77 MLD), 4 under trial run, 14 under construction and 1 proposed (Jabalpur AMRUT 2.0, 11 plants, 124 MLD). The brief&rsquo;s &ldquo;44 STPs, 1,136.41 MLD&rdquo; is statewide Madhya Pradesh, NOT the basin — the Narmada subset of that MPR is 4 plants / 51.55 MLD. Hoshangabad/Narmadapuram 21 MLD missed its NGT 31/12/2025 deadline (43.58% complete Mar 2026; contractor stopped work Jul 2022).</p>';
    $('#accountabilityText').innerHTML =
      '<p><b>Budgets:</b> 0 of 51 plants disclose any budget figure at plant level — no sanctioned cost, funds released/utilised, contractor or award date is published for any plant. Only verified scheme-level money: JNNURM Jabalpur sewerage Phase-I ₹78.01 crore + Phase-II ₹70.81 crore (Rajya Sabha USQ 1631, 2010, city-level, historical). The NRCP Jabalpur/Hoshangabad figure (₹14.33 crore sanctioned / ₹4.85 crore utilised) could NOT be verified against any published source read and is recorded as unverified at scheme level in stp_budgets_NOTES.md, never attributed to a plant. No party attribution (who built each plant / who manages it now) has been compiled for Narmada plants; those lines appear only on Ganga plant cards.</p>' +
      '<p><b>Operators:</b> no operator is named per plant in the sources used.</p>';
    $('#methodText').innerHTML =
      '<p><b>Drains (47):</b> NGT order 01.09.2025 (OA 71/2023) reproducing the CPCB per-drain sewage table for the 14 MP towns, plus MP/Gujarat Monthly Progress Reports. 0 measured — no named drain has both a published flow and a published BOD; 41 estimated as published flow × 250 mg/l raw-sewage BOD, the same method as the Ganga estimates (direct 188.43 MLD / 41.60 TPD; Moti Nallah 32 MLD / 8.00 TPD is subsidiary and kept separate); 6 unmeasured. Measured and estimated totals are always shown separately and never summed.</p>' +
      '<p><b>Treatment plants (51):</b> MP MPR Mar 2026 (NMCG, OA 673/2018) for MP rows and Gujarat MPR Jan 2026, cross-checked against the CPCB National Inventory of STPs, March 2021. Capacity 536.82 MLD (Madhya Pradesh 44 rows, Gujarat 7, Maharashtra 0); utilisation known for 31 plants (150.65 MLD). 1 row is a grouped aggregate covering 11 physical plants (Jabalpur AMRUT 2.0); headline capacity counts each aggregate once. 3 of the 51 plants are now plotted at their actual sites, verified on satellite imagery (Ankleshwar and Budhni campuses); the rest remain town centroids. Budgets from state/NMCG publications, joined by plant ID — all 51 rows undisclosed.</p>' +
      '<p><b>Water quality (63 stations):</b> snapshots, not a continuous series — CPCB 2014 annual means (17 stations) and NWMP 2024 annual means (63 stations), ten years apart, plus the three Gujarat stations&rsquo; monthly series (Jun 2021–Jan 2026). No MPPCB annual data for 2021–2023 (reports could not be retrieved). bod_trend is blank throughout. 56 main-stem stations + 7 on tributaries. Town areas are blank for 28 of 30 towns.</p>' +
      '<p><b>Population:</b> a 10 km buffer around the Narmada centreline (OSM relation 5405552, 1,382.7 km; published ~1,312 km — the 70.7 km gap is unresolved), summed from GHSL GHS-POP R2023A (2020) — 7.22 million. The WorldPop 2020 cross-check is pending. Town populations are Census of India 2011; all 30 towns have a verified figure.</p>';
    $('#sourceList').innerHTML =
      '<li>NGT OA 71/2023(CZ), order 01.09.2025 — CPCB per-drain sewage table for the 14 MP towns; 102 nallahs; 24 untreated cities</li>' +
      '<li>CPCB NWMP 2024, physicochemical + bectological tables — water-quality annual means/medians (63 stations)</li>' +
      '<li>CPCB — Water Quality Status of Indian Rivers, 2014 — 2014 annual means (17 stations)</li>' +
      '<li>CPCB — National Inventory of Sewage Treatment Plants, March 2021 (plant list, capacities)</li>' +
      '<li>Madhya Pradesh MPR, Mar 2026 (NMCG, NGT OA 673/2018) — MP STP capacities, utilisation (primary for MP rows)</li>' +
      '<li>Gujarat MPR, Jan 2026 (NMCG, NGT OA 673/2018) — Gujarat STP rows + monthly water quality (3 stations, Jun 2021–Jan 2026)</li>' +
      '<li>CPCB — Polluted River Stretches, 2025 (Hanuwantia Priority IV; tributary priorities)</li>' +
      '<li>cNarmada (IIT Gandhinagar &amp; IIT Indore) — Pollution Source Mapping for Narmada River Basin, September 2025 (industry aggregates)</li>' +
      '<li>Rajya Sabha Unstarred Question 1631, 11-03-2010 — JNNURM Jabalpur sewerage approvals (₹78.01 crore + ₹70.81 crore)</li>' +
      '<li>Census of India 2011 (town populations); Election Commission of India / MyNeta (ADR) (MLAs — MP 2023, Gujarat 2022)</li>' +
      '<li>GHSL GHS-POP R2023A 2020 (corridor population — non-government, labelled as such); WorldPop cross-check pending</li>' +
      '<li>OpenStreetMap (river centreline, relation 5405552) — non-government, labelled as such</li>';
    $('#gapsList').innerHTML =
      '<li><b>~55 of the 102 nallahs still have no published names</b> (Mandla&rsquo;s 16 small nallas, Bharuch&rsquo;s 12 petition drains, Dhar/Dharmapuri&rsquo;s unnamed outfall). No names were invented.</li>' +
      '<li><b>No per-drain BOD anywhere on the MP stretch;</b> no flow/BOD for Amlakhadi/Chhaprakhadi (Ankleshwar industrial khadis) or FETP spill volumes; no named drains for the Maharashtra stretch or Gujarat towns between the border and Bharuch.</li>' +
      '<li><b>No per-plant effluent/lab evidence anywhere</b> — NGT and MoEFCC compliance is ungradeable for all 52 plants. The MPRs&rsquo; blanket &ldquo;compliant&rdquo; flags are single self-reported state-return flags, recorded as a data artefact, not graded. Bharuch and Dabhoi are reported &ldquo;Non-Compliance (AR not within norms)&rdquo; in the Gujarat MPR — noted as reported non-compliance, not graded False, since the norm tested is unstated.</li>' +
      '<li><b>Budgets: 0 of 51 disclose anything at plant level.</b> Only verified scheme-level money: JNNURM Jabalpur sewerage Phase-I ₹78.01 crore + Phase-II ₹70.81 crore (2010, city-level, historical). The NRCP ₹14.33 crore / ₹4.85 crore figure could NOT be verified — recorded as unverified at scheme level, never in the CSV.</li>' +
      '<li><b>Narsinghpur 1,006 MLD is an extreme outlier</b> (~20× the next-largest MP district in the same compilation), reproduced exactly as published with a flag — most plausibly NTPC Gadarwara cooling water counted as industrial generation, or a data error; never use as a river load.</li>' +
      '<li><b>The &ldquo;44 STPs, 1,136.41 MLD&rdquo; figure is statewide Madhya Pradesh, NOT the basin</b> (Narmada subset: 4 plants / 51.55 MLD) — never present it as the basin figure.</li>' +
      '<li><b>No MPPCB annual data for 2021–2023</b> (reports could not be retrieved); water quality is snapshots, not a series (CPCB 2014 means + NWMP 2024 means, ten years apart). No estuary station — the dataset ends at Zanor (river-km ~1,331 of 1,384).</li>' +
      '<li><b>Three plants vanish from the MPRs without explanation</b> and are kept as flagged legacy rows (as_of 2022-12): Jabalpur Kathonda 50 MLD, Jabalpur Gulauatal 0.5 MLD (utilised 1.43 &gt; capacity — artefact), Mandla old 0.5 MLD.</li>' +
      '<li><b>Hoshangabad/Narmadapuram 21 MLD missed its NGT 31/12/2025 deadline</b> (43.58% complete Mar 2026; contractor stopped work Jul 2022).</li>' +
      '<li><b>Most plant points are still town centroids</b> — 3 of 51 plants are now plotted at their actual sites, verified on satellite imagery; the rest remain town centroids. Narmada plant ids are STP-NAR-001…052 except STP-NAR-030 (removed 2026-12-06 — same plant as Tapi STP-TAP-008), a new prefix that does not collide with any other river file.</li>' +
      '<li><b>No drain courses</b> — no published drain-course geometry or verifiable OSM way exists for any Narmada drain.</li>' +
      '<li><b>WorldPop cross-check pending;</b> river length is 1,382.7 km on the OSM centreline vs ~1,312 km published — the 70.7 km gap is unresolved.</li>' +
      '<li><b>Town-name trap:</b> drains use &ldquo;Narmadapuram&rdquo; (current official name, renamed 2022) while people.csv / stps.csv use &ldquo;Hoshangabad&rdquo; (Census 2011 name) — same town; join Narmadapuram drains to the Hoshangabad town row.</li>' +
      '<li><b>Narmada towns have no religion shares and no 20-year ruling history compiled</b> — the flyout says so plainly.</li>';
  } else if (river === 'periyar') {
    kpi.innerHTML =
      '<div class="kpi"><div class="n"><span data-count="44" data-dec="0">44</span></div><div class="l">drains listed</div><div class="s">9 measured · 0 estimated · 35 never measured</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="6.21" data-dec="2">6.21</span> t/day</div><div class="l">measured BOD load into the river</div><div class="s">measured only — a lower bound, not a basin total; 32 drains carry a BOD but no flow, including the worst Eloor/Edayar industrial drains</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="1" data-dec="0">1</span> of 11</div><div class="l">treatment plants meet NGT norms</div><div class="s">2 fail · 8 not assessed · 3 meet MoEFCC 2017</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="74.4" data-dec="1">74.4</span>%</div><div class="l">plant utilisation</div><div class="s">4.95 of 6.65 MLD assessed capacity actually treated</div></div>' +
      '<div class="kpi"><div class="n">3.0M</div><div class="l">people in the 10 km corridor (2020)</div><div class="s">GHSL only — WorldPop cross-check pending</div></div>' +
      '<div class="kpi"><div class="n">1 of 11</div><div class="l">plants disclose any budget figure</div><div class="s">₹193.32 crore sanctioned · funds released: 0 of 11 · no O&amp;M figure anywhere</div></div>';
    $('#findingsText').innerHTML =
      '<p><b>The biggest drain is Thoombungal Thodu, Kalamassery — 2.07 tonnes of BOD a day</b> (6.91 MLD × 300 mg/l), then Edapally Thodu (1.79 TPD) and the Aluva Thoittumugham Drain (0.87 TPD). Only 9 of 44 drains have a published flow and a published BOD at all — the other 35 carry no load, though 32 of them carry a BOD reading (highest: E-Drain, FACT PD, 640 mg/l). All 44 drains are untapped; no source states any drain is tapped.</p>' +
      '<p><b>The worst station is Azhikode Ferry, Kodungallur (PER-07) — BOD 2.2 mg/l</b> (2024 annual mean), and every one of the 14 stations&rsquo; annual means is within the 3 mg/l bathing limit. The story is faecal coliform and oxygen, not BOD: the highest faecal coliform is 1,400 MPN/100 ml at the Sewage Discharge Point, Aluva (PER-08, median), 6 of 14 stations exceed 500 MPN/100 ml as medians, and the lowest dissolved oxygen is 3.8 mg/l at Kalamassery (PER-11, annual minimum). The worst stretch is Pathalam to Kodungallur, Priority IV (PRS 2025, max BOD 6.4 mg/l in 2022–23).</p>' +
      '<p><b>Only 1 of the 11 treatment plants can be shown meeting NGT norms — Elamkulam STP 5 MLD, Kochi</b> — 2 fail and 8 have never been assessed. Kochi, the basin&rsquo;s biggest city, has just 6.65 MLD of operational municipal STP capacity and sewerage covering ~5% of the Corporation; Aluva, Kalamassery, Eloor, Perumbavoor, Angamaly and Kothamangalam have zero operational municipal STPs. 105 of the 116.08 proposed MLD (90%) is the two IURWTS plants at DPR stage — and the 55 MLD Elamkulam one was refused consent by KSPCB in Jan 2026.</p>';
    $('#accountabilityText').innerHTML =
      '<p><b>Budgets:</b> only 1 of 11 plants discloses any budget figure — ₹193.32 crore for the Elamkulam AMRUT 2.0 scheme (STP + connected sewer network + allied works, not the STP alone). Funds released is blank for all 11 plants, and no annual O&amp;M figure is published anywhere. Scheme-level money that cannot be attributed to one plant (IURWTS ₹1,300–1,700 crore unapproved revision; Idukki scheme ₹1,142.02 crore for 4 STPs; KWA state-wide ₹80,351 crore) is recorded in stp_budgets_NOTES.md only. No party attribution (who built each plant / who manages it now) has been compiled for Periyar plants; those lines appear only on Ganga plant cards.</p>' +
      '<p><b>Operators:</b> no operator is named per plant in the sources used — the Kochi STP programme is run by the Kerala Water Authority (KWA).</p>';
    $('#methodText').innerHTML =
      '<p><b>Drains (44):</b> KSPCB Action Plan for the Periyar polluted stretch, 30 May 2019, Table 3, as reproduced in cPeriyar, <i>Pollution Load &amp; Pollution Mapping: Periyar</i> (NRCD, Sept 2025, rev. July 2026), plus KSPCB drain-outfall monitoring in the same report and the NGT OA 396/2013 (SZ) thodus. 9 measured (27.95 MLD / 6.21 TPD — a lower bound, not a basin total); 0 estimated, deliberately — town sewage totals exist but there are no named unmeasured domestic drains to apportion them across, and the named Eloor/Edayar drains are industrial; 35 unmeasured (30 KSPCB-monitored drains with a published BOD but no flow, 3 Idukki resort drains, Kuzhikandam Thodu and Pallipuram Chal). Measured and estimated totals are always shown separately and never summed.</p>' +
      '<p><b>Treatment plants (11):</b> Kerala Monthly Progress Report in NGT OA 673/2018, March 2026, cross-checked against the CPCB National Inventory of STPs, March 2021, with compliance graded only from published per-plant lab values in the cPeriyar mapping report (Oct–Dec 2024). Capacity 123.94 MLD; utilisation known for 3 plants (4.95 MLD). 1 of the 11 plants is now plotted at its actual site, verified on satellite imagery (Elamkulam campus, Kochi); the rest remain town centroids. Budgets from state/KWA publications, joined by plant ID — 10 of 11 rows undisclosed.</p>' +
      '<p><b>Water quality (14 stations):</b> 2024 annual means only (CPCB NWMP 2024) — 7 main stem + 5 Eloor/Edayar branch + 2 tributaries. No annual values for 2021–2023 for any station; no 2014 snapshot (the CPCB 2014 table as retrieved contains no Kerala stations); no monthly series. No numeric heavy-metal concentrations anywhere (Kerala University 2025 study recorded qualitatively only). 0 stations with a genuine multi-year series.</p>' +
      '<p><b>Population:</b> a 10 km buffer around the Periyar centreline (OSM relation 11778217, 260.7 km; published length ~244 km — the 16.7 km gap is unresolved), summed from GHSL GHS-POP R2023A (2020) — 2,999,672 (~3.0 million). The WorldPop 2020 cross-check is pending. Town populations are Census of India 2011; all 15 towns have a verified figure.</p>';
    $('#sourceList').innerHTML =
      '<li>KSPCB — &ldquo;Action Plan for the Rejuvenation of Polluted River Stretch of River Periyar — Alwaye-Eloor to Kalamassery (Priority V)&rdquo;, 30 May 2019 (drain flows and BOD, as reproduced in cPeriyar)</li>' +
      '<li>cPeriyar — &ldquo;Pollution Load &amp; Pollution Mapping: Periyar&rdquo; (NRCD, Sept 2025, rev. July 2026) — drain-outfall monitoring, industrial profile</li>' +
      '<li>NGT OA 396/2013 (SZ) + OA 242/2016 + OA 262/2017 (thodus; Eloor industrial belt)</li>' +
      '<li>Kerala Monthly Progress Report in NGT OA 673/2018, March 2026 (STPs)</li>' +
      '<li>CPCB — National Inventory of Sewage Treatment Plants, March 2021 (plant list, capacities)</li>' +
      '<li>CPCB — National Water Quality Monitoring Programme bulletin 2024 (water-quality stations)</li>' +
      '<li>CPCB — Polluted River Stretches, 2025 (Pathalam–Kodungallur, Priority IV)</li>' +
      '<li>Census of India 2011 (town populations); Election Commission of India / MyNeta (ADR) (MLAs — Kerala 2026)</li>' +
      '<li>GHSL GHS-POP R2023A 2020 (corridor population — non-government, labelled as such); WorldPop cross-check pending</li>' +
      '<li>OpenStreetMap (river centreline, relation 11778217) — non-government, labelled as such</li>';
    $('#gapsList').innerHTML =
      '<li><b>32 drains carry a BOD but no flow</b> — their loads cannot be computed, including all the worst Eloor/Edayar industrial drains; Kuzhikandam Thodu and Pallipuram Chal have no flow or BOD at all.</li>' +
      '<li><b>No per-unit measured discharge to the river is published anywhere found</b> — every industrial volume is generation, capacity or an estimate; the three belt estimates (24.8 / 17.35 / ~260 MLD) disagree and are never blended.</li>' +
      '<li><b>No numeric heavy-metal concentrations</b> — the Kerala University 2025 study is recorded qualitatively from the Times of India report; the paper itself was not retrieved.</li>' +
      '<li><b>Budgets undisclosed for 10 of 11 plants;</b> funds released blank for all 11; no annual O&amp;M figure anywhere; no operator named per plant.</li>' +
      '<li><b>Water quality is 2024 snapshots only;</b> no annual values for 2021–2023, no 2014 snapshot, no monthly series.</li>' +
      '<li><b>No stations</b> on the ~30 km Bhoothathankettu–Kalady reach, the Edayar branch below Aluva-Eloor, or the Muttar branch between Purappallikadavu and Azhikode; no named drains for Kothamangalam, Perumbavoor, Angamaly, Kalady, Neriamangalam or the Chalakudy tributary system.</li>' +
      '<li><b>No tapped/interception status published for any drain.</b></li>' +
      '<li><b>No drain courses</b> — no published drain-course geometry or verifiable OSM way exists for any Periyar drain.</li>' +
      '<li><b>WorldPop cross-check pending;</b> river length is 260.7 km on the OSM centreline vs ~244 km published — the 16.7 km gap is unresolved.</li>' +
      '<li><b>Periyar towns have no religion shares and no 20-year ruling history compiled</b> — the flyout says so plainly.</li>' +
      '<li><b>Most plant points are still town centroids</b> — 1 of 11 plants is now plotted at its actual site, verified on satellite imagery (Elamkulam campus, Kochi); the rest remain town centroids.</li>';
  } else if (river === 'subarnarekha') {
    kpi.innerHTML =
      '<div class="kpi"><div class="n"><span data-count="27" data-dec="0">27</span></div><div class="l">drains listed</div><div class="s">0 measured · 25 estimated · 2 never measured</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="44.63" data-dec="2">44.63</span> t/day</div><div class="l">estimated BOD load into the river</div><div class="s">0 measured — every flowed drain is estimated from NEERI approximate flow × 250 mg/l raw-sewage BOD; the 2 Tata Steel works drains have no flow or BOD</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="0" data-dec="0">0</span> of 14</div><div class="l">treatment plants meet NGT norms</div><div class="s">0 fail · 14 not assessed · 0 meet MoEFCC 2017 — no per-plant effluent value published, so compliance cannot be graded at all</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="78.6" data-dec="1">78.6</span>%</div><div class="l">plant utilisation</div><div class="s">69.98 of 89.02 MLD operational capacity actually treated; trial-run Ranchi Zone-1 adds 5.92 MLD (75.90 total with a published basis)</div></div>' +
      '<div class="kpi"><div class="n">7.1M</div><div class="l">people in the 10 km corridor (2020)</div><div class="s">GHSL only — WorldPop cross-check pending</div></div>' +
      '<div class="kpi"><div class="n">1 of 14</div><div class="l">plants disclose any budget figure</div><div class="s">₹255.15 crore sanctioned · funds released: 0 of 14 · no O&amp;M figure anywhere</div></div>';
    $('#findingsText').innerHTML =
      '<p><b>No Subarnarekha drain has ever been measured.</b> The biggest drain is East Plant Basti Drain, Jamshedpur — 7.50 tonnes of BOD a day (30 MLD, estimated), then Kumariya Nallah (6.25 TPD), and Ghaghra Nallah, Ranchi, and Dimna Nallah, Mango (2.50 TPD each). All 25 flowed drains are estimated from NEERI approximate flows × 250 mg/l raw-sewage BOD; the 2 Tata Steel works drains have no flow or BOD. All 27 drains are untapped, and at least 10 Jamshedpur drains and 4 Mango drains are counted in official records but never named.</p>' +
      '<p><b>The worst station is on a tributary: Harmu River before meeting the Subarnarekha (SUB-28) — BOD 9.3 mg/l</b> (2024 annual mean), with Harmu near Harmu Bridge next at 7.6 mg/l. The worst main-stem station is Ring Road Bridge, Sembo, Nagri (SUB-01) at 2.6 mg/l — every main-stem 2024 annual mean is within the 3 mg/l bathing limit. The highest faecal coliform is 9,200 MPN/100 ml at Lakhannath (SUB-24, median, n=3 only), and the lowest dissolved oxygen is 2.9 mg/l at Hatia Road Bridge (SUB-03, annual minimum — its whole 2024 range was 2.9–3.4 mg/l, never once reaching 4 mg/l). The worst stretch is Hatia Road Bridge, Ranchi to Ghatshila Bridge, Priority IV (PRS 2025, max BOD 6.1 mg/l in 2022–23). A mass fish kill at Babudih on 1 Apr 2026 is before the NGT.</p>' +
      '<p><b>Not one of the 14 treatment plants can be shown meeting NGT norms — and not one can be shown failing either.</b> No per-plant effluent lab value is published for any plant, so compliance cannot be graded at all; the MPR&rsquo;s self-reported &ldquo;40 complying / 0 non-complying&rdquo; statewide flag is recorded as an artefact, not a grade. Jamshedpur reports 71.22 MLD of STP capacity at 80% utilisation on paper — while the NGT record says the municipal body&rsquo;s 18 drains discharge 122.05 MLD, all of it untreated, and its plants &ldquo;are not functioning&rdquo;. The 71.22 MLD is (mostly) the Tata Steel / JUSCO township system, not the municipal system. Mango (30.24 MLD), Jugsalai (5.4 MLD) and Kapali (unquantified) have no treatment at all; 354 of the 532.02 MLD (66.5%) is still proposed, including a single 265 MLD Ranchi scheme at inception-report stage.</p>';
    $('#accountabilityText').innerHTML =
      '<p><b>Budgets:</b> only 1 of 14 plants discloses any budget figure — ₹255.15 crore for the whole Adityapur Sewerage Scheme (STPs + sewerage network, 2020 vintage, not the STPs alone). Funds released is blank for all 14 plants, and no annual O&amp;M figure is published anywhere. The ₹72 crore Jamshedpur figure describes scheme-level money for a plant that does not exist — it is not a sanctioned cost on any budget row. No party attribution (who built each plant / who manages it now) has been compiled for Subarnarekha plants; those lines appear only on Ganga plant cards.</p>' +
      '<p><b>Operators:</b> no operator is named for any plant except JUSCO / Tata Steel at Jamshedpur.</p>';
    $('#methodText').innerHTML =
      '<p><b>Drains (27):</b> NEERI site-visit reports (published approximate flows, no BOD) for 25 drains, plus the 2 Tata Steel works drains (Susungharia Drain and Garam Nala Drain, named with no flow and no BOD). 0 measured — no drain in the basin has both a published flow and a published BOD; 25 estimated as published flow × 250 mg/l raw-sewage BOD, the same method as the Ganga estimates; 2 unmeasured. There is no published per-drain inventory for the Subarnarekha: the JSPCB action plan names no drain, and the NGT filings count drains but do not name them. Measured and estimated totals are always shown separately and never summed.</p>' +
      '<p><b>Treatment plants (14):</b> Jharkhand Monthly Progress Report in NGT OA 673/2018, Jul–Aug 2026 (NMCG), cross-checked against the CPCB National Inventory of STPs, March 2021. Capacity 532.02 MLD across 14 rows covering 27 physical plants; utilisation is derived from published percentages (100% / 80% / 16%), not published MLD — 69.98 MLD of 89.02 MLD operational capacity. The 532.02 MLD total may double-count up to 1.2 MLD (Mango Phase One vs the 24.8 MLD Mango scheme). 1 of the 14 plants is now plotted at its actual site, verified on satellite imagery (Ranchi Smart City plant, trial run); the rest remain town centroids. Budgets from state publications, joined by plant ID — 13 of 14 rows undisclosed.</p>' +
      '<p><b>Water quality (28 stations):</b> 2024 annual means/medians only (CPCB NWMP 2024) — 25 main stem + 3 tributaries (Kharkai and Harmu). No annual values for 2021–2023 for any station; no 2014 values; a 2012 snapshot is in wq_NOTES.md only. No bacteriological data exists for any Jharkhand station — the NWMP 2024 bectological table contains no Jharkhand Subarnarekha station at all. 0 stations with a genuine multi-year series.</p>' +
      '<p><b>Population:</b> a 10 km buffer around the Subarnarekha centreline (OSM relation 330736, 489.3 km; published length ~395 km — the 94.3 km gap is the river&rsquo;s sinuosity, documented in river_NOTES.md), summed from GHSL GHS-POP R2023A (2020) — 7,118,127 (~7.1 million). The WorldPop 2020 cross-check is pending. Town populations are Census of India 2011; all 17 towns have a verified figure. Balasore is excluded — it stands on the Budhabalanga, ~44 km from the nearest Subarnarekha reach.</p>';
    $('#sourceList').innerHTML =
      '<li>NEERI site-visit reports (drain flows, approximate)</li>' +
      '<li>Jharkhand Monthly Progress Reports in NGT OA 673/2018, Jul–Aug 2026 (NMCG) (STPs, drain counts)</li>' +
      '<li>NGT OA 144/2023 (Jamshedpur/JNAC drain counts and untreated flows; plants &ldquo;not functioning&rdquo;)</li>' +
      '<li>CPCB — National Inventory of Sewage Treatment Plants, March 2021 (plant list, capacities)</li>' +
      '<li>CPCB — National Water Quality Monitoring Programme bulletin 2024 (water-quality stations)</li>' +
      '<li>CPCB — Polluted River Stretches, 2025 (Hatia Road Bridge–Ghatshila Bridge, Priority IV)</li>' +
      '<li>JSPCB action plan (names no drain — cited as the gap)</li>' +
      '<li>Census of India 2011 (town populations); Election Commission of India / MyNeta (ADR) (MLAs — Jharkhand 2024, Odisha 2024, West Bengal 2026; Ghatsila 2025 by-election)</li>' +
      '<li>GHSL GHS-POP R2023A 2020 (corridor population — non-government, labelled as such); WorldPop cross-check pending</li>' +
      '<li>OpenStreetMap (river centreline, relation 330736) — non-government, labelled as such</li>';
    $('#gapsList').innerHTML =
      '<li><b>No per-drain BOD anywhere in the basin</b> — all 25 flowed drains are estimated at 250 mg/l; if the NEERI sampling results were ever published, estimated rows could become measured.</li>' +
      '<li><b>At least 10 Jamshedpur drains and 4 Mango drains are counted but unnamed;</b> the ULB drain-wise survey the NGT directed has not been found in the sources retrieved.</li>' +
      '<li><b>No bacteriological data for any Jharkhand station</b> — the NGT case&rsquo;s bathing-fitness question cannot be answered from this file for Ranchi or Jamshedpur.</li>' +
      '<li><b>No per-plant effluent lab values for any Subarnarekha STP</b> — NGT and MoEFCC compliance cannot be graded at all.</li>' +
      '<li><b>The Jamshedpur 71.22 MLD aggregate has no published per-plant split</b> — two named plants (Bara 30 + Kharkai 10 = 40 MLD) leave ~31 MLD and one plant unexplained; the 45 MLD JNAC STP&rsquo;s place inside or outside the aggregate is unknown.</li>' +
      '<li><b>The 92.743 vs 40 MLD industrial conflict is unresolved</b> — reported regional discharge is more than double reported city generation, and the 92.743 figure is repeated verbatim in three MPRs while the industry count moves 141 → 149.</li>' +
      '<li><b>Budgets undisclosed for 13 of 14 plants;</b> funds released blank for all 14; no annual O&amp;M figure anywhere.</li>' +
      '<li><b>Water quality is 2024 snapshots only;</b> no annual values for 2021–2023, no 2014 values, no monthly series; no stations on the ~55 km Chandil–Jamshedpur reach, between Ghatshila and Baharagora (~30 km), or on any tributary except Kharkai and Harmu.</li>' +
      '<li><b>No drain courses</b> — no published drain-course geometry exists for any Subarnarekha drain.</li>' +
      '<li><b>WorldPop cross-check pending;</b> river length is 489.3 km on the OSM centreline vs ~395 km published — the gap is sinuosity, documented in river_NOTES.md.</li>' +
      '<li><b>Subarnarekha towns have no religion shares and no 20-year ruling history compiled</b> — the flyout says so plainly.</li>' +
      '<li><b>Most plant points are still town centroids</b> — 1 of 14 plants is now plotted at its actual site, verified on satellite imagery (Ranchi Smart City plant, trial run); the rest remain town centroids.</li>';
  } else if (river === 'mahanadi') {
    kpi.innerHTML =
      '<div class="kpi"><div class="n"><span data-count="19" data-dec="0">19</span></div><div class="l">drains listed</div><div class="s">10 measured · 0 estimated · 9 never measured</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="10.06" data-dec="2">10.06</span> t/day</div><div class="l">measured BOD load into the river</div><div class="s">measured only — all 10 are Gangua drains at Bhubaneswar (2019 averages); the 9 unmeasured drains carry no load</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="0" data-dec="0">0</span> of 40</div><div class="l">treatment plants meet NGT norms</div><div class="s">0 fail · 40 not assessed · 0 meet MoEFCC 2017 — no per-plant effluent value published, so compliance cannot be graded at all</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="67.7" data-dec="1">67.7</span>%</div><div class="l">plant utilisation</div><div class="s">355.71 of 525.30 MLD operational capacity actually treated (shut-down Mattagajpur 33 MLD excluded)</div></div>' +
      '<div class="kpi"><div class="n">8.0M</div><div class="l">people in the 10 km corridor (2020)</div><div class="s">GHSL only — WorldPop cross-check pending</div></div>' +
      '<div class="kpi"><div class="n">3 of 40</div><div class="l">plants disclose any budget figure</div><div class="s">₹688.29 crore sanctioned · funds released: 0 of 40 · no O&amp;M figure anywhere</div></div>';
    $('#findingsText').innerHTML =
      '<p><b>The biggest drain is Patia Drain, Bhubaneswar — 2.72 tonnes of BOD a day</b> (17.00 MLD × 160 mg/l), then Ghatikia Drain (1.73 TPD) and Vani Vihar Drain (1.64 TPD). All 10 measured drains are Gangua drains at Bhubaneswar (107.25 MLD / 10.06 TPD, 2019 averages from the Odisha MPR Mar–Apr 2020 Annexure-2) — there is no per-drain inventory for the Mahanadi main stem at all. The other 9 drains carry no load: 3 Kathajodi points have a BOD but no flow, and Sambalpur&rsquo;s four nallahs are named with no numbers. All 19 drains are untapped. Cuttack generates 82.54 MLD and its Kathajodi outfalls are named with BODs but no flows; Chhattisgarh upstream names no drains at all.</p>' +
      '<p><b>The worst station is Gangua at Samantarapur (MAH-66, tributary) — BOD 12.9 mg/l</b> (2024 annual mean), with dissolved oxygen as low as 0.3 mg/l at Gangua Palasuni. All four Gangua stations record faecal coliform at 160,000 MPN/100 ml (2024 medians) — 320× the 500 bathing criterion, and the MPN reporting ceiling, so true values may be higher. The highest main-stem mean is Sheorinarayan at 3.0 mg/l; the main stem was Priority V in 2018 and is delisted by PRS 2025. The Gangua was Priority I (PRS 2022, max BOD 39.2) and is Priority III (PRS 2025, max 18).</p>' +
      '<p><b>Not one of the 40 treatment plants can be shown meeting NGT norms — and not one can be shown failing either.</b> No per-plant effluent lab value is published for any plant, so compliance cannot be graded at all; the MPRs&rsquo; self-reported &ldquo;12/12 complying&rdquo; (Odisha) and &ldquo;25/25 Complied&rdquo; (Chhattisgarh) flags are recorded as artefacts, not grades. A sixth of capacity (158.90 MLD, 17.8%) is still proposed, concentrated in cities with no working plant — Durg 77, Rajnandgaon 41 MLD. Cuttack&rsquo;s Mattagajpur 33 MLD plant is shut down (utilised 0), superseding CPCB 2021; Paradeep has no confirmed STP (FSTP-only); Subarnapur (Sonepur) has never had an STP proposal.</p>';
    $('#accountabilityText').innerHTML =
      '<p><b>Budgets:</b> only 3 of 40 plants disclose any budget figure — ₹688.29 crore sanctioned combined (Sambalpur ₹394.32 crore, Bhilai ₹189.57 crore, Korba ₹104.40 crore), all whole-scheme totals (STP + network), not STP-alone costs. Funds released is blank for all 40 plants, and no annual O&amp;M figure or contractor is published anywhere. Scheme-level costs that cannot be attributed to one plant (Cuttack JICA ~₹2,291 crore, Durg master plan ₹134.5 crore, Rajnandgaon ₹112.5 crore, Raipur AMRUT ₹247 crore, Raigarh ₹58.64 crore) are in stp_budgets_NOTES.md only. No party attribution (who built each plant / who manages it now) has been compiled for Mahanadi plants; those lines appear only on Ganga plant cards.</p>' +
      '<p><b>Operators:</b> no operator is named for any plant in the sources used.</p>';
    $('#methodText').innerHTML =
      '<p><b>Drains (19):</b> Odisha Monthly Progress Report, Mar–Apr 2020, Annexure-2 (2019 averages) — the only per-drain flow+BOD table in any source retrieved, and it covers only the Gangua. 10 measured (107.25 MLD / 10.06 TPD); 0 estimated — no population apportionment was applied, because the Annexure-2 flows already are the town totals (Gangua 107.25 MLD vs Bhubaneswar generation 114.97 MLD), so apportioning on top would double-count; 9 unmeasured. Later MPRs drop the Quantity column to &ldquo;-&rdquo; for every drain and report only monthly BOD/FC. Measured and estimated totals are always shown separately and never summed.</p>' +
      '<p><b>Treatment plants (40):</b> Odisha Monthly Progress Report in NGT OA 673/2018, July 2026, and Chhattisgarh Monthly Progress Report in NGT OA 673/2018, July 2026, cross-checked against the CPCB National Inventory of STPs, March 2021. Capacity 893.20 MLD; utilisation known for 28 plants (355.71 MLD). The shut-down Mattagajpur 33 MLD plant (utilised 0) is excluded from the utilisation denominator. Bhubaneswar&rsquo;s 5 plants / 183.5 MLD are excluded on basin grounds (they drain to the Daya/Chilika, not the Mahanadi). 6 of the 40 plants are now plotted at their actual sites, verified on satellite imagery (Cuttack, Sambalpur, Bilaspur and Bhilai campuses); the rest remain town centroids. Budgets from state publications, joined by plant ID — 37 of 40 rows undisclosed.</p>' +
      '<p><b>Water quality (87 stations):</b> 2024 annual means/medians/minima only (CPCB NWMP 2024) — 31 main stem + 56 tributary/distributary/coastal. No FC for 14 Chhattisgarh stations (TC-only); FS blank on 53 of 87 rows; pH has no annual mean published for any station (ranges only), so ph_latest is blank throughout. Six small coastal streams are included on CPCB&rsquo;s basin grouping (administrative, not hydrological). 0 stations with a genuine multi-year series.</p>' +
      '<p><b>Population:</b> a 10 km buffer around the Mahanadi centreline (OSM relation 7517721, 903.7 km; published figures span 851 km (CWC) to 900 km), summed from GHSL GHS-POP R2023A (2020) — 7,964,406 (~8.0 million). The WorldPop 2020 cross-check is pending. This is the Mahanadi corridor figure alone — Brahmani corridor buffers overlap it, so the two are never summed. Town populations are Census of India 2011; all 25 towns have a verified figure. Raipur is a flagged basin town (on the Kharun, 35.5 km from the main stem).</p>';
    $('#sourceList').innerHTML =
      '<li>Odisha Monthly Progress Reports in NGT OA 673/2018, Mar–Apr 2020 (Annexure-2) + July 2026 (STPs, drains)</li>' +
      '<li>Chhattisgarh Monthly Progress Report in NGT OA 673/2018, July 2026 (STPs)</li>' +
      '<li>CPCB — National Inventory of Sewage Treatment Plants, March 2021 (plant list, capacities)</li>' +
      '<li>CPCB — National Water Quality Monitoring Programme bulletin 2024 (water-quality stations)</li>' +
      '<li>CPCB — Polluted River Stretches, 2022 + 2025 (Gangua Priority I / III; Seonath Priority II; main stem delisted)</li>' +
      '<li>Census of India 2011 (town populations); Election Commission of India / MyNeta (ADR) (MLAs — Odisha 2024, Chhattisgarh 2023)</li>' +
      '<li>GHSL GHS-POP R2023A 2020 (corridor population — non-government, labelled as such); WorldPop cross-check pending</li>' +
      '<li>OpenStreetMap (river centreline, relation 7517721) — non-government, labelled as such</li>';
    $('#gapsList').innerHTML =
      '<li><b>No per-drain inventory for the Mahanadi main stem</b> — the only per-drain table covers the Gangua; Cuttack&rsquo;s drains never got a flow, Sambalpur&rsquo;s four nallahs are named with zero numbers, and Chhattisgarh upstream names no drains at all.</li>' +
      '<li><b>No per-plant effluent values</b> — NGT and MoEFCC compliance cannot be assessed for any of the 40 plants; the 0-meets-NGT figure must never be quoted as a finding.</li>' +
      '<li><b>Budgets undisclosed for 37 of 40 plants;</b> funds released/utilised for 0 of 40; no O&amp;M figures; no operators named.</li>' +
      '<li><b>Water quality is 2024 snapshots only;</b> no FC for 14 Chhattisgarh stations, FS blank on 53 of 87 rows, no pH annual mean anywhere.</li>' +
      '<li><b>A sixth of STP capacity (158.90 MLD) is still proposed;</b> Paradeep has no confirmed STP; Subarnapur has never had an STP proposal.</li>' +
      '<li><b>No drain courses</b> — no published drain-course geometry was found for any drain in the basin.</li>' +
      '<li><b>13 STP towns have no people.csv row</b> (Bhilai, Bilaspur, Champa, Durg, Kanker, Kawardha, Korba, Nava Raipur, Nawapara, Raigarh, Rajnandgaon, Sakti, Simga) — all on the Seonath/Arpa/Hasdeo/Kelo tributaries, which were not folded in.</li>' +
      '<li><b>WorldPop cross-check pending;</b> published river length is ambiguous (851–900 km) against the 903.7 km OSM centreline.</li>' +
      '<li><b>Mahanadi towns have no religion shares and no 20-year ruling history compiled</b> — the flyout says so plainly.</li>' +
      '<li><b>Most plant points are still town centroids</b> — 6 of 40 plants are now plotted at their actual sites, verified on satellite imagery; the rest remain town centroids.</li>';
  } else if (river === 'tapi') {
    kpi.innerHTML =
      '<div class="kpi"><div class="n"><span data-count="66" data-dec="0">66</span></div><div class="l">drains listed</div><div class="s">9 measured · 57 estimated · 0 never measured</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="0.67" data-dec="2">0.67</span> t/day</div><div class="l">measured BOD load into the river</div><div class="s">measured only — all 9 are Nepanagar–Burhanpur nallas (MP, May 2019); estimated 95.32 t/day kept separate</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="0" data-dec="0">0</span> of 84</div><div class="l">treatment plants meet NGT norms</div><div class="s">0 fail · 84 not assessed · 0 meet MoEFCC 2017 — no per-plant effluent value published, so compliance cannot be graded at all</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="66.1" data-dec="1">66.1</span>%</div><div class="l">plant utilisation</div><div class="s">1,387.09 of 2,098.29 MLD assessed capacity actually treated; 15 village plants (12.86 MLD) publish no utilisation and are excluded</div></div>' +
      '<div class="kpi"><div class="n">11.4M</div><div class="l">people in the 10 km corridor (2020)</div><div class="s">GHSL 11.38M vs WorldPop 11.22M — only 1.5% apart</div></div>' +
      '<div class="kpi"><div class="n">3 of 84</div><div class="l">plants disclose any budget figure</div><div class="s">₹335.35 crore across the three · funds released: 0 of 84 · no O&amp;M figure anywhere</div></div>';
    $('#findingsText').innerHTML =
      '<p><b>The biggest drain is Kotar-7, Surat — 18.75 tonnes of BOD a day</b> (75 MLD, estimated), then Varachha Creek (12.93 TPD) and Valak Creek (10.81 TPD). Only 9 of 66 drains have a published flow and a published BOD — the Nepanagar–Burhanpur nallas (14.50 MLD / 0.67 TPD, MP May 2019, catchment allocations, not gauged flows). The other 57 are estimated from published flows × 250 mg/l raw-sewage BOD (Gujarat 50 drains, 370.15 MLD; Bhusawal 7 nalas, 10.99 MLD apportioned from the town&rsquo;s published 11.00 MLD generation). 59 of 66 drains are untapped, 7 partially tapped. Surat&rsquo;s five textile CETPs (322.2 MLD load on 355.5 MLD capacity) are not a Tapi load — they discharge to khadis meeting the Mindhola estuary and the Gulf of Khambhat.</p>' +
      '<p><b>The worst station is Purna at Dhupeshwar (TAP-19, tributary) — BOD 7.3 mg/l</b> (2024 annual mean); the highest main-stem mean is Bhusawal at 5.7 mg/l, and the whole Gujarat and MP reaches sit at 1.0–2.0 mg/l. The lowest dissolved oxygen is 2.3 mg/l at Burai before its confluence (TAP-29). Faecal coliform is low: the highest median is 43 MPN/100 ml at Amravati at Dadhal (TAP-34); the raw maximum of 170 at Kukurmunda rests on a single reading. The worst stretch is the Pedhi, Priority III (PRS 2025, max BOD 12 in 2022–23); the Gujarat Tapi was delisted by PRS 2025.</p>' +
      '<p><b>Not one of the 84 treatment plants can be shown meeting NGT norms — and not one can be shown failing either.</b> No per-plant lab value and no inspection date is published for any plant, so compliance cannot be graded at all; Surat&rsquo;s MPR &ldquo;Compliance&rdquo; flags are unverifiable and recorded as artefacts, not grades. Surat runs 11 operational sites at 1,812.50 MLD and treats two-thirds of what they receive (1,243.48 MLD utilised, 68.6%) — yet a third of the basin&rsquo;s capacity (517.92 MLD) is still only proposed, including 6 Surat plants (470 MLD). Khadsad 100 MLD vanished from the Aug 2026 Gujarat MPR with no explanation, and utilisation swings month-to-month with no explanation (Dhoran Pardi 10.42 → 0.19 MLD between Jul and Aug 2026).</p>';
    $('#accountabilityText').innerHTML =
      '<p><b>Budgets:</b> only 3 of 84 plants disclose a budget figure — ₹335.35 crore across the three (Jalgaon Shivajinagar ₹172.42 crore, AMRUT scheme; Burhanpur 18 MLD ₹93.50 crore, AMRUT 2.0 DPR; Surat Saniya Hemad ₹69.43 crore, an SMC tender estimate, not a sanctioned cost). All three are whole-scheme or tender figures, not STP-alone costs. Funds released is blank for all 84 plants, and no annual O&amp;M figure is published anywhere. One contractor is published (Surjit Construction, Chopda, work order 04.10.2024). Scheme-level costs that cannot be attributed to one plant (NRCD ₹971.25 crore, SUDA DPR ₹591.67 crore, Dhule ₹721.69 crore, Surat NZ ₹108.91 crore, Bhesan ₹58.38 crore, Jalgaon other projects ₹382.5 + ₹292.82 crore) are in stp_budgets_NOTES.md only. No party attribution (who built each plant / who manages it now) has been compiled for Tapi plants; those lines appear only on Ganga plant cards.</p>' +
      '<p><b>Operators:</b> no operator is named for any plant in the sources used.</p>';
    $('#methodText').innerHTML =
      '<p><b>Drains (66):</b> Gujarat Monthly Progress Report drain table (published flows × 250 mg/l — the flows are measured, the loads are estimates), the MP Tapti Action Plan, May 2019, Table 4 (9 measured Nepanagar–Burhanpur nallas), and the Maharashtra MPR, September 2021 (Bhusawal sewage generation 11.00 MLD with 0.00 treatment, apportioned equally across the 7 named nalas). 9 measured (14.50 MLD / 0.67 TPD); 57 estimated (381.14 MLD / 95.32 TPD); 0 unmeasured. There is no consolidated per-drain inventory for the Tapi — the Gujarat Revised Action Plan&rsquo;s Tables 3/4/5 (drain particulars, drain water quality, sub-tributary effluent) are known to exist but could not be downloaded. Measured and estimated totals are always shown separately and never summed.</p>' +
      '<p><b>Treatment plants (84):</b> Gujarat Monthly Progress Report in NGT OA 673/2018, August 2026, Maharashtra MPR July 2025 and MP MPRs, cross-checked against the CPCB National Inventory of STPs, March 2021. Capacity 2,777.39 MLD across 84 rows covering 87 physical plants; utilisation known for 29 plants (1,387.09 MLD). The 15 village plants (Tapi Suddhikaran clusters, 12.86 MLD) are operational but publish no utilisation, technology or budget, so they are excluded from the utilisation denominator. Khadsad 100 MLD and Tarsadi 9 MLD are excluded (see gaps). 13 of the 84 plants are now plotted at their actual sites, verified on satellite imagery (9 Surat campuses, plus Nandurbar, Kamrej and Vyara); the rest remain town centroids. Budgets from state publications, joined by plant ID — 81 of 84 rows undisclosed.</p>' +
      '<p><b>Water quality (34 stations):</b> 2024 annual means/medians/minima only (CPCB NWMP 2024) — 16 main stem + 18 tributary/coastal. No multi-year annual-mean series anywhere; the 2013 comparison is two points, 11 years apart, in wq_NOTES.md only, not a trend. Faecal streptococci sit at the 2 MPN/100 ml reporting floor at all 28 stations where published — effectively uninformative. No NWMP 2024 station at the Multai origin, in the estuary below ONGC Bridge, or at Prakasha; no 2024 station for Morna (2013 BOD mean 26.6, max 78 — current state unknown).</p>' +
      '<p><b>Population:</b> a 10 km buffer around the Tapi centreline (OSM relation 6048892, 792.9 km; published length 724 km — the 68.9 km gap is unresolved), summed from GHSL GHS-POP R2023A (2020) — 11,381,919 (~11.4 million) — with a WorldPop 2020 cross-check of 11,216,301, only 1.5% apart. Town populations are Census of India 2011; all 38 towns have a verified figure. Four flagged district HQs fail the 10 km corridor test and are included on the Mahanadi Raipur precedent: Jalgaon 12.16 km, Betul 15.71 km, Nandurbar 16.19 km, Vyara 16.21 km.</p>';
    $('#sourceList').innerHTML =
      '<li>Gujarat Monthly Progress Reports in NGT OA 673/2018, August 2026 (drains, STPs)</li>' +
      '<li>MP Tapti Action Plan, May 2019, Table 4 (Nepanagar–Burhanpur nalla flows and BOD)</li>' +
      '<li>Maharashtra Monthly Progress Report, September 2021 (Bhusawal generation and nalas) + July 2025 (STPs)</li>' +
      '<li>CPCB — National Inventory of Sewage Treatment Plants, March 2021 (plant list, capacities)</li>' +
      '<li>CPCB — National Water Quality Monitoring Programme bulletin 2024 (water-quality stations)</li>' +
      '<li>CPCB — Polluted River Stretches, 2025 (Pedhi Priority III; Gujarat Tapi delisted)</li>' +
      '<li>NGT OA 50/2018 order, 21.09.2020 (NRCD sanction and SUDA/SMC scheme figures — NOTES only)</li>' +
      '<li>Census of India 2011 (town populations); Election Commission of India / MyNeta (ADR) (MLAs — MP 2023, Maharashtra 2024, Gujarat 2022)</li>' +
      '<li>GHSL GHS-POP R2023A and WorldPop 2020 (corridor population — non-government, labelled as such)</li>' +
      '<li>OpenStreetMap (river centreline, relation 6048892) — non-government, labelled as such</li>';
    $('#gapsList').innerHTML =
      '<li><b>No per-drain BOD for the 50 Gujarat drains</b> — the Gujarat Revised Action Plan&rsquo;s Tables 3/4/5 are known to exist but could not be downloaded; if retrieved, some or all Gujarat rows could become measured.</li>' +
      '<li><b>No compliance evidence at all</b> — 84/84 ungraded; no per-plant lab value, no inspection date anywhere.</li>' +
      '<li><b>Budgets undisclosed for 81 of 84 plants;</b> funds released/utilised for 0 of 84; no annual O&amp;M figure anywhere; one contractor only.</li>' +
      '<li><b>A third of capacity (517.92 MLD) is still proposed;</b> Khadsad 100 MLD vanished from the Aug 2026 Gujarat MPR with no explanation; Tarsadi 9 MLD&rsquo;s basin is unresolved (likely Kim, not Tapi) — both excluded.</li>' +
      '<li><b>Water quality is 2024 snapshots only;</b> no trend for any station; no NWMP 2024 station at the Multai origin, in the estuary below ONGC Bridge, or at Prakasha; no 2024 station for Morna.</li>' +
      '<li><b>Maharashtra beyond Bhusawal is blank</b> — no named drain on the Tapi main stem for Raver, Faizpur, Savda, Muktainagar, Nandurbar or Shahada.</li>' +
      '<li><b>No drain courses</b> — no published drain-course geometry was found for any drain in the basin.</li>' +
      '<li><b>Zero published actual discharge volumes for every industrial unit except Reliance Hazira (44.702 MLD);</b> Surat&rsquo;s five textile CETPs (322.2 MLD) do not discharge to the Tapi and are boundary markers only.</li>' +
      '<li><b>Tapi towns have no religion shares and no 20-year ruling history compiled</b> — the flyout says so plainly.</li>' +
      '<li><b>Most plant points are still town centroids</b> — 13 of 84 plants are now plotted at their actual sites, verified on satellite imagery (9 Surat campuses, plus Nandurbar, Kamrej and Vyara); the rest remain town centroids. River length is 792.9 km on the OSM centreline vs 724 km published — the 68.9 km gap is unresolved.</li>';
  } else if (river === 'betwa') {
    kpi.innerHTML =
      '<div class="kpi"><div class="n"><span data-count="13" data-dec="0">13</span></div><div class="l">drains listed</div><div class="s">5 measured · 7 estimated · 1 never measured</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="0.18" data-dec="2">0.18</span> t/day</div><div class="l">measured BOD load into the river</div><div class="s">measured only — 25.00 MLD of the 25.30 MLD is Piliya Nallah&rsquo;s monsoon-maximum storm flow; estimated 8.23 t/day kept separate</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="0" data-dec="0">0</span> of 24</div><div class="l">treatment plants meet NGT norms</div><div class="s">0 fail · 24 not assessed · 0 meet MoEFCC 2017 — no per-plant effluent value published, so compliance cannot be graded at all</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="68.8" data-dec="1">68.8</span>%</div><div class="l">plant utilisation</div><div class="s">33.20 of 48.25 MLD operational capacity actually treated</div></div>' +
      '<div class="kpi"><div class="n">3.6M</div><div class="l">people in the 10 km corridor (2020)</div><div class="s">GHSL 3.63M vs WorldPop 3.59M — only 1.2% apart</div></div>' +
      '<div class="kpi"><div class="n">1 of 24</div><div class="l">plants disclose any budget figure</div><div class="s">₹22.00 crore sanctioned · funds released: 0 of 24 · no O&amp;M figure anywhere</div></div>';
    $('#findingsText').innerHTML =
      '<p><b>The biggest drain by load is Bayana Nala, Lalitpur — 5.00 tonnes of BOD a day</b> (20.00 MLD, estimated), then the four Vidisha drains at 0.63 TPD each (Gaushala, Cowshed, Chorghat and Cemetery). Only 5 of 13 drains have a published flow and a published BOD: the 4 Mandideep drains (0.30 MLD / 0.00 TPD — all four loads round to 0.00) and Piliya Nallah, Vidisha (25.00 MLD / 0.18 TPD — a monsoon-maximum storm flow, not a dry-weather flow, so the measured total is dominated by one wet-weather number). The other 7 are estimated from published flows × 250 mg/l raw-sewage BOD (32.80 MLD / 8.23 TPD); Jatrapura Nalla, Vidisha, is unmeasured and partially tapped. 12 of 13 drains are untapped.</p>' +
      '<p><b>The worst station is Betwa before its Yamuna confluence at Hamirpur (BET-13) — BOD 3.4 mg/l</b> (2024 annual mean, n=11), the only station above the 3 mg/l bathing criterion on annual means. The highest faecal coliform is 6,400 MPN/100 ml at Kanjia road bridge (BET-09, median, n=4, range 2–350,000); the lowest dissolved oxygen is 4.3 mg/l at the Vidisha intake well (BET-05) — no station falls below the 4 mg/l criterion. The worst stretch is Kanjia road bridge → downstream after mixing of the Bais at Vidisha, Priority II (PRS 2025, max BOD 20.4 in 2022–23). The headline &ldquo;improvement&rdquo; (20.4 → 4.2) is max-to-max, not mean-to-mean — no 2022–23 annual mean is published, so no mean-to-mean trend exists. The water quality itself is contested: MPPCB 2023–24 says Category B, average BOD ~3 mg/l at Charnteerth Ghat, while the NGT inspection of Aug 2024 found only 12.2 MLD reaching the 22.25 MLD Jatrapura STP, with ~10 MLD untreated entering the river. No winner is picked; the NWMP 2024 annual mean at the same station is 2.1 mg/l (n=10), a third independent figure.</p>' +
      '<p><b>Not one of the 24 treatment plants can be shown meeting NGT norms — and not one can be shown failing either.</b> No per-plant lab value is published for any plant, so compliance cannot be graded at all; Vidisha&rsquo;s MPR &ldquo;Compliant&rdquo; and Jhansi&rsquo;s &ldquo;Not-Achieving&rdquo; flags are recorded as artefacts, not grades. Only 2 of 24 rows are operational (Vidisha 22.25 MLD and Jhansi 26 MLD, 48.25 MLD together); 20 of 24 rows (65.65 MLD) are still proposed, including all 5 Mandideep plants (10 MLD) at the head of the Priority II stretch. Lalitpur town has no STP row anywhere in the UP MPR. Bhopal&rsquo;s 15 operational STPs (178.53 MLD) are excluded as a group — the city straddles the Betwa/Narmada divide and no per-plant discharge routing is published — and Sagar&rsquo;s 43 MLD operational plant is Ken, not Betwa.</p>';
    $('#accountabilityText').innerHTML =
      '<p><b>Budgets:</b> only 1 of 24 plants discloses any budget figure — ₹22.00 crore for the whole-town Vidisha AMRUT sewerage scheme (not the 22.25 MLD STP alone). Funds released is blank for all 24 plants, and no annual O&amp;M figure or contractor is published anywhere. One unused figure is flagged in stp_budgets_NOTES.md: an AMRUT &ldquo;Sewerage System&rdquo; ₹374.41 crore project whose city cannot be identified from the published record. No party attribution (who built each plant / who manages it now) has been compiled for Betwa plants; those lines appear only on Ganga plant cards.</p>' +
      '<p><b>Operators:</b> no operator is named for any plant in the sources used. Jhansi is classified operational (22 MLD utilisation published), but the same UP MPR also lists it &ldquo;commissioned &amp; under trial&rdquo; and dates it 2024 vs 2021 in Annexure-1 — both are recorded as alternates.</p>';
    $('#methodText').innerHTML =
      '<p><b>Drains (13):</b> MPPCB Betwa Action Plan, 2019, section III datasheets (Mandideep drains and Piliya Nallah), the NGT inspection of Aug 2024 (Vidisha, ~10 MLD untreated) and JJM Namami Gange live tables, 2026 (Lalitpur, Hamirpur). 5 measured (25.30 MLD / 0.18 TPD — dominated by Piliya Nallah&rsquo;s monsoon maximum); 7 estimated as published flow × 250 mg/l raw-sewage BOD, the same method as the Ganga estimates; 1 unmeasured (Jatrapura Nalla, Vidisha — no flow published). There is no consolidated per-drain inventory for the Betwa. Measured and estimated totals are always shown separately and never summed.</p>' +
      '<p><b>Treatment plants (24):</b> MP Monthly Progress Report in NGT OA 673/2018, July 2026, and UP Monthly Progress Report, September 2024, cross-checked against the CPCB National Inventory of STPs, March 2021. Capacity 126.00 MLD across 24 rows covering 26 physical plants (the Vidisha row covers the action plan&rsquo;s 3 STPs: 7.75 + 7.75 + 6.75 = 22.25 MLD); utilisation known for 2 plants (33.20 MLD). The Vidisha utilisation is 11.2 MLD (Jul 2026 MPR) vs 12.2 MLD reaching the plant (NGT Aug 2024 inspection) — two vintages, both recorded. No plant could be confirmed on satellite imagery — all 24 plant points remain town centroids. Budgets from state publications, joined by plant ID — 23 of 24 rows undisclosed.</p>' +
      '<p><b>Water quality (13 stations):</b> 2024 annual means/medians/minima only (CPCB NWMP 2024) — 11 Madhya Pradesh + 2 Uttar Pradesh. NWMP 2023 was not retrievable (the CPCB 2023 PDF timed out) — a 2023 parse is the top follow-up: it would verify the 20.4 maximum and supply the missing half of a two-year series. PRS 2025 Annexure II is column-shifted; the five MP 2022–23 maxima are attributed in reading order, corroborated by Annexure X and Ground Report for the 20.4. 0 stations with a genuine multi-year series.</p>' +
      '<p><b>Population:</b> a 10 km buffer around the Betwa centreline (OSM relation 6100712, 628.1 km; published length 590 km — the 38.1 km gap is unresolved; the MPPCB Betwa Action Plan, 2019, says ~654 km), summed from GHSL GHS-POP R2023A (2020) — 3,629,202 (~3.6 million) — with a WorldPop 2020 cross-check of 3,587,047, only 1.2% apart. Town populations are Census of India 2011; all 24 towns have a verified figure. Jhansi (11.28 km) and Lalitpur (13.83 km) are flagged district HQs beyond the 10 km corridor test.</p>';
    $('#sourceList').innerHTML =
      '<li>MPPCB — Betwa Action Plan, 2019 (drain datasheets, STP proposals, industry claims)</li>' +
      '<li>NGT inspection, August 2024 (Vidisha STP inflow, untreated flows) — via Ground Report, 6 Feb 2026</li>' +
      '<li>JJM Namami Gange live tables, 2026 (Lalitpur and Hamirpur drain flows; river-wise summary, 24 Nov 2026)</li>' +
      '<li>MP Monthly Progress Report in NGT OA 673/2018, July 2026 + UP Monthly Progress Report, September 2024 (STPs)</li>' +
      '<li>CPCB — National Inventory of Sewage Treatment Plants, March 2021 (plant list, capacities)</li>' +
      '<li>CPCB — National Water Quality Monitoring Programme bulletin 2024 (water-quality stations)</li>' +
      '<li>CPCB — Polluted River Stretches, 2025 (Kanjia–Bais Priority II; UP stretch Priority V)</li>' +
      '<li>Census of India 2011 (town populations); Election Commission of India / MyNeta (ADR) (MLAs — MP 2023, UP 2022)</li>' +
      '<li>GHSL GHS-POP R2023A and WorldPop 2020 (corridor population — non-government, labelled as such)</li>' +
      '<li>OpenStreetMap (river centreline, relation 6100712) — non-government, labelled as such</li>';
    $('#gapsList').innerHTML =
      '<li><b>No compliance evidence at all</b> — 24/24 ungraded; no per-plant lab value, no inspection date anywhere.</li>' +
      '<li><b>Budgets undisclosed for 23 of 24 plants;</b> funds released/utilised for 0 of 24; no annual O&amp;M figure anywhere; no contractor published.</li>' +
      '<li><b>20 of 24 rows (65.65 MLD) are still proposed;</b> Lalitpur town has no STP row anywhere in the UP MPR.</li>' +
      '<li><b>Bhopal&rsquo;s 15 operational STPs (178.53 MLD) + 3 under construction (95 MLD) are excluded as a group</b> — the biggest open scope item; no per-plant discharge routing is published.</li>' +
      '<li><b>Water quality is 2024 snapshots only;</b> NWMP 2023 was not retrievable; no station at the origin, Bhopal reach, Ganj Basoda, Rajghat/Parichha, or on the Bina river.</li>' +
      '<li><b>The 20.4 → 4.2 &ldquo;improvement&rdquo; is max-to-max, not mean-to-mean;</b> the MPPCB-vs-NGT water-quality contest is unresolved.</li>' +
      '<li><b>Zero published actual discharge volumes for any of the 27 industrial units</b> — the MPPCB plan&rsquo;s zero-discharge assertion is a claim, never a measured 0, and a 2011–12 CPCB study directly contradicts it.</li>' +
      '<li><b>No drain courses</b> — no published drain-course geometry was found for any drain in the basin (the OSM-way check could not be run — Overpass returned 502/empty on 28 Nov 2026).</li>' +
      '<li><b>Betwa towns have no religion shares and no 20-year ruling history compiled</b> — the flyout says so plainly.</li>' +
      '<li><b>No plant-site coordinates</b> — a satellite check of the operational plants found no confirmable site; all 24 plant points remain town centroids. River length is 628.1 km on the OSM centreline vs 590 km published — the 38.1 km gap is unresolved.</li>';
  } else if (river === 'mahi') {
    kpi.innerHTML =
      '<div class="kpi"><div class="n"><span data-count="1" data-dec="0">1</span></div><div class="l">drain listed</div><div class="s">1 measured · 0 estimated · 0 unmeasured — a one-outfall river</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="4.10" data-dec="2">4.10</span> t/day</div><div class="l">measured BOD load into the river</div><div class="s">one measured drain only (VECL outfall at J-Point, Sep 2022 snapshot); no estimated drains</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="9" data-dec="0">9</span> of 54</div><div class="l">treatment plants meet NGT norms</div><div class="s">7 fail · 38 not assessed · 13 meet MoEFCC 2017 — all 9 that meet are Vadodara plants, which drain to the Vishwamitri, not the Mahi</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="71.1" data-dec="1">71.1</span>%</div><div class="l">plant utilisation</div><div class="s">603.49 of 848.52 MLD operational capacity actually treated</div></div>' +
      '<div class="kpi"><div class="n">4.8–5.1M</div><div class="l">people in the 10 km corridor (2020)</div><div class="s">GHSL 4.84M vs WorldPop 5.09M — a range, not one number</div></div>' +
      '<div class="kpi"><div class="n">3 of 54</div><div class="l">plants disclose any budget figure</div><div class="s">₹242.31 crore sanctioned · funds released/utilised: 0 of 54 · no O&amp;M figure anywhere</div></div>';
    $('#findingsText').innerHTML =
      '<p><b>The Mahi has a single listed drain — the VECL Effluent Channel outfall at J-Point, Sarod — 52.5 MLD at BOD 78 mg/l, 4.10 tonnes of BOD a day</b> (Sept 2022 snapshot). There is no drain inventory for the Mahi at all: no named municipal drain or flow is published for Sevalia, Vasad, Godhra, Dahod, Ratlam, Jaora or Banswara, and the Mini river&rsquo;s industrial + domestic load is documented but unflowed.</p>' +
      '<p><b>The worst stretch is Sevalia to Bahadarpur — Priority IV (PRS 2025, BOD 4.5–7 mg/l); in PRS 2022 it was Kotna to Mujpur, Priority III, max BOD 12.0 mg/l at Umeta Bridge.</b> The highest 2024 annual mean is 2.9 mg/l at Mahi Dam, Bhor Khera (MHI-05, n=2) — no station&rsquo;s 2024 mean exceeds the 3 mg/l bathing criterion, and every 2024 faecal coliform median is far below the 500 MPN/100 ml criterion. The mid-stretch is comparatively clean — and data-poor.</p>' +
      '<p><b>9 of the 54 treatment plants meet NGT norms — but all nine are Vadodara plants, which drain to the Vishwamitri, not the Mahi; 7 fail and 38 have never been assessed.</b> The Mahi main stem in Gujarat has no STP at all, and Vadodara alone is 683 of the 848.52 MLD operating capacity. 33 plants are operational (603.49 MLD actually treated, 71.1% of operational capacity); 10 are under construction and 11 only proposed.</p>';
    $('#accountabilityText').innerHTML =
      '<p><b>Budgets:</b> only 3 of 54 plants disclose any budget figure — ₹242.31 crore sanctioned combined across the three (Vadodara Undera ₹39.81 crore, Tarsali ₹101.25 crore and Sherkhi ₹101.25 crore — all AMRUT-portal whole-scheme figures). Funds released vs utilised is blank for all 54 plants; no contractor is named for any plant. No party attribution (who built each plant / who manages it now) has been compiled for Mahi plants; those lines appear only on Ganga plant cards.</p>' +
      '<p><b>Operators:</b> no operator is published for any Mahi plant in the sources used. Vadodara&rsquo;s 18 plants dominate the file (683 of 848.52 MLD operating capacity) but drain to the Vishwamitri → Dhadhar, not the Mahi — they are flagged on every row and can move as a block.</p>';
    $('#methodText').innerHTML =
      '<p><b>Drains (1):</b> NGT OA 276/2022 Joint Committee report (Sept 2022) + GPCB monthly sampling — the VECL Effluent Channel outfall at J-Point, Sarod: 52.5 MLD (midpoint of the published 50–55 MLD receipt) at BOD 78 mg/l = 4.10 TPD, a one-month snapshot, not a flow series. No drain inventory exists for the Mahi: the May 2026 Gujarat MPR&rsquo;s Mahi section is river water quality at Sevalia only. Measured and estimated totals are always shown separately and never summed — here there are no estimated drains at all.</p>' +
      '<p><b>Treatment plants (54):</b> Gujarat MPR Aug 2026 (39 plants), Madhya Pradesh MPR Jul 2026 (10) and Rajasthan MPR Aug 2026 (5), all in NGT OA 673/2018. Capacity 1,253.47 MLD; 33 operational (848.52 MLD), 10 under construction, 11 proposed; utilisation known for 33 plants (603.49 MLD). 9 of the 54 plants are now plotted at their actual sites, verified on satellite imagery (Vadodara, Anand and Banswara campuses); the rest remain town centroids. NGT grades use the Dhadhar results table as primary where the two August-2026 lab tables conflict. Budgets from the AMRUT portal, joined by plant ID — 51 of 54 rows undisclosed. Vadodara&rsquo;s 18 plants (683 MLD operating) drain to the Vishwamitri → Dhadhar, not the Mahi, and are flagged on every row.</p>' +
      '<p><b>Water quality (25 stations):</b> snapshots, not a continuous series — CPCB NWMP 2024 annual means/medians/minima; 24 stations carry 2024 values and J-Point (MHI-18) is an effluent outfall with no river-water values. Gujarat NWMP 2024 BOD is unreadable below 1.0 mg/l (reporting floor: min=max=mean=1.0, std 0.0 at 11 of 12 Gujarat stations). The Sevalia GPCB monthly series (Jun 2021–Nov 2025) is recorded in its source string, not in per-year cells. No river-water station exists between Mujpur and the Gulf.</p>' +
      '<p><b>Population:</b> a 10 km buffer around the Mahi centreline (OSM relation 11891250, 555.3 km; published length 583 km — the 27.7 km gap is unresolved), summed from GHSL GHS-POP R2023A (2020) — 4.84 million — with a WorldPop 2020 cross-check of 5.09 million. Town populations are Census of India 2011; all 10 towns have a verified figure.</p>';
    $('#sourceList').innerHTML =
      '<li>CPCB — Polluted River Stretches 2022 + 2025 (priority class, worst stretch)</li>' +
      '<li>CPCB — NWMP 2024 (water-quality stations)</li>' +
      '<li>NGT OA 276/2022 Joint Committee report (Sept 2022) + GPCB monthly sampling (VECL/J-Point drain)</li>' +
      '<li>Gujarat / Madhya Pradesh / Rajasthan MPRs in NGT OA 673/2018 (Aug 2026 / Jul 2026 / Aug 2026) — plant list, capacities, utilisation</li>' +
      '<li>GPCB August 2026 lab tables (NGT grades for Vadodara plants; Dhadhar table primary)</li>' +
      '<li>AMRUT portal approved-project lists (plant budgets — 3 plants)</li>' +
      '<li>CPCB — Report on the Effluent Conveyance System (M/s ECPL), Feb 2010 (industry figures)</li>' +
      '<li>Census of India 2011 (town populations); MyNeta (ADR) Gujarat 2022 + Rajasthan 2023 winners (MLAs)</li>' +
      '<li>GHSL GHS-POP R2023A and WorldPop 2020 (corridor population — non-government, labelled as such)</li>' +
      '<li>OpenStreetMap (river centreline, relation 11891250) — non-government, labelled as such</li>';
    $('#gapsList').innerHTML =
      '<li><b>No drain inventory exists for the Mahi</b> — the file has a single outfall; Sevalia/Vasad municipal drains are named in the PRS definition but no flow is published for either.</li>' +
      '<li><b>The 4.10 TPD drain load is a one-month snapshot (Sept 2022);</b> no measured VECL discharge exists in any published source — only the 145 MLD design average flow and the 54.02 MLD committed total (both Feb 2010-vintage).</li>' +
      '<li><b>No river-water station between Mujpur and the Gulf</b> — the whole tidal reach around J-Point is unmeasured.</li>' +
      '<li><b>Gujarat NWMP 2024 BOD unreadable below 1.0 mg/l</b> at 11 of 12 Gujarat stations.</li>' +
      '<li><b>No per-plant effluent lab data for 38 of 54 STPs</b> — compliance ungradeable for them; single-month NGT grades are volatile (two Aug-2026 lab tables disagree; Bhayli, Vemali and Atladara-84 would flip on the alternate set).</li>' +
      '<li><b>Budgets undisclosed for 51 of 54 plants;</b> funds released/utilised for 0 of 54; no contractor named for any plant.</li>' +
      '<li><b>Industries are Feb 2010 vintage;</b> no per-industry figure is a measured discharge, and the 193.67 MLD arithmetic total across the 13 rows is meaningless (mixed bases) and is never used.</li>' +
      '<li><b>Most plant points are still town centroids</b> — 9 of 54 plants are now plotted at their actual sites, verified on satellite imagery; the rest remain town centroids. Mahi plant ids are STP-MHI-001…054, a new prefix that does not collide with any wired river.</li>' +
      '<li><b>No drain courses</b> — no named Mahi drain has a drawable waterway in OSM.</li>' +
      '<li><b>WorldPop cross-check computed</b> (5.09M vs GHSL 4.84M); river length is 555.3 km on the OSM centreline vs 583 km published — the 27.7 km gap is unresolved.</li>' +
      '<li><b>Mahi towns have no religion shares and no 20-year ruling history compiled</b> — the flyout says so plainly.</li>' +
      '<li><b>27 STP towns have no people.csv row</b> (small ULBs across MP/Rajasthan/Gujarat); the towns layer covers the 10 main corridor towns.</li>';
  } else if (river === 'son') {
    kpi.innerHTML =
      '<div class="kpi"><div class="n"><span data-count="12" data-dec="0">12</span></div><div class="l">drains listed</div><div class="s">5 measured · 5 estimated · 2 never measured</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="0.39" data-dec="2">0.39</span> t/day</div><div class="l">measured BOD load into the river</div><div class="s">5 measured drains only; estimated 2.00 t/day kept separate</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="0" data-dec="0">0</span> of 49</div><div class="l">treatment plants meet NGT norms</div><div class="s">0 fail · 49 not assessed · 0 meet MoEFCC 2017 — no per-plant lab value exists for any plant</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="67.8" data-dec="1">67.8</span>%</div><div class="l">plant utilisation</div><div class="s">17.11 of 25.23 MLD operational capacity actually treated (2 plants)</div></div>' +
      '<div class="kpi"><div class="n">7.7–7.9M</div><div class="l">people in the 10 km corridor (2020)</div><div class="s">GHSL 7.71M vs WorldPop 7.90M — a range, not one number</div></div>' +
      '<div class="kpi"><div class="n">5 of 49</div><div class="l">plants disclose any budget figure</div><div class="s">₹304.29 crore sanctioned · funds released: 0 of 49 · funds utilised: 2 of 49 (₹50.94 crore) · no O&amp;M figure anywhere</div></div>';
    $('#findingsText').innerHTML =
      '<p><b>Only 12 drains are listed for the whole 828 km Son. The biggest load is Nargadha Nalla, Dhanpuri — 3.66 MLD, 0.92 tonnes of BOD a day, estimated</b> from published town generation (seasonal — &ldquo;except summer season&rdquo;). Measured drains total just 8.04 MLD / 0.39 TPD (Koilwar + Bihta); 5 are estimated (2.00 TPD) and 2 unmeasured. All 12 are untapped. The Ganga file&rsquo;s 16 Sone drains (25.68 MLD / 0.75 TPD) are not re-rowed here.</p>' +
      '<p><b>No station&rsquo;s 2024 annual mean exceeds the 3 mg/l bathing criterion — the worst is Kachan Dam at 2.8 mg/l, a single reading (n=1).</b> The only polluted stretch is Chitawal, Priority IV (PRS 2025, max BOD 7 mg/l, 2022–23). The problem is faecal, not organic: all 8 Bihar stations exceed the 2,500 MPN/100 ml bathing criterion for faecal coliform (3,300–7,900), and Chopan&rsquo;s median is 12,500 — the Chhath-bathing problem on a river that is clean on BOD.</p>' +
      '<p><b>Only 2 of the 49 STP rows are operational — Singrauli (NTPC) 18.73 MLD and Maner 6.5 MLD, treating 17.11 MLD between them (67.8% of operational capacity).</b> 9 plants are under construction (111.50 MLD) and 38 only proposed (75.69 MLD). No per-plant lab value is published for any of the 49 plants, so none can be graded against NGT or MoEFCC norms. Sidhi, the district HQ on the Son, has no STP at any stage.</p>';
    $('#accountabilityText').innerHTML =
      '<p><b>Budgets:</b> only 5 of 49 plants disclose any budget figure — ₹304.29 crore sanctioned combined across the five (Ambikapur ₹104.40 crore, Dehri-on-Sone ₹63.89 crore, Daudnagar ₹42.25 crore, Arwal ₹50.19 crore, Maner ₹43.56 crore). Funds released is blank for all 49 plants; funds utilised is disclosed for 2 (Dehri ₹7.45 crore, Maner ₹43.49 crore). No annual O&amp;M figure is published anywhere. No party attribution (who built each plant / who manages it now) has been compiled for Son plants; those lines appear only on Ganga plant cards.</p>' +
      '<p><b>Operators:</b> no operator is published for any Son plant in the sources used. The file covers 49 rows / 52 physical plants — the Dehri row covers 3 plants (11 + 7 + 3 MLD) and the Sohagpur row covers 2 (2.15 + 0.35 MLD).</p>';
    $('#methodText').innerHTML =
      '<p><b>Drains (12):</b> Bihar MPR Jul 2025 Annexure-10 (Koilwar/Bihta, 5 measured), the MPPCB Sone action plan (MP nallas, 5 estimated from published town generation at 250 mg/l — the Ganga v1.1 population formula was deliberately not used: the plan&rsquo;s own generation is 81 lpcd) and JJM live tables (Chopan, 2 drains). 2 drains unmeasured. Measured and estimated totals are always shown separately and never summed. The Ganga file&rsquo;s 16 Sone drains (25.68 MLD / 0.75 TPD) are not re-rowed here.</p>' +
      '<p><b>Treatment plants (49 rows, 52 physical plants):</b> Madhya Pradesh MPR Jul 2026, UP MPR Sep 2024, Jharkhand SBM 2.0 tables and Bihar MPR Feb–Mar 2025. Capacity 212.42 MLD across 49 rows (52 physical plants — the Dehri row covers 3 plants, Sohagpur 2); 2 operational (25.23 MLD), 9 under construction (111.50 MLD), 38 proposed (75.69 MLD). Utilisation known for 2 plants (17.11 MLD). No plant could be confirmed on satellite imagery — all 49 plant points remain town centroids. No per-plant lab value exists anywhere, so no NGT or MoEFCC grade can be given. Budgets from state/NMCG publications and the AMRUT portal, joined by plant ID — 44 of 49 rows undisclosed.</p>' +
      '<p><b>Water quality (22 stations):</b> snapshots, not a continuous series — CPCB NWMP 2024 annual means/medians/minima at all 22 stations (13 MP, 1 UP, 8 Bihar). No multi-year series exists; bod_trend is blank for all 22 stations. NWMP 2023 was not retrievable. No station at the Maner confluence, Sidhi town, Rewa, or in the ~110 km Chopan→Banjari reach.</p>' +
      '<p><b>Population:</b> a 10 km buffer around the Son centreline (OSM relation 12559166 plus 6 upstream ways, 827.7 km; published length 784 km — the OSM line follows meanders), summed from GHSL GHS-POP R2023A (2020) — 7.71 million — with a WorldPop 2020 cross-check of 7.90 million. Town populations are Census of India 2011; all 33 towns have a verified figure.</p>';
    $('#sourceList').innerHTML =
      '<li>Bihar MPR July 2025 (NGT OA 673/2018), Annexure-10 — Koilwar/Bihta drains</li>' +
      '<li>MPPCB — &ldquo;Proposed Action Plan for Rejuvenation of Sone River&rdquo;, Shahdol (MP nallas)</li>' +
      '<li>UP Jal Jeevan Mission (Namami Gange) — &ldquo;Drains Details&rdquo; table, Sonbhadra (Chopan drains)</li>' +
      '<li>Madhya Pradesh MPR Jul 2026 / UP MPR Sep 2024 / Bihar MPR Feb–Mar 2025 (NGT OA 673/2018) — plant list, capacities, budgets</li>' +
      '<li>CPCB — NWMP 2024 (water-quality stations)</li>' +
      '<li>CPCB — Polluted River Stretches 2025 (Priority IV, Chitawal)</li>' +
      '<li>CPCB — Status of drains, Pre-Monsoon 2023 (the Ganga file&rsquo;s 16 Sone drains, not re-rowed here)</li>' +
      '<li>Census of India 2011 (town populations); MyNeta (ADR) MP 2023 / UP 2022 / Jharkhand 2024 / Bihar 2025 winners (MLAs)</li>' +
      '<li>GHSL GHS-POP R2023A and WorldPop 2020 (corridor population — non-government, labelled as such)</li>' +
      '<li>OpenStreetMap (river centreline, relation 12559166 + 6 upstream ways) — non-government, labelled as such</li>';
    $('#gapsList').innerHTML =
      '<li><b>No consolidated per-drain inventory</b> — no named drains found for Sidhi, Singrauli, Daudnagar, Sasaram or Robertsganj; Dehri&rsquo;s 8 numbered drains have no names or flows.</li>' +
      '<li><b>The Ganga file&rsquo;s 16 Sone drains may be stale</b> — the Bihar MPR Jul 2025 gives sharply different figures for 15 of the 16 (full conflict table in drains_NOTES.md); the Ganga file was not touched.</li>' +
      '<li><b>Two Chopan &ldquo;Mallahi Tola&rdquo; drains (1.70 MLD each) may be one drain</b> — both rowed as published, flagged in rows + NOTES.</li>' +
      '<li><b>No drain-mouth coordinates exist for any Son drain</b> — all 12 rows are town/locality points.</li>' +
      '<li><b>Only 2 of 49 STP rows are operational;</b> no per-plant lab value exists for any plant, so no NGT or MoEFCC grade can be given.</li>' +
      '<li><b>Budgets undisclosed for 44 of 49 plants;</b> funds released blank for all 49; no annual O&amp;M figure anywhere.</li>' +
      '<li><b>Water quality is snapshots, not a series;</b> NWMP 2023 not retrievable; the Son real-time station could not be located.</li>' +
      '<li><b>Industries carry no discharge volume at all</b> — the 10 Singrauli/Sonebhadra thermal plants discharge to the Rihand Reservoir/River, not the Son main stem; the Bihar MPR&rsquo;s 983-industry statewide figure must not be used as a Son load.</li>' +
      '<li><b>No plant-site coordinates</b> — a satellite check of the operational plants found no confirmable site; all 49 plant points remain town centroids. Son plant ids are STP-SON-001…049, a new prefix that does not collide with any wired river.</li>' +
      '<li><b>No drain courses</b> — no named Son drain has a drawable waterway in OSM.</li>' +
      '<li><b>WorldPop cross-check computed</b> (7.90M vs GHSL 7.71M); river length is 827.7 km on the OSM centreline vs 784 km published — the OSM line follows meanders.</li>' +
      '<li><b>Son towns have no religion shares and no 20-year ruling history compiled</b> — the flyout says so plainly.</li>' +
      '<li><b>22 STP towns have no people.csv row</b> (small ULBs/villages with SBM 2.0 plants); the towns layer covers the 33 main corridor towns.</li>';
  } else if (river === 'gandak') {
    kpi.innerHTML =
      '<div class="kpi"><div class="n"><span data-count="4" data-dec="0">4</span></div><div class="l">drains listed</div><div class="s">4 measured · 0 estimated · 0 never measured</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="1.03" data-dec="2">1.03</span> t/day</div><div class="l">measured BOD load into the river</div><div class="s">4 measured drains, all Gopalganj; no estimated drains</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="0" data-dec="0">0</span> of 4</div><div class="l">treatment plants meet NGT norms</div><div class="s">0 fail · 4 not assessed · 0 meet MoEFCC 2017 — no per-plant lab value exists for any plant</div></div>' +
      '<div class="kpi"><div class="n">—</div><div class="l">plant utilisation</div><div class="s">no utilisation figure is published for any of the 4 plants — none is operational</div></div>' +
      '<div class="kpi"><div class="n">8.4–8.8M</div><div class="l">people in the 10 km corridor (2020)</div><div class="s">GHSL 8.82M vs WorldPop 8.42M — a range, not one number</div></div>' +
      '<div class="kpi"><div class="n">1 of 4</div><div class="l">plants disclose any budget figure</div><div class="s">₹305.19 crore sanctioned (Hajipur) · funds released: 0 of 4 · no O&amp;M figure anywhere</div></div>';
    $('#findingsText').innerHTML =
      '<p><b>Only 4 drains are listed, all measured, all in Gopalganj (Bihar), all untapped — 18.79 MLD / 1.03 tonnes of BOD a day.</b> The biggest is Dargah Road Drain (9.59 MLD, 0.42 TPD, BOD 44 mg/l); the highest BOD is Sri Ram Nagar, 115 mg/l at 0.57 MLD. All four discharge to the Gandaki Nala, a 168 km Gandak tributary — not the Little Gandaki. Five of the brief&rsquo;s seven towns drain to the Burhi Gandak, a separate river, and are excluded with routing proof in drains_NOTES.md.</p>' +
      '<p><b>The Gandak is clean on organic load and failing on faecal coliform at every station.</b> No station&rsquo;s 2024 annual mean exceeds the 3 mg/l bathing criterion (worst: Konhara Ghat 1.9 mg/l), but all 5 stations exceed the 2,500 MPN/100 ml faecal coliform criterion — Sonepur and Konhara tie at 17,000 (6.8×). PRS 2025 lists no Gandak stretch at all; the Bihar MPR (Jul 2025) puts it at Priority IV on 2024 data.</p>' +
      '<p><b>Zero operational STPs exist in the whole Indian Gandak basin.</b> The file has 4 plants (28.6 MLD): Hajipur 22 MLD under construction — 93.05% complete but stalled since May 2025, due date passed with no revised date — and 3 proposed plants in UP (6.6 MLD). No utilisation figure and no per-plant lab value is published for any of the 4 plants, so none can be graded against NGT norms. Gopalganj, on the Gandak itself, has no STP at any stage.</p>';
    $('#accountabilityText').innerHTML =
      '<p><b>Budgets:</b> only 1 of 4 plants discloses any budget figure — Hajipur, ₹305.19 crore sanctioned (contract price ₹316.28 crore; funds utilised ₹312.54 crore as published — above the sanctioned figure; contractor Toshiba Water Solutions Pvt. Ltd. (JV)). Funds released is blank for all 4 plants. No annual O&amp;M figure is published anywhere. No party attribution (who built each plant / who manages it now) has been compiled for Gandak plants; those lines appear only on Ganga plant cards.</p>' +
      '<p><b>Operators:</b> no operator is published for any Gandak plant in the sources used. The excluded Burhi Gandak budgets (Motihari ₹149.15 crore and others) are preserved in stp_budgets_NOTES.md for a future Burhi Gandak file — they are not counted here.</p>';
    $('#methodText').innerHTML =
      '<p><b>Drains (4):</b> Bihar MPR Jul 2025 Annexure-10 — all 4 measured, all Gopalganj, all to the Gandaki Nala (a 168 km Gandak tributary, cGanga Bihar River Atlas 2023, Appendix 1 entry 162). Measured 18.79 MLD / 1.03 TPD; no estimated drains. Bagaha&rsquo;s 9 outfalls are named in the 2019 plan but unnamed and unflowed everywhere, so they are recorded in drains_NOTES.md, not rowed.</p>' +
      '<p><b>Treatment plants (4):</b> UP MPR Sep 2024 (3 proposed, SBM 2.0) and Bihar MPR Jan 2026 (Hajipur under construction). Capacity 28.6 MLD; 0 operational. Utilisation: none published. No plant is operational, so no site could be verified on satellite imagery — all 4 plant points remain town centroids. No per-plant lab value exists anywhere, so no NGT or MoEFCC grade can be given. Budgets from the Bihar MPR, joined by plant ID — 3 of 4 rows undisclosed.</p>' +
      '<p><b>Water quality (5 stations):</b> snapshots, not a continuous series — CPCB NWMP 2024 annual means/medians/minima at all 5 stations (n=11–12). No multi-year series exists; NWMP 2023 was not retrievable. No station at Bettiah, Motihari, Lalganj, the Nepal stretch, or the confluence point itself.</p>' +
      '<p><b>Population:</b> a 10 km buffer around the Gandak centreline, Indian stretch only (OSM relation 4839382, 298.6 km; published Indian stretch 300 km), summed from GHSL GHS-POP R2023A (2020) — 8.82 million — with a WorldPop 2020 cross-check of 8.42 million. Town populations are Census of India 2011; all 20 towns have a verified figure.</p>';
    $('#sourceList').innerHTML =
      '<li>Bihar MPR July 2025 (NGT OA 673/2018), Annexure-10 — Gopalganj drains</li>' +
      '<li>Bihar MPR January 2026 (NGT OA 673/2018) — Hajipur STP and budget</li>' +
      '<li>UP MPR September 2024 (NGT OA 673/2018), Annexure-3B — proposed UP STPs</li>' +
      '<li>cGanga Bihar River Atlas 2023, Appendix 1 — Gandaki Nala routing</li>' +
      '<li>CPCB — NWMP 2024 (water-quality stations)</li>' +
      '<li>CPCB — Polluted River Stretches 2022 (Priority V, Rewaghat); PRS 2025 lists no Gandak stretch; Bihar MPR Jul 2025 puts it at Priority IV on 2024 data</li>' +
      '<li>Census of India 2011 (town populations); MyNeta (ADR) Bihar 2025 + UP 2022 winners (MLAs)</li>' +
      '<li>GHSL GHS-POP R2023A and WorldPop 2020 (corridor population — non-government, labelled as such)</li>' +
      '<li>OpenStreetMap (river centreline, relation 4839382, Indian stretch only) — non-government, labelled as such</li>';
    $('#gapsList').innerHTML =
      '<li><b>No consolidated per-drain inventory</b> — Bagaha&rsquo;s 9 outfalls are named but unflowed; Hajipur has zero drain rows anywhere despite its 22 MLD sewerage/STP scheme at the Gandak&rsquo;s mouth.</li>' +
      '<li><b>Zero operational STPs in the whole Indian Gandak basin;</b> Gopalganj has no STP at any stage.</li>' +
      '<li><b>The Burhi Gandak trap:</b> Muzaffarpur (79.74 MLD), Bettiah (26.19 MLD) and Siwan (22.65 MLD) drain to the Burhi Gandak, a separate river — excluded with routing proof, not rowed.</li>' +
      '<li><b>Nepal stretch unmonitored in Indian public data</b> — no Nepal-side rows invented.</li>' +
      '<li><b>No per-plant lab value exists for any plant,</b> so no NGT or MoEFCC grade can be given; budgets undisclosed for 3 of 4 plants; no funds-released figure anywhere.</li>' +
      '<li><b>Water quality is snapshots, not a series;</b> NWMP 2023 not retrievable; the Gandak real-time station could not be located.</li>' +
      '<li><b>No discharge volume for any industry anywhere;</b> Tirupati Sugars&rsquo; figures are proposed-plant generation, not discharge.</li>' +
      '<li><b>No drain-mouth coordinates for any Gandak drain</b> — all 4 drains plotted at the Gopalganj town point.</li>' +
      '<li><b>No plant-site coordinates</b> — no plant is operational, so no site could be verified on satellite imagery; all 4 plant points remain town centroids. Gandak plant ids are STP-GAN-001…004, a new prefix that does not collide with any wired river.</li>' +
      '<li><b>No drain courses</b> — no published geometry; Overpass rejected queries.</li>' +
      '<li><b>WorldPop cross-check computed</b> (8.42M vs GHSL 8.82M); river length is 298.6 km on the OSM centreline vs 300 km published for the Indian stretch (the ~652 km figure is the total river length, not the Indian stretch).</li>' +
      '<li><b>Gandak towns have no religion shares and no 20-year ruling history compiled</b> — the flyout says so plainly.</li>' +
      '<li><b>2 STP towns (Chhitauni, Dudahi) have no people.csv row</b> — small UP towns beyond the corridor test.</li>';
  } else if (river === 'kosi') {
    kpi.innerHTML =
      '<div class="kpi"><div class="n"><span data-count="2" data-dec="0">2</span></div><div class="l">drains listed</div><div class="s">2 measured · 0 estimated · 0 never measured</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="0.03" data-dec="2">0.03</span> t/day</div><div class="l">measured BOD load into the river</div><div class="s">2 measured drains, both Nirmali; no estimated drains</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="0" data-dec="0">0</span> of 3</div><div class="l">treatment plants meet NGT norms</div><div class="s">0 fail · 3 not assessed · 0 meet MoEFCC 2017 — no per-plant lab value exists for any plant</div></div>' +
      '<div class="kpi"><div class="n">—</div><div class="l">plant utilisation</div><div class="s">no utilisation figure is published for any of the 3 plants — none is operational</div></div>' +
      '<div class="kpi"><div class="n">4.9–5.2M</div><div class="l">people in the 10 km corridor (2020)</div><div class="s">GHSL 4.91M vs WorldPop 5.16M — a range, not one number</div></div>' +
      '<div class="kpi"><div class="n">1 of 3</div><div class="l">plants disclose any budget figure</div><div class="s">₹57.09 crore sanctioned (Supaul) · funds released: 0 of 3 · no O&amp;M figure anywhere</div></div>';
    $('#findingsText').innerHTML =
      '<p><b>Only 2 drains are listed, both measured, both in Nirmali — 1.43 MLD / 0.03 tonnes of BOD a day, both untapped, both to the Tilyuga River</b> (a Kosi-system channel). No drain discharges directly to the Kosi main stem by name in any source; the &ldquo;low lying area&rdquo; load (13 rows / 11.43 MLD in Supaul, Saharsa and Madhepura alone) reaches the fan through unnamed channels and is recorded in drains_NOTES.md, not rowed.</p>' +
      '<p><b>The Bihar Kosi has no Priority class in any CPCB edition — not even Priority V — because it never met the listing criterion (BOD &gt; 3 mg/l).</b> No station&rsquo;s 2024 annual mean exceeds the 3 mg/l bathing criterion (worst: Madhepura and Kurshela tied at 1.6 mg/l). The problem is faecal contamination building downstream: Kurshela&rsquo;s median is 15,950 MPN/100 ml (6.4× the 2,500 criterion); Beerpur, at 2,250, is the only station meeting it.</p>' +
      '<p><b>Zero operational STPs exist on the Bihar Kosi.</b> The file has 3 plants (41.52 MLD): Supaul 12.1 MLD under construction and Madhepura 10.73 MLD and Saharsa 18.69 MLD proposed. No utilisation figure and no per-plant lab value is published for any of the 3 plants, so none can be graded against NGT norms. The Kosi is a flood river, not a pollution river — its story is embankments, avulsion and displacement, which this map&rsquo;s schema is not built to tell.</p>';
    $('#accountabilityText').innerHTML =
      '<p><b>Budgets:</b> only 1 of 3 plants discloses any budget figure — Supaul, ₹57.09 crore sanctioned (contract price ₹73.97 crore; funds utilised ₹0.00 crore as published; contractor M/s SG Construction &amp; M/s SN Invirotech Pvt. Ltd. (JV)). Funds released is blank for all 3 plants. No annual O&amp;M figure is published anywhere. No party attribution (who built each plant / who manages it now) has been compiled for Kosi plants; those lines appear only on Ganga plant cards.</p>' +
      '<p><b>Operators:</b> no operator is published for any Kosi plant in the sources used. The excluded Katihar 55.50 MLD plant (₹356.99 crore sanctioned, tender stage) is a Mahananda town, not Kosi — its figures are preserved in stp_budgets_NOTES.md for a future Mahananda file, not counted here.</p>';
    $('#methodText').innerHTML =
      '<p><b>Drains (2):</b> Bihar MPR Jul 2025 Annexure-10 — both measured, both Nirmali, both to the Tilyuga River (a Kosi-system channel). Measured 1.43 MLD / 0.03 TPD; no estimated drains. No Annexure-10 drain discharges directly to the Kosi main stem by name; the &ldquo;low lying area&rdquo; load (13 rows / 11.43 MLD in Supaul, Saharsa and Madhepura alone) is recorded in drains_NOTES.md, not rowed.</p>' +
      '<p><b>Treatment plants (3):</b> Bihar MPR Jan 2026 (NMCG under-construction and DPR tables). Capacity 41.52 MLD; 0 operational (Supaul 12.1 MLD under construction; Madhepura 10.73 MLD and Saharsa 18.69 MLD proposed). Utilisation: none published. No plant is operational, so no site could be verified on satellite imagery — all 3 plant points remain town centroids. No per-plant lab value or technology is published for any plant, so no NGT or MoEFCC grade can be given. Budgets from the Bihar MPR, joined by plant ID — 2 of 3 rows undisclosed.</p>' +
      '<p><b>Water quality (3 stations):</b> snapshots, not a continuous series — CPCB NWMP 2024 annual means/medians/minima at all 3 stations (n=11–12). No multi-year series exists; NWMP 2023 was not retrievable. No station at the entry point (Bhimnagar barrage/Birpur) and none in Nepal. KOS-01&rsquo;s published coordinates sit 125.8 km south of Birpur town — used as published, flagged in the row and in wq_NOTES.md.</p>' +
      '<p><b>Population:</b> a 10 km buffer around the Kosi centreline, Indian stretch only (OSM relation 5702599, 224.5 km; published 260 km — the 35.5 km gap is unresolved), summed from GHSL GHS-POP R2023A (2020) — 4.91 million — with a WorldPop 2020 cross-check of 5.16 million. Town populations are Census of India 2011; all 10 towns have a verified figure.</p>';
    $('#sourceList').innerHTML =
      '<li>Bihar MPR July 2025 (NGT OA 673/2018), Annexure-10 — Nirmali drains</li>' +
      '<li>Bihar MPR January 2026 (NGT OA 673/2018) — STP figures and budgets</li>' +
      '<li>CPCB — NWMP 2024 (water-quality stations)</li>' +
      '<li>CPCB — Polluted River Stretches 2022 + 2025 (no Bihar Kosi stretch in any edition)</li>' +
      '<li>CPCB — National Inventory of Sewage Treatment Plants 2021, Bihar annexure (cross-check)</li>' +
      '<li>Census of India 2011 (town populations); MyNeta (ADR) Bihar 2025 winners (MLAs)</li>' +
      '<li>GHSL GHS-POP R2023A and WorldPop 2020 (corridor population — non-government, labelled as such)</li>' +
      '<li>OpenStreetMap (river centreline, relation 5702599, Indian stretch only) — non-government, labelled as such</li>';
    $('#gapsList').innerHTML =
      '<li><b>No main-stem drain rows</b> — no Annexure-10 drain discharges directly to the Kosi main stem by name; the 21 excluded Kosi-basin rows (18 flowing, 28.57 MLD / 0.94 TPD) are recorded with values in drains_NOTES.md.</li>' +
      '<li><b>The Bihar Kosi has no Priority class in any CPCB edition</b> — unlisted because it never met the listing criterion (BOD &gt; 3 mg/l). The PRS Priority III entries are the western Kosi (Kashipur–Dadiyal), a different river.</li>' +
      '<li><b>The western Kosi trap:</b> the Ganga file&rsquo;s one &ldquo;Kosi&rdquo; row (Rampur Drain, 69.49 MLD / 7.5 TPD) is the western Kosi, not the Bihar Kosi — not re-rowed, not merged.</li>' +
      '<li><b>Zero operational STPs;</b> no per-plant lab data or technology for any of the 3 plants; budgets undisclosed for 2 of 3.</li>' +
      '<li><b>Water quality is snapshots, not a series;</b> NWMP 2023 not retrievable; the Kosi real-time station could not be located; no station at Bhimnagar barrage or in Nepal.</li>' +
      '<li><b>KOS-01 coordinate problem:</b> NWMP-published coordinates sit 125.8 km south of Birpur town — used as published, flagged.</li>' +
      '<li><b>No discharge volume for any industry anywhere;</b> the single industry row is a sand-mining aggregate — a pressure, not a discharge.</li>' +
      '<li><b>No drain-mouth coordinates for any Kosi drain;</b> Nirmali&rsquo;s coordinate is a block-HQ administrative point only.</li>' +
      '<li><b>No plant-site coordinates</b> — no plant is operational, so no site could be verified on satellite imagery; all 3 plant points remain town centroids. Kosi plant ids are STP-KOS-001…003, a new prefix that does not collide with any wired river.</li>' +
      '<li><b>No drain courses</b> — no published geometry.</li>' +
      '<li><b>WorldPop cross-check computed</b> (5.16M vs GHSL 4.91M); river length is 224.5 km on the OSM centreline vs 260 km published — the 35.5 km gap is unresolved.</li>' +
      '<li><b>Kosi towns have no religion shares and no 20-year ruling history compiled</b> — the flyout says so plainly.</li>';
  } else if (river === 'pennar') {
    kpi.innerHTML =
      '<div class="kpi"><div class="n"><span data-count="0" data-dec="0">0</span></div><div class="l">drains listed</div><div class="s">no per-drain inventory exists in any source retrieved — the MPR reports 32 outfall points statewide, unnamed, no flows</div></div>' +
      '<div class="kpi"><div class="n">—</div><div class="l">measured BOD load into the river</div><div class="s">no drains listed — no drain load can be stated</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="0" data-dec="0">0</span> of 21</div><div class="l">treatment plants meet NGT norms</div><div class="s">0 fail · 21 not assessed · 4 meet MoEFCC 2017 — no NGT grade is published for any plant</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="33.8" data-dec="1">33.8</span>%</div><div class="l">plant utilisation</div><div class="s">32.54 of 96.40 MLD operational capacity actually treated (9 plants)</div></div>' +
      '<div class="kpi"><div class="n">3.6–3.7M</div><div class="l">people in the 10 km corridor (2020)</div><div class="s">GHSL 3.66M vs WorldPop 3.62M — only 1.1% apart</div></div>' +
      '<div class="kpi"><div class="n">0 of 21</div><div class="l">plants disclose any per-plant budget figure</div><div class="s">6 rows partially disclose joint figures only · no sanctioned cost anywhere · no O&amp;M figure anywhere</div></div>';
    $('#findingsText').innerHTML =
      '<p><b>No drains are listed for the Pennar at all — no per-drain inventory exists in any source retrieved.</b> The AP MPR reports 32 outfall points statewide, unnamed, with no flows. Nellore&rsquo;s, Kadapa&rsquo;s, Proddatur&rsquo;s and Jammalamadugu&rsquo;s untreated sewage has no mapped entry point; Proddatur (217,895) and Jammalamadugu (46,069) have no STP at any stage. No load number for the Pennar can be honestly stated.</p>' +
      '<p><b>The Pennar is unusually clean on faecal coliform for a river with towns of this size on it: the worst 2024 median is 189 MPN/100 ml at Pushpagiri (PEN-02), 0.08× the 2,500 criterion, and 0 of 4 stations exceed it.</b> The worst 2024 BOD mean is 2.0 mg/l (Tadipatri and Somasila tied); 0 of 4 stations exceed the 3 mg/l criterion. The worst stretch is Pennar A/C with Papagni, Pushpagiri — Priority V (PRS 2025, max BOD 3.2 mg/l, 2022–23) — though the AP MPR Feb 2026 does not list the Pennar among its 8 monitored stretches, so listed/delisted status is unconfirmed.</p>' +
      '<p><b>9 of the 21 treatment plants are operational (96.40 MLD), treating 32.54 MLD — 33.8% of operational capacity; 1 is not in operation, 8 under construction and 3 proposed.</b> The biggest plant, Nellore Allepuram 55 MLD, treated 19.00 MLD in Feb 2026, down from 55.00 MLD in Aug 2025 — an unexplained fall, recorded in stps_NOTES.md. No NGT grade is published for any plant; 4 meet MoEFCC 2017. Anantapuramu carries a possible double-count: a 10 MLD under-construction plant and a 25 MLD proposed plant share the &ldquo;Tadakaleru&rdquo; site name.</p>';
    $('#accountabilityText').innerHTML =
      '<p><b>Budgets:</b> none of the 21 plants discloses a per-plant sanctioned cost — the Feb 2026 MPR publishes no costs at all. 6 rows are partially disclosed (joint figures only): ₹13.86 crore for the Nellore APTIDCO trio, ₹8.04 crore for the Kadapa APTIDCO pair, and a ₹36.50 crore contract bid (Kadapa Nanepally 20 MLD, G.O.MS.No.205 of 03-07-2018, contractor M/s Khillari Infrastructure Pvt. Ltd.). Funds released vs utilised is blank for all 21 plants. No annual O&amp;M figure is published anywhere. No party attribution (who built each plant / who manages it now) has been compiled for Pennar plants; those lines appear only on Ganga plant cards.</p>' +
      '<p><b>Operators:</b> no operator is published for any Pennar plant in the sources used. The Pennar does have a live NGT docket — a sand-mining one (OA 29/2026 (SZ)), not a sewage one.</p>';
    $('#methodText').innerHTML =
      '<p><b>Drains (0):</b> no per-drain inventory exists in any source retrieved. The AP MPR reports 32 outfall points statewide, unnamed, with no flows. No estimates were modelled — no named drains, no per-town sewage total. Nellore&rsquo;s, Kadapa&rsquo;s, Proddatur&rsquo;s and Jammalamadugu&rsquo;s untreated sewage has no mapped entry point.</p>' +
      '<p><b>Treatment plants (21):</b> Andhra Pradesh MPR Feb 2026 (NGT OA 673/2018). Capacity 205.85 MLD; 9 operational (96.40 MLD), 1 not in operation, 8 under construction, 3 proposed. Utilisation known for the 9 operational plants (32.54 MLD). No plant could be confirmed on satellite imagery — all 21 plant points remain town centroids. No NGT grade is published for any plant; 4 meet MoEFCC 2017. The Feb 2026 MPR publishes no costs at all, so no per-plant sanctioned cost exists anywhere.</p>' +
      '<p><b>Water quality (4 stations):</b> a genuine sparse series, not a continuous one — CPCB ENVIS annual means 2014 + CPCB NWMP 2024 at all 4 stations. (2012/2013 ENVIS means exist in the source strings but have no per-year columns — the loader reads 2014–2025 only.) NWMP 2023 was not retrievable, so the series jumps 2014 to 2024. No station at the mouth or headwaters; Tadipatri 2024 rests on n=3.</p>' +
      '<p><b>Population:</b> a 10 km buffer around the Pennar centreline (OSM relation 3757421, 578.9 km; published 597 km — the ~18 km shortfall is the missing OSM headwater reach), summed from GHSL GHS-POP R2023A (2020) — 3.66 million — with a WorldPop 2020 cross-check of 3.62 million, only 1.1% apart. Town populations are Census of India 2011; all 9 towns have a verified figure.</p>';
    $('#sourceList').innerHTML =
      '<li>Andhra Pradesh MPR February 2026 (NGT OA 673/2018) — plant list, capacities, utilisation</li>' +
      '<li>Andhra Pradesh MPR August 2025 — Allepuram utilisation alternate (55.00 MLD)</li>' +
      '<li>CPCB ENVIS annual means 2012–2014 + CPCB NWMP 2024 (water-quality stations)</li>' +
      '<li>CPCB — Polluted River Stretches 2025 (Priority V, Pushpagiri)</li>' +
      '<li>CPCB — National Inventory of Sewage Treatment Plants 2021</li>' +
      '<li>G.O.MS.No.205 (03-07-2018) + AMRUT portal (joint budget figures — never entered as per-plant sanctions)</li>' +
      '<li>NGT Southern Zone, OA 29/2026 (SZ) — sand mining in the Penna + Papagni</li>' +
      '<li>Census of India 2011 (town populations); MyNeta (ADR) Andhra Pradesh 2024 winners (MLAs)</li>' +
      '<li>GHSL GHS-POP R2023A and WorldPop 2020 (corridor population — non-government, labelled as such)</li>' +
      '<li>OpenStreetMap (river centreline, relation 3757421) — non-government, labelled as such</li>';
    $('#gapsList').innerHTML =
      '<li><b>Drains: none</b> — no per-drain inventory exists in any source retrieved; the MPR&rsquo;s 32 outfall points are statewide, unnamed, no flows.</li>' +
      '<li><b>Budgets: 0 of 21 disclose a sanctioned cost;</b> only joint AMRUT-portal figures (₹13.86 cr Nellore trio; ₹8.04 cr Kadapa pair) and one contract value (Kadapa 20 MLD, ₹36.50 cr bid) exist — recorded in notes, never entered as per-plant sanctions.</li>' +
      '<li><b>Listed/delisted status unconfirmed</b> — PRS 2025 lists the Pennar Priority V; the AP MPR Feb 2026 does not include it among its 8 monitored stretches and reports 5 delistings without naming them.</li>' +
      '<li><b>Allepuram utilisation conflict:</b> 19.00 MLD (Feb 2026 MPR) vs 55.00 MLD (Aug 2025 MPR); the newer figure is used, the older recorded.</li>' +
      '<li><b>Pulivendula capacity conflict:</b> 10.00 MLD (Feb 2026 MPR) vs 6.50 MLD (2021 inventory); newer used, older recorded, technology left blank.</li>' +
      '<li><b>Anantapuramu possible double-count:</b> a 10 MLD under-construction plant and a 25 MLD proposed plant share the &ldquo;Tadakaleru&rdquo; site name; both rowed, flagged.</li>' +
      '<li><b>Vanished plants:</b> Nellore Pottepalem 20 MLD (last seen 2021) and Nellore HUDCO 14 MLD (last seen Sep 2023) are absent from the Feb 2026 MPR and are not rowed.</li>' +
      '<li><b>Water quality is a sparse series, not continuous</b> — 2012/2013 ENVIS means have no per-year columns; NWMP 2023 unretrievable; no station at the mouth or headwaters.</li>' +
      '<li><b>No basin-split inventory of water-polluting industries;</b> no per-unit effluent figure for any Pennar outfall; no sand-extraction volume published.</li>' +
      '<li><b>No plant-site coordinates</b> — a satellite check of the operational plants found no confirmable site; all 21 plant points remain town centroids. Pennar plant ids are STP-PEN-001…021, a new prefix that does not collide with any wired river.</li>' +
      '<li><b>No drain courses</b> — no published geometry.</li>' +
      '<li><b>WorldPop cross-check computed</b> (3.62M vs GHSL 3.66M); river length is 578.9 km on the OSM centreline vs 597 km published — the shortfall is the missing OSM headwater reach.</li>' +
      '<li><b>Pennar towns have no religion shares and no 20-year ruling history compiled</b> — the flyout says so plainly; DCHB area/literacy/livelihoods not extracted (short entry), blanks are gaps, not zeros.</li>';
  } else if (river === 'vaigai') {
    kpi.innerHTML =
      '<div class="kpi"><div class="n"><span data-count="0" data-dec="0">0</span></div><div class="l">drains listed</div><div class="s">no per-drain data at all — the TN MPR Aug 2026 counts 36 outfalls but publishes no name, flow or BOD for any of them</div></div>' +
      '<div class="kpi"><div class="n">—</div><div class="l">measured BOD load into the river</div><div class="s">no drains listed — no load number can be honestly stated</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="0" data-dec="0">0</span> of 7</div><div class="l">treatment plants meet NGT norms</div><div class="s">0 fail · 7 not assessed · 0 meet MoEFCC 2017 — no per-plant lab value exists for any plant</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="24.8" data-dec="1">24.8</span>%</div><div class="l">plant utilisation</div><div class="s">52.60 of 212.48 MLD listed capacity actually treated — only Ramanathapuram discharges to a Vaigai course</div></div>' +
      '<div class="kpi"><div class="n">4.1–4.4M</div><div class="l">people in the 10 km corridor (2020)</div><div class="s">GHSL 4.35M vs WorldPop 4.14M — a range, not one number</div></div>' +
      '<div class="kpi"><div class="n">0 of 7</div><div class="l">plants disclose any budget figure</div><div class="s">no budget figure disclosed for any plant · the ₹917 crore PPR is river-level, not plant-level · no O&amp;M figure anywhere</div></div>';
    $('#findingsText').innerHTML =
      '<p><b>No drains are listed for the Vaigai at all — the TN MPR Aug 2026 counts 36 outfalls but publishes no name, flow or BOD for any of them.</b> No load number for the Vaigai can be honestly stated. Madurai&rsquo;s sewage-generation figure (~200+ MLD) is unverified and is not quoted anywhere in this dataset.</p>' +
      '<p><b>There are no water-quality stations mapped for the Vaigai — the TN MPR Aug 2026 lists 2 monitoring locations, both &ldquo;No Flow&rdquo; (no BOD reading).</b> The only quantitative figures are an academic study&rsquo;s single-month snapshots: BOD 24–32 mg/l (Aug 2015) improving to 4.5–22.5 mg/l (Aug 2025), DO 0.9–1.5 rising to 4.3–9.6 mg/l (IJRSR 2025, 5 sites, ranges only). The worst stretch is Solavandan to Chakkudi, 42 km, Priority V (CPCB, Sept 2025, on 2022–2023 data) — the Vaigai was a new polluted stretch in 2025.</p>' +
      '<p><b>All 7 treatment plants are operational — but their 212.48 MLD must not be read as Vaigai treatment capacity: only Ramanathapuram&rsquo;s effluent is published as discharged to a Vaigai course; the other six discharge to land for irrigation.</b> Together they treat 52.60 MLD, 24.8% of listed capacity. No per-plant lab value is published for any of the 7 plants, so none can be graded against NGT norms, and no budget figure is disclosed for any of them.</p>';
    $('#accountabilityText').innerHTML =
      '<p><b>Budgets:</b> none of the 7 plants discloses any budget figure — no sanctioned cost, funds released/utilised, contractor or award date is published for any of them, and no annual O&amp;M figure is published anywhere. The ₹917 crore PPR (project preparation report) is river-level, not plant-level, and is never entered as a plant sanction. No party attribution (who built each plant / who manages it now) has been compiled for Vaigai plants; those lines appear only on Ganga plant cards.</p>' +
      '<p><b>Operators:</b> no operator is published for any Vaigai plant in the sources used. The Madras High Court suo motu proceedings (Jan 2025) record an NGO survey finding discharge at 177 locations across five districts — recorded in industries_NOTES.md, not rowed: it is a count of locations, not an effluent figure, and the underlying survey is not a published inventory.</p>';
    $('#methodText').innerHTML =
      '<p><b>Drains (0):</b> no per-drain data at all. The TN MPR Aug 2026 counts 36 outfalls but publishes no per-drain flow, BOD, name or town. Madurai&rsquo;s sewage-generation figure (~200+ MLD) is unverified and is not quoted anywhere in this dataset. Until an annexure in the Bihar Annexure-10 style appears, no load number for the Vaigai can be honestly stated.</p>' +
      '<p><b>Treatment plants (7):</b> CPCB National Inventory of Sewage Treatment Plants 2021 (Tamil Nadu annexure), cross-checked against TN MPR Aug 2026. Capacity 212.48 MLD across 7 rows, all operational; utilisation known for all 7 (52.60 MLD). 1 of the 7 plants is now plotted at its actual site, verified on satellite imagery (Vellakkal campus, Madurai); Sakkimangalam STP is still plotted at the Madurai town centroid, its exact site unlocated. Only Ramanathapuram&rsquo;s effluent is published as discharged to a Vaigai course; the other six discharge to land for irrigation. No per-plant lab value is published for any plant, so no NGT grade can be given.</p>' +
      '<p><b>Water quality (0 stations):</b> no usable water-quality station series. The TN MPR Aug 2026 lists 2 monitoring locations, both &ldquo;No Flow&rdquo; (no BOD reading). The only quantitative figures are an academic study&rsquo;s single-month snapshots (IJRSR 2025, 5 sites): BOD 24–32 mg/l (Aug 2015) to 4.5–22.5 mg/l (Aug 2025), DO 0.9–1.5 to 4.3–9.6 mg/l — ranges only, not a trend. No NWMP 2024 Vaigai station table was retrievable.</p>' +
      '<p><b>Population:</b> a 10 km buffer around the Vaigai centreline (OSM relation 11546811, 304.7 km; published 258 km — the 46.7 km gap is unresolved), summed from GHSL GHS-POP R2023A (2020) — 4.35 million — with a WorldPop 2020 cross-check of 4.14 million. Town populations are Census of India 2011; all 7 towns have a verified figure.</p>';
    $('#sourceList').innerHTML =
      '<li>TN MPR August 2026 — 36 outfalls, 2 stations &ldquo;No Flow&rdquo;, Priority V stretch, ₹917 cr PPR</li>' +
      '<li>CPCB — Polluted River Stretches 2025 revision (Priority V, Solavandan–Chakkudi, Sept 2025, on 2022–2023 data)</li>' +
      '<li>CPCB — National Inventory of Sewage Treatment Plants 2021, Tamil Nadu annexure (plant list, capacities, utilisation)</li>' +
      '<li>IJRSR 2025 study — Aug 2015 vs Aug 2025 single-month snapshots (BOD/DO ranges)</li>' +
      '<li>Madras High Court suo motu proceedings, January 2025 (177 discharge locations — recorded, not rowed)</li>' +
      '<li>Census of India 2011 (town populations); MyNeta (ADR) Tamil Nadu 2026 winners (MLAs)</li>' +
      '<li>GHSL GHS-POP R2023A and WorldPop 2020 (corridor population — non-government, labelled as such)</li>' +
      '<li>OpenStreetMap (river centreline, relation 11546811) — non-government, labelled as such</li>';
    $('#gapsList').innerHTML =
      '<li><b>No per-drain data at all</b> — 36 outfalls counted, zero flows, zero BODs, zero names.</li>' +
      '<li><b>No usable water-quality station series</b> — the official network returned &ldquo;No Flow&rdquo;; no NWMP 2024 Vaigai station table was retrievable.</li>' +
      '<li><b>No current Madurai sewage-generation figure</b> — the brief&rsquo;s ~200+ MLD is unverified; the only published figures are 2014 academic ones (84.46 and 162.80 MLD) that disagree with each other.</li>' +
      '<li><b>0 of 7 STP budgets disclose</b> — no sanctioned cost, contractor or dates for any plant; the ₹917 crore PPR is river-level, not plant-level.</li>' +
      '<li><b>Never present the 7 operational plants (212.48 MLD) as treating the Vaigai:</b> only Ramanathapuram discharges to a Vaigai course; utilisation is 24.8%.</li>' +
      '<li><b>No per-plant effluent lab data, technology beyond SBR/ASP, or inspection dates;</b> utilisation figures conflict across vintages (Madurai-1 20 vs 24, Madurai-2 12 vs 15, Ramanathapuram 8.19/5 vs 7.00/5.80) — recorded as alternates in stps_NOTES.md.</li>' +
      '<li><b>No industry inventory</b> — the 177-location NGO finding has no unit names or effluent figures.</li>' +
      '<li><b>1 of 7 plants now plotted at its actual site</b> (Vellakkal campus, Madurai, verified on satellite imagery); Sakkimangalam still has no plant-site coordinates (plotted at the Madurai town centroid). Vaigai plant ids are STP-VAI-001…007, a new prefix that does not collide with any wired river.</li>' +
      '<li><b>No drain courses</b> — no published drain geometry (0 courses); no drain-mouth coordinates for any of the 36 outfalls.</li>' +
      '<li><b>WorldPop cross-check computed</b> (4.14M vs GHSL 4.35M); river length is 304.7 km on the OSM centreline vs 258 km published — the 46.7 km gap is unresolved.</li>' +
      '<li><b>Vaigai towns have no religion shares and no 20-year ruling history compiled</b> — the flyout says so plainly.</li>' +
      '<li><b>The &ldquo;7.5× the BOD limit&rdquo; line traces to the IJRSR worst 2025 BOD (22.5 mg/l)</b> — a single-month maximum, not an annual mean; do not present it as one.</li>';
  } else if (river === 'ghaggar') {
    kpi.innerHTML =
      '<div class="kpi"><div class="n"><span data-count="25" data-dec="0">25</span></div><div class="l">drains listed</div><div class="s">24 measured · 0 estimated · 1 never measured</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="24.22" data-dec="2">24.22</span> t/day</div><div class="l">measured BOD load into the river</div><div class="s">23 measured drains, 536.07 MLD — Sagarpara + Kaithal appear in both state tables, so the total double-counts them; Markanda tributary row (1.38 t/day) excluded</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="0" data-dec="0">0</span> of 146</div><div class="l">treatment plants meet NGT norms</div><div class="s">1 fails · 145 not assessed · 0 meet MoEFCC 2017 — a data limit, not a finding</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="77.6" data-dec="1">77.6</span>%</div><div class="l">plant utilisation</div><div class="s">461.6 of 594.75 MLD installed in Haryana towns actually reaching STPs; per-plant utilisation published for 2 of 146 plants only</div></div>' +
      '<div class="kpi"><div class="n">4.0M</div><div class="l">people in the 10 km corridor (2020)</div><div class="s">GHSL 4.02M vs WorldPop 4.22M — 4.9% apart</div></div>' +
      '<div class="kpi"><div class="n">0 of 146</div><div class="l">plants disclose any budget figure</div><div class="s">no sanctioned cost, funds released/utilised, contractor or award date anywhere · no O&amp;M figure anywhere</div></div>';
    $('#findingsText').innerHTML =
      '<p><b>The biggest drain is Singh Nallah Choe, Panchkula — 6.12 tonnes of BOD a day</b> (60 MLD, BOD 102 mg/l), then MDC Drain (4.14 TPD) and Patiala Nadi (3.64 TPD). 23 of 25 drains have a published flow and BOD (536.07 MLD / 24.22 TPD); the 24th measured row is the Markanda River at Bhagal Bridge (60.15 MLD / 1.38 TPD), a tributary, never counted as a drain load. The one unmeasured drain is Bagna Drain. Sagarpara + Kaithal drains appear in both the Punjab and Haryana tables, so the combined total double-counts them (Kaithal: 2.641 vs 39.25 MLD — a 15× disagreement, unresolved). All 25 drains are untapped; the two STP-effluent rows are treated effluent reaching the river by design, not intercepted drains.</p>' +
      '<p><b>The worst station is the Sukhana Choe confluence, Mubarakpur (GHA-04) — BOD annual mean 109.1 mg/l in 2024</b> (36× the 3 mg/l bathing criterion), with dissolved oxygen at 0.3 mg/l and faecal coliform median 120,000 MPN/100 ml (~48× the 2,500 criterion). Every one of the 28 stations exceeds 3 mg/l on annual mean (lowest: 6.5 mg/l at GHA-25, Sirsa–Dabwali Road). Priority I on two separate state stretches in both PRS 2022 and PRS 2025 (Haryana max 108 mg/l, Punjab max 115 mg/l; the 2022 maxima were 206 and 210). The 2013→2024 two-point comparison at 15 matched stations shows 13 improving and 2 worsening (Bankarpur +28.3%, Chhatbir +29.2%) — a comparison of two snapshots, not a series.</p>' +
      '<p><b>Only 1 of the 146 treatment plants carries a published pass/fail grade — Hanumangarh railway-bridge 5 MLD, which fails NGT norms.</b> The other 145 have never been assessed against NGT norms, and none meets MoEFCC 2017 on a published grade. That is partly a data limit: the Feb 2025 Haryana MPR summary says 2 plants are non-complying, its own Annexure-1 header says 5 and names the same 5, and the Oct 2023 MPR said 19 of 72 — the discrepancy is unresolved. 120 plants are operational (950.25 MLD), 11 under construction (88.7 MLD), 14 proposed (90.0 MLD) and 1 non-operational — 178.7 MLD of capacity does not exist yet.</p>';
    $('#accountabilityText').innerHTML =
      '<p><b>Budgets:</b> none of the 146 plants discloses any budget figure — no sanctioned cost, funds released/utilised, contractor or award date is published for any of them in any source read. Scheduled completion is filled for 16 rows from MPR timeline statements only. No party attribution (who built each plant / who manages it now) has been compiled for Ghaggar plants; those lines appear only on Ganga plant cards.</p>' +
      '<p><b>Operators:</b> no operator is published for any of the 146 plants.</p>';
    $('#methodText').innerHTML =
      '<p><b>Drains (25):</b> Punjab MPR Feb 2020, Annexure-I Table 2 (12 drains) and Haryana MPR Feb 2025, §XIII(a) (11 drains + the Markanda tributary row), plus the HP Interim Report list (Bagna Drain, unmeasured). 23 measured (536.07 MLD / 24.22 TPD); 1 tributary row (Markanda River at Bhagal Bridge, 60.15 MLD / 1.38 TPD — never a drain load); 1 unmeasured. No estimated drains. Sagarpara + Kaithal appear in both state tables, so the combined total double-counts them. All 25 drains are untapped. No drain-mouth coordinates are published except the Haryana sampling-point coordinates in the MPR itself. The Punjab table is Feb 2020 vintage — six years old.</p>' +
      '<p><b>Treatment plants (146):</b> Haryana MPR Feb 2025 (primary for Haryana), Punjab MPR Aug 2026 with Mar/Apr 2026 cross-checks (primary for Punjab) and Rajasthan MPR June 2026 (Hanumangarh), all in NGT OA 673/2018. Capacity 1,130.95 MLD — the largest STP layer of any river built so far. Utilisation is published per plant for 2 rows only (Hanumangarh 4.70 + 6.20 = 10.90 MLD of 12.50); Haryana publishes utilisation per town only (461.6 MLD reaching STPs of 594.75 MLD installed, 77.6%); Punjab publishes none. 8 of the 146 plants are now plotted at their actual sites, verified on satellite imagery (Panchkula, Ambala, Mohali and Hisar campuses); the rest remain town centroids. Budgets from state MPRs, joined by plant ID — 146 of 146 rows undisclosed.</p>' +
      '<p><b>Water quality (28 stations):</b> 2024 annual means, medians and minima (CPCB NWMP 2024); 2013 annual means for 15 matched stations as a two-point comparison only, not a series. DO is the annual minimum; FC/FS are medians; pH has no annual mean (range only). FC/TC/FS are withheld for GHA-05 and GHA-10 — the printed medians (tens of millions) are not credible, and the corruption sits in CPCB&rsquo;s source table, not the extraction. No NWMP station exists in Himachal Pradesh. GHA-07, GHA-17, GHA-18 and GHA-19/GHA-20 carry coordinate caveats and are used as published.</p>' +
      '<p><b>Population:</b> a 10 km buffer around the Ghaggar centreline (OSM relation 5388381, 417.3 km; published ~320 km — the 97.3 km gap is the sinuous upper reach, verified, not a mapping artefact), summed from GHSL GHS-POP R2023A (2020) — 4.02 million. The WorldPop 2020 cross-check is 4.22 million, 4.9% apart. Town populations are Census of India 2011; all 52 towns have a verified figure. 25 towns are in-corridor and 27 are flagged basin towns.</p>';
    $('#sourceList').innerHTML =
      '<li>Punjab MPR Feb 2020 (NGT OA 673/2018), Annexure-I Table 2 — drain flows and BOD</li>' +
      '<li>Haryana MPR Feb 2025 (HSPCB letter I/271997/2025) — drain flows/BOD and the Haryana STP list</li>' +
      '<li>HPSPCB / NGT Executing Committee Interim Report, 28 Jan 2019, Table 2 — Bagna Drain</li>' +
      '<li>Punjab MPR Aug 2026 (Mar/Apr 2026 cross-checks) — Punjab STP list</li>' +
      '<li>Rajasthan MPR June 2026 (NGT OA 673/2018) — Hanumangarh STPs</li>' +
      '<li>CPCB — NWMP 2024 bulletin (physicochemical + bacteriological tables) — water quality</li>' +
      '<li>CPCB ENVIS — Water Quality Data 2013 — 2013 annual means</li>' +
      '<li>CPCB — Polluted River Stretches 2022 and 2025 — priorities and stretch maxima</li>' +
      '<li>Census of India 2011 (town populations); Election Commission of India / MyNeta (MLAs)</li>' +
      '<li>GHSL GHS-POP R2023A 2020 + WorldPop 2020 (corridor population — non-government, labelled as such)</li>' +
      '<li>OpenStreetMap (river centreline, relation 5388381) — non-government, labelled as such</li>';
    $('#gapsList').innerHTML =
      '<li><b>Sagarpara + Kaithal drains appear in both state tables</b> — the combined total double-counts them (Kaithal: 2.641 vs 39.25 MLD, a 15× disagreement, unresolved).</li>' +
      '<li><b>Punjab&rsquo;s drain table is Feb 2020 (6 years old);</b> the May/July 2026 Punjab MPRs carry no per-drain table at all.</li>' +
      '<li><b>No drain-mouth coordinates</b> except the Haryana sampling-point coordinates; no interception evidence for any drain.</li>' +
      '<li><b>HP has no quantified drain table</b> — the Interim Report Table 2 is the Punjab list, not an HP list.</li>' +
      '<li><b>Haryana non-complying-STP discrepancy unresolved:</b> summary says 2, Annexure-1 header says 5 and names the same 5, Oct 2023 MPR said 19 of 72.</li>' +
      '<li><b>Budgets undisclosed for 146 of 146 plants;</b> no operator named for any plant.</li>' +
      '<li><b>Utilisation published per plant for 2 rows only;</b> Haryana per town only (77.6%); Punjab none.</li>' +
      '<li><b>Haryana STP vintage is Feb 2025 (21 months old)</b> — all six under-construction completion dates already past; a newer Haryana MPR should be pulled.</li>' +
      '<li><b>Patiala 26 MLD (Badi Nadi &amp; Chhoti Nadi) is rowed under construction on Mar/Apr 2026 evidence only</b> — absent entirely from the Aug 2026 MPR; status after Apr 2026 unknown.</li>' +
      '<li><b>Water quality: FC/TC/FS withheld for GHA-05 and GHA-10</b> (printed medians not credible); no NWMP station in Himachal Pradesh; GHA-28 is n=1 for every statistic; coordinate caveats on GHA-07, GHA-17, GHA-18 and GHA-19/GHA-20 (used as published).</li>' +
      '<li><b>Industries: Punjab has no Ghaggar-split figure newer than Jan 2019 and no volume at all;</b> Rajasthan (Hanumangarh) has no industry figure found.</li>' +
      '<li><b>13 of 125 parsed Census towns have no coordinate</b> (corridor status unverified); Kala Amb is a locality, not a Census town.</li>' +
      '<li><b>The Markanda is a separate tributary</b> — its historic 590/1,025 mg/l Kala Amb figures are NOT Ghaggar BOD.</li>' +
      '<li><b>Most plant points are still town centroids</b> — 8 of 146 plants are now plotted at their actual sites, verified on satellite imagery; the rest remain town centroids.</li>' +
      '<li><b>No drain courses</b> — no published geometry; nothing fabricated.</li>' +
      '<li><b>River length is 417.3 km on the OSM centreline vs ~320 km published</b> — the gap is the sinuous upper reach, verified, not a mapping artefact.</li>' +
      '<li><b>Ghaggar towns have no religion shares and no 20-year ruling history compiled</b> — the flyout says so plainly.</li>';
  } else if (river === 'cooum') {
    kpi.innerHTML =
      '<div class="kpi"><div class="n"><span data-count="17" data-dec="0">17</span></div><div class="l">drains listed</div><div class="s">17 measured · 0 estimated · 0 never measured</div></div>' +
      '<div class="kpi"><div class="n">—</div><div class="l">measured BOD load into the river</div><div class="s">17 measured inlets, 10.80 MLD flow — no per-inlet BOD is published anywhere, so no load can be computed</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="0" data-dec="0">0</span> of 6</div><div class="l">treatment plants meet NGT norms</div><div class="s">0 fail · 6 not assessed · 0 meet MoEFCC 2017 — a data limit, not a finding</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="80.2" data-dec="1">80.2</span>%</div><div class="l">plant utilisation</div><div class="s">181.35 of 226.20 MLD assessed capacity actually treated · 94.4% of operating capacity (192.20 MLD)</div></div>' +
      '<div class="kpi"><div class="n">8.4M</div><div class="l">people in the 10 km corridor (2020)</div><div class="s">GHSL 8.45M vs WorldPop 8.06M — 4.6% apart · overlaps Adyar&rsquo;s corridor, never added</div></div>' +
      '<div class="kpi"><div class="n">0 of 6</div><div class="l">plants disclose any budget figure</div><div class="s">no sanctioned cost, funds released/utilised, contractor or award date anywhere · no O&amp;M figure anywhere</div></div>';
    $('#findingsText').innerHTML =
      '<p><b>No drain load can be computed for the Cooum.</b> 17 measured inlets carry a published flow — 10.80 MLD in total (Mariappan et al. 2017, PWD Chennai data), the largest single inlet Andrews Bridge at 1.34 MLD — but no per-inlet BOD is published anywhere, so bod_load is blank on every row. All 17 are untapped as at source vintage; CMWSSB&rsquo;s later plugging of 37 Cooum outfalls (Nov 2023) uses CL/CR IDs that cannot be mapped to these named inlets. Only 17 of the 325 counted outfalls have a published name, location and flow at all.</p>' +
      '<p><b>The worst station is Cooum near Central Jail (COO-06) — BOD annual mean 26.8 mg/l in 2024</b> (8.9× the 3 mg/l bathing criterion), with dissolved oxygen at 0.3 mg/l in every 2024 sample — effectively anoxic all year. The highest faecal coliform median is 1,516 MPN/100 ml at Napier Bridge (3.0× the 500 criterion); every station exceeds 500. All 7 stations fail BOD and FC on 2024 annual figures. The dated headline is CPCB PRS 2022&rsquo;s stretch maximum of 345 mg/l at Amanjikarai (2019+2021 data — the highest BOD among all 603 rivers assessed in 2022), never today&rsquo;s level: the later maxima are 180 mg/l at Arumbakkam (2022–23) and 54 mg/l at Central Jail (2024). Priority I in both editions.</p>' +
      '<p><b>Not one of the 6 treatment plants can be shown meeting NGT norms — 0 fail, 6 not assessed.</b> That is a data limit, not a finding: no per-plant NGT or MoEFCC grade and no per-plant effluent lab value is published anywhere, and the MPR&rsquo;s &ldquo;Complied&rdquo; flag is general TNPCB status, not an NGT grade. 5 plants are operational (192.20 MLD) and 1 is non-operational — the Koyambedu 34 MLD unit, its flow diverted to the 120 + 60 MLD units in the same compound. Utilisation is 80.2% of total capacity and 94.4% of operating capacity (July 2026 monthly snapshot, not an annual mean).</p>';
    $('#accountabilityText').innerHTML =
      '<p><b>Budgets:</b> none of the 6 plants discloses any budget figure — no sanctioned cost, funds released/utilised, contractor or award date is published for any of them. The CRRT ₹735.08 crore admin sanction (plus a ₹604.77 crore 2015 G.O.; ₹735 crore is also reported as spent — sanctioned vs spent unresolved) is scheme-level, never a per-plant cost. No party attribution (who built each plant / who manages it now) has been compiled for Cooum plants; those lines appear only on Ganga plant cards.</p>' +
      '<p><b>Operators:</b> the three Koyambedu units are operated by the Chennai Metropolitan Water Supply and Sewerage Board (CMWSSB); the three CRRT modular units are operated by the Chennai Rivers Restoration Trust (CRRT). No private contractor names are given in the MPR for any of the 6 plants.</p>';
    $('#methodText').innerHTML =
      '<p><b>Drains (17):</b> V. E. Nethaji Mariappan et al. (2017), &ldquo;Water Quality Studies of Cooum Sub Basin, Chennai&rdquo;, Table 1 (PWD, Chennai data). 17 measured inlets, 10.80 MLD exact (the flow_mld column sums to 10.82 only because each inlet is rounded to 2 dp); no per-inlet BOD exists, so no load is computed; 0 estimated, 0 unmeasured. Only 17 of the paper&rsquo;s 31-row table are Cooum rows — the other 14 are Otteri Nullah, named canals and Buckingham Canal rows, including the two largest inlets. Tapped status is as at source vintage (2017 publication; samples 2011). No drain courses.</p>' +
      '<p><b>Treatment plants (6):</b> TN Monthly Progress Report in NGT OA 673/2018, July 2026 (NMCG), §IV river-tagged table (newest full MPR with a river-tagged §IV table); CPCB National Inventory of STPs, March 2021 corroborates the Koyambedu trio exactly. Capacity 226.20 MLD; utilisation known for all 6 plants (181.35 MLD, July 2026 monthly snapshot, not an annual mean). 3 of the 6 plants are now plotted at their actual sites, verified on satellite imagery (Koyambedu campus, Chennai); the rest remain town centroids. Budgets from state publications, joined by plant ID — 6 of 6 rows undisclosed.</p>' +
      '<p><b>Water quality (7 stations):</b> 2024 annual means, medians and minima only (CPCB NWMP 2024); the three PRS maxima (2019+2021, 2022–23, 2024) are maxima at three different worst stations, not a series. DO is the annual minimum; FC is the median; pH has no annual mean (range only). No FS or E. coli values for any station. Central Jail has no published coordinates (CPCB prints 0,0) — a geocoded flagged place point on the river at the jail&rsquo;s longitude. The Amanjikarai DO maximum of 26.0 mg/l is as published and implausible (likely a CPCB data-entry error) — only the DO minimum (1.3) is rowed.</p>' +
      '<p><b>Population:</b> a 10 km buffer around the Cooum centreline (OSM relation 11901885 plus Cooum-named way 164799200 upstream, 73.1 km; published 72 km), summed from GHSL GHS-POP R2023A (2020) — 8.45 million. The WorldPop 2020 cross-check is 8.06 million, 4.6% apart. Town populations are Census of India 2011; all 55 towns have a verified figure. 54 towns are in-corridor and 1 is a flagged basin town (Sriperumbudur).</p>';
    $('#sourceList').innerHTML =
      '<li>Nethaji Mariappan et al. (2017), &ldquo;Water Quality Studies of Cooum Sub Basin, Chennai&rdquo;, Table 1 (PWD, Chennai data) — inlet flows</li>' +
      '<li>TN Monthly Progress Report in NGT OA 673/2018, July 2026 (NMCG), §IV — STP list, capacities and utilisation; §X — outfall count</li>' +
      '<li>CPCB — National Inventory of Sewage Treatment Plants, March 2021 (Koyambedu corroboration)</li>' +
      '<li>CPCB — NWMP 2024 bulletin (physicochemical + bacteriological tables) — water quality</li>' +
      '<li>CPCB — Polluted River Stretches 2022 and 2025 — priorities and stretch maxima</li>' +
      '<li>Saravanan et al. 2019, citing Gowri et al. 2008 — industrial aggregate (2008 vintage, second-hand)</li>' +
      '<li>Census of India 2011 (town populations); Election Commission of India / MyNeta (MLAs, Tamil Nadu Assembly Election 2026)</li>' +
      '<li>GHSL GHS-POP R2023A 2020 + WorldPop 2020 (corridor population — non-government, labelled as such)</li>' +
      '<li>OpenStreetMap (river centreline, relation 11901885) — non-government, labelled as such</li>';
    $('#gapsList').innerHTML =
      '<li><b>Only 17 of the 325 counted outfalls have a published name, location and flow;</b> the CRTCL 27.3 km DPR (Paruthipattu → sea, tender Nov 2026, ₹9.89 crore) may hold the first named per-outfall table.</li>' +
      '<li><b>No per-inlet BOD exists anywhere</b> — no BOD load can be computed for any drain.</li>' +
      '<li><b>No per-inlet tapped status can be stated after the 2023 plugging</b> (CMWSSB&rsquo;s 37 plugged Cooum outfalls use CL/CR IDs that cannot be mapped to these named inlets); plugged-outfall counts conflict (37 vs 1) and are unresolved.</li>' +
      '<li><b>No per-plant NGT/MoEFCC grade or effluent lab values anywhere;</b> budgets undisclosed for 6 of 6 plants.</li>' +
      '<li><b>No annual-mean water-quality series outside 2024;</b> no FS or E. coli values; no per-station split of the TN MPR monthly BOD ranges.</li>' +
      '<li><b>No current (2020s) industrial discharge figure exists anywhere</b> — the one figure (0.4 MLD) is 2008-vintage and second-hand.</li>' +
      '<li><b>Central Jail station is geocoded</b> (CPCB prints 0,0); Amanjikarai DO maximum 26.0 mg/l is as published and implausible — only the DO minimum is rowed.</li>' +
      '<li><b>Most plant points are still town centroids</b> — 3 of 6 plants are now plotted at their actual sites, verified on satellite imagery; the rest remain town centroids.</li>' +
      '<li><b>No drain courses</b> — no published geometry; nothing fabricated.</li>' +
      '<li><b>Marginal towns:</b> Puzhal is IN at 9.96 km and Kottivakkam is OUT at 10.12 km — both within coordinate error of the line.</li>' +
      '<li><b>Tiruvallur 6.208 MLD and Thiruverkadu/Thirumazhisai 3 MLD are NOT rowed</b> — the July 2026 MPR does not river-tag them to the Cooum.</li>' +
      '<li><b>Cooum towns have no religion shares and no 20-year ruling history compiled</b> — the flyout says so plainly.</li>' +
      '<li><b>Do NOT sum Cooum + Adyar corridor populations</b> — their 10 km buffers overlap heavily across Chennai (33 towns shared).</li>';
  } else if (river === 'adyar') {
    kpi.innerHTML =
      '<div class="kpi"><div class="n"><span data-count="0" data-dec="0">0</span></div><div class="l">drains listed</div><div class="s">no named drain with a published flow exists — 369 outfalls counted, all unnamed</div></div>' +
      '<div class="kpi"><div class="n">—</div><div class="l">measured BOD load into the river</div><div class="s">no drain load can be computed — there are no drain rows at all</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="0" data-dec="0">0</span> of 6</div><div class="l">treatment plants meet NGT norms</div><div class="s">0 fail · 6 not assessed · 0 meet MoEFCC 2017 — a data limit, not a finding</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="96.1" data-dec="1">96.1</span>%</div><div class="l">plant utilisation</div><div class="s">152.48 of 158.60 MLD assessed capacity actually treated · highest utilisation of any river built so far</div></div>' +
      '<div class="kpi"><div class="n">8.3M</div><div class="l">people in the 10 km corridor (2020)</div><div class="s">GHSL 8.33M vs WorldPop 7.74M — 7.1% apart · overlaps Cooum&rsquo;s corridor, never added</div></div>' +
      '<div class="kpi"><div class="n">0 of 6</div><div class="l">plants disclose any budget figure</div><div class="s">no sanctioned cost, funds released/utilised, contractor or award date anywhere · no O&amp;M figure anywhere</div></div>';
    $('#findingsText').innerHTML =
      '<p><b>There are no Adyar drains at all — 0 rows.</b> No named Adyar drain or outfall with a published flow exists in any public source checked (17-source hunt). Outfall counts only: 369 counted (TN MPR July 2026 §X, confirmed unchanged Aug 2026), all unnamed; 605 &ldquo;wet outfalls&rdquo; is a CRRT PPP project-scope count, irreconcilable with 369. The 680 MLD Chennai-city sewage total was NOT apportioned across invented drain rows — no named drains per town and no Cooum-vs-Adyar split exists. Named feeder drains (Manapakkam Channel, Manickam Odai, Karima Nagar odai, Nattu Kalvoi) carry names only, no flows.</p>' +
      '<p><b>The worst station is Adyar near Boat Club (ADY-05) — BOD annual mean 17.8 mg/l in 2024</b> (5.9× the 3 mg/l bathing criterion); the highest faecal coliform median is 744 MPN/100 ml there too (1.5× the 500 criterion). All 5 stations fail BOD on 2024 annual means (9.5–17.8 mg/l); dissolved oxygen minimum is 0.3 mg/l at 4 of 5 stations. The headline maximum ROSE 40 → 62: CPCB PRS 2025&rsquo;s stretch maximum is 62 mg/l at Kotturpuram Bridge (2022–23 data) against PRS 2022&rsquo;s 40 mg/l at Nandambakkam — a station now retired from the network. Both are maxima, not means and not today&rsquo;s level; the 2024 maxima are 20–52 mg/l. Priority I in both editions.</p>' +
      '<p><b>Not one of the 6 treatment plants can be shown meeting NGT norms — 0 fail, 6 not assessed.</b> That is a data limit, not a finding: no per-plant NGT or MoEFCC grade and no per-plant effluent lab value is published anywhere, and the MPR&rsquo;s &ldquo;Complied&rdquo; flag is general TNPCB status, not an NGT grade. All 6 plants are operational (158.60 MLD) and utilisation is 96.1% (152.48 MLD, July 2026 monthly snapshot, not an annual mean) — the highest utilisation of any river built so far. The 50 MLD unit is published at 52.11 MLD utilised (104.2% of capacity), recorded as-is, not corrected.</p>';
    $('#accountabilityText').innerHTML =
      '<p><b>Budgets:</b> none of the 6 plants discloses any budget figure — no sanctioned cost, funds released/utilised, contractor or award date is published for any of them. Scheme-level money only: Adyar restoration ₹744.60 crore admin sanction (CRRT); ₹2,371 crore principal approval for Cooum + Adyar + Buckingham Canal; ₹1,001 crore sanctioned phase-1 for Cooum + Adyar — none of it is a per-plant cost. No party attribution (who built each plant / who manages it now) has been compiled for Adyar plants; those lines appear only on Ganga plant cards.</p>' +
      '<p><b>Operators:</b> the four Nesapakkam units are operated by the Chennai Metropolitan Water Supply and Sewerage Board (CMWSSB); the two CRRT modular units are operated by the Chennai Rivers Restoration Trust (CRRT). No private contractor names are given in the MPR for any of the 6 plants. (P&amp;C Adyar Water Projects Pvt Ltd is the concessionaire of the Adyar restoration PPP project, not the operator of these existing STPs.)</p>';
    $('#methodText').innerHTML =
      '<p><b>Drains (0):</b> no named Adyar drain or outfall with a published flow exists in any public source checked (17-source hunt log in work/drains/raw/sources_checked.md). The 369 counted outfalls (TN MPR July 2026 §X, confirmed unchanged Aug 2026) are unnamed. The 680 MLD Chennai-city sewage total was NOT apportioned across invented drain rows — no named drains per town and no Cooum-vs-Adyar split exists. No drain courses.</p>' +
      '<p><b>Treatment plants (6):</b> TN Monthly Progress Report in NGT OA 673/2018, July 2026 (NMCG), §IV river-tagged table (newest full MPR with a river-tagged §IV table); CPCB National Inventory of STPs, March 2021 corroborates the Nesapakkam 54 and 40 MLD units. Capacity 158.60 MLD; utilisation known for all 6 plants (152.48 MLD, July 2026 monthly snapshot, not an annual mean). 4 of the 6 plants are now plotted at their actual sites, verified on satellite imagery (Nesapakkam campus, Chennai); the rest remain town centroids. Budgets from state publications, joined by plant ID — 6 of 6 rows undisclosed.</p>' +
      '<p><b>Water quality (5 stations):</b> 2024 annual means, medians and minima only (CPCB NWMP 2024); the three PRS maxima (2019+2021, 2022–23, 2024) are maxima at different stations, not a series. The 2023 annual-mean series was NOT pulled — the CPCB reply in NGT OA 250/2024 carries it as Annexure-1, but a direct fetch of the greentribunal.gov.in PDF failed; the OA 46/2025 reply carries the same table as Annexure-2 and is the first copy to try next. DO is the annual minimum; FC is the median; pH has no annual mean (range only). No FS or E. coli values for any station. All 5 stations have CPCB-published coordinates.</p>' +
      '<p><b>Population:</b> a 10 km buffer around the Adyar centreline (OSM relation 8336182, 50.4 km; published 42.5 km — the 7.9 km gap is unresolved, in a ~10 km headwater reach southwest of the published Malaipattu tank source), summed from GHSL GHS-POP R2023A (2020) — 8.33 million. The WorldPop 2020 cross-check is 7.74 million, 7.1% apart. Town populations are Census of India 2011; all 63 towns have a verified figure. All 63 towns are in-corridor; the Madambakkam and Pallavaram name-pairs are two distinct Census towns each (CT vs TP; CB vs M + OG Part).</p>';
    $('#sourceList').innerHTML =
      '<li>TN Monthly Progress Report in NGT OA 673/2018, July 2026 (NMCG), §IV — STP list, capacities and utilisation; §X — outfall count (369, confirmed unchanged Aug 2026)</li>' +
      '<li>CPCB — National Inventory of Sewage Treatment Plants, March 2021 (Nesapakkam corroboration)</li>' +
      '<li>CPCB — NWMP 2024 bulletin (physicochemical + bacteriological tables) — water quality</li>' +
      '<li>CPCB — Polluted River Stretches 2022 and 2025 — priorities and stretch maxima</li>' +
      '<li>NGT OA 41/2020 orders (07.02.2022, 03.08.2022) — named feeder drains (names only, no flows)</li>' +
      '<li>Saravanan et al. 2019 — industrial aggregate (reach-only, second-hand)</li>' +
      '<li>Census of India 2011 (town populations); Election Commission of India / MyNeta (MLAs, Tamil Nadu Assembly Election 2026)</li>' +
      '<li>GHSL GHS-POP R2023A 2020 + WorldPop 2020 (corridor population — non-government, labelled as such)</li>' +
      '<li>OpenStreetMap (river centreline, relation 8336182) — non-government, labelled as such</li>';
    $('#gapsList').innerHTML =
      '<li><b>No drain inventory at all</b> — 0 named drains with flows; 369 outfalls counted, unnamed; the Adyar DPR (2026 global-tender programme) is being finalised with no start date as of 18 Oct 2026.</li>' +
      '<li><b>The 2023 water-quality series was NOT pulled</b> (NGT OA 250/2024 Annexure-1 fetch failed; OA 46/2025 Annexure-2 is the first copy to try next).</li>' +
      '<li><b>Budgets undisclosed for 6 of 6 plants;</b> no per-plant NGT/MoEFCC grade; no per-plant lab values.</li>' +
      '<li><b>No current industrial discharge figure</b> — only a reach-only, second-hand, vintage-unknown aggregate; the Pallavaram Tanners CETP has no measured discharge, and its NGT-directed diversion to Perungudi STP (due 31.12.2021) may have ended the Adyar discharge — unconfirmed.</li>' +
      '<li><b>Length discrepancy +7.9 km unresolved;</b> source naming unresolved (Adanur Tank / Malaipattu tank / Adhanur Lake — possibly variant spellings of one tank, unverified).</li>' +
      '<li><b>The 23 MLD Nesapakkam unit&rsquo;s fate is unexplained</b> — non-operational/under rehab in Sept 2024, gone without note by July 2026; Tambaram 30 MLD and Pammal &amp; Anagaputhur 27 MLD (trial run) sit in the Adyar catchment but are not river-tagged to the Adyar in §IV.</li>' +
      '<li><b>A 1 MLD modular STP at the Adyar–Buckingham Canal intersection, Kotturpuram, inaugurated 19 Nov 2026</b> — needs a primary document to confirm its river assignment before rowing.</li>' +
      '<li><b>No FS/E. coli values; no per-drain tapped status after the 2023 plugging</b> (21 Adyar outfalls plugged; 39 targeted by CMWSSB&rsquo;s share of CRRT&rsquo;s 56 sub-projects — no names/flows).</li>' +
      '<li><b>Most plant points are still town centroids</b> — 4 of 6 plants are now plotted at their actual sites, verified on satellite imagery; the rest remain town centroids.</li>' +
      '<li><b>No drain courses</b> — no published geometry; nothing fabricated.</li>' +
      '<li><b>Marginal towns:</b> Puthagaram (9.95 km) and Thirumazhisai (9.80 km) sit just inside the 10 km line within coordinate error.</li>' +
      '<li><b>Adyar towns have no religion shares and no 20-year ruling history compiled</b> — the flyout says so plainly.</li>' +
      '<li><b>Do NOT sum Adyar + Cooum corridor populations</b> — their 10 km buffers overlap heavily across Chennai (33 towns shared).</li>';
  } else if (river === 'brahmani') {
    kpi.innerHTML =
      '<div class="kpi"><div class="n"><span data-count="2" data-dec="0">2</span></div><div class="l">drains listed</div><div class="s">0 measured · 0 estimated · 2 never measured</div></div>' +
      '<div class="kpi"><div class="n">—</div><div class="l">measured BOD load into the river</div><div class="s">both drains carry a BOD reading but no flow, so no load is computed (Guradih 5.4 mg/l, Kisindajhor 1.1 mg/l)</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="0" data-dec="0">0</span> of 3</div><div class="l">treatment plants meet NGT norms</div><div class="s">0 fail · 3 not assessed · 0 meet MoEFCC 2017 — a data limit, not a finding</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="45.5" data-dec="1">45.5</span>%</div><div class="l">plant utilisation</div><div class="s">19.10 of 42.00 MLD assessed capacity actually treated · SAIL township 30 MLD utilisation unknown</div></div>' +
      '<div class="kpi"><div class="n">4.3M</div><div class="l">people in the 10 km corridor (2020)</div><div class="s">GHSL 4.27M vs WorldPop 4.06M — 5.0% apart · overlaps Mahanadi&rsquo;s corridor in the delta, never added</div></div>' +
      '<div class="kpi"><div class="n">1 of 3</div><div class="l">plants disclose any budget figure</div><div class="s">≈₹96 crore reported project cost (SAIL township STP, not a sanction) · funds released/utilised: 0 of 3 · no O&amp;M figure anywhere</div></div>';
    $('#findingsText').innerHTML =
      '<p><b>The drain layer is almost empty by design — 2 rows, both unmeasured, both untapped, no flow and no load.</b> Guradih Nallah, Rourkela (BOD 5.4 mg/l, 2019 average) and Kisindajhor, Talcher (BOD 1.1 mg/l, 2019 average) — both carry a published BOD but no flow, so no load is computed. The Odisha MPR drain table contains exactly one row for the Brahmani, and it is not a drain at all: the outlet of the Rourkela STP (40 MLD, BOD 3.8, FC &lt;1.8). No CPCB drain PDF for the Brahmani was found.</p>' +
      '<p><b>The worst station by 2024 annual mean BOD is a tributary — South Koel at Manoharpur (BRM-24), 5.3 mg/l</b> (a skewed series, range 1.0–12.2, with no bacteriological row, so its FC is unknown). The worst main-stem station is Panposh D/s (BRM-02), BOD 4.1 mg/l with faecal coliform median 22,000 MPN/100 ml (8.8× the 2,500 criterion). Only 3 of 43 stations exceed the 3 mg/l BOD criterion on annual means, and dissolved oxygen never falls below 4.0 mg/l on annual minima (lowest 4.1, Panposh D/s). Priority V in both CPCB editions; the headline maximum ROSE 5.6 (PRS 2022) → 5.7 (PRS 2025) — it did not ease. The 4.8 figure is the 2025 annual maximum in the MPR tracking table, not the PRS headline. The June 2026 single-month record is higher still — Guradih nallah FC 160,000 (64×) — but that is a tributary-only MPR station, never a main-stem reading.</p>' +
      '<p><b>Not one of the 3 treatment plants can be shown meeting NGT norms — 0 fail, 3 not assessed.</b> No per-plant NGT or MoEFCC grade is published for any Brahmani plant; the Rourkela outlet lab values (BOD 3.8, FC &lt;1.8) are effluent readings, not a grade. All 3 plants are operational (72.00 MLD); utilisation is known for 2 (19.10 of 42.00 MLD, 45.5%) and unknown for the SAIL township 30 MLD plant. Angul and Dhenkanal have no STP.</p>';
    $('#accountabilityText').innerHTML =
      '<p><b>Budgets:</b> only 1 of 3 plants discloses a cost — the SAIL Rourkela township STP, at ~₹96 crore reported project cost (Newsmantra / Ministry of Steel), not a government sanction figure; ProjectX India reports ₹96.63 crore, recorded as the alternate, not re-verified. Rourkela 40 MLD and Talcher 2 MLD disclose no sanctioned cost, funds, contractor or dates. No funds-released/utilised figure is published for any plant, and no annual O&amp;M figure is published anywhere. No party attribution (who built each plant / who manages it now) has been compiled for Brahmani plants; those lines appear only on Ganga plant cards.</p>' +
      '<p><b>Operators:</b> only one operator is published — WATCO, operating the Rourkela 40 MLD plant since June 2022. No operator is published for the SAIL township or Talcher plants. Whether the SAIL township STP&rsquo;s treated effluent reaches the Brahmani is not stated in any source.</p>';
    $('#methodText').innerHTML =
      '<p><b>Drains (2):</b> Odisha Monthly Progress Report Mar–Apr 2020 under NGT OA 673/2018 (NMCG), Annexure-2, average data for 2019. 2 unmeasured rows, both with a published BOD but no flow, so no load is computed: Guradih Nallah, Rourkela (BOD 5.4 mg/l) and Kisindajhor, Talcher (BOD 1.1 mg/l). 0 measured, 0 estimated. The MPR drain table&rsquo;s single Brahmani row is the Rourkela STP outlet, not a drain. No drain courses — the two named drains have no published course geometry.</p>' +
      '<p><b>Treatment plants (3):</b> Odisha MPRs June/July 2026 and CPCB National Inventory of STPs, March 2021. Capacity 72.00 MLD — the smallest STP layer of any river built so far. Utilisation known for 2 plants (19.10 MLD); the SAIL township 30 MLD plant&rsquo;s utilisation is unknown, and the Talcher 2 MLD figures are 2021 vintage. 1 of the 3 plants is now plotted at its actual site, verified on satellite imagery (Ruptala-Balughat, Rourkela); the other 2 remain a town centroid and a locality point. Budgets from state/NMCG publications, joined by plant ID — 2 of 3 rows undisclosed.</p>' +
      '<p><b>Water quality (43 stations):</b> 2024 annual means, medians and minima only (CPCB NWMP 2024); 0 stations with a genuine multi-year series, and bod_trend is blank on every row. 20 main-stem stations (BRM-01…20) and 23 tributary stations (BRM-21…43: Sankh, South Koel, Karo, Kharasrota, Nandira, Kisindajhor, Badajhor, Lingira, Tikira, Singda Jhor, Banguru, Bangurusingada, Ramiala, Damasala). DO is the annual minimum; FC/FS are medians; pH has no annual mean (range only). The 4 Jharkhand headwater stations have physicochemical rows only (no FC/FS). 8 MPR-only stations (incl. Guradih nallah) are preserved in wq_NOTES.md, not rowed.</p>' +
      '<p><b>Population:</b> a 10 km buffer around the Brahmani centreline (OSM relation 8829511, 503.5 km; published ~480 km for the Brahmani proper — 799 km is the total including the Sankh and South Koel), summed from GHSL GHS-POP R2023A (2020) — 4.27 million. The WorldPop 2020 cross-check is 4.06 million, 5.0% apart. Town populations are Census of India 2011; all 19 towns have a verified figure. 14 towns are in-corridor and 5 are flagged basin towns.</p>';
    $('#sourceList').innerHTML =
      '<li>Odisha Monthly Progress Report Mar–Apr 2020 (NGT OA 673/2018), Annexure-2 — drain BODs (2019 averages)</li>' +
      '<li>Odisha Monthly Progress Reports June/July 2026 — STP list, utilisation, Annexure-7(a) annual-max series</li>' +
      '<li>CPCB — National Inventory of Sewage Treatment Plants, March 2021 (Talcher WWTP)</li>' +
      '<li>CPCB — NWMP 2024 bulletin (physicochemical + bacteriological tables) — water quality</li>' +
      '<li>CPCB — Polluted River Stretches 2022 and 2025 — Priority V and stretch maxima</li>' +
      '<li>OSPCB — Action Plan for Restoration of Polluted River Stretch of River Brahmani and Guradih Nallah</li>' +
      '<li>Ministry of Steel / Newsmantra — SAIL Rourkela township STP (~₹96 crore reported cost)</li>' +
      '<li>Census of India 2011 (town populations); Election Commission of India / MyNeta (MLAs, Odisha Assembly Election 2024)</li>' +
      '<li>GHSL GHS-POP R2023A 2020 + WorldPop 2020 (corridor population — non-government, labelled as such)</li>' +
      '<li>OpenStreetMap (river centreline, relation 8829511) — non-government, labelled as such</li>';
    $('#gapsList').innerHTML =
      '<li><b>No drain inventory exists</b> — the MPR drain table has exactly one row and it is the Rourkela STP outlet, not a drain; the two named drains carry BOD only, no flows, no loads, no courses.</li>' +
      '<li><b>Budgets undisclosed for 2 of 3 plants</b> (Rourkela 40 MLD, Talcher 2 MLD); the SAIL ₹96 crore is a reported project cost, not a sanction.</li>' +
      '<li><b>No NGT/MoEFCC compliance grade for any plant;</b> the Rourkela outlet lab values (BOD 3.8, FC &lt;1.8) are effluent readings, not a grade.</li>' +
      '<li><b>No multi-year water-quality series</b> — every station is a 2024 snapshot; bod_trend is null everywhere; the only history is the Annexure-7(a) stretch-level annual-max series (2017–2026).</li>' +
      '<li><b>8 MPR-only stations have no NWMP row</b> (incl. Guradih nallah — FC 160,000, June 2026 single-month, 64×, tributary only, never a main-stem reading).</li>' +
      '<li><b>SAIL township STP discharge unproven</b> — whether its treated effluent reaches the Brahmani is not stated in any source; no discharge point assumed.</li>' +
      '<li><b>No per-unit industrial discharge anywhere</b> — NALCO, NTPC Talcher, Tata Steel Meramandali, JSPL Angul and MCL Talcher have no MLD figure in any public source checked; NALCO 2.64 MLD is a consented cap (rainy season only), not a discharge.</li>' +
      '<li><b>Angul and Dhenkanal have no STP.</b></li>' +
      '<li><b>Byasanagar (Jajpur Road) is borderline:</b> 10.19 km from the centreline, 0.19 km outside the corridor, within simplification noise — kept flagged on the measured figure.</li>' +
      '<li><b>1 of 3 plants now plotted at its actual site</b> — Ruptala-Balughat, Rourkela, verified on satellite imagery; the other 2 are a town centroid and a locality point (SAIL township).</li>' +
      '<li><b>No drain courses</b> — no published geometry; nothing fabricated.</li>' +
      '<li><b>The &ldquo;BOD up to 39&rdquo; press claim was excluded as unverified</b> (it contradicts the whole OSPCB series, max ever 7.6).</li>' +
      '<li><b>Brahmani towns have no religion shares and no 20-year ruling history compiled</b> — the flyout says so plainly.</li>' +
      '<li><b>Do NOT sum Brahmani + Mahanadi corridor populations</b> — the buffers are adjacent in the delta and overlap around the Kharasrota/Brahmani confluence zone; adding them double-counts.</li>';
  } else if (river === 'bharathapuzha') {
    kpi.innerHTML =
      '<div class="kpi"><div class="n"><span data-count="0" data-dec="0">0</span></div><div class="l">drains listed</div><div class="s">no named drain exists in any public source checked — the drain layer is honestly empty</div></div>' +
      '<div class="kpi"><div class="n">—</div><div class="l">measured BOD load into the river</div><div class="s">no drain load can be computed — there are no drain rows at all</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="0" data-dec="0">0</span> of 3</div><div class="l">treatment plants meet NGT norms</div><div class="s">0 fail · 3 not assessed · 0 meet MoEFCC 2017 — a data limit, not a finding</div></div>' +
      '<div class="kpi"><div class="n">—</div><div class="l">plant utilisation</div><div class="s">no utilisation published for any of the 3 plants</div></div>' +
      '<div class="kpi"><div class="n">2.4M</div><div class="l">people in the 10 km corridor (2020)</div><div class="s">GHSL 2.45M vs WorldPop 2.33M — 4.5% apart</div></div>' +
      '<div class="kpi"><div class="n">0 of 3</div><div class="l">plants disclose any budget figure</div><div class="s">no sanctioned cost, funds released/utilised or works contractor anywhere · no O&amp;M figure anywhere</div></div>';
    $('#findingsText').innerHTML =
      '<p><b>The drain layer is empty by design — 0 rows.</b> No per-drain inventory exists in any public source checked: KSPCB MPRs name no drain and give no flow or BOD, and CPCB PRS reports carry stretch, class and BOD only. The one document that may hold a drain table — the 2019 KSPCB action plan for the Bharathapuzha — could not be retrieved (the KSPCB site refuses connections from the build machine; Wayback captures load the listing via AJAX, so no PDF link is archived). No town sewage totals exist either, so nothing was modelled.</p>' +
      '<p><b>Both stations&rsquo; 2024 annual mean BODs are BELOW the 3 mg/l bathing criterion</b> — Pattambi (BHA-01) 2.5 mg/l and Kuttippuram (BHA-02) 2.2 mg/l. The pollution story is in the maxima: Pattambi&rsquo;s 2024 maximum is 4.8 mg/l (~1.6×), against the PRS 2025 stretch maximum of 3.9 mg/l. Faecal coliform medians are 260 and 210 MPN/100 ml — both below the 500 criterion — while dissolved oxygen annual minima are below 5.0 mg/l at both stations (4.1 and 3.9). Priority IV (2018, max 6.6) → delisted in 2022 → Priority V (2025, max 3.9): one class of net improvement with a delist-and-relist in between, not a steady improvement. Tributary maxima are kept out of the main stem — Kalpathi Puzha&rsquo;s 2024 maximum of 7.6 mg/l is the basin&rsquo;s highest 2024 reading.</p>' +
      '<p><b>Not one of the 3 treatment plants can be shown meeting NGT norms — 0 fail, 3 not assessed.</b> No per-plant NGT or MoEFCC grade is published for any plant, and no utilisation figure is published for any plant. Operational municipal sewage capacity in the basin is 0 MLD: the single &ldquo;operational&rdquo; row is the Yakkara FSTP (0.1 MLD, AMRUT-1.0) — a septage plant, not a sewage STP. Ottappalam 1.50 MLD (SBR, co-treatment) is under construction at ~60% (Mar 2026, due 30.06.2026) and is the basin&rsquo;s only sewage plant in the pipeline; Palakkad Municipal Buildings 0.030 MLD is at DPR stage. Palakkad town, Shoranur, Pattambi and Kuttippuram have no STP. (Kerala&rsquo;s septic-tank model matters here: sewage is overwhelmingly handled by septic tank/soak pit, not sewers — &ldquo;0 operational sewage STPs&rdquo; does not mean &ldquo;0 sewage&rdquo;.)</p>';
    $('#accountabilityText').innerHTML =
      '<p><b>Budgets:</b> none of the 3 plants discloses any budget figure — no sanctioned cost, funds released/utilised or works contractor is published for any of them. IMPACT Kerala Ltd is named only as the implementing agency for the Ottappalam plant. No party attribution (who built each plant / who manages it now) has been compiled for Bharathapuzha plants; those lines appear only on Ganga plant cards.</p>' +
      '<p><b>Operators:</b> no operator is published for any of the 3 plants. IMPACT Kerala Ltd is the implementing agency for the Ottappalam plant only.</p>';
    $('#methodText').innerHTML =
      '<p><b>Drains (0):</b> no per-drain inventory exists in any public source checked. KSPCB MPRs name no drain and give no flow or BOD; CPCB PRS reports carry stretch/class/BOD only. The KSPCB &ldquo;Action Plan for the Rejuvenation of Polluted River Stretch — Bharathapuzha&rdquo; (23-Jul-2019) is the one document that may hold a drain table — it was NOT retrievable in this build. No town sewage totals exist for any Bharathapuzha town, so nothing was modelled. No drain courses.</p>' +
      '<p><b>Treatment plants (3):</b> Kerala MPRs Dec 2025 / Feb 2026 / Mar 2026 and CPCB National Inventory of STPs, March 2021. Capacity 1.63 MLD — the smallest STP layer of any river built so far. Utilisation is published for 0 of 3 plants; no NGT/MoEFCC grade for any plant. The Ottappalam progress series is verified across three MPRs (~50% Dec 2025 → 60% Feb 2026 → 60% Mar 2026, unchanged). No plant is plotted at a verified site — 2 town centroids and 1 locality point. Budgets from state publications, joined by plant ID — 3 of 3 rows undisclosed.</p>' +
      '<p><b>Water quality (2 stations):</b> 2024 annual means, medians and minima only (CPCB NWMP 2024); 0 stations with a genuine multi-year series, and bod_trend is blank on every row. DO is the annual minimum; FC/FS are medians; pH has no annual mean (range only). No E. coli values are published for either station. Tributary PRS rows are kept out of the main stem (values parsed and recorded in wq_NOTES.md only): Kalpathi Puzha (PRS V 3.1; 2024 max 7.6) and Kannadipuzha (PRS V 3.2; 2024 max 4.2).</p>' +
      '<p><b>Population:</b> a 10 km buffer around the Bharathapuzha centreline (OSM relation 20748018, 98.8 km; published 90.97 km for the same Parli–Ponnani stretch — 209 km is the whole-system total including ~116 km of headwaters), summed from GHSL GHS-POP R2023A (2020) — 2.45 million. The WorldPop 2020 cross-check is 2.33 million, 4.5% apart. Town populations are Census of India 2011; all 17 towns have a verified figure. 14 towns are in-corridor and 3 are flagged basin towns.</p>';
    $('#sourceList').innerHTML =
      '<li>Kerala Monthly Progress Reports Dec 2025 / Feb 2026 / Mar 2026 — STP list and progress</li>' +
      '<li>CPCB — National Inventory of Sewage Treatment Plants, March 2021</li>' +
      '<li>CPCB — NWMP 2024 bulletin (physicochemical + bacteriological tables) — water quality</li>' +
      '<li>CPCB — Polluted River Stretches 2018, 2022 (draft) and 2025 — priority trajectory and stretch maxima</li>' +
      '<li>NGT (SZ) OA 16/2016 judgment (23.05.2016) + KSPCB action-taken report 20.04.2022 — United Breweries effluent</li>' +
      '<li>Census of India 2011 (town populations); Election Commission of India / MyNeta (MLAs, Kerala Assembly Election 2026)</li>' +
      '<li>GHSL GHS-POP R2023A 2020 + WorldPop 2020 (corridor population — non-government, labelled as such)</li>' +
      '<li>OpenStreetMap (river centreline, relation 20748018) — non-government, labelled as such</li>';
    $('#gapsList').innerHTML =
      '<li><b>No drain inventory exists</b> — no drain is named and no flow or BOD is given in any MPR checked; the 2019 KSPCB action-plan PDF remains the single most valuable follow-up document.</li>' +
      '<li><b>No town sewage totals</b> (Pattambi/Shoranur/Ottappalam/Palakkad/Kuttippuram), blocking any future estimation — with no total to apportion, nothing was modelled.</li>' +
      '<li><b>Budgets undisclosed for 3 of 3 plants;</b> Ottappalam is the entire forward pipeline (1.50 MLD due 30.06.2026) — if it slips, the basin still has zero sewage treatment.</li>' +
      '<li><b>No NGT/MoEFCC compliance grade for any plant</b> and no utilisation figure for any plant.</li>' +
      '<li><b>No multi-year water-quality series</b> — both stations are 2024 snapshots; bod_trend is null everywhere.</li>' +
      '<li><b>No current industrial discharge figure</b> — the only number is 2016-era and the 2022 record says discharge had stopped; receiving-water naming unresolved (Korayar vs Narugampally River).</li>' +
      '<li><b>No current faecal coliform published in PRS 2025</b> (BOD-only classification); the NWMP 2024 medians (260 / 210) are filed instead.</li>' +
      '<li><b>Tributary PRS rows kept out of the main stem</b> (Kalpathi Puzha 2024 max 7.6 — the basin&rsquo;s highest 2024 reading).</li>' +
      '<li><b>Palakkad is borderline:</b> 11.31 km from the centreline, 1.31 km outside the corridor, a point call — its edge may straddle the buffer; test the town polygon, not just the point.</li>' +
      '<li><b>Kerala&rsquo;s septic-tank model matters here:</b> sewage is overwhelmingly handled by septic tank/soak pit, not sewers — &ldquo;0 operational sewage STPs&rdquo; does NOT mean &ldquo;0 sewage&rdquo;.</li>' +
      '<li><b>No plant is plotted at a verified site</b> — 2 town centroids and 1 locality point (Yakkara FSTP).</li>' +
      '<li><b>No drain courses</b> — no published geometry, and no drains at all.</li>' +
      '<li><b>Bharathapuzha towns have no religion shares and no 20-year ruling history compiled</b> — the flyout says so plainly.</li>' +
      '<li><b>Do NOT present 209 km as this line&rsquo;s length</b> — 209 km is the whole-system total; this line is the 98.8 km Bharathapuzha proper, Parli→Ponnani.</li>';
  } else {
    kpi.innerHTML =
      '<div class="kpi"><div class="n"><span data-count="97" data-dec="0">97</span></div><div class="l">drains listed</div><div class="s">1 measured · 1 estimated · 95 never measured</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="8.5" data-dec="1">8.5</span> t/day</div><div class="l">measured BOD load into the river</div><div class="s">one measured drain only (Nashik city nallas); estimated 13.75 t/day kept separate</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="3" data-dec="0">3</span> of 150</div><div class="l">treatment plants meet NGT norms</div><div class="s">23 fail · 124 not assessed · 20 meet MoEFCC 2017 — partly a data limit</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="74.7" data-dec="1">74.7</span>%</div><div class="l">plant utilisation</div><div class="s">1,053.95 of 1,410.25 MLD assessed capacity actually treated · Telangana only 13.8%</div></div>' +
      '<div class="kpi"><div class="n">10.6M</div><div class="l">people in the 10 km corridor (2020)</div><div class="s">GHSL 10.63M vs WorldPop 10.56M — only 0.6% apart</div></div>' +
      '<div class="kpi"><div class="n">6 of 150</div><div class="l">plants disclose any budget figure</div><div class="s">₹516.26 crore across the six · funds released/utilised: 0 of 150 · no O&amp;M figure anywhere</div></div>';
    $('#findingsText').innerHTML =
      '<p><b>Only 2 of 97 drains have a published flow.</b> The biggest single load is the Nalla Channel at Rajahmundry — 13.75 tonnes of BOD a day, estimated — and the only measured drain is Nashik&rsquo;s city nallas at 8.5 tonnes a day (NEERI, 2014). The other 95 drains are named in state reports but have no published flow or BOD at all.</p>' +
      '<p><b>The worst station is Vasistha downstream of Narasapuram: BOD 58.0 mg/l</b> (2019–21 maximum). The worst stretch is the Maharashtra main stem, BOD up to 28.0 mg/l, Priority II. The lowest oxygen recorded is 1.6 mg/l in the Nakkavagu (June 2021).</p>' +
      '<p><b>Only 3 of 150 plants meet NGT norms</b> (Shirdi 16, Pathanpura 45, Rehmat Nagar 25); 23 fail and 124 have never been assessed — no effluent value exists for them at all. All 12 Nagpur plants fail. 80 plants are still only proposed (510.5 MLD) and 18 under construction (714.25 MLD) — nearly half the 2,648 MLD capacity does not exist yet.</p>';
    $('#accountabilityText').innerHTML =
      '<p><b>Budgets:</b> only 6 of 150 plants disclose a budget figure (₹516.26 crore across the six); 13 partially, 131 not at all. <b>Funds released vs utilised are disclosed for 0 of 150 plants,</b> and no annual O&amp;M figure is published anywhere. Contractor named for 1 scheme only. <b>No party attribution</b> (who built each plant / who manages it now) has been compiled for Godavari plants; those lines appear only on Ganga plant cards.</p>' +
      '<p><b>Operators:</b> no operator is named except SCCL Rudrampur and AMC O&amp;M (Aurangabad).</p>';
    $('#unknownsText').innerHTML =
      '<ul class="gaps-list">' +
      '<li><b>Budgets undisclosed for 131 of 150 plants</b> — 13 partially disclose, 6 fully (₹516.26 crore across the six). Source: data/godavari/stp_budgets.csv (budget_status).</li>' +
      '<li><b>124 of 150 plants never assessed for NGT norms</b> — no effluent value exists for them, so compliance cannot be judged; 3 meet the norms, 23 fail. Source: data/godavari/stps.csv (ngt_compliant).</li>' +
      '<li><b>95 of 97 drains never measured</b> — named in state reports with no published flow or BOD; their load counts as 0, not a guess. Source: data/godavari/drains.csv (data_status).</li>' +
      '<li><b>Sewage generation unpublished for 46 of 69 towns</b> — only 23 towns have a published figure, so no treatment gap can be computed for the other 46. Source: data/treatment_gap.json.</li>' +
      '<li><b>Funds released vs utilised: disclosed for 0 of 150 plants</b> — and no annual O&amp;M figure is published anywhere. Source: data/godavari/stp_budgets.csv.</li>' +
      '</ul>';
    $('#methodText').innerHTML =
      '<p><b>Drains (97):</b> Maharashtra, Telangana and Andhra Pradesh Monthly Progress Reports plus the NEERI Nashik study (2013–14) — no CPCB drain inventory exists for the Godavari. One drain is measured (Nashik city nallas aggregate, 68 MLD × 125 mg/l BOD, NEERI 2014 = 8.5 TPD); one is estimated (Rajahmundry Nalla Channel, 55 MLD × 250 mg/l raw-sewage BOD, the same method as the Ganga estimates); 95 are unmeasured (named in an MPR, no published flow or BOD). Measured and estimated totals are always shown separately and never summed. Telangana MPRs count 83 more drains but never name or locate them, so they are not in this file.</p>' +
      '<p><b>Treatment plants (150):</b> CPCB National Inventory of STPs, March 2021, Maharashtra MPR March 2026, Telangana MPRs (June 2020, June–August 2022) and AP MPR January 2025. Capacity 2,650.0 MLD (Maharashtra 70 plants, Telangana 77, Andhra Pradesh 3); operational 44, under construction 18, not in operation 7, proposed 80 (510.5 MLD), status unconfirmed 1. Utilisation known for 46 plants (1,053.95 MLD). NGT compliance is graded from per-plant effluent values in the Maharashtra MPR March 2026 annexure where published — but those values were not carried into the plant rows, so outlet-quality bars cannot be shown. 31 of the 150 plants are now plotted at their actual sites, verified on satellite imagery (Nashik 10, Nagpur 5, Sambhajinagar 3, Nanded 3, Chandrapur 2, Siddipet 2, Rajahmundry 2, Hinganghat 2, Nizamabad 2); the rest remain town centroids.</p>' +
      '<p><b>Water quality (86 stations):</b> snapshots, not a continuous series — 70 stations carry CPCB Polluted River Stretches 2022 maxima (2019–21, stored as 2021 values); Telangana stations have June–July 2021 monthly samples (the only two comparable points); Andhra Pradesh stations are single January 2025 values. No station has a continuous annual series. No Indravati/Sabari stations; no Chhattisgarh/Odisha MPR was obtained.</p>' +
      '<p><b>Population:</b> a 10 km buffer around the Godavari centreline (OSM relation 2826093, 1,511.3 km), summed from GHSL GHS-POP R2023A (2020) — 10.63 million — with a WorldPop 2020 cross-check of 10.56 million, only 0.6% apart. Town populations are Census of India 2011; all 87 towns have a verified figure.</p>';
    $('#sourceList').innerHTML =
      '<li>CPCB — Polluted River Stretches, 2022 (water quality, stretch priorities)</li>' +
      '<li>CPCB — National Inventory of Sewage Treatment Plants, March 2021 (plant list, capacities)</li>' +
      '<li>Maharashtra Monthly Progress Reports, August 2020 + March 2026 (drains, STPs, effluent values)</li>' +
      '<li>Telangana Monthly Progress Reports, February 2020 / July 2020 / June–September 2021 + NWMP monthly data (drains, STPs, water quality)</li>' +
      '<li>Andhra Pradesh Monthly Progress Report, January 2025 (STPs, water quality)</li>' +
      '<li>NEERI — Environmental Status of Godavari River (Nashik), 2013–14 (Nashik drain flows and BOD)</li>' +
      '<li>Census of India 2011 (town populations); Election Commission of India / MyNeta (ADR) (MLAs)</li>' +
      '<li>GHSL GHS-POP R2023A and WorldPop 2020 (corridor population — non-government, labelled as such)</li>' +
      '<li>OpenStreetMap (river centreline, relation 2826093) — non-government, labelled as such</li>';
    $('#gapsList').innerHTML =
      '<li><b>Drains are the weakest layer</b> — 95 of 97 have no published flow or BOD. Telangana MPRs count 83 more drains but never name or locate them.</li>' +
      '<li><b>No per-plant total nitrogen or faecal coliform value</b> is published anywhere; 124 of 150 plants have no effluent value at all.</li>' +
      '<li><b>Budgets undisclosed for 131 of 150 plants;</b> funds released/utilised for 0 of 150; no O&amp;M figures; no operators named (except two).</li>' +
      '<li><b>Water quality is snapshots, not a series;</b> no Indravati/Sabari stations; no Chhattisgarh/Odisha MPR obtained.</li>' +
      '<li><b>Telangana STP status after 2022 is unknown</b> — the newest Telangana MPR is June–August 2022.</li>' +
      '<li><b>No drain courses;</b> no tributary centrelines drawn (main stem only); delta distributaries (Gautami/Vasishta) not drawn as separate lines.</li>' +
      '<li><b>Godavari towns have no religion shares, no 20-year ruling history and no urban/rural split</b> compiled — the flyout says so plainly; literacy is blank for 55 towns.</li>' +
      '<li><b>Most plant points are still town centroids</b> — 31 of 150 plants are now plotted at their actual sites, verified on satellite imagery; drain points are all town centroids, no public source gives drain-site coordinates. River length is 1,511.3 km on the OSM centreline vs 1,465 km published — the OSM line follows meanders.</li>' +
      '<li><b>One conflict is unresolved:</b> the Nashik new-STP plan (MPR March 2026) vs the September 2026 Kumbh plan — only the Kumbh plan is recorded, to avoid double-counting ~210 MLD.</li>';
  }
  const dl = $('#downloadList');
  const files = river === 'ganga'
    ? [['drains.geojson', 'Drains — 588 records'], ['drains.csv', 'Drains — CSV'], ['stp_accountability.geojson', 'Treatment plants with accountability — 151 records'], ['stp_accountability.csv', 'Treatment plants with accountability — CSV'], ['water_quality.geojson', 'Water-quality stations — 115 records'], ['people.geojson', 'Towns — 494 records (Census 2011 + MLAs)'], ['drain_courses.geojson', 'Drain courses — 66 lines'], ['industries.geojson', 'Industries — 25 records'], ['standards_comparison.csv', 'Standards comparison — India vs EU/US/WHO'], ['population.json', 'Corridor population method + totals']]
    : river === 'yamuna'
    ? [['drains.geojson', 'Drains — 56 records'], ['drains.csv', 'Drains — CSV'], ['stps.geojson', 'Treatment plants — 100 records'], ['stps.csv', 'Treatment plants — CSV'], ['stp_budgets.csv', 'Plant budgets — 100 rows'], ['water_quality.geojson', 'Water-quality stations — 35 records'], ['people.geojson', 'Towns — 120 records (Census 2011 + MLAs)'], ['drain_courses.geojson', 'Drain courses — 3 lines'], ['drain_courses.csv', 'Drain courses — CSV'], ['industries.geojson', 'Industries — 17 rows'], ['industries.csv', 'Industries — CSV'], ['population.json', 'Corridor population method + totals']]
    : river === 'sabarmati'
    ? [['drains.geojson', 'Drains — 11 records'], ['drains.csv', 'Drains — CSV'], ['stps.geojson', 'Treatment plants — 24 records'], ['stps.csv', 'Treatment plants — CSV'], ['stp_budgets.csv', 'Plant budgets — 24 rows'], ['water_quality.geojson', 'Water-quality stations — 10 records'], ['people.geojson', 'Towns — 12 records (Census 2011 + MLAs)'], ['drain_courses.geojson', 'Drain courses — 0 lines'], ['industries.geojson', 'Industries — 1 aggregate row'], ['population.json', 'Corridor population method + totals']]
    : river === 'cauvery'
    ? [['drains.geojson', 'Drains — 14 records'], ['drains.csv', 'Drains — CSV'], ['stps.geojson', 'Treatment plants — 68 records'], ['stps.csv', 'Treatment plants — CSV'], ['stp_budgets.csv', 'Plant budgets — 68 rows'], ['water_quality.geojson', 'Water-quality stations — 22 records'], ['people.geojson', 'Towns — 41 records (Census 2011 + MLAs)'], ['drain_courses.geojson', 'Drain courses — 0 lines'], ['industries.geojson', 'Industries — 8 aggregate rows'], ['population.json', 'Corridor population method + totals']]
    : river === 'hindon'
    ? [['drains.geojson', 'Drains — 76 records'], ['drains.csv', 'Drains — CSV'], ['stps.geojson', 'Treatment plants — 35 records'], ['stps.csv', 'Treatment plants — CSV'], ['stp_budgets.csv', 'Plant budgets — 35 rows'], ['water_quality.geojson', 'Water-quality stations — 25 records'], ['people.geojson', 'Towns — 20 records (Census 2011 + MLAs)'], ['drain_courses.geojson', 'Drain courses — 0 lines'], ['industries.geojson', 'Industries — 13 rows'], ['industries.csv', 'Industries — CSV'], ['population.json', 'Corridor population method + totals']]
    : river === 'gomti'
    ? [['drains.geojson', 'Drains — 98 records'], ['drains.csv', 'Drains — CSV'], ['stps.geojson', 'Treatment plants — 21 records'], ['stps.csv', 'Treatment plants — CSV'], ['stp_budgets.csv', 'Plant budgets — 21 rows'], ['water_quality.geojson', 'Water-quality stations — 29 records'], ['people.geojson', 'Towns — 36 records (Census 2011 + MLAs)'], ['drain_courses.geojson', 'Drain courses — 0 lines'], ['industries.geojson', 'Industries — 7 rows'], ['industries.csv', 'Industries — CSV'], ['population.json', 'Corridor population method + totals']]
    : river === 'musi'
    ? [['drains.geojson', 'Drains — 14 records'], ['drains.csv', 'Drains — CSV'], ['stps.geojson', 'Treatment plants — 108 records'], ['stps.csv', 'Treatment plants — CSV'], ['stp_budgets.csv', 'Plant budgets — 108 rows'], ['water_quality.geojson', 'Water-quality stations — 12 records'], ['people.geojson', 'Towns — 30 records (Census 2011 + MLAs)'], ['drain_courses.geojson', 'Drain courses — 0 lines'], ['industries.geojson', 'Industries — 5 rows'], ['industries.csv', 'Industries — CSV'], ['population.json', 'Corridor population method + totals']]
    : river === 'chambal'
    ? [['drains.geojson', 'Drains — 40 records'], ['drains.csv', 'Drains — CSV'], ['stps.geojson', 'Treatment plants — 62 records'], ['stps.csv', 'Treatment plants — CSV'], ['stp_budgets.csv', 'Plant budgets — 62 rows'], ['water_quality.geojson', 'Water-quality stations — 9 records'], ['people.geojson', 'Towns — 24 records (Census 2011 + MLAs)'], ['drain_courses.geojson', 'Drain courses — 0 lines'], ['industries.geojson', 'Industries — 4 rows'], ['industries.csv', 'Industries — CSV'], ['population.json', 'Corridor population method + totals']]
    : river === 'damodar'
    ? [['drains.geojson', 'Drains — 81 records'], ['drains.csv', 'Drains — CSV'], ['stps.geojson', 'Treatment plants — 14 records'], ['stps.csv', 'Treatment plants — CSV'], ['stp_budgets.csv', 'Plant budgets — 14 rows'], ['water_quality.geojson', 'Water-quality stations — 19 records'], ['people.geojson', 'Towns — 126 records (Census 2011 + MLAs)'], ['drain_courses.geojson', 'Drain courses — 0 lines'], ['industries.geojson', 'Industries — 27 rows'], ['industries.csv', 'Industries — CSV'], ['population.json', 'Corridor population method + totals']]
    : river === 'krishna'
    ? [['drains.geojson', 'Drains — 36 records'], ['drains.csv', 'Drains — CSV'], ['stps.geojson', 'Treatment plants — 73 records'], ['stps.csv', 'Treatment plants — CSV'], ['stp_budgets.csv', 'Plant budgets — 73 rows'], ['water_quality.geojson', 'Water-quality stations — 35 records'], ['people.geojson', 'Towns — 42 records (Census 2011 + MLAs)'], ['drain_courses.geojson', 'Drain courses — 0 lines'], ['industries.geojson', 'Industries — 8 rows'], ['industries.csv', 'Industries — CSV'], ['population.json', 'Corridor population method + totals']]
    : river === 'brahmaputra'
    ? [['drains.geojson', 'Drains — 27 records'], ['drains.csv', 'Drains — CSV'], ['stps.geojson', 'Treatment plants — 43 records'], ['stps.csv', 'Treatment plants — CSV'], ['stp_budgets.csv', 'Plant budgets — 43 rows'], ['water_quality.geojson', 'Water-quality stations — 16 records'], ['people.geojson', 'Towns — 24 records (Census 2011 + MLAs)'], ['drain_courses.geojson', 'Drain courses — 0 lines'], ['industries.geojson', 'Industries — 4 rows'], ['industries.csv', 'Industries — CSV'], ['population.json', 'Corridor population method + totals']]
    : river === 'narmada'
    ? [['drains.geojson', 'Drains — 47 records'], ['drains.csv', 'Drains — CSV'], ['stps.geojson', 'Treatment plants — 51 records'], ['stps.csv', 'Treatment plants — CSV'], ['stp_budgets.csv', 'Plant budgets — 51 rows'], ['water_quality.geojson', 'Water-quality stations — 63 records'], ['people.geojson', 'Towns — 30 records (Census 2011 + MLAs)'], ['drain_courses.geojson', 'Drain courses — 0 lines'], ['industries.geojson', 'Industries — 21 rows'], ['industries.csv', 'Industries — CSV'], ['population.json', 'Corridor population method + totals']]
    : river === 'periyar'
    ? [['drains.geojson', 'Drains — 44 records'], ['drains.csv', 'Drains — CSV'], ['stps.geojson', 'Treatment plants — 11 records'], ['stps.csv', 'Treatment plants — CSV'], ['stp_budgets.csv', 'Plant budgets — 11 rows'], ['water_quality.geojson', 'Water-quality stations — 14 records'], ['people.geojson', 'Towns — 15 records (Census 2011 + MLAs)'], ['drain_courses.geojson', 'Drain courses — 0 lines'], ['industries.geojson', 'Industries — 39 rows'], ['industries.csv', 'Industries — CSV'], ['population.json', 'Corridor population method + totals']]
    : river === 'subarnarekha'
    ? [['drains.geojson', 'Drains — 27 records'], ['drains.csv', 'Drains — CSV'], ['stps.geojson', 'Treatment plants — 14 records'], ['stps.csv', 'Treatment plants — CSV'], ['stp_budgets.csv', 'Plant budgets — 14 rows'], ['water_quality.geojson', 'Water-quality stations — 28 records'], ['people.geojson', 'Towns — 17 records (Census 2011 + MLAs)'], ['drain_courses.geojson', 'Drain courses — 0 lines'], ['industries.geojson', 'Industries — 13 rows'], ['industries.csv', 'Industries — CSV'], ['population.json', 'Corridor population method + totals']]
    : river === 'mahanadi'
    ? [['drains.geojson', 'Drains — 19 records'], ['drains.csv', 'Drains — CSV'], ['stps.geojson', 'Treatment plants — 40 records'], ['stps.csv', 'Treatment plants — CSV'], ['stp_budgets.csv', 'Plant budgets — 40 rows'], ['water_quality.geojson', 'Water-quality stations — 87 records'], ['people.geojson', 'Towns — 25 records (Census 2011 + MLAs)'], ['drain_courses.geojson', 'Drain courses — 0 lines'], ['industries.geojson', 'Industries — 19 rows'], ['industries.csv', 'Industries — CSV'], ['population.json', 'Corridor population method + totals']]
    : river === 'tapi'
    ? [['drains.geojson', 'Drains — 66 records'], ['drains.csv', 'Drains — CSV'], ['stps.geojson', 'Treatment plants — 84 records'], ['stps.csv', 'Treatment plants — CSV'], ['stp_budgets.csv', 'Plant budgets — 84 rows'], ['water_quality.geojson', 'Water-quality stations — 34 records'], ['people.geojson', 'Towns — 38 records (Census 2011 + MLAs)'], ['drain_courses.geojson', 'Drain courses — 0 lines'], ['industries.geojson', 'Industries — 22 rows'], ['industries.csv', 'Industries — CSV'], ['population.json', 'Corridor population method + totals']]
    : river === 'betwa'
    ? [['drains.geojson', 'Drains — 13 records'], ['drains.csv', 'Drains — CSV'], ['stps.geojson', 'Treatment plants — 24 records'], ['stps.csv', 'Treatment plants — CSV'], ['stp_budgets.csv', 'Plant budgets — 24 rows'], ['water_quality.geojson', 'Water-quality stations — 13 records'], ['people.geojson', 'Towns — 24 records (Census 2011 + MLAs)'], ['drain_courses.geojson', 'Drain courses — 0 lines'], ['industries.geojson', 'Industries — 27 rows'], ['industries.csv', 'Industries — CSV'], ['population.json', 'Corridor population method + totals']]
    : river === 'mahi'
    ? [['drains.geojson', 'Drains — 1 record'], ['drains.csv', 'Drains — CSV'], ['stps.geojson', 'Treatment plants — 54 records'], ['stps.csv', 'Treatment plants — CSV'], ['stp_budgets.csv', 'Plant budgets — 54 rows'], ['water_quality.geojson', 'Water-quality stations — 25 records'], ['people.geojson', 'Towns — 10 records (Census 2011 + MLAs)'], ['drain_courses.geojson', 'Drain courses — 0 lines'], ['industries.geojson', 'Industries — 13 rows'], ['industries.csv', 'Industries — CSV'], ['population.json', 'Corridor population method + totals']]
    : river === 'son'
    ? [['drains.geojson', 'Drains — 12 records'], ['drains.csv', 'Drains — CSV'], ['stps.geojson', 'Treatment plants — 49 records'], ['stps.csv', 'Treatment plants — CSV'], ['stp_budgets.csv', 'Plant budgets — 49 rows'], ['water_quality.geojson', 'Water-quality stations — 22 records'], ['people.geojson', 'Towns — 33 records (Census 2011 + MLAs)'], ['drain_courses.geojson', 'Drain courses — 0 lines'], ['industries.geojson', 'Industries — 19 rows'], ['industries.csv', 'Industries — CSV'], ['population.json', 'Corridor population method + totals']]
    : river === 'gandak'
    ? [['drains.geojson', 'Drains — 4 records'], ['drains.csv', 'Drains — CSV'], ['stps.geojson', 'Treatment plants — 4 records'], ['stps.csv', 'Treatment plants — CSV'], ['stp_budgets.csv', 'Plant budgets — 4 rows'], ['water_quality.geojson', 'Water-quality stations — 5 records'], ['people.geojson', 'Towns — 20 records (Census 2011 + MLAs)'], ['drain_courses.geojson', 'Drain courses — 0 lines'], ['industries.geojson', 'Industries — 2 rows'], ['industries.csv', 'Industries — CSV'], ['population.json', 'Corridor population method + totals']]
    : river === 'kosi'
    ? [['drains.geojson', 'Drains — 2 records'], ['drains.csv', 'Drains — CSV'], ['stps.geojson', 'Treatment plants — 3 records'], ['stps.csv', 'Treatment plants — CSV'], ['stp_budgets.csv', 'Plant budgets — 3 rows'], ['water_quality.geojson', 'Water-quality stations — 3 records'], ['people.geojson', 'Towns — 10 records (Census 2011 + MLAs)'], ['drain_courses.geojson', 'Drain courses — 0 lines'], ['industries.geojson', 'Industries — 1 row'], ['industries.csv', 'Industries — CSV'], ['population.json', 'Corridor population method + totals']]
    : river === 'pennar'
    ? [['drains.geojson', 'Drains — 0 records'], ['drains.csv', 'Drains — CSV'], ['stps.geojson', 'Treatment plants — 21 records'], ['stps.csv', 'Treatment plants — CSV'], ['stp_budgets.csv', 'Plant budgets — 21 rows'], ['water_quality.geojson', 'Water-quality stations — 4 records'], ['people.geojson', 'Towns — 9 records (Census 2011 + MLAs)'], ['drain_courses.geojson', 'Drain courses — 0 lines'], ['industries.geojson', 'Industries — 1 row'], ['industries.csv', 'Industries — CSV'], ['population.json', 'Corridor population method + totals']]
    : river === 'vaigai'
    ? [['drains.geojson', 'Drains — 0 records'], ['drains.csv', 'Drains — CSV'], ['stps.geojson', 'Treatment plants — 7 records'], ['stps.csv', 'Treatment plants — CSV'], ['stp_budgets.csv', 'Plant budgets — 7 rows'], ['water_quality.geojson', 'Water-quality stations — 0 records'], ['people.geojson', 'Towns — 7 records (Census 2011 + MLAs)'], ['drain_courses.geojson', 'Drain courses — 0 lines'], ['industries.geojson', 'Industries — 0 rows'], ['industries.csv', 'Industries — CSV'], ['population.json', 'Corridor population method + totals']]
    : river === 'ghaggar'
    ? [['drains.geojson', 'Drains — 25 records'], ['drains.csv', 'Drains — CSV'], ['stps.geojson', 'Treatment plants — 146 records'], ['stps.csv', 'Treatment plants — CSV'], ['stp_budgets.csv', 'Plant budgets — 146 rows'], ['water_quality.geojson', 'Water-quality stations — 28 records'], ['people.geojson', 'Towns — 52 records (Census 2011 + MLAs)'], ['drain_courses.geojson', 'Drain courses — 0 lines'], ['industries.geojson', 'Industries — 11 rows'], ['industries.csv', 'Industries — CSV'], ['population.json', 'Corridor population method + totals']]
    : river === 'cooum'
    ? [['drains.geojson', 'Drains — 17 records'], ['drains.csv', 'Drains — CSV'], ['stps.geojson', 'Treatment plants — 6 records'], ['stps.csv', 'Treatment plants — CSV'], ['stp_budgets.csv', 'Plant budgets — 6 rows'], ['water_quality.geojson', 'Water-quality stations — 7 records'], ['people.geojson', 'Towns — 55 records (Census 2011 + MLAs)'], ['drain_courses.geojson', 'Drain courses — 0 lines'], ['industries.geojson', 'Industries — 1 row'], ['industries.csv', 'Industries — CSV'], ['population.json', 'Corridor population method + totals']]
    : river === 'adyar'
    ? [['drains.geojson', 'Drains — 0 records'], ['drains.csv', 'Drains — CSV'], ['stps.geojson', 'Treatment plants — 6 records'], ['stps.csv', 'Treatment plants — CSV'], ['stp_budgets.csv', 'Plant budgets — 6 rows'], ['water_quality.geojson', 'Water-quality stations — 5 records'], ['people.geojson', 'Towns — 63 records (Census 2011 + MLAs)'], ['drain_courses.geojson', 'Drain courses — 0 lines'], ['industries.geojson', 'Industries — 2 rows'], ['industries.csv', 'Industries — CSV'], ['population.json', 'Corridor population method + totals']]
    : river === 'brahmani'
    ? [['drains.geojson', 'Drains — 2 records'], ['drains.csv', 'Drains — CSV'], ['stps.geojson', 'Treatment plants — 3 records'], ['stps.csv', 'Treatment plants — CSV'], ['stp_budgets.csv', 'Plant budgets — 3 rows'], ['water_quality.geojson', 'Water-quality stations — 43 records'], ['people.geojson', 'Towns — 19 records (Census 2011 + MLAs)'], ['drain_courses.geojson', 'Drain courses — 0 lines'], ['industries.geojson', 'Industries — 15 rows'], ['industries.csv', 'Industries — CSV'], ['population.json', 'Corridor population method + totals']]
    : river === 'bharathapuzha'
    ? [['drains.geojson', 'Drains — 0 records'], ['drains.csv', 'Drains — CSV'], ['stps.geojson', 'Treatment plants — 3 records'], ['stps.csv', 'Treatment plants — CSV'], ['stp_budgets.csv', 'Plant budgets — 3 rows'], ['water_quality.geojson', 'Water-quality stations — 2 records'], ['people.geojson', 'Towns — 17 records (Census 2011 + MLAs)'], ['drain_courses.geojson', 'Drain courses — 0 lines'], ['industries.geojson', 'Industries — 1 row'], ['industries.csv', 'Industries — CSV'], ['population.json', 'Corridor population method + totals']]
    : [['drains.geojson', 'Drains — 97 records'], ['drains.csv', 'Drains — CSV'], ['stps.geojson', 'Treatment plants — 150 records'], ['stps.csv', 'Treatment plants — CSV'], ['stp_budgets.csv', 'Plant budgets — 150 rows'], ['water_quality.geojson', 'Water-quality stations — 86 records'], ['people.geojson', 'Towns — 87 records (Census 2011 + MLAs)'], ['drain_courses.geojson', 'Drain courses — 0 lines'], ['industries.geojson', 'Industries — 10 rows'], ['population.json', 'Corridor population method + totals']];
  dl.innerHTML = files.map(([f, label]) => '<li><a href="data/' + river + '/' + f + '" download>' + esc(label) + '</a> <span style="color:var(--muted)">(' + f + ')</span></li>').join('');
}
function renderDataTab() {
  if (state.riverFilter !== 'all') {
    renderDataTabSingle(state.riverFilter);
    document.getElementById('treatmentGapText').innerHTML = treatmentGapHTML(state.riverFilter);
  } else {
    // combined view: render each river's sections, capture them, compose with headings
    const grab = {};
    ['kpiGrid', 'findingsText', 'unknownsText', 'accountabilityText', 'methodText', 'sourceList', 'gapsList', 'downloadList', 'treatmentGapText'].forEach((id) => { grab[id] = {}; });
    ['ganga', 'yamuna', 'sabarmati', 'cauvery', 'godavari', 'hindon', 'gomti', 'musi', 'chambal', 'damodar', 'krishna', 'brahmaputra', 'narmada', 'periyar', 'subarnarekha', 'mahanadi', 'tapi', 'betwa', 'mahi', 'son', 'gandak', 'kosi', 'pennar', 'vaigai', 'ghaggar', 'cooum', 'adyar', 'brahmani', 'bharathapuzha'].forEach((river) => {
      renderDataTabSingle(river);
      document.getElementById('treatmentGapText').innerHTML = treatmentGapHTML(river);
      Object.keys(grab).forEach((id) => { grab[id][river] = document.getElementById(id).innerHTML; });
    });
    $('#kpiGrid').innerHTML =
      '<div class="kpi"><div class="n"><span data-count="1417" data-dec="0">1,417</span></div><div class="l">drains listed by CPCB</div><div class="s">588 Ganga + 56 Yamuna + 11 Sabarmati + 14 Cauvery + 97 Godavari + 76 Hindon + 98 Gomti + 14 Musi + 40 Chambal + 81 Damodar + 36 Krishna + 27 Brahmaputra + 47 Narmada + 44 Periyar + 27 Subarnarekha + 19 Mahanadi + 66 Tapi + 13 Betwa + 1 Mahi + 12 Son + 4 Gandak + 2 Kosi + 0 Pennar + 0 Vaigai + 25 Ghaggar + 17 Cooum + 0 Adyar + 2 Brahmani + 0 Bharathapuzha · 555 measured · 361 estimated · 501 never measured</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="1226.68" data-dec="2">1,226.68</span> t/day</div><div class="l">measured BOD load into the rivers</div><div class="s">584.85 Ganga + 368.07 Yamuna + 10.8 Sabarmati + 8.5 Godavari + 203.61 Hindon + 0.02 Gomti + 24.22 Ghaggar + 10.06 Mahanadi + 6.21 Periyar + 4.10 Mahi + 3.18 Krishna + 1.03 Gandak + 0.76 Damodar + 0.67 Tapi + 0.39 Son + 0.18 Betwa + 0.03 Kosi — 21.95 subsidiary excluded, joins another drain · Markanda tributary (1.38) excluded · Cauvery, Musi, Chambal, Brahmaputra, Narmada, Subarnarekha, Pennar, Vaigai, Cooum, Adyar, Brahmani, Bharathapuzha: no measured drain</div></div>' +
      '<div class="kpi"><div class="n"><span data-count="41" data-dec="0">41</span> of 1,386</div><div class="l">treatment plants meet NGT norms</div><div class="s">19 Ganga + 3 Yamuna + 0 Sabarmati + 0 Cauvery + 3 Godavari + 0 Hindon + 0 Gomti + 0 Musi + 6 Chambal + 0 Damodar + 0 Krishna + 0 Brahmaputra + 0 Narmada + 1 Periyar + 0 Subarnarekha + 0 Mahanadi + 0 Tapi + 0 Betwa + 9 Mahi + 0 Son + 0 Gandak + 0 Kosi + 0 Pennar + 0 Vaigai + 0 Ghaggar + 0 Cooum + 0 Adyar + 0 Brahmani + 0 Bharathapuzha · 284 fail · 1,061 not assessed</div></div>' +
      '<div class="kpi"><div class="n">309–315M</div><div class="l">people in the 10 km corridors (2020)</div><div class="s">Ganga 76.9M + Yamuna 34.3–36.6M + Sabarmati 9.4M + Cauvery 9.0M + Godavari 10.6M + Hindon 10.5M + Gomti 14.7M + Musi 8.5M + Chambal 6.1M + Damodar 13.5M + Krishna 9.5M + Brahmaputra 6.9M + Narmada 7.2M + Periyar 3.0M + Subarnarekha 7.1M + Mahanadi 8.0M + Tapi 11.2–11.4M + Betwa 3.6M + Mahi 4.8–5.1M + Son 7.7–7.9M + Gandak 8.4–8.8M + Kosi 4.9–5.2M + Pennar 3.6–3.7M + Vaigai 4.1–4.4M + Ghaggar 4.0–4.2M + Cooum 8.1–8.4M + Adyar 7.7–8.3M + Brahmani 4.1–4.3M + Bharathapuzha 2.3–2.4M — ranges, not one number (Ganga, Sabarmati, Cauvery, Hindon, Gomti, Musi, Chambal, Damodar, Krishna, Brahmaputra, Narmada, Periyar, Subarnarekha &amp; Mahanadi GHSL only; WorldPop cross-check pending for those 14)</div></div>' +
      '<div class="kpi"><div class="n">₹7,466 cr</div><div class="l">verified sanctioned build cost — Ganga</div><div class="s">across 60 distinct projects · funds released/utilised disclosed for 0 of 151 plants</div></div>' +
      '<div class="kpi"><div class="n">60 of 100</div><div class="l">Yamuna plants disclose no budget at all</div><div class="s">only 4 fully disclosed · 36 partially</div></div>';
    $('#findingsText').innerHTML = '<h4>Ganga</h4>' + grab.findingsText.ganga + '<h4>Yamuna</h4>' + grab.findingsText.yamuna + '<h4>Sabarmati</h4>' + grab.findingsText.sabarmati + '<h4>Cauvery</h4>' + grab.findingsText.cauvery + '<h4>Godavari</h4>' + grab.findingsText.godavari + '<h4>Hindon</h4>' + grab.findingsText.hindon + '<h4>Gomti</h4>' + grab.findingsText.gomti + '<h4>Musi</h4>' + grab.findingsText.musi + '<h4>Chambal</h4>' + grab.findingsText.chambal + '<h4>Damodar</h4>' + grab.findingsText.damodar + '<h4>Krishna</h4>' + grab.findingsText.krishna + '<h4>Brahmaputra</h4>' + grab.findingsText.brahmaputra + '<h4>Narmada</h4>' + grab.findingsText.narmada + '<h4>Periyar</h4>' + grab.findingsText.periyar + '<h4>Subarnarekha</h4>' + grab.findingsText.subarnarekha + '<h4>Mahanadi</h4>' + grab.findingsText.mahanadi + '<h4>Tapi</h4>' + grab.findingsText.tapi + '<h4>Betwa</h4>' + grab.findingsText.betwa + '<h4>Mahi</h4>' + grab.findingsText.mahi + '<h4>Son</h4>' + grab.findingsText.son + '<h4>Gandak</h4>' + grab.findingsText.gandak + '<h4>Kosi</h4>' + grab.findingsText.kosi + '<h4>Pennar</h4>' + grab.findingsText.pennar + '<h4>Vaigai</h4>' + grab.findingsText.vaigai + '<h4>Ghaggar</h4>' + grab.findingsText.ghaggar + '<h4>Cooum</h4>' + grab.findingsText.cooum + '<h4>Adyar</h4>' + grab.findingsText.adyar + '<h4>Brahmani</h4>' + grab.findingsText.brahmani + '<h4>Bharathapuzha</h4>' + grab.findingsText.bharathapuzha;
    $('#unknownsText').innerHTML = '<h4>Ganga</h4>' + grab.unknownsText.ganga + '<h4>Yamuna</h4>' + grab.unknownsText.yamuna + '<h4>Sabarmati</h4>' + grab.unknownsText.sabarmati + '<h4>Cauvery</h4>' + grab.unknownsText.cauvery + '<h4>Godavari</h4>' + grab.unknownsText.godavari;
    $('#accountabilityText').innerHTML = '<h4>Ganga</h4>' + grab.accountabilityText.ganga + '<h4>Yamuna</h4>' + grab.accountabilityText.yamuna + '<h4>Sabarmati</h4>' + grab.accountabilityText.sabarmati + '<h4>Cauvery</h4>' + grab.accountabilityText.cauvery + '<h4>Godavari</h4>' + grab.accountabilityText.godavari + '<h4>Hindon</h4>' + grab.accountabilityText.hindon + '<h4>Gomti</h4>' + grab.accountabilityText.gomti + '<h4>Musi</h4>' + grab.accountabilityText.musi + '<h4>Chambal</h4>' + grab.accountabilityText.chambal + '<h4>Damodar</h4>' + grab.accountabilityText.damodar + '<h4>Krishna</h4>' + grab.accountabilityText.krishna + '<h4>Brahmaputra</h4>' + grab.accountabilityText.brahmaputra + '<h4>Narmada</h4>' + grab.accountabilityText.narmada + '<h4>Periyar</h4>' + grab.accountabilityText.periyar + '<h4>Subarnarekha</h4>' + grab.accountabilityText.subarnarekha + '<h4>Mahanadi</h4>' + grab.accountabilityText.mahanadi + '<h4>Tapi</h4>' + grab.accountabilityText.tapi + '<h4>Betwa</h4>' + grab.accountabilityText.betwa + '<h4>Mahi</h4>' + grab.accountabilityText.mahi + '<h4>Son</h4>' + grab.accountabilityText.son + '<h4>Gandak</h4>' + grab.accountabilityText.gandak + '<h4>Kosi</h4>' + grab.accountabilityText.kosi + '<h4>Pennar</h4>' + grab.accountabilityText.pennar + '<h4>Vaigai</h4>' + grab.accountabilityText.vaigai + '<h4>Ghaggar</h4>' + grab.accountabilityText.ghaggar + '<h4>Cooum</h4>' + grab.accountabilityText.cooum + '<h4>Adyar</h4>' + grab.accountabilityText.adyar + '<h4>Brahmani</h4>' + grab.accountabilityText.brahmani + '<h4>Bharathapuzha</h4>' + grab.accountabilityText.bharathapuzha;
    $('#methodText').innerHTML = '<h4>Ganga</h4>' + grab.methodText.ganga + '<h4>Yamuna</h4>' + grab.methodText.yamuna + '<h4>Sabarmati</h4>' + grab.methodText.sabarmati + '<h4>Cauvery</h4>' + grab.methodText.cauvery + '<h4>Godavari</h4>' + grab.methodText.godavari + '<h4>Hindon</h4>' + grab.methodText.hindon + '<h4>Gomti</h4>' + grab.methodText.gomti + '<h4>Musi</h4>' + grab.methodText.musi + '<h4>Chambal</h4>' + grab.methodText.chambal + '<h4>Damodar</h4>' + grab.methodText.damodar + '<h4>Krishna</h4>' + grab.methodText.krishna + '<h4>Brahmaputra</h4>' + grab.methodText.brahmaputra + '<h4>Narmada</h4>' + grab.methodText.narmada + '<h4>Periyar</h4>' + grab.methodText.periyar + '<h4>Subarnarekha</h4>' + grab.methodText.subarnarekha + '<h4>Mahanadi</h4>' + grab.methodText.mahanadi + '<h4>Tapi</h4>' + grab.methodText.tapi + '<h4>Betwa</h4>' + grab.methodText.betwa + '<h4>Mahi</h4>' + grab.methodText.mahi + '<h4>Son</h4>' + grab.methodText.son + '<h4>Gandak</h4>' + grab.methodText.gandak + '<h4>Kosi</h4>' + grab.methodText.kosi + '<h4>Pennar</h4>' + grab.methodText.pennar + '<h4>Vaigai</h4>' + grab.methodText.vaigai + '<h4>Ghaggar</h4>' + grab.methodText.ghaggar + '<h4>Cooum</h4>' + grab.methodText.cooum + '<h4>Adyar</h4>' + grab.methodText.adyar + '<h4>Brahmani</h4>' + grab.methodText.brahmani + '<h4>Bharathapuzha</h4>' + grab.methodText.bharathapuzha;
    $('#sourceList').innerHTML = '<li><b>Ganga</b></li>' + grab.sourceList.ganga + '<li><b>Yamuna</b></li>' + grab.sourceList.yamuna + '<li><b>Sabarmati</b></li>' + grab.sourceList.sabarmati + '<li><b>Cauvery</b></li>' + grab.sourceList.cauvery + '<li><b>Godavari</b></li>' + grab.sourceList.godavari + '<li><b>Hindon</b></li>' + grab.sourceList.hindon + '<li><b>Gomti</b></li>' + grab.sourceList.gomti + '<li><b>Musi</b></li>' + grab.sourceList.musi + '<li><b>Chambal</b></li>' + grab.sourceList.chambal + '<li><b>Damodar</b></li>' + grab.sourceList.damodar + '<li><b>Krishna</b></li>' + grab.sourceList.krishna + '<li><b>Brahmaputra</b></li>' + grab.sourceList.brahmaputra + '<li><b>Narmada</b></li>' + grab.sourceList.narmada + '<li><b>Periyar</b></li>' + grab.sourceList.periyar + '<li><b>Subarnarekha</b></li>' + grab.sourceList.subarnarekha + '<li><b>Mahanadi</b></li>' + grab.sourceList.mahanadi + '<li><b>Tapi</b></li>' + grab.sourceList.tapi + '<li><b>Betwa</b></li>' + grab.sourceList.betwa + '<li><b>Mahi</b></li>' + grab.sourceList.mahi + '<li><b>Son</b></li>' + grab.sourceList.son + '<li><b>Gandak</b></li>' + grab.sourceList.gandak + '<li><b>Kosi</b></li>' + grab.sourceList.kosi + '<li><b>Pennar</b></li>' + grab.sourceList.pennar + '<li><b>Vaigai</b></li>' + grab.sourceList.vaigai + '<li><b>Ghaggar</b></li>' + grab.sourceList.ghaggar + '<li><b>Cooum</b></li>' + grab.sourceList.cooum + '<li><b>Adyar</b></li>' + grab.sourceList.adyar + '<li><b>Brahmani</b></li>' + grab.sourceList.brahmani + '<li><b>Bharathapuzha</b></li>' + grab.sourceList.bharathapuzha;
    $('#gapsList').innerHTML = '<li><b>Ganga</b></li>' + grab.gapsList.ganga + '<li><b>Yamuna</b></li>' + grab.gapsList.yamuna + '<li><b>Sabarmati</b></li>' + grab.gapsList.sabarmati + '<li><b>Cauvery</b></li>' + grab.gapsList.cauvery + '<li><b>Godavari</b></li>' + grab.gapsList.godavari + '<li><b>Hindon</b></li>' + grab.gapsList.hindon + '<li><b>Gomti</b></li>' + grab.gapsList.gomti + '<li><b>Musi</b></li>' + grab.gapsList.musi + '<li><b>Chambal</b></li>' + grab.gapsList.chambal + '<li><b>Damodar</b></li>' + grab.gapsList.damodar + '<li><b>Krishna</b></li>' + grab.gapsList.krishna + '<li><b>Brahmaputra</b></li>' + grab.gapsList.brahmaputra + '<li><b>Narmada</b></li>' + grab.gapsList.narmada + '<li><b>Periyar</b></li>' + grab.gapsList.periyar + '<li><b>Subarnarekha</b></li>' + grab.gapsList.subarnarekha + '<li><b>Mahanadi</b></li>' + grab.gapsList.mahanadi + '<li><b>Tapi</b></li>' + grab.gapsList.tapi + '<li><b>Betwa</b></li>' + grab.gapsList.betwa + '<li><b>Mahi</b></li>' + grab.gapsList.mahi + '<li><b>Son</b></li>' + grab.gapsList.son + '<li><b>Gandak</b></li>' + grab.gapsList.gandak + '<li><b>Kosi</b></li>' + grab.gapsList.kosi + '<li><b>Pennar</b></li>' + grab.gapsList.pennar + '<li><b>Vaigai</b></li>' + grab.gapsList.vaigai + '<li><b>Ghaggar</b></li>' + grab.gapsList.ghaggar + '<li><b>Cooum</b></li>' + grab.gapsList.cooum + '<li><b>Adyar</b></li>' + grab.gapsList.adyar + '<li><b>Brahmani</b></li>' + grab.gapsList.brahmani + '<li><b>Bharathapuzha</b></li>' + grab.gapsList.bharathapuzha;
    $('#downloadList').innerHTML = '<li><b>Ganga</b></li>' + grab.downloadList.ganga + '<li><b>Yamuna</b></li>' + grab.downloadList.yamuna + '<li><b>Sabarmati</b></li>' + grab.downloadList.sabarmati + '<li><b>Cauvery</b></li>' + grab.downloadList.cauvery + '<li><b>Godavari</b></li>' + grab.downloadList.godavari + '<li><b>Hindon</b></li>' + grab.downloadList.hindon + '<li><b>Gomti</b></li>' + grab.downloadList.gomti + '<li><b>Musi</b></li>' + grab.downloadList.musi + '<li><b>Chambal</b></li>' + grab.downloadList.chambal + '<li><b>Damodar</b></li>' + grab.downloadList.damodar + '<li><b>Krishna</b></li>' + grab.downloadList.krishna + '<li><b>Brahmaputra</b></li>' + grab.downloadList.brahmaputra + '<li><b>Narmada</b></li>' + grab.downloadList.narmada + '<li><b>Periyar</b></li>' + grab.downloadList.periyar + '<li><b>Subarnarekha</b></li>' + grab.downloadList.subarnarekha + '<li><b>Mahanadi</b></li>' + grab.downloadList.mahanadi + '<li><b>Tapi</b></li>' + grab.downloadList.tapi + '<li><b>Betwa</b></li>' + grab.downloadList.betwa + '<li><b>Mahi</b></li>' + grab.downloadList.mahi + '<li><b>Son</b></li>' + grab.downloadList.son + '<li><b>Gandak</b></li>' + grab.downloadList.gandak + '<li><b>Kosi</b></li>' + grab.downloadList.kosi + '<li><b>Pennar</b></li>' + grab.downloadList.pennar + '<li><b>Vaigai</b></li>' + grab.downloadList.vaigai + '<li><b>Ghaggar</b></li>' + grab.downloadList.ghaggar + '<li><b>Cooum</b></li>' + grab.downloadList.cooum + '<li><b>Adyar</b></li>' + grab.downloadList.adyar + '<li><b>Brahmani</b></li>' + grab.downloadList.brahmani + '<li><b>Bharathapuzha</b></li>' + grab.downloadList.bharathapuzha;
    $('#treatmentGapText').innerHTML = '<h4>Ganga</h4>' + grab.treatmentGapText.ganga + '<h4>Yamuna</h4>' + grab.treatmentGapText.yamuna + '<h4>Sabarmati</h4>' + grab.treatmentGapText.sabarmati + '<h4>Cauvery</h4>' + grab.treatmentGapText.cauvery + '<h4>Godavari</h4>' + grab.treatmentGapText.godavari + '<h4>Hindon</h4>' + grab.treatmentGapText.hindon + '<h4>Gomti</h4>' + grab.treatmentGapText.gomti + '<h4>Musi</h4>' + grab.treatmentGapText.musi + '<h4>Chambal</h4>' + grab.treatmentGapText.chambal + '<h4>Damodar</h4>' + grab.treatmentGapText.damodar + '<h4>Krishna</h4>' + grab.treatmentGapText.krishna + '<h4>Brahmaputra</h4>' + grab.treatmentGapText.brahmaputra + '<h4>Narmada</h4>' + grab.treatmentGapText.narmada + '<h4>Periyar</h4>' + grab.treatmentGapText.periyar + '<h4>Subarnarekha</h4>' + grab.treatmentGapText.subarnarekha + '<h4>Mahanadi</h4>' + grab.treatmentGapText.mahanadi + '<h4>Tapi</h4>' + grab.treatmentGapText.tapi + '<h4>Betwa</h4>' + grab.treatmentGapText.betwa + '<h4>Mahi</h4>' + grab.treatmentGapText.mahi + '<h4>Son</h4>' + grab.treatmentGapText.son + '<h4>Gandak</h4>' + grab.treatmentGapText.gandak + '<h4>Kosi</h4>' + grab.treatmentGapText.kosi + '<h4>Pennar</h4>' + grab.treatmentGapText.pennar + '<h4>Vaigai</h4>' + grab.treatmentGapText.vaigai + '<h4>Ghaggar</h4>' + grab.treatmentGapText.ghaggar + '<h4>Cooum</h4>' + grab.treatmentGapText.cooum + '<h4>Adyar</h4>' + grab.treatmentGapText.adyar + '<h4>Brahmani</h4>' + grab.treatmentGapText.brahmani + '<h4>Bharathapuzha</h4>' + grab.treatmentGapText.bharathapuzha;
  }
  // every KPI gets a hover tooltip with its full figure and source line
  document.querySelectorAll('#kpiGrid .kpi').forEach((el) => {
    const l = el.querySelector('.l'), s = el.querySelector('.s'), n = el.querySelector('.n');
    if (l) el.setAttribute('data-tip', (n ? n.textContent.trim() + ' — ' : '') + l.textContent.trim() + (s ? ' · ' + s.textContent.trim() : ''));
  });
  animateCountUps($('#dataView'));
}
/* Standards chart data — transcribed from data/ganga/standards_comparison.csv
   and standards_NOTES.md (23 Nov 2026). No value invented: "No limit" means
   the regime sets no cap for that parameter in the instrument compared.
   NGT figures are the metro tier of a tiered table (Class I: BOD 20), not a
   notified uniform rule. NH4-N 5 is NOT charted: it is a 2015 draft/programme
   target, not an operative limit — the operative nutrient limit is TN 10. */
const STD_REGIMES = [
  { key: 'ngt', name: 'India — NGT 2019 (metro)', tag: 'metro tier', color: '#1f4e79' },
  { key: 'moefcc', name: 'India — MoEFCC 2017', tag: 'notified rule', color: '#94a3b8' },
  { key: 'eu91', name: 'EU 1991', tag: '91/271/EEC', color: '#2563eb' },
  { key: 'eu24', name: 'EU recast 2024', tag: '(EU) 2024/3019', color: '#0ea5e9' },
  { key: 'us', name: 'US EPA', tag: '40 CFR 133', color: '#65a30d' },
  { key: 'who', name: 'WHO 2006', tag: 'reuse guidance', color: '#b45309' },
];
const STD_CHART = {
  'BOD': { unit: 'mg/l', values: {
    ngt: { v: 10, note: 'Metro tier of the tiered table. Class I towns: 20. Not a notified uniform rule.' },
    moefcc: { v: 20, note: 'Metro cities and state capitals: 20; elsewhere 30. The binding notified rule.' },
    eu91: { v: 25, note: '25 mg/l with 70–90% removal.' },
    eu24: { v: 25, note: 'Unchanged from 1991.' },
    us: { v: 30, note: '30-day average 30; 7-day 45; ≥85% removal.' },
    who: { v: null, note: 'No discharge limit — WHO regulates reuse risk, not river discharge.' } } },
  'COD': { unit: 'mg/l', values: {
    ngt: { v: 50, note: 'Strictest COD limit in the comparison.' },
    moefcc: { v: null, note: 'No COD limit at all — the largest single gap between the two Indian instruments.' },
    eu91: { v: 125, note: '125 mg/l with 75% reduction.' },
    eu24: { v: 125, note: 'Unchanged; TOC 37 mg/l as an alternative measurand.' },
    us: { v: null, note: 'No COD limit in 40 CFR 133.' },
    who: { v: null, note: 'No discharge limit.' } } },
  'TSS': { unit: 'mg/l', values: {
    ngt: { v: 20, note: 'Metro tier. Class I: 30; other tiers 50.' },
    moefcc: { v: 50, note: 'Metro: 50; elsewhere 100 — the loosest value in the whole comparison.' },
    eu91: { v: 35, note: '35 mg/l with 90% reduction.' },
    eu24: { v: 35, note: 'Unchanged; requirement optional per Annex I Note 3.' },
    us: { v: 30, note: '30-day average 30; 7-day 45; ≥85% removal.' },
    who: { v: null, note: 'No discharge limit.' } } },
  'Total nitrogen': { unit: 'mg/l', values: {
    ngt: { v: 10, note: 'Metro tier. Class I: 15; other tiers no TN limit. The operative nutrient limit.' },
    moefcc: { v: null, note: 'No TN limit.' },
    eu91: { v: 15, note: '15 mg/l (10,000–100,000 p.e.); 10 above 100,000 p.e. — sensitive areas only.' },
    eu24: { v: 10, note: '10 mg/l (10,000–150,000 p.e.); 8 mg/l above 150,000 p.e. — now stricter than India for large plants.' },
    us: { v: null, note: 'No federal TN limit — nutrients only via permit-specific water-quality limits.' },
    who: { v: null, note: 'No discharge limit — nutrients treated as an irrigation resource.' } } },
  'Total phosphorus': { unit: 'mg/l', values: {
    ngt: { v: 1.0, note: 'Metro tier, qualified "(for discharge into ponds, lakes)".' },
    moefcc: { v: null, note: 'No TP limit.' },
    eu91: { v: 2, note: '2 mg/l (10,000–100,000 p.e.); 1 above 100,000 p.e. — sensitive areas only.' },
    eu24: { v: 0.7, note: '0.7 mg/l (10,000–150,000 p.e.); 0.5 above 150,000 p.e. — now 2× stricter than India.' },
    us: { v: null, note: 'No federal TP limit.' },
    who: { v: null, note: 'No discharge limit.' } } },
  'Faecal coliform': { unit: 'MPN/100 ml', values: {
    ngt: { v: 100, note: 'Desirable 100; permissible 230 MPN/100 ml — the strictest pathogen number in the comparison.' },
    moefcc: { v: 1000, note: 'Less than 1,000 MPN/100 ml anywhere in the country.' },
    eu91: { v: null, note: 'No pathogen limit in the UWWTD itself.' },
    eu24: { v: null, note: 'No pathogen limit in the UWWTD itself.' },
    us: { v: null, note: 'No limit in Part 133. Ambient E. coli GM 126 is a different metric — not comparable.' },
    who: { v: null, note: 'No faecal-coliform discharge limit; reuse guidance E. coli ≤1,000/100 ml.' } } },
  'pH': { unit: 'pH units', ranges: {
    ngt: { lo: 5.5, hi: 9.0, note: 'Widest range — the most permissive lower bound of any regime that sets one.' },
    moefcc: { lo: 6.5, hi: 9.0, note: '6.5–9.0 anywhere in the country.' },
    eu91: { lo: null, note: 'No pH limit in the UWWTD.' },
    eu24: { lo: null, note: 'No pH limit in the recast.' },
    us: { lo: 6.0, hi: 9.0, note: '6.0–9.0.' },
    who: { lo: null, note: 'No pH limit.' } } },
};
function renderStdChart(param) {
  const P = STD_CHART[param];
  const chart = $('#stdChart');
  const isRange = !!P.ranges;
  const max = isRange ? 14 : Math.max.apply(null, STD_REGIMES.map((r) => (P.values[r.key].v == null ? 0 : P.values[r.key].v)));
  chart.innerHTML = '<div class="chart-title">' + esc(param) + ' — discharge limits (' + esc(P.unit) + ') · ' +
    (isRange ? 'allowed range — wider = more permissive' : 'lower is stricter') + '</div>' +
    STD_REGIMES.map((reg) => {
      const entry = isRange ? P.ranges[reg.key] : P.values[reg.key];
      const hasVal = isRange ? entry.lo != null : entry.v != null;
      const valText = !hasVal ? '—' : isRange ? entry.lo + '–' + entry.hi : num(entry.v) + ' ' + P.unit;
      const tip = reg.name + ': ' + (hasVal ? valText : 'no limit set') + ' — ' + entry.note;
      if (!hasVal) {
        return '<div class="std-row"><div class="std-regime">' + esc(reg.name) + '<span class="tag">' + esc(reg.tag) + '</span></div>' +
          '<div class="std-track" style="background:transparent"><span class="std-nolimit" data-tip="' + esc(tip) + '">No limit set</span></div>' +
          '<div class="std-val std-nolimit">—</div></div>';
      }
      const left = isRange ? (entry.lo / 14 * 100) : 0;
      const width = isRange ? ((entry.hi - entry.lo) / 14 * 100) : (entry.v / max * 100);
      return '<div class="std-row"><div class="std-regime">' + esc(reg.name) + '<span class="tag">' + esc(reg.tag) + '</span></div>' +
        '<div class="std-track"><div class="std-fill" style="width:0;left:' + left.toFixed(1) + '%;background:' + reg.color + '" data-w="' + width.toFixed(1) + '" data-l="' + left.toFixed(1) + '" data-tip="' + esc(tip) + '"></div></div>' +
        '<div class="std-val">' + esc(valText) + '</div></div>';
    }).join('');
  // animate bars from zero width (smooth transition on parameter switch)
  requestAnimationFrame(() => requestAnimationFrame(() => {
    chart.querySelectorAll('.std-fill').forEach((el) => {
      el.style.width = el.getAttribute('data-w') + '%';
      el.style.left = el.getAttribute('data-l') + '%';
    });
  }));
}
async function renderStandards() {
  if (!state.standards) {
    try {
      const rows = parseCSV(await fetchText('data/ganga/standards_comparison.csv'));
      state.standards = rows;
      const cols = [['parameter', 'Parameter'], ['india_ngt_2019', 'India — NGT 2019'], ['india_moefcc_2017', 'India — MoEFCC 2017'],
        ['eu_uwwtd_1991', 'EU 1991'], ['eu_recas_2024', 'EU recast 2024'], ['us_epa_secondary', 'US EPA'], ['who_2006', 'WHO 2006']];
      $('#stdTable').innerHTML = '<thead><tr>' + cols.map(([k, l]) => '<th>' + l + '</th>').join('') + '</tr></thead><tbody>' +
        rows.map((r) => '<tr>' + cols.map(([k]) => '<td>' + esc(r[k] || '—') + '</td>').join('') + '</tr>').join('') + '</tbody>';
    } catch (e) {
      $('#stdTable').innerHTML = '<tbody><tr><td>Standards table could not be loaded. <a href="data/ganga/standards_comparison.csv" download>Download the CSV</a>.</td></tr></tbody>';
    }
  }
  const params = Object.keys(STD_CHART);
  $('#stdParams').innerHTML = params.map((p) => '<button class="std-param-btn' + (p === state.stdParam ? ' active' : '') + '" data-param="' + esc(p) + '" type="button">' + esc(p) + '</button>').join('');
  $('#stdParams').querySelectorAll('.std-param-btn').forEach((b) => b.addEventListener('click', () => {
    state.stdParam = b.getAttribute('data-param');
    document.querySelectorAll('.std-param-btn').forEach((x) => x.classList.toggle('active', x === b));
    renderStdChart(state.stdParam);
  }));
  renderStdChart(state.stdParam);
}

/* ============================== search / tabs / river filter ============================== */
/* ---- town search: type a town name, pick a suggestion or press Enter ----
   (the old datalist + exact "Town · River" lookup silently did nothing when
   a user typed just "Kanpur" and hit Enter) */
function flyToTown(entry) {
  const data = state.data[entry.river];
  const feat = data.people.features.find((f) => f.properties.town === entry.props.town);
  if (feat && feat.geometry) map.flyTo([feat.geometry.coordinates[1], feat.geometry.coordinates[0]], 11, { duration: 1.2 });
  showTown(entry.props);
}
function searchTowns(q) {
  q = (q || '').trim().toLowerCase();
  if (!q) return [];
  const out = [];
  Object.keys(state.townIndex).forEach((key) => {
    const town = key.split(' · ')[0];
    const entry = state.townIndex[key];
    if (town.toLowerCase().indexOf(q) === -1) return;
    out.push({ town, river: entry.river, props: entry.props,
      starts: town.toLowerCase().indexOf(q) === 0, pop: entry.props.population_2011 || 0 });
  });
  out.sort((a, b) => (a.starts === b.starts ? b.pop - a.pop : a.starts ? -1 : 1));
  return out.slice(0, 8);
}
function hideSuggest() { $('#townSuggest').hidden = true; }
function renderSuggest(matches) {
  const box = $('#townSuggest');
  if (!matches.length) { box.hidden = true; box.innerHTML = ''; return; }
  box.innerHTML = matches.map((m, i) => '<button type="button" class="town-suggest-item" data-i="' + i + '"><b>' + esc(m.town) + '</b> · ' + esc(riverLabel(m.river)) + '<span>' + esc(m.props.state || '') + (m.pop ? ' · pop. ' + num0(m.pop) : '') + '</span></button>').join('');
  box.hidden = false;
  box.querySelectorAll('.town-suggest-item').forEach((b) => b.addEventListener('click', () => {
    const m = matches[+b.getAttribute('data-i')];
    hideSuggest();
    $('#townSearch').value = m.town + ' · ' + riverLabel(m.river);
    flyToTown(m);
  }));
}
$('#townSearch').addEventListener('input', () => {
  renderSuggest(searchTowns($('#townSearch').value));
});
$('#townSearch').addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { hideSuggest(); return; }
  if (e.key !== 'Enter') return;
  const q = $('#townSearch').value.trim();
  if (!q) return;
  const matches = searchTowns(q);
  if (!matches.length) {
    const box = $('#townSuggest');
    box.innerHTML = '<div class="town-suggest-empty">No town found for “' + esc(q) + '”. Try another spelling.</div>';
    box.hidden = false;
    return;
  }
  // exact town name first — Prayagraj sits on both rivers, so show both
  // entries and let the user pick rather than guessing
  const exact = matches.filter((m) => m.town.toLowerCase() === q.toLowerCase());
  if (exact.length === 1) { hideSuggest(); flyToTown(exact[0]); return; }
  if (exact.length > 1) { renderSuggest(exact); return; }
  hideSuggest();
  flyToTown(matches[0]);
});
$('#townSearch').addEventListener('blur', () => { setTimeout(hideSuggest, 150); });

/* ---- "Near me": use the browser location to find the nearest mapped town ---- */
function haversineKm(lat1, lng1, lat2, lng2) {
  const R = 6371, dLa = (lat2 - lat1) * Math.PI / 180, dLo = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLa / 2) * Math.sin(dLa / 2) + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLo / 2) * Math.sin(dLo / 2);
  return 2 * R * Math.asin(Math.sqrt(a));
}
function nearestTown(lat, lng) {
  let best = null;
  activeRivers().forEach((river) => {
    state.data[river].people.features.forEach((f) => {
      if (!f.geometry) return;
      const d = haversineKm(lat, lng, f.geometry.coordinates[1], f.geometry.coordinates[0]);
      if (!best || d < best.dist) best = { river, props: f.properties, dist: d };
    });
  });
  return best;
}
function showLocateStatus(msg) {
  const el = $('#locateStatus');
  el.textContent = msg;
  el.hidden = false;
}
$('#locateMe').addEventListener('click', () => {
  if (!navigator.geolocation) { showLocateStatus('Your browser does not share location — search for your town above instead.'); return; }
  showLocateStatus('Finding your location…');
  navigator.geolocation.getCurrentPosition((pos) => {
    const lat = pos.coords.latitude, lng = pos.coords.longitude;
    state.userLoc = { lat, lng };
    const best = nearestTown(lat, lng);
    if (!best) { showLocateStatus('No mapped towns loaded yet — search for your town above instead.'); return; }
    const km = Math.round(best.dist);
    showLocateStatus(km > 500
      ? 'You are far from these rivers — the nearest mapped town is ' + best.props.town + ' (' + riverLabel(best.river) + '), about ' + num0(km) + ' km away.'
      : 'Nearest mapped town: ' + best.props.town + ' (' + riverLabel(best.river) + ') — about ' + km + ' km away.');
    flyToTown({ river: best.river, props: best.props });
  }, (err) => {
    showLocateStatus(err.code === 1
      ? 'Location access blocked — search for your town above instead.'
      : 'Could not get your location — search for your town above instead.');
  }, { timeout: 10000, maximumAge: 60000 });
});
$('#wholeRiver').addEventListener('click', () => fitScope());
async function renderLivePanel() {
  const list = $('#livePanelList');
  const gaps = $('#liveGapsList');
  if (!list) return;
  if (state.livePanelRendered) return;
  try {
    const data = await fetchJSON('data/live_panel.json');
    list.innerHTML = (data.items || []).map((it) =>
      '<li><b><a href="' + esc(it.url) + '" target="_blank" rel="noopener">' + esc(it.viewpoint) + '</a></b> — ' + esc(it.town) + ', ' + esc(it.river) + '. ' + esc(it.hours_ist) + '. ' + esc(it.kind) + '. Reliability: ' + esc(it.reliability) + '.</li>'
    ).join('');
    if (gaps) gaps.innerHTML = (data.gaps_no_cam_found || []).map((g) => '<li>' + esc(g) + ' — ' + esc(data.gaps_label || 'No public live webcam found.') + '</li>').join('');
    state.livePanelRendered = true;
  } catch (e) {
    list.innerHTML = '<li>Could not load the live list. <a href="data/live_panel.json" download>Download data/live_panel.json</a> instead.</li>';
  }
}

/* "Recent updates" feed: the latest entries from the shared backlog log.
   Same fetch approach as the /backlog/ dashboard (fetch MUSE_BACKLOG.md),
   plus a parser for the Log section. The feed is river-independent, so it
   renders once; the flag below stops re-fetching on later Data-tab opens.
   Complements PR #18: that page renders the whole backlog verbatim, while
   this is a compact feed of just the latest entries with dates. */
const LOG_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function fmtLogDate(iso) {
  const m = String(iso).match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return iso;
  return parseInt(m[3], 10) + ' ' + LOG_MONTHS[parseInt(m[2], 10) - 1] + ' ' + m[1];
}
/* Parse the "## Log" section of MUSE_BACKLOG.md into dated entries.
   An entry starts at a line "- YYYY-MM-DD — author: ..." and runs until
   the next such line. Returns [{ date, author, text }], oldest first. */
function parseBacklogLog(md) {
  const start = md.indexOf('## Log');
  if (start === -1) return [];
  let section = md.slice(start);
  const next = section.indexOf('\n## ', 1);
  if (next !== -1) section = section.slice(0, next);
  const entries = [];
  let cur = null;
  section.split('\n').forEach((line) => {
    const m = line.match(/^- (\d{4}-\d{2}-\d{2}) — ([^:]+): (.*)$/);
    if (m) {
      if (cur) entries.push(cur);
      cur = { date: m[1], author: m[2].trim(), text: m[3] };
    } else if (cur) {
      cur.text += ' ' + line.trim();
    }
  });
  if (cur) entries.push(cur);
  return entries;
}
/* First chunk of a log entry, markdown stripped, capped at ~200 chars.
   Prefers a sentence boundary; never cuts a word in half. */
function recentUpdateSummary(text) {
  let s = String(text)
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\s+/g, ' ').trim();
  if (s.length <= 200) return s;
  const sent = s.lastIndexOf('. ', 200);
  if (sent >= 60) return s.slice(0, sent + 1);
  const sp = s.lastIndexOf(' ', 200);
  return (sp > 120 ? s.slice(0, sp) : s.slice(0, 200)) + '…';
}
async function renderRecentUpdates() {
  const el = document.getElementById('recentUpdatesList');
  if (!el || state.recentUpdatesRendered) return;
  try {
    const md = await fetchText('MUSE_BACKLOG.md');
    // Log entries are inserted at distinct inter-entry boundaries, so file
    // order is NOT chronological — sort by date (newest first), ties by
    // later file position first, and take the latest 5.
    const entries = parseBacklogLog(md)
      .map((e, i) => ({ date: e.date, author: e.author, text: e.text, idx: i }))
      .sort((a, b) => b.date.localeCompare(a.date) || b.idx - a.idx)
      .slice(0, 5);
    if (!entries.length) throw new Error('no log entries');
    el.innerHTML = entries.map((e) =>
      '<li><b>' + esc(fmtLogDate(e.date)) + '</b> · ' + esc(e.author) + ' — ' + esc(recentUpdateSummary(e.text)) + '</li>'
    ).join('');
    state.recentUpdatesRendered = true;
  } catch (err) {
    el.innerHTML = '<li>Could not load recent updates. Read the full log in <a href="https://github.com/vikasgrp-stack/india-river-pollution-map/blob/main/MUSE_BACKLOG.md">MUSE_BACKLOG.md</a> on GitHub.</li>';
  }
}
function switchTab(name) {
  ['map', 'action', 'data', 'live'].forEach((t) => {
    $('#tab' + t[0].toUpperCase() + t.slice(1)).classList.toggle('active', t === name);
    $('#' + t + 'View').hidden = t !== name;
  });
  setMenuOpen(false);
  $('#navAction').classList.toggle('active', name === 'action');
  $('#navData').classList.toggle('active', name === 'data');
  if (name !== 'map') closeFlyouts();
  // every view switch starts at the top — otherwise a scrolled-down Action
  // list carries its scroll position into the Data view (hero out of view)
  window.scrollTo(0, 0);
  if (name === 'map') { setTimeout(() => map.invalidateSize(), 50); }
  if (name === 'data') { renderStandards(); renderRecentUpdates(); }
  if (name === 'live') renderLivePanel();
}
$('#tabMap').addEventListener('click', () => switchTab('map'));
$('#tabAction').addEventListener('click', () => switchTab('action'));
$('#tabData').addEventListener('click', () => switchTab('data'));
$('#tabLive').addEventListener('click', () => switchTab('live'));

/* ============================== GNW chrome: menu, main nav, share ============================== */
/* Share = a deep link to the exact map view (centre, zoom, river, layers),
   read back on load by readShareParams() in init. */
function shareUrl() {
  const c = map.getCenter();
  const params = new URLSearchParams();
  params.set('lat', c.lat.toFixed(4));
  params.set('lng', c.lng.toFixed(4));
  params.set('zoom', String(map.getZoom()));
  params.set('river', state.riverFilter);
  params.set('layers', state.activeLayers.join(','));
  return location.origin + location.pathname + '?' + params.toString();
}
let toastTimer = null;
function showToast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.hidden = false;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, 3500);
}
async function copyLink(url, msg) {
  try { await navigator.clipboard.writeText(url); showToast(msg); }
  catch (e) {
    const ta = document.createElement('textarea');
    ta.value = url; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); showToast(msg); }
    catch (e2) { showToast('Copy this link: ' + url); }
    ta.remove();
  }
}
/* The open MORE dropdown drops over the map's top-right icon row — hide the
   row while the menu is open (it returns when the menu closes). */
function setMenuOpen(open) {
  $('#viewMenu').hidden = !open;
  $('#menuBtn').setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('menu-open', open);
}
$('#menuBtn').addEventListener('click', (e) => {
  e.stopPropagation();
  setMenuOpen($('#viewMenu').hidden);
});
document.addEventListener('click', (e) => {
  const m = $('#viewMenu');
  if (!m.hidden && !e.target.closest('.menu-wrap')) setMenuOpen(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { setMenuOpen(false); closeFlyouts(); if (!$('#walkthroughPanel').hidden) closeWalkthrough(); }
});
$('#navLayers').addEventListener('click', () => { switchTab('map'); toggleFlyout('layers'); });
$('#navLegend').addEventListener('click', () => { switchTab('map'); toggleFlyout('legend'); });
$('#navAction').addEventListener('click', () => switchTab('action'));
$('#navData').addEventListener('click', () => switchTab('data'));
$('#searchBtn').addEventListener('click', () => { switchTab('map'); openFlyout('layers'); $('#townSearch').focus(); });
$('#glossaryBtn').addEventListener('click', () => { switchTab('map'); toggleGlossary(); });
$('#glossaryClose').addEventListener('click', closeGlossary);
$('#tourBtn').addEventListener('click', () => { switchTab('map'); openWalkthrough(); });
$('#walkthroughNext').addEventListener('click', () => {
  if (walkthroughStep >= WALKTHROUGH_STEPS.length - 1) closeWalkthrough();
  else showWalkthroughStep(walkthroughStep + 1);
});
$('#walkthroughBack').addEventListener('click', () => { if (walkthroughStep > 0) showWalkthroughStep(walkthroughStep - 1); });
$('#walkthroughSkip').addEventListener('click', closeWalkthrough);
$('#walkthroughNever').addEventListener('change', (e) => {
  try { if (e.target.checked) localStorage.setItem(WALKTHROUGH_KEY, '1'); else localStorage.removeItem(WALKTHROUGH_KEY); } catch (err) { /* storage unavailable */ }
});
window.addEventListener('resize', () => { if (!$('#walkthroughPanel').hidden) placeWalkthrough(); });
$('#shareBtn').addEventListener('click', () => copyLink(shareUrl(), 'Link copied — it opens this exact map view.'));
$('#locateBtn').addEventListener('click', () => { switchTab('map'); openFlyout('layers'); $('#locateMe').click(); });
$('#heroShare').addEventListener('click', () => copyLink(location.href, 'Page link copied.'));
$('#layersClose').addEventListener('click', () => closeFlyouts());
$('#legendClose').addEventListener('click', () => closeFlyouts());
function updateHeaderCounts() {
  const rivers = activeRivers();
  let drains = 0, stps = 0, stpsTotal = 0, wq = 0, wqTotal = 0, towns = 0, courses = 0, ind = 0, newNote = '';
  rivers.forEach((river) => {
    const data = state.data[river];
    drains += plottedCount(data.drains);
    stps += plottedCount(data.stps);
    stpsTotal += data.stps.features.length;
    wq += plottedCount(data.wq);
    wqTotal += data.wq.features.length;
    towns += plottedCount(data.people);
    courses += data.courses.features.length;
    ind += data.industries.features.length;
    if (river === 'ganga') newNote = ' (+6 new: 2 located, 4 without)';
  });
  const line = drains + ' drains · ' + stps + ' of ' + stpsTotal + ' plants' + newNote + ' · ' +
    wq + ' of ' + wqTotal + ' stations · ' + towns + ' towns · ' +
    courses + ' drain courses · ' + ind + ' industries';
  $('#headerCounts').textContent = line + ' — located records only';
}
async function setRiverFilter(filter) {
  state.riverFilter = filter;
  const sel = $('#riverFilter');
  if (sel) sel.value = filter;
  $('#detailPanel').hidden = true;
  $('#glossaryPanel').hidden = true;
  $('#mapLoading').hidden = false;
  $('#mapLoading').textContent = 'Loading ' + (filter === 'all' ? 'all rivers' : RIVERS[filter].label) + ' data…';
  try {
    await Promise.all(activeRivers().map((r) => loadRiverData(r)));
  } catch (e) {
    $('#mapLoading').textContent = 'Could not load river data (' + e.message + '). Check the data/ folder is served with the page.';
    return;
  }
  $('#mapLoading').hidden = true;
  applyRiverScope();
}
/* A shared view (?lat=&lng=&zoom=) wins over the default fit-to-data on load:
   apply it last in the load flow, and only once — a later river-filter
   change fits its own scope instead of snapping back to the shared view. */
function applyShareView() {
  if (!state._shareView) return false;
  map.setView([state._shareView.lat, state._shareView.lng], state._shareView.zoom);
  state._shareView = null; // consumed: later filter changes fit their own scope
  return true;
}
function applyRiverScope() {
  buildLayers();
  updateHeaderCounts();
  renderDataTab();
  buildActionList();
  if (!applyShareView()) fitScope();
}
function fitScope() {
  const bounds = L.latLngBounds();
  activeRivers().forEach((river) => {
    state.data[river].drains.features.forEach((f) => bounds.extend([f.geometry.coordinates[1], f.geometry.coordinates[0]]));
  });
  if (bounds.isValid()) map.fitBounds(bounds.pad(0.08));
}
$('#riverFilter').addEventListener('change', (e) => setRiverFilter(e.target.value));

/* ---- share links: ?lat=&lng=&zoom=&river=&layers= — read on load ---- */
function readShareParams() {
  const q = new URLSearchParams(location.search);
  const lat = parseFloat(q.get('lat')), lng = parseFloat(q.get('lng')), zoom = parseInt(q.get('zoom'), 10);
  const river = q.get('river');
  const layers = (q.get('layers') || '').split(',').filter((k) => allLayerKeys().indexOf(k) !== -1);
  if (layers.length) state.activeLayers = layers;
  if (!isNaN(lat) && !isNaN(lng) && lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180) {
    state._shareView = { lat, lng, zoom: (!isNaN(zoom) && zoom >= 0 && zoom <= 19) ? zoom : 6 };
  }
  return (river && RIVERS[river]) ? river : 'all';
}

/* ============================== init ============================== */
(async function init() {
  try { state.religionRuling = await fetchJSON('data/religion_ruling.json'); } catch (e) { state.religionRuling = {}; }
  try { state.treatmentGap = await fetchJSON('data/treatment_gap.json'); } catch (e) { state.treatmentGap = null; }
  try { state.sourceDocuments = await fetchJSON('data/source_documents.json'); } catch (e) { state.sourceDocuments = null; }
  renderStandards();
  renderGlossary();
  const shareRiver = readShareParams();
  await setRiverFilter(shareRiver);
  // fallback: if the data failed to load, applyRiverScope never ran, so the
  // shared view was not applied there — apply it here instead
  if (state._shareView) map.setView([state._shareView.lat, state._shareView.lng], state._shareView.zoom);
  // flyouts open only from the main nav — nothing open by default; make
  // sure the top bar is never clipped by a restored scroll offset
  window.scrollTo(0, 0);
  // Onboarding walkthrough — first load only (localStorage flag); it hides the Layers hint for that load
  maybeShowWalkthrough();
  // Layers "Start here" hint (bubble + pulse) — every fresh load until the × dismisses it
  maybeShowLayersHint();
})();

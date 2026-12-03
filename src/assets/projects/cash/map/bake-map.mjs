// Bakes the Cash locator's map (CashLocator.astro) from an OpenStreetMap extract of Gdańsk Wrzeszcz.
// Run once by hand; the outputs are committed, nothing runs at build or page time.
//   node bake-map.mjs <overpass.json> <places.json>
// Input: Overpass `out geom` JSON (highways, railways, green landuse/leisure/natural, water, buildings in the core)
// and place nodes (suburbs). Output next to this file: map-street.svg (the core, full detail), map-meta.json (extents,
// street labels, district labels) and, given the wide extract, map-wide.svg (roads and water, the sea from the coastline).
// Units: metres on a local equirectangular projection centred on the customer (Lwowska × Hallera); x east, y south.
// Map data © OpenStreetMap contributors (ODbL).
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const [src, placesSrc, wideSrc] = process.argv.slice(2);
const osm = JSON.parse(readFileSync(src, 'utf8')).elements;
const places = placesSrc ? JSON.parse(readFileSync(placesSrc, 'utf8')).elements : [];

const C = { lat: 54.3889, lon: 18.6224 };
const KX = 111320 * Math.cos((C.lat * Math.PI) / 180), KY = 111320;
const P = (p) => [(p.lon - C.lon) * KX, (C.lat - p.lat) * KY];

const CITY = { x0: -3700, y0: -2560, x1: 3700, y1: 2620 };
const STREET = { x0: -2300, y0: -1500, x1: 2100, y1: 1450 };

// Douglas–Peucker.
const simplify = (pts, tol) => {
  if (pts.length < 3) return pts;
  const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1;
  const st = [[0, pts.length - 1]];
  while (st.length) {
    const [a, b] = st.pop(); const [ax, ay] = pts[a], [bx, by] = pts[b];
    const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy);
    let md = -1, mi = -1;
    for (let i = a + 1; i < b; i++) { const d = L < 1e-6 ? Math.hypot(pts[i][0] - ax, pts[i][1] - ay) : Math.abs((pts[i][0] - ax) * dy - (pts[i][1] - ay) * dx) / L; if (d > md) { md = d; mi = i; } }
    if (md > tol) { keep[mi] = 1; st.push([a, mi], [mi, b]); }
  }
  return pts.filter((_, i) => keep[i]);
};
const inBox = (pts, B, pad = 0) => pts.some(([x, y]) => x > B.x0 - pad && x < B.x1 + pad && y > B.y0 - pad && y < B.y1 + pad);
// A path in relative commands, whole metres (closed rings get z).
const d = (pts, closed) => {
  let s = '', px = 0, py = 0;
  pts.forEach(([x, y], i) => {
    const rx = Math.round(x), ry = Math.round(y);
    if (i === 0) s += `M${rx} ${ry}`;
    else { const ddx = rx - px, ddy = ry - py; if (ddx || ddy) s += `l${ddx} ${ddy}`; }
    px = rx; py = ry;
  });
  return closed ? s + 'z' : s;
};

// Rings of a multipolygon relation from its member ways (joined end to end).
const rings = (members, role) => {
  let segs = members.filter((m) => m.type === 'way' && m.role === role && m.geometry).map((m) => m.geometry.map(P));
  const out = [];
  while (segs.length) {
    let r = segs.shift();
    let grew = true;
    while (grew && (r[0][0] !== r[r.length - 1][0] || r[0][1] !== r[r.length - 1][1])) {
      grew = false;
      for (let i = 0; i < segs.length; i++) {
        const s = segs[i], e = r[r.length - 1], same = (a, b) => Math.abs(a[0] - b[0]) < 0.01 && Math.abs(a[1] - b[1]) < 0.01;
        if (same(s[0], e)) r = r.concat(s.slice(1));
        else if (same(s[s.length - 1], e)) r = r.concat(s.slice(0, -1).reverse());
        else continue;
        segs.splice(i, 1); grew = true; break;
      }
    }
    out.push(r);
  }
  return out;
};

// ---- classify ----
const ROAD = {
  trunk: 'tr', trunk_link: 'tr', motorway: 'tr', motorway_link: 'tr', primary: 'pr', primary_link: 'pr',
  secondary: 'se', secondary_link: 'se', tertiary: 'te', tertiary_link: 'te',
  unclassified: 'mi', residential: 'mi', living_street: 'mi', pedestrian: 'pe', service: 'sv',
};
const GREEN = new Set(['grass', 'recreation_ground', 'village_green', 'meadow', 'greenfield', 'flowerbed', 'park', 'garden', 'pitch']);
const WOOD = new Set(['forest', 'wood', 'scrub']);
const parse = (els) => {
const feats = []; // { cls, pts, closed }
for (const e of els) {
  const t = e.tags || {};
  if (e.type === 'way' && e.geometry) {
    const pts = e.geometry.map(P);
    const closed = pts.length > 3 && e.geometry[0].lat === e.geometry[pts.length - 1].lat && e.geometry[0].lon === e.geometry[pts.length - 1].lon;
    if (t.highway && ROAD[t.highway] && !(t.highway === 'pedestrian' && closed)) feats.push({ cls: ROAD[t.highway], pts, closed: false, name: t.name, bridge: t.bridge, tunnel: t.tunnel });
    else if (t.railway === 'tram') feats.push({ cls: 'tram', pts, closed: false });
    else if (t.railway === 'rail' && !t.service) feats.push({ cls: 'rail', pts, closed: false });
    else if (t.waterway) feats.push({ cls: t.waterway === 'stream' ? 'stream' : 'river', pts, closed: false });
    else if (t.building && closed) feats.push({ cls: 'bld', pts, closed: true });
    else if (closed && (t.natural === 'water')) feats.push({ cls: 'water', pts, closed: true });
    else if (closed && (WOOD.has(t.landuse) || WOOD.has(t.natural))) feats.push({ cls: 'wood', pts, closed: true });
    else if (closed && t.landuse === 'cemetery') feats.push({ cls: 'cem', pts, closed: true });
    else if (closed && t.landuse === 'allotments') feats.push({ cls: 'allot', pts, closed: true });
    else if (closed && (GREEN.has(t.landuse) || GREEN.has(t.leisure))) feats.push({ cls: 'green', pts, closed: true });
  } else if (e.type === 'relation' && e.members) {
    const cls = t.natural === 'water' ? 'water' : WOOD.has(t.landuse) || WOOD.has(t.natural) ? 'wood' : t.landuse === 'cemetery' ? 'cem' : 'green';
    const outer = rings(e.members, 'outer'), inner = rings(e.members, 'inner');
    feats.push({ cls, multi: [...outer, ...inner], closed: true });
  }
}

return feats;
};
const feats = parse(osm);

// ---- style ----
const W = { tr: 22, pr: 18, se: 16, te: 13, mi: 9, pe: 6, sv: 5 };
const CAS = 2.4;
const COL = {
  land: '#f3f2ef', green: '#d6efda', wood: '#c9e8cf', cem: '#d9ecdb', allot: '#e3eedc', water: '#cfe3ee',
  bld: '#e7e5e1', cas: '#e0ded8', casMajor: '#d8d5cf', road: '#ffffff', trunk: '#fbfaf8', tram: '#d2d0ca', rail: '#cbc9c3',
};

const svg = (B, detail, tol, feats = parse(osm), sea = '') => {
  const keep = (f) => (f.multi ? f.multi.some((r) => inBox(r, B, 60)) : inBox(f.pts, B, 60));
  const fs = feats.filter(keep).filter((f) => detail || (f.cls !== 'bld' && f.cls !== 'sv'));
  const area = (cls, minArea = 0) => fs.filter((f) => f.cls === cls).map((f) => {
    const rs = f.multi ?? [f.pts];
    return rs.map((r) => simplify(r, tol)).filter((r) => r.length > 3 && Math.abs(r.reduce((a, p, i) => a + p[0] * r[(i + 1) % r.length][1] - r[(i + 1) % r.length][0] * p[1], 0) / 2) >= minArea).map((r) => d(r, true)).join('');
  }).join('');
  const lines = (pred) => fs.filter(pred).map((f) => d(simplify(f.pts, tol), false)).join('');
  const minA = detail ? 80 : tol > 5 ? 9000 : 900;
  const g = [];
  g.push(`<rect x="${B.x0}" y="${B.y0}" width="${B.x1 - B.x0}" height="${B.y1 - B.y0}" fill="${COL.land}"/>`);
  if (sea) g.push(`<path fill="${COL.water}" fill-rule="evenodd" d="${sea}"/>`);
  for (const c of ['allot', 'cem', 'green', 'wood']) { const p = area(c, minA); if (p) g.push(`<path fill="${COL[c]}" fill-rule="evenodd" d="${p}"/>`); }
  const water = area('water', minA); if (water) g.push(`<path fill="${COL.water}" fill-rule="evenodd" d="${water}"/>`);
  const st = lines((f) => f.cls === 'stream'), rv = lines((f) => f.cls === 'river');
  if (st) g.push(`<path fill="none" stroke="${COL.water}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="${st}"/>`);
  if (rv) g.push(`<path fill="none" stroke="${COL.water}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" d="${rv}"/>`);
  if (detail) { const b = area('bld', 40); if (b) g.push(`<path fill="${COL.bld}" d="${b}"/>`); }
  const rail = lines((f) => f.cls === 'rail');
  if (rail) g.push(`<path fill="none" stroke="${COL.rail}" stroke-width="4" d="${rail}"/>`, `<path fill="none" stroke="${COL.land}" stroke-width="1.6" stroke-dasharray="10 10" d="${rail}"/>`);
  const order = detail ? ['sv', 'pe', 'mi', 'te', 'se', 'pr', 'tr'] : ['pe', 'mi', 'te', 'se', 'pr', 'tr'];
  const roadPaths = Object.fromEntries(order.map((c) => [c, lines((f) => f.cls === c)]));
  // Each road class once (defs), drawn twice through <use>: all casings first, then all fills.
  const defs = order.filter((c) => roadPaths[c]).map((c) => `<path id="r${c}" d="${roadPaths[c]}"/>`).join('');
  g.push(`<defs>${defs}</defs><g fill="none" stroke-linecap="round" stroke-linejoin="round">`);
  for (const c of order) if (roadPaths[c]) g.push(`<use href="#r${c}" stroke="${c === 'tr' || c === 'pr' ? COL.casMajor : COL.cas}" stroke-width="${W[c] + CAS}"/>`);
  for (const c of order) if (roadPaths[c]) g.push(`<use href="#r${c}" stroke="${c === 'tr' ? COL.trunk : COL.road}" stroke-width="${W[c]}"/>`);
  g.push('</g>');
  const tram = lines((f) => f.cls === 'tram');
  if (tram) g.push(`<path fill="none" stroke="${COL.tram}" stroke-width="1.6" d="${tram}"/>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${B.x0} ${B.y0} ${B.x1 - B.x0} ${B.y1 - B.y0}" width="${B.x1 - B.x0}" height="${B.y1 - B.y0}" shape-rendering="geometricPrecision"><!-- Map data © OpenStreetMap contributors (ODbL) -->${g.join('')}</svg>`;
};

const street = svg(STREET, true, 1.2, feats); // (the city level was B's; C uses map-wide.svg below)
writeFileSync(join(here, 'map-street.svg'), street);

// ---- labels: a street's name on its segment nearest to a chosen spot (angle kept readable: -90..90) ----
const labelFor = (name, near, short) => {
  let best = null;
  for (const f of feats) {
    if (f.name !== name || !f.pts) continue;
    for (let i = 0; i < f.pts.length - 1; i++) {
      const a = f.pts[i], b = f.pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (L < 35) continue;
      const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], dist = Math.hypot(m[0] - near[0], m[1] - near[1]);
      if (!best || dist < best.dist) {
        let ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
        if (ang > 90) ang -= 180; if (ang <= -90) ang += 180;
        best = { dist, x: Math.round(m[0]), y: Math.round(m[1]), a: Math.round(ang * 10) / 10 };
      }
    }
  }
  return best && { name: short ?? name, x: best.x, y: best.y, a: best.a };
};
const meta = {
  city: CITY, street: STREET,
  streets: [
    ['Lwowska', [-150, -57]], ['Aleja Generała Józefa Hallera', [-18, 230], 'al. Gen. Józefa Hallera'], ['Tadeusza Kościuszki', [230, 135]],
    ['Stanisława Dubois', [-142, 560]], ['Kopalniana', [-230, -196]], ['Bolesława Chrobrego', [-334, -420]],
    ['Jana Kochanowskiego', [600, 140]], ['Pokoleń Lechii Gdańsk', [1030, -305]], ['Sebastiana Klonowicza', [630, -224]],
  ].map(([n, p, sh]) => labelFor(n, p, sh)).filter(Boolean),
  districts: places.filter((p) => ['Wrzeszcz Dolny', 'Wrzeszcz Górny', 'Letnica', 'Młyniska', 'Zaspa-Rozstaje', 'Brzeźno', 'Zaspa-Młyniec'].includes(p.tags?.name)).map((p) => { const [x, y] = P(p); return { name: p.tags.name, x: Math.round(x), y: Math.round(y) }; })
    .filter((p) => p.x > CITY.x0 && p.x < CITY.x1 && p.y > CITY.y0 && p.y < CITY.y1),
};
writeFileSync(join(here, 'map-meta.json'), JSON.stringify(meta, null, 1));
console.log('street', (street.length / 1024).toFixed(0), 'KB');
console.log(meta.streets.map((s) => `${s.name} ${s.x},${s.y} ${s.a}°`).join('\n'));

// ---- the wide view (C's city under the phone): a larger extract, roads and water only, the sea from the coastline ----
if (wideSrc) {
  const els = JSON.parse(readFileSync(wideSrc, 'utf8')).elements;
  const wf = parse(els).filter((f) => f.cls !== 'sv' && f.cls !== 'pe' && f.cls !== 'stream' && f.cls !== 'tram');
  const coast = els.filter((e) => e.type === 'way' && e.tags?.natural === 'coastline' && e.geometry).map((e) => e.geometry.map(P));
  const close = (a, b) => Math.abs(a[0] - b[0]) < 0.5 && Math.abs(a[1] - b[1]) < 0.5;
  const chains = [];
  while (coast.length) {
    let c = coast.shift(), grew = true;
    while (grew) { grew = false; for (let i = 0; i < coast.length; i++) { const k = coast[i]; if (close(k[0], c[c.length - 1])) { c = c.concat(k.slice(1)); coast.splice(i, 1); grew = true; break; } if (close(k[k.length - 1], c[0])) { c = k.slice(0, -1).concat(c); coast.splice(i, 1); grew = true; break; } } }
    chains.push(c);
  }
  chains.sort((a, b) => b.length - a.length);
  // The Gulf: the main chain (south-east → north-west, water on its right) joined to the estuary piece, closed far out to the north-east.
  const open = chains.filter((c) => !close(c[0], c[c.length - 1]));
  const main = open[0], east = open[1];
  const line = east ? east.concat(main) : main;
  const ring = line.concat([[line[line.length - 1][0], -40000], [40000, -40000], [40000, line[0][1]]]);
  const islands = chains.filter((c) => close(c[0], c[c.length - 1]) && c.length > 20);
  const sea = [ring, ...islands].map((r) => d(simplify(r, 6), true)).join('');
  const WIDE = { x0: -9800, y0: -6700, x1: 9500, y1: 6500 };
  const wide = svg(WIDE, false, 9, wf, sea);
  writeFileSync(join(here, 'map-wide.svg'), wide);
  console.log('wide', (wide.length / 1024).toFixed(0), 'KB');
}

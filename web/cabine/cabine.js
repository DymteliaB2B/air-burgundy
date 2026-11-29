/* AIR BURGUNDY - écran cabine : carte en direct, infos du vol et anecdotes qui défilent.
   Lit les mêmes fonctions publiques que le site (api_live, api_fleet). ?vol=<id> pour choisir un vol précis. */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const nf = (n, d = 0) => n == null || isNaN(n) ? '–' : Number(n).toLocaleString('fr-FR', {maximumFractionDigits: d, minimumFractionDigits: d});
const KM = 1.852, FT = 0.3048;
const POLL = 10000;
const WANT = new URLSearchParams(location.search).get('vol');

/* ---------- API (même logique que le site : Supabase en ligne, serveur Python en local) ---------- */
const CFG = window.AB_CONFIG || {};
const SB = CFG.supabaseUrl && CFG.supabaseAnonKey;
function api(path) {
  if (!SB) return fetch(path, {cache: 'no-store'}).then(r => r.ok ? r.json() : Promise.reject(r.status));
  const fn = {'/api/live': 'api_live', '/api/fleet': 'api_fleet'}[path];
  return fetch(`${CFG.supabaseUrl.replace(/\/$/, '')}/rest/v1/rpc/${fn}`, {
    method: 'POST', cache: 'no-store',
    headers: {apikey: CFG.supabaseAnonKey, Authorization: `Bearer ${CFG.supabaseAnonKey}`, 'Content-Type': 'application/json'},
    body: '{}'
  }).then(r => r.ok ? r.json() : Promise.reject(r.status));
}

/* ---------- géographie ---------- */
const R = Math.PI / 180;
function gcNm(a, b) {
  const p1 = a[0] * R, p2 = b[0] * R, dl = (b[1] - a[1]) * R;
  const h = Math.sin((p2 - p1) / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) ** 2;
  return 2 * 3440.065 * Math.asin(Math.min(1, Math.sqrt(h)));
}
function dest(lat, lon, hdg, nm) {               // point atteint en suivant un cap sur nm milles
  const d = nm / 3440.065, b = hdg * R, p1 = lat * R, l1 = lon * R;
  const p2 = Math.asin(Math.sin(p1) * Math.cos(d) + Math.cos(p1) * Math.sin(d) * Math.cos(b));
  const l2 = l1 + Math.atan2(Math.sin(b) * Math.sin(d) * Math.cos(p1), Math.cos(d) - Math.sin(p1) * Math.sin(p2));
  return [p2 / R, ((l2 / R + 540) % 360) - 180];
}
function nearestCity(lat, lon) {
  let best = null;
  for (const c of window.AB_CITIES) { const d = gcNm([lat, lon], [c.lat, c.lon]); if (!best || d < best.d) best = {c, d}; }
  return best;
}
const CARD = ['Nord', 'Nord-Est', 'Est', 'Sud-Est', 'Sud', 'Sud-Ouest', 'Ouest', 'Nord-Ouest'];
const card = h => CARD[Math.round(((h % 360) + 360) % 360 / 45) % 8];

function routePoints(rt) {
  const pts = [];
  if (rt?.origin?.lat != null) pts.push({id: rt.origin.icao, lat: rt.origin.lat, lon: rt.origin.lon});
  for (const fx of rt?.fixes || []) pts.push(fx);
  const last = pts[pts.length - 1];
  if (rt?.destination?.lat != null && !(last && last.id === rt.destination.icao))
    pts.push({id: rt.destination.icao, lat: rt.destination.lat, lon: rt.destination.lon});
  return pts;
}
function progress(pts, p) {                      // segment de route le plus proche et distance restante le long de la route
  if (pts.length < 2) return null;
  const k = Math.cos(p.lat * R);
  let best = null;
  for (let i = 0; i < pts.length - 1; i++) {
    const ax = pts[i].lon * k, ay = pts[i].lat, bx = pts[i + 1].lon * k, by = pts[i + 1].lat, px = p.lon * k, py = p.lat;
    const dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy || 1e-12;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / L2));
    const d = Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
    if (!best || d < best.d) best = {i, d};
  }
  const idx = best.i + 1;
  let rem = gcNm([p.lat, p.lon], [pts[idx].lat, pts[idx].lon]);
  for (let j = idx; j < pts.length - 1; j++) rem += gcNm([pts[j].lat, pts[j].lon], [pts[j + 1].lat, pts[j + 1].lon]);
  return {idx, remaining: rem};
}

/* ---------- heures ---------- */
function tzOf(icao) {
  if (!icao) return null;
  for (let n = 4; n >= 1; n--) { const z = window.AB_TZ[icao.slice(0, n)]; if (z) return z; }
  return null;
}
function clock(date, tz) {
  try { return date.toLocaleTimeString('fr-FR', {hour: '2-digit', minute: '2-digit', timeZone: tz || 'UTC'}); }
  catch { return date.toLocaleTimeString('fr-FR', {hour: '2-digit', minute: '2-digit', timeZone: 'UTC'}); }
}
const dur = min => min == null || !isFinite(min) ? '–' : `${Math.floor(min / 60)} h ${String(Math.round(min % 60)).padStart(2, '0')}`;

/* nom de ville d'un aéroport : ville repère à moins de 45 km, sinon nom de l'aéroport en minuscules */
function aptCity(a) {
  if (!a) return '';
  if (a.lat != null) { const n = nearestCity(a.lat, a.lon); if (n && n.d * KM < 45) return n.c.n; }
  const s = (a.name || a.icao || '').toLowerCase().replace(/\b\p{L}/gu, c => c.toUpperCase());
  return s.replace(/\b(Intl|International|Airport|Aeroport|Aéroport)\b/gi, '').trim() || a.icao;
}

/* ---------- carte ---------- */
const map = L.map('map', {zoomControl: false, attributionControl: true, worldCopyJump: true, zoomSnap: 0.25, scrollWheelZoom: true});
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 18, className: 'ife-tiles',
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);
map.setView([47.0, 4.5], 5);
const GOLD = '#c9a055', PEARL = '#f5f2ec';
const done = L.polyline([], {color: GOLD, weight: 3.5, opacity: .95}).addTo(map);
const ahead = L.polyline([], {color: PEARL, weight: 2, opacity: .75, dashArray: '2 8', lineCap: 'round'}).addTo(map);
const apts = L.layerGroup().addTo(map);
const planeIcon = L.divIcon({className: '', iconSize: [44, 44], iconAnchor: [22, 22],
  html: `<svg class="plane-ic" width="44" height="44" viewBox="0 0 64 64"><g id="pl"><path d="M32 3c2.4 0 3.6 3 3.6 6.4V24l21 12.6v5.2L35.6 35v13.4l6.4 5v4.4L32 55l-10 2.8v-4.4l6.4-5V35L7.4 41.8v-5.2l21-12.6V9.4C28.4 6 29.6 3 32 3z" fill="${PEARL}" stroke="${GOLD}" stroke-width="2.4" stroke-linejoin="round"/></g></svg>`});
const plane = L.marker([0, 0], {icon: planeIcon, interactive: false, zIndexOffset: 1000});
let userMoved = 0;
map.on('dragstart', () => { userMoved = Date.now(); });                 // le spectateur explore : on suspend le suivi 20 s
map.getContainer().addEventListener('wheel', () => { userMoved = Date.now(); }, {passive: true});
let jumpAt = 0;

/* ---------- état ---------- */
let F = null, fleet = {}, pts = [], prog = null, lastKey = '', aptKey = '';
let anchor = null;                               // dernière position reçue {lat, lon, hdg, gs, t(ms local)}

function livePos() {                             // position estimée entre deux relevés (cap + vitesse sol)
  if (!anchor) return null;
  const dt = Math.min(30, (Date.now() - anchor.t) / 1000);
  if (!(anchor.gs > 40) || dt <= 0) return [anchor.lat, anchor.lon];
  return dest(anchor.lat, anchor.lon, anchor.hdg, anchor.gs * dt / 3600);
}

/* ---------- pages ---------- */
const SCENES = [
  {id: 'map', label: 'Carte', dur: 24000},
  {id: 'overview', label: 'Trajet', dur: 14000},
  {id: 'info', label: 'Votre vol', dur: 14000},
  {id: 'story', label: 'Bourgogne', dur: 18000}
];
let sc = 0, scTimer = null;
$('#nav').innerHTML = SCENES.map((s, i) => `<button type="button" data-i="${i}">${s.label}<span></span></button>`).join('');
document.querySelectorAll('#nav button').forEach(b => b.onclick = () => show(+b.dataset.i));

function show(i) {
  sc = (i + SCENES.length) % SCENES.length;
  const s = SCENES[sc];
  if (s.id === 'story') nextStory();
  $('#stage').dataset.scene = s.id;
  document.querySelectorAll('.scene').forEach(el => el.classList.toggle('on', el.dataset.s === s.id));
  document.querySelectorAll('#nav button').forEach((b, k) => {
    b.classList.remove('on'); void b.offsetWidth;            // relance l'animation de la barre
    if (k === sc) { b.style.setProperty('--dur', s.dur + 'ms'); b.classList.add('on'); }
  });
  frame(true);
  clearTimeout(scTimer); scTimer = setTimeout(() => show(sc + 1), s.dur);
}

function frame(jump) {                           // cadrage de la carte selon la page
  if (!F || !anchor) return;
  if (!jump && (Date.now() - userMoved < 20000 || Date.now() - jumpAt < 2200)) return;
  if (jump) { userMoved = 0; jumpAt = Date.now(); }
  const p = livePos(), s = SCENES[sc].id;
  if (s === 'overview') {
    const b = L.latLngBounds(pts.length ? pts.map(x => [x.lat, x.lon]) : [p]);
    b.extend(p); if (F.dep_airport?.lat != null) b.extend([F.dep_airport.lat, F.dep_airport.lon]);
    if (F.arr_airport?.lat != null) b.extend([F.arr_airport.lat, F.arr_airport.lon]);
    const pad = innerWidth < 1000 ? [30, 40] : [70, 90];
    map.flyToBounds(b, {paddingTopLeft: [pad[0], pad[0] + 40], paddingBottomRight: [pad[0], pad[1] + 110], duration: jump ? 1.6 : .5, maxZoom: 8});
  } else {
    const alt = F.position?.alt || 0;
    const z = alt < 1500 ? 11 : alt < 6000 ? 9 : alt < 15000 ? 7.5 : 6.5;
    // sur les pages texte, l'avion se place dans la partie droite, hors du panneau
    const off = (s === 'info' || s === 'story') && innerWidth >= 1000 ? -innerWidth * 0.22 : 0;
    const c = map.project(p, z).add([off, 0]);
    const target = map.unproject(c, z);
    if (jump) map.flyTo(target, z, {duration: 1.6}); else map.panTo(target, {animate: true, duration: 1});
  }
}

/* ---------- anecdotes ---------- */
let stories = [], storyN = 0;
function buildStories() {
  const all = window.AB_STORIES, city = (fleet[F?.reg]?.name || '').replace(/^Ville d['’e]\s*/i, '').trim();
  const own = all.filter(s => s.city && city && city.toLowerCase().startsWith(s.city.toLowerCase()));
  const gen = all.filter(s => !s.city).sort(() => Math.random() - .5);
  stories = [...own, ...gen]; storyN = 0;       // la ville de baptême de l'avion d'abord
}
function nextStory() {
  if (!stories.length) buildStories();
  const s = stories[storyN % stories.length]; storyN++;
  $('#storyTitle').textContent = s.t; $('#storyText').textContent = s.x;
  $('#storyCount').textContent = `${((storyN - 1) % stories.length) + 1} / ${stories.length}`;
}

/* ---------- rendu des données ---------- */
const PRE = ['Embarquement', 'Roulage'], POST = ['Atterri', 'Roulage arrivée', 'Arrivé'];
function setText(id, v) { const el = document.getElementById(id); if (el.textContent !== v) el.textContent = v; }

function render() {
  if (!F) return;
  const p = F.position || {}, now = new Date();
  const depTz = tzOf(F.dep_airport?.icao || F.dep), arrTz = tzOf(F.arr_airport?.icao || F.arr || F.planned_arr);
  const depCity = aptCity(F.dep_airport), arrCity = aptCity(F.arr_airport);
  const a = fleet[F.reg] || {};
  setText('fno', F.flight_no || '');
  setText('route', `${depCity || F.dep || '?'} → ${arrCity || F.arr || F.planned_arr || '?'}`);
  setText('phase', F.phase || '');
  setText('clkDepK', `Heure à ${depCity || 'au départ'}`.replace('à au', 'au')); setText('clkDep', clock(now, depTz));
  setText('clkArrK', `Heure à ${arrCity || "l'arrivée"}`); setText('clkArr', clock(now, arrTz));

  const pre = PRE.includes(F.phase) && !F.takeoff, post = POST.includes(F.phase);
  const gs = p.gs || 0, alt = p.alt || 0;
  const pos = livePos() || [p.lat, p.lon];
  const remNm = prog ? Math.max(0, prog.remaining - (anchor ? gcNm([anchor.lat, anchor.lon], pos) : 0))
                     : (F.arr_airport?.lat != null ? gcNm(pos, [F.arr_airport.lat, F.arr_airport.lon]) : null);
  const totalNm = pts.length > 1 ? pts.reduce((s, x, i) => i ? s + gcNm([pts[i - 1].lat, pts[i - 1].lon], [x.lat, x.lon]) : 0, 0)
                                 : (F.route?.distance_nm || null);
  const cruiseKt = 450;
  const remMin = post ? 0 : remNm == null ? null : (gs > 150 ? remNm / gs * 60 : pre ? remNm / cruiseKt * 60 + 15 : remNm / Math.max(gs, 250) * 60);
  const eta = remMin == null ? null : new Date(now.getTime() + remMin * 60000);
  const elapsed = F.takeoff ? (now / 1000 - F.takeoff) / 60 : null;

  // barre du bas
  setText('dAlt', `${nf(Math.round(alt * FT / 10) * 10)} m`); setText('dAltS', `${nf(Math.round(alt / 10) * 10)} ft`);
  setText('dGs', `${nf(Math.round(gs * KM / 5) * 5)} km/h`); setText('dGsS', `${nf(gs)} kt`);
  const oat = Math.max(-56.5, 15 - 1.98 * alt / 1000);
  setText('dTemp', `${nf(Math.round(oat))} °C`);
  setText('dRem', remNm == null ? '–' : `${nf(Math.round(remNm * KM / 5) * 5)} km`); setText('dRemS', remNm == null ? '' : `${nf(Math.round(remNm))} NM`);
  setText('dTime', post ? 'Arrivé' : dur(remMin)); setText('dTimeS', pre ? 'avant le départ' : post ? '' : 'à la vitesse actuelle');
  setText('dEta', eta ? clock(eta, arrTz) : '–'); setText('dEtaS', eta ? `heure locale ${arrCity ? 'à ' + arrCity : ''}`.trim() : '');

  // ville la plus proche
  const nc = nearestCity(pos[0], pos[1]);
  const nearKm = nc ? nc.d * KM : null;
  $('#near').innerHTML = nc ? `<span class="k">${nearKm < 15 ? 'Au-dessus de' : 'Ville la plus proche'}</span><span class="v">${esc(nc.c.n)}</span>
    <span class="s">${esc(nc.c.c)}${nearKm >= 15 ? ` · ${nf(Math.round(nearKm / 5) * 5)} km` : ''} · cap ${nf(p.hdg)}° ${card(p.hdg || 0)}</span>` : '';

  // trajet
  setText('jDep', F.dep_airport?.icao || F.dep || '–'); setText('jDepCity', depCity);
  setText('jArr', F.arr_airport?.icao || F.arr || F.planned_arr || '–'); setText('jArrCity', arrCity);
  const pct = post ? 1 : totalNm && remNm != null ? Math.max(0, Math.min(1, 1 - remNm / totalNm)) : 0;
  $('#jDone').style.width = (pct * 100).toFixed(2) + '%'; $('#jPlane').style.left = (pct * 100).toFixed(2) + '%';
  setText('jElapsed', elapsed != null ? `${dur(elapsed)} de vol` : 'Avant le décollage');
  setText('jPct', `${Math.round(pct * 100)} %`);
  setText('jLeft', post ? 'Arrivé' : remMin != null ? `encore ${dur(remMin)}` : '');

  // votre vol
  setText('infoKicker', post ? 'Bienvenue' : pre ? 'Préparation au départ' : 'Votre vol');
  setText('infoTitle', post ? `Bienvenue à ${arrCity || 'destination'}` : `${depCity || F.dep} – ${arrCity || F.planned_arr || '?'}`);
  $('#infoAircraft').innerHTML = `<b>${esc(F.reg)}</b>${a.name ? ` « ${esc(a.name)} »` : ''}${a.type ? ` · Airbus ${esc(a.type)}` : ''}${a.engines ? ` · ${esc(a.engines)}` : ''}`;
  if (pilotFor !== F.id) loadPilot(F.id);
  const flownNm = F.distance_nm || (totalNm && remNm != null ? totalNm - remNm : null);
  const cells = [
    ['Décollage', F.takeoff ? clock(new Date(F.takeoff * 1000), depTz) : '–', F.takeoff ? `heure de ${depCity || 'départ'}` : 'pas encore'],
    ['Temps de vol', dur(elapsed), ''],
    ['Temps restant', post ? '–' : dur(remMin), ''],
    ['Parcouru', flownNm ? `${nf(Math.round(flownNm * KM))} km` : '–', flownNm ? `${nf(Math.round(flownNm))} NM` : ''],
    ['Restant', remNm == null ? '–' : `${nf(Math.round(remNm * KM))} km`, remNm == null ? '' : `${nf(Math.round(remNm))} NM`],
    ['Cap', p.hdg != null ? `${nf(p.hdg)}°` : '–', p.hdg != null ? card(p.hdg) : ''],
    ['Altitude', `${nf(Math.round(alt / 10) * 10)} ft`, `${nf(Math.round(alt * FT))} m`],
    ['Vitesse air', p.ias != null ? `${nf(p.ias)} kt` : '–', 'indiquée'],
    ['Variomètre', p.vs != null ? `${p.vs > 0 ? '+' : ''}${nf(p.vs)} ft/min` : '–', p.vs > 300 ? 'en montée' : p.vs < -300 ? 'en descente' : 'en palier']
  ];
  $('#infoGrid').innerHTML = cells.map(([k, v, s]) => `<div><dt>${k}</dt><dd>${esc(v)}${s ? `<small>${esc(s)}</small>` : ''}</dd></div>`).join('');
}

/* ---------- pilote (fiche publique api_pilot_card, bio modifiable dans Supabase) ---------- */
let pilotFor = null, pilot = null;
const initials = n => String(n || '?').split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
const photoHtml = (p, alt) => p.photo ? `<img src="${esc(p.photo)}" alt="${esc(alt)}" onerror="this.replaceWith(document.createTextNode('${esc(initials(p.name))}'))">` : esc(initials(p.name));
async function loadPilot(id) {
  pilotFor = id; pilot = null;
  if (SB) try {
    pilot = await fetch(`${CFG.supabaseUrl.replace(/\/$/, '')}/rest/v1/rpc/api_pilot_card`, {
      method: 'POST', cache: 'no-store',
      headers: {apikey: CFG.supabaseAnonKey, Authorization: `Bearer ${CFG.supabaseAnonKey}`, 'Content-Type': 'application/json'},
      body: JSON.stringify({p_flight_id: id})
    }).then(r => r.ok ? r.json() : null);
  } catch {}
  const name = pilot?.name || F?.pilot;
  if (!pilot && name) pilot = {name};
  $('#crew').hidden = !name;
  if (!name) return;
  $('#crewPh').innerHTML = photoHtml(pilot, '');
  $('#crewName').textContent = `Cdt ${name}`;
}
function openPilot() {
  const p = pilot; if (!p) return;
  clearTimeout(scTimer);                          // la page reste affichée tant que la fiche est ouverte
  $('#pPhoto').innerHTML = photoHtml(p, `Photo de ${p.name}`);
  $('#pName').textContent = p.name;
  $('#pMeta').textContent = [p.callsign, p.home_base ? `basé à ${p.home_base}` : '', p.since ? `pilote depuis ${p.since}` : ''].filter(Boolean).join(' · ');
  $('#pStats').innerHTML = p.flights != null ? `<div><dt>Vols effectués</dt><dd>${nf(p.flights)}</dd></div><div><dt>Heures de vol</dt><dd>${nf(p.hours, p.hours % 1 ? 1 : 0)}</dd></div>` : '';
  $('#pStats').hidden = p.flights == null;
  $('#pBio').innerHTML = p.bio ? p.bio.split(/\n\s*\n/).map(t => `<p>${esc(t).replace(/\n/g, '<br>')}</p>`).join('')
    : '<p class="muted">Ce pilote n\'a pas encore rédigé sa biographie.</p>';
  $('#pilot').hidden = false;
}
function closePilot() { if ($('#pilot').hidden) return; $('#pilot').hidden = true; show(sc); }
$('#crew').onclick = openPilot;
$('#pilotX').onclick = closePilot;
$('#pilot').onclick = e => { if (e.target.id === 'pilot') closePilot(); };
document.addEventListener('keydown', e => { if (e.key === 'Escape') closePilot(); });

function drawMap() {
  const p = F.position;
  const trk = (F.track || []).map(t => [t[0], t[1]]);
  const pos = livePos();
  done.setLatLngs(pos ? [...trk, pos] : trk);
  if (pos) {
    if (!map.hasLayer(plane)) plane.addTo(map);
    plane.setLatLng(pos);
    const g = plane.getElement()?.querySelector('#pl'); if (g) g.setAttribute('transform', `rotate(${p?.hdg || 0} 32 32)`);
  }
  const rest = prog ? pts.slice(prog.idx).map(x => [x.lat, x.lon]) : (F.arr_airport?.lat != null ? [[F.arr_airport.lat, F.arr_airport.lon]] : []);
  ahead.setLatLngs(pos ? [pos, ...rest] : rest);
  const key = `${F.id}`;
  if (aptKey !== key) {
    aptKey = key; apts.clearLayers();
    for (const a of [F.dep_airport, F.arr_airport]) {
      if (a?.lat == null) continue;
      L.circleMarker([a.lat, a.lon], {radius: 5, color: GOLD, weight: 2, fillColor: '#0f0809', fillOpacity: 1}).addTo(apts)
        .bindTooltip(`<b>${esc(a.icao)}</b>${esc(aptCity(a))}`, {permanent: true, direction: 'top', className: 'apt', offset: [0, -7]});
    }
  }
}

/* ---------- boucle ---------- */
async function poll() {
  try {
    const live = await api('/api/live');
    const list = live.flights || [];
    const f = list.find(x => String(x.id) === WANT) || (WANT ? null : list[0]) || null;
    if (!f) { idle(list); return; }
    $('#idle').hidden = true;
    const first = !F || F.id !== f.id;
    F = f;
    if (first) { pts = routePoints(F.route); buildStories(); }
    const p = F.position;
    if (p && p.lat != null) {
      const k = `${p.t}`;
      if (k !== lastKey) { lastKey = k; anchor = {lat: p.lat, lon: p.lon, hdg: p.hdg || 0, gs: p.gs || 0, t: Date.now()}; }
      prog = pts.length > 1 ? progress(pts, {lat: p.lat, lon: p.lon}) : null;
    }
    drawMap(); render();
    if (first) show(0);
  } catch (e) {
    if (!F) idle([], true);
  }
}
function idle(list, err) {
  F = null; anchor = null;
  $('#idle').hidden = false;
  setText('fno', ''); setText('route', err ? 'Serveur injoignable' : 'Aucun vol en cours'); setText('phase', '');
  $('#idleText').innerHTML = err ? "Impossible de joindre le serveur de la compagnie. Nouvel essai dans quelques secondes."
    : WANT && list.length ? `Ce vol n'est plus en cours. <a href="./">Voir le vol en cours</a>`
    : "L'écran s'allumera dès qu'un avion de la compagnie sera en route.";
}

api('/api/fleet').then(l => { for (const a of l) fleet[a.reg] = a; if (F) { buildStories(); render(); } }).catch(() => {});
poll(); setInterval(poll, POLL);
setInterval(() => { if (F) { drawMap(); render(); if (SCENES[sc].id !== 'overview') frame(false); } }, 1000);

/* ---------- plein écran (et écran maintenu allumé) ---------- */
let lock = null;
$('#fs').onclick = async () => {
  try {
    if (!document.fullscreenElement) { await document.documentElement.requestFullscreen(); $('#fs').textContent = 'Quitter le plein écran'; }
    else { await document.exitFullscreen(); $('#fs').textContent = 'Plein écran'; }
  } catch {}
  try { lock = lock || await navigator.wakeLock?.request('screen'); } catch {}
};
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) $('#fs').textContent = 'Plein écran'; });
document.addEventListener('visibilitychange', async () => { if (lock && document.visibilityState === 'visible') try { lock = await navigator.wakeLock.request('screen'); } catch {} });
addEventListener('keydown', e => { if (e.key === 'ArrowRight') show(sc + 1); if (e.key === 'ArrowLeft') show(sc - 1); });
addEventListener('resize', () => frame(true));

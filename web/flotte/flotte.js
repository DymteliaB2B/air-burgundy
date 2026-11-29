/* AIR BURGUNDY : page flotte. Données vivantes : api_fleet (Supabase). Textes : fleet-data.js. */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const nf = (n, d = 0) => n == null || isNaN(n) ? '–' : Number(n).toLocaleString('fr-FR', {maximumFractionDigits: d, minimumFractionDigits: d});
const CFG = window.AB_CONFIG || {};

/* secours si l'API ne répond pas : la page reste lisible */
const FALLBACK = [
  ['F-ALIX', 'Ville de Meursault', 'A340-600', 'Trent 556', 'Signature'],
  ['F-CLAI', 'Ville de Couches', 'A340-600', 'Trent 556', 'Rétro 1962'],
  ['F-DIMI', 'Ville de Dijon', 'A321neo XLR', 'PW1130G-JM', 'Classique'],
  ['F-NINO', 'Ville de Montceau', 'A321neo XLR', 'PW1130G-JM', 'Classique'],
  ['F-JERO', 'Ville d’Autun', 'A321neo XLR', 'PW1130G-JM', 'Édition Mosaïque'],
  ['F-PINO', 'Ville de Beaune', 'A321neo XLR', 'PW1130G-JM', 'Classique'],
  ['F-LAUR', 'Ville de Mâcon', 'A319', 'CFM56-5B', 'Vendanges'],
  ['F-ELOD', 'Ville de Luzy', 'A330-900neo', 'Trent 7000', 'Lame']
].map(([reg, name, type, engines, livery]) => ({reg, name, type, engines, livery, image: `img/profile-${reg}.webp`}));

/* largeurs réelles des profils (64 px/m) : chaque avion garde sa taille relative */
const PROFILE_W = {'A340-600': 4917, 'A330-900neo': 4192}, PROFILE_STD = 2950, PROFILE_MAX = 4917;

function load() {
  if (!CFG.supabaseUrl) return fetch('/api/fleet').then(r => r.json());
  return fetch(`${CFG.supabaseUrl.replace(/\/$/, '')}/rest/v1/rpc/api_fleet`, {
    method: 'POST', cache: 'no-store',
    headers: {apikey: CFG.supabaseAnonKey, Authorization: `Bearer ${CFG.supabaseAnonKey}`, 'Content-Type': 'application/json'},
    body: '{}'
  }).then(r => r.ok ? r.json() : Promise.reject(r.status));
}

const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const plural = (n, one, many) => `${n} ${n > 1 ? many : one}`;

function render(list) {
  const T = window.AB_TYPES, groups = {};
  for (const a of list) (groups[a.type] = groups[a.type] || []).push(a);
  const types = Object.keys(groups).sort((x, y) => (T[x]?.order ?? 9) - (T[y]?.order ?? 9));
  $('#heroCount').textContent = `${plural(list.length, 'appareil', 'appareils')}, ${plural(types.length, 'type', 'types')}`;
  $('#typeNav').innerHTML = types.map(t => `<a href="#${slug(t)}">${esc(T[t]?.title || t)}<span>${groups[t].length}</span></a>`).join('');

  $('#fleet').innerHTML = types.map(t => {
    const info = T[t] || {title: t, role: '', intro: '', specs: []};
    return `<section class="fl-type" id="${slug(t)}">
      <header class="wrap fl-type-head">
        <p class="eyebrow rv">${esc(info.role)} · ${plural(groups[t].length, 'appareil', 'appareils')}</p>
        <h2 class="rv" style="--d:1">${esc(info.title)}</h2>
        <p class="fl-type-intro rv" style="--d:2">${esc(info.intro)}</p>
        <dl class="fl-specs rv" style="--d:3">${info.specs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
      </header>
      ${groups[t].map(plane).join('')}
    </section>`;
  }).join('');
  reveal();
}

function plane(a, i) {
  const city = window.AB_CITY_OF(a.name), story = window.AB_CITY[city];
  const w = ((PROFILE_W[a.type] || PROFILE_STD) / PROFILE_MAX * 100).toFixed(1);
  const pg = (window.AB_PAGES || {})[a.reg], href = pg ? pg.url.replace('https://airburgundyva.online/flotte/', '') : null;
  const where = a.live ? `En vol · ${esc(a.live.flight_no || '')}` : a.location_airport ? `${esc(a.location_airport.icao)} · ${esc(a.location_airport.name || '')}` : esc(a.location || '–');
  return `<article class="fl-plane${i % 2 ? ' alt' : ''}" id="${esc(a.reg)}">
    <${href ? `a href="${esc(href)}"` : 'div'} class="fl-hangar rv-plane"><img src="../${esc(a.image || `img/profile-${a.reg}.webp`)}" alt="Profil de ${esc(a.reg)}, ${esc(a.name)}" style="width:${w}%" loading="lazy"></${href ? 'a' : 'div'}>
    <div class="wrap fl-body">
      <div class="fl-id">
        <span class="fl-reg rv">${esc(a.reg)}${a.live ? '<i class="fl-live">en vol</i>' : ''}</span>
        <h3 class="rv" style="--d:1">${href ? `<a href="${esc(href)}">${esc(a.name)}</a>` : esc(a.name)}</h3>
        <p class="fl-meta rv" style="--d:2">Airbus ${esc(a.type)} · ${esc(a.engines)} · livrée ${esc(a.livery)}</p>
        <dl class="fl-stats rv" style="--d:3">
          <div><dt>Heures de vol</dt><dd>${nf(a.hours, a.hours % 1 ? 1 : 0)}</dd></div>
          <div><dt>Vols</dt><dd>${nf(a.flights)}</dd></div>
          <div><dt>Distance</dt><dd>${nf(Math.round((a.distance_nm || 0) * 1.852))} km</dd></div>
          <div class="wide"><dt>Position</dt><dd>${where}</dd></div>
        </dl>
      </div>
      ${story ? `<aside class="fl-story rv" style="--d:2">
        <p class="fl-kick"><i aria-hidden="true"></i>${esc(city)}, ville de baptême</p>
        <h4>${esc(story.t)}</h4>
        <p>${esc(story.x)}</p>
      </aside>` : ''}
      ${pg ? `<a class="fl-page rv" style="--d:3" href="${esc(href)}"><span class="k">Page spéciale</span><b>${esc(pg.label)}</b><span class="go">Découvrir →</span></a>` : ''}
    </div>
  </article>`;
}

/* apparitions au défilement */
function reveal() {
  const els = document.querySelectorAll('.rv, .rv-plane');
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }, {rootMargin: '0px 0px -12% 0px', threshold: .12});
  els.forEach(e => io.observe(e));
}

load().then(l => render(Array.isArray(l) && l.length ? l : FALLBACK)).catch(() => render(FALLBACK));

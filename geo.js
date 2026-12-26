const Geo = {
  tab: 'quiz',
  cfg: { set: 'world', mode: 'cap', group: 'Tous', answer: 'qcm', count: '10', weak: false },
  quiz: null,

  modes(set) {
    const d = DATASETS[set], One = d.one[0].toUpperCase() + d.one.slice(1), Cap = d.capital[0].toUpperCase() + d.capital.slice(1);
    return [
      ['cap', t(`${One} → ${d.capital}`)], ['capinv', t(`${Cap} → ${d.one}`)],
      ...(d.flags ? [['flag', t(`Drapeau → ${d.one}`)], ['flaginv', t(`${One} → drapeau`)], ['mapflag', t`Drapeau → carte`]] : []),
      ['map', t(`Carte → ${d.one}`)], ['mapinv', t`Placer sur la carte`],
    ];
  },
  weakKey(it) { return `${this.cfg.mode}:${it.code}`; },
  pool() {
    const { set, group, mode } = this.cfg;
    return DATASETS[set].items.filter(i => (group === 'Tous' || i.group === group)
      && !(mode.startsWith('map') && (i.code === 'tv' || i.group === 'Outre-mer')));
  },
  flag: (it, alt = '') => `<img class="flag" src="https://flagcdn.com/${it.code}.svg" alt="${esc(alt)}">`,

  render() {
    if (this.quiz) return this.renderQuiz();
    app.innerHTML = `<div class="head"><h1>${t`Réviser la géographie`}</h1></div>
      ${tabsHTML([['quiz', t`Quiz`], ['list', t`Liste à apprendre`]], this.tab)}<div id="view"></div>`;
    $$('[data-tab]').forEach(b => b.onclick = () => { this.tab = b.dataset.tab; this.render(); });
    this.tab === 'quiz' ? this.renderSetup() : this.renderList();
  },

  setOptions: () => Object.entries(DATASETS).map(([k, d]) => [k, d.label]),
  groupOptions() { return ['Tous', ...new Set(DATASETS[this.cfg.set].items.map(i => i.group))].map(g => [g, t(g)]); },

  renderSetup() {
    const c = this.cfg;
    const pool = this.pool(), weak = pool.filter(i => Store.data.weak[this.weakKey(i)]).length;
    if (!weak) c.weak = false;
    const size = c.weak ? weak : pool.length;
    const canType = ['cap', 'capinv', 'flag', 'map'].includes(c.mode);
    $('#view').innerHTML = `<form class="setup">
      <fieldset><legend>${t`Que réviser ?`}</legend>${radios('set', this.setOptions(), c.set)}</fieldset>
      <fieldset><legend>${t`Type de question`}</legend>${radios('mode', this.modes(c.set), c.mode)}</fieldset>
      <fieldset><legend>${t`Zone`}</legend>${radios('group', this.groupOptions(), c.group)}</fieldset>
      ${canType ? `<fieldset><legend>${t`Réponse`}</legend>${radios('answer', [['qcm', t`Choix multiple`], ['type', t`À écrire`]], c.answer)}</fieldset>` : ''}
      <fieldset><legend>${t`Questions`}</legend>${radios('count', [['10', '10'], ['20', '20'], ['all', t`Toutes (${size})`]], c.count)}</fieldset>
      <fieldset><legend>${t`Sélection`}</legend>${radios('weak', [['false', t`Tout mélanger`], ['true', t`Mes erreurs (${weak})`, !weak]], c.weak)}</fieldset>
      <div><button class="btn primary" ${pool.length ? '' : 'disabled'}>${t`Commencer le quiz`}</button>
      ${pool.length ? '' : `<p class="soft">${t`L’outre-mer n’apparaît pas sur cette carte. Choisissez un autre type de question.`}</p>`}</div></form>`;
    const form = $('form');
    form.onchange = e => {
      const { name, value } = e.target;
      c[name] = name === 'weak' ? value === 'true' : value;
      if (name === 'set') { c.group = 'Tous'; if (!this.modes(value).some(m => m[0] === c.mode)) c.mode = 'cap'; }
      this.renderSetup();
      $(`input[name="${name}"]:checked`)?.focus();
    };
    form.onsubmit = e => {
      e.preventDefault();
      const items = c.weak ? pool.filter(i => Store.data.weak[this.weakKey(i)]) : pool;
      this.start(shuffle(items).slice(0, c.count === 'all' ? undefined : Number(c.count)));
    };
  },

  renderList() {
    const c = this.cfg, d = DATASETS[c.set];
    $('#view').innerHTML = `<div class="setup"><fieldset><legend>${t`Que réviser ?`}</legend>${radios('set', this.setOptions(), c.set)}</fieldset>
      <fieldset><legend>${t`Zone`}</legend>${radios('group', this.groupOptions(), c.group)}</fieldset>
      <label><strong>${t`Rechercher`}</strong><input class="field" type="search" id="q" autocomplete="off"></label>
      <div class="scroll"><table><thead><tr>${d.flags ? `<th>${t`Drapeau`}</th>` : ''}<th>${t`Nom`}</th><th>${t(d.capital[0].toUpperCase() + d.capital.slice(1))}</th><th>${t`Zone`}</th></tr></thead><tbody></tbody></table></div></div>`;
    const rows = () => {
      const q = Match.norm($('#q').value);
      const items = d.items.filter(i => (c.group === 'Tous' || i.group === c.group) && [i.name, i.capital, ...i.names, ...i.capitals].some(s => Match.norm(s).includes(q)));
      $('tbody').innerHTML = items.map(i => `<tr>${d.flags ? `<td><img class="flag" loading="lazy" src="https://flagcdn.com/${i.code}.svg" alt=""></td>` : ''}
        <td><strong>${esc(i.name)}</strong></td><td>${esc(i.capital)}</td><td class="soft">${esc(t(i.group))}</td></tr>`).join('')
        || `<tr><td colspan="4">${t`Aucun résultat.`}</td></tr>`;
    };
    rows();
    $('#q').oninput = rows;
    $$('#view input[type=radio]').forEach(r => r.onchange = () => {
      c[r.name] = r.value;
      if (r.name === 'set') { c.group = 'Tous'; if (!this.modes(r.value).some(m => m[0] === c.mode)) c.mode = 'cap'; }
      this.renderList();
      $(`input[name="${r.name}"]:checked`).focus();
    });
  },

  start(items) { this.quiz = { items, i: 0, right: 0, missed: [], done: false }; this.renderQuiz(); },
  stop() { this.quiz = null; this.render(); },

  async renderQuiz() {
    const q = this.quiz, c = this.cfg;
    if (q.i >= q.items.length) return this.renderResult();
    q.done = false;
    const it = q.items[q.i], d = DATASETS[c.set], m = c.mode;
    const answerIsCapital = m === 'cap', flagChoices = m === 'flaginv', click = ['mapinv', 'mapflag'].includes(m);
    const ask = {
      cap: `<p class="soft">${t(`${c.set === 'fr' ? 'Quel est le' : 'Quelle est la'} ${d.capital} ?`)}</p>` + `<h1 class="big">${esc(it.name)}</h1>`,
      capinv: `<p class="soft">${t(`Cette ville est ${d.capital} de…`)}</p><h1 class="big">${esc(it.capital)}</h1>`,
      flag: `<p class="soft">${t`À qui appartient ce drapeau ?`}</p>${this.flag(it, t`Drapeau à identifier`)}`,
      flaginv: `<p class="soft">${t`Trouvez le drapeau`}</p><h1 class="big">${esc(it.name)}</h1>`,
      map: `<p class="soft">${t`Quel est le territoire en jaune ?`}</p>`,
      mapinv: `<p class="soft">${t`Cliquez sur la carte`}</p><h1 class="big">${esc(it.name)}</h1>`,
      mapflag: `<p class="soft">${t`Cliquez sur la carte à l’endroit de ce drapeau`}</p>${this.flag(it, t`Drapeau à placer`)}`,
    }[m];
    const label = x => answerIsCapital ? x.capital : x.name;
    const typed = c.answer === 'type' && !flagChoices && !click;
    let choices = [];
    if (!typed && !click) {
      const near = d.items.filter(x => x.group === it.group), pick = [];
      for (const x of [...shuffle(near), ...shuffle(d.items)]) {
        if (pick.length === 3) break;
        if (x !== it && !pick.includes(x)) pick.push(x);
      }
      choices = shuffle([it, ...pick]);
    }
    app.innerHTML = `<div class="quiz">
      <div class="row between"><span class="num">${t`Question ${q.i + 1} / ${q.items.length} · ${q.right} juste${q.right > 1 ? 's' : ''}`}</span><button class="link" id="quit">${t`Quitter le quiz`}</button></div>
      <div class="progress"><i style="width:${q.i / q.items.length * 100}%"></i></div>
      <div class="ask">${ask}</div>
      ${m.startsWith('map') ? `<div class="map ${click ? 'click' : ''}"><p>${t`Chargement de la carte…`}</p></div>` : ''}
      ${typed ? `<form class="typed"><input class="field" aria-label="${t`Votre réponse`}" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn primary">${t`Valider`}</button></form>` : ''}
      ${choices.length ? `<div class="choices">${choices.map((x, i) => `<button class="choice" data-code="${x.code}"><kbd>${i + 1}</kbd>${flagChoices ? this.flag(x, t`Drapeau ${i + 1}`) : esc(label(x))}</button>`).join('')}</div>` : ''}
      <div id="fb" aria-live="polite"></div></div>`;
    $('#quit').onclick = () => this.stop();
    $$('.choice').forEach(b => b.onclick = () => this.answer(it, b.dataset.code === it.code, b.dataset.code));
    if (typed) {
      const input = $('.typed input');
      input.focus();
      $('.typed').onsubmit = e => {
        e.preventDefault();
        if (q.done || !input.value.trim()) return;
        // Une capitale peut correspondre à plusieurs territoires : on accepte chacun d'eux.
        const same = m === 'capinv' ? d.items.filter(x => x.capital === it.capital) : [it];
        const accepted = same.flatMap(x => answerIsCapital ? [x.capital, ...x.capitals] : [x.name, ...x.names]);
        const others = d.items.filter(x => !same.includes(x)).map(label);
        input.disabled = true;
        this.answer(it, Match.ok(input.value, accepted, others));
      };
    }
    if (m.startsWith('map')) {
      const box = $('.map');
      try {
        await GeoMap.draw(box, c.set, d.items, {
          target: click ? null : it, group: click ? c.group : it.group,
          onClick: click ? x => this.answer(it, x === it, x.code) : null,
        });
      } catch (err) {
        console.error(err);
        if (box.isConnected) box.innerHTML = `<p>${t`La carte n’a pas pu se charger. Vérifiez votre connexion, puis relancez le quiz.`}</p>`;
      }
    }
  },

  answer(it, ok, given) {
    const q = this.quiz, c = this.cfg, d = DATASETS[c.set];
    if (!q || q.done) return;
    q.done = true;
    if (ok) q.right++; else q.missed.push(it);
    Store.mark(this.weakKey(it), ok);
    $$('.choice').forEach(b => {
      b.disabled = true;
      if (b.dataset.code === it.code) b.classList.add('ok'); else if (b.dataset.code === given) b.classList.add('ko');
    });
    const wrong = !ok && given && d.items.find(x => x.code === given);
    if (['mapinv', 'mapflag'].includes(c.mode)) {
      if (wrong) GeoMap.mark(wrong.code, 'bad');
      GeoMap.mark(it.code, 'good');
    }
    const extra = wrong && ['mapinv', 'mapflag', 'flaginv'].includes(c.mode) ? ` ${t`Vous avez choisi : ${wrong.name}.`}` : '';
    const last = q.i + 1 === q.items.length;
    $('#fb').innerHTML = `<div class="feedback ${ok ? 'ok' : 'ko'}"><div><strong>${ok ? t`Juste` : t`Raté`}</strong>
      ${t`${esc(it.name)}, ${t(d.capital)} : ${esc(it.capital)}.`}${esc(extra)}${it.note ? `<p class="soft">${esc(it.note)}</p>` : ''}</div>
      <button class="btn primary" id="next">${last ? t`Voir le résultat` : t`Question suivante`}</button></div>`;
    $('#next').onclick = () => { q.i++; this.renderQuiz(); window.scrollTo(0, 0); };
    $('#next').focus({ preventScroll: true });
    $('#fb').scrollIntoView({ block: 'nearest' });
  },

  renderResult() {
    const q = this.quiz, d = DATASETS[this.cfg.set];
    app.innerHTML = `<div class="head"><h1>${t`${q.right} sur ${q.items.length}`}</h1>
      <p>${q.missed.length ? t`À revoir. Ces réponses restent dans « Mes erreurs » jusqu’à deux bonnes réponses.` : t`Sans faute.`}</p></div>
      ${q.missed.length ? `<div class="scroll"><table><tbody>${q.missed.map(i => `<tr>${d.flags ? `<td>${this.flag(i)}</td>` : ''}<td><strong>${esc(i.name)}</strong></td><td>${esc(i.capital)}</td></tr>`).join('')}</tbody></table></div>` : ''}
      <div class="row">${q.missed.length ? `<button class="btn primary" id="retry">${t`Refaire mes erreurs`}</button>` : ''}<button class="btn" id="back">${t`Nouveau quiz`}</button></div>`;
    if (q.missed.length) $('#retry').onclick = () => this.start(shuffle(q.missed));
    $('#back').onclick = () => this.stop();
  },

  key(e) {
    if (!this.quiz || this.quiz.done || e.target.matches('input')) return;
    $$('.choice')[Number(e.key) - 1]?.click();
  },
};

/* Comparaison tolérante des réponses écrites */
const Match = {
  norm: s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/œ/g, 'oe').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
    .replace(/^(les|le|la|l|the) (?=.)/, '').replace(/\bst\b/g, 'saint'),
  distance(a, b) {
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] !== b[j - 1]));
      prev = cur;
    }
    return prev[b.length];
  },
  // Une faute de frappe est admise dès 6 lettres, sauf si la saisie désigne une autre réponse (Gambie / Zambie).
  ok(input, accepted, others = []) {
    const v = this.norm(input), good = accepted.map(this.norm);
    if (good.includes(v)) return true;
    if (others.map(this.norm).includes(v)) return false;
    return good.some(g => g.length >= 6 && this.distance(v, g) <= 1);
  },
};

const GeoMap = {
  cache: {}, W: 960, H: 540,
  bounds: {
    Afrique: [[-20, -35], [52, 38]], Amérique: [[-125, -54], [-35, 60]], Asie: [[27, -10], [145, 54]],
    Europe: [[-23, 35], [45, 70]], Océanie: [[112, -46], [205, 18]],
  },
  script: src => new Promise((done, fail) => {
    const s = document.createElement('script');
    s.src = src; s.onload = done; s.onerror = () => fail(new Error('Échec : ' + src));
    document.head.append(s);
  }),
  async json(url) {
    const r = await fetch(url);
    if (!r.ok) throw new Error(`${r.status} ${url}`);
    return r.json();
  },
  // En cas d'échec, l'entrée est vidée pour permettre un nouvel essai.
  load(set) {
    return this.cache[set] ??= this.fetchSet(set).catch(e => { delete this.cache[set]; throw e; });
  },
  async fetchSet(set) {
    const cdn = 'https://cdn.jsdelivr.net/';
    if (!window.d3) await this.script(cdn + 'npm/d3@7.9.0/dist/d3.min.js');
    if (!window.topojson) await this.script(cdn + 'npm/topojson-client@3.1.0/dist/topojson-client.min.js');
    if (set === 'fr') {
      const fc = await this.json(cdn + 'gh/gregoiredavid/france-geojson@v2.1.1/regions-version-simplifiee.geojson');
      // d3 attend des contours orientés dans le sens horaire.
      const fix = rings => d3.geoArea({ type: 'Polygon', coordinates: rings }) > 2 * Math.PI ? rings.map(r => [...r].reverse()) : rings;
      return fc.features.map(f => ({
        type: 'Feature', key: String(Number(f.properties.code)),
        geometry: { type: f.geometry.type, coordinates: f.geometry.type === 'Polygon' ? fix(f.geometry.coordinates) : f.geometry.coordinates.map(fix) },
      }));
    }
    const topo = await this.json(cdn + (set === 'us' ? 'npm/us-atlas@3.0.1/states-10m.json' : 'npm/world-atlas@2.0.2/countries-50m.json'));
    const layer = set === 'us' ? topo.objects.states : topo.objects.countries;
    return topojson.feature(topo, layer).features.map(f => ({ ...f, key: f.id === undefined ? f.properties.name : String(Number(f.id)) }));
  },

  async draw(box, set, items, { target, group, onClick }) {
    const features = await this.load(set);
    if (!box.isConnected) return;
    const { W, H } = this, pad = 14, extent = [[pad, pad], [W - pad, H - pad]];
    const all = { type: 'FeatureCollection', features };
    let projection;
    if (set === 'us') projection = d3.geoAlbersUsa().fitExtent(extent, all);
    else if (set === 'fr') projection = d3.geoMercator().fitExtent(extent, all);
    else if (this.bounds[group]) {
      const [[x0, y0], [x1, y1]] = this.bounds[group];
      projection = d3.geoMercator().rotate([-(x0 + x1) / 2, 0]).fitExtent(extent, { type: 'MultiPoint', coordinates: [[x0, y0], [x1, y1]] });
    } else projection = d3.geoNaturalEarth1().rotate([-11, 0]).fitExtent(extent, { type: 'Sphere' });
    const path = d3.geoPath(projection);

    // Certains codes ont plusieurs formes (Australie et îlots) : la plus grande représente le pays.
    const byKey = new Map();
    for (const f of features) {
      const old = byKey.get(f.key);
      if (!old || d3.geoArea(f) > d3.geoArea(old)) byKey.set(f.key, f);
    }
    const keyOf = i => /^\d+$/.test(i.map) ? String(Number(i.map)) : i.map;
    const itemOf = new Map(items.filter(i => byKey.has(keyOf(i))).map(i => [byKey.get(keyOf(i)), i]));

    box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${t`Carte géographique`}"></svg><div class="zoom"><button aria-label="${t`Zoomer`}">+</button><button aria-label="${t`Dézoomer`}">−</button></div>`;
    const svg = d3.select(box).select('svg'), g = svg.append('g');
    const cls = i => !i ? '' : i === target ? 'hit target' : 'hit';
    const wire = sel => sel.attr('data-code', f => itemOf.get(f)?.code ?? null).attr('class', f => cls(itemOf.get(f)))
      .on('click', (e, f) => { const i = itemOf.get(f); if (i && onClick) onClick(i); });
    wire(g.selectAll('path').data(features).join('path').attr('d', path));
    // Pastille pour les territoires trop petits à l'écran.
    const tiny = [...itemOf.keys()].filter(f => path.area(f) < 45 && path.centroid(f).every(Number.isFinite));
    const dots = wire(g.selectAll('circle').data(tiny).join('circle')
      .attr('cx', f => path.centroid(f)[0]).attr('cy', f => path.centroid(f)[1]).attr('r', 5));
    dots.filter(f => itemOf.get(f) === target).raise();
    const zoom = d3.zoom().scaleExtent([1, 14]).translateExtent([[0, 0], [W, H]]).on('zoom', e => {
      g.attr('transform', e.transform);
      dots.attr('r', 5 / e.transform.k ** .8);
    });
    svg.call(zoom);
    const [plus, minus] = $$('.zoom button', box);
    plus.onclick = () => svg.call(zoom.scaleBy, 1.8);
    minus.onclick = () => svg.call(zoom.scaleBy, 1 / 1.8);
  },
  mark: (code, cls) => $$(`.map [data-code="${code}"]`).forEach(n => n.classList.add(cls)),
};

const PARTS = { p: 'Personne', a: 'Action', o: 'Objet' };

const Pao = {
  tab: 'config', suit: 'S', drill: null, study: null, recall: null, entry: false,
  get: (id, part) => (Store.data.pao[id]?.[part] || '').trim(),
  complete(id) { return ['p', 'a', 'o'].every(k => this.get(id, k)); },

  render() {
    app.innerHTML = `<div class="head"><h1>${t`Système PAO`}</h1><p class="soft">${t`Chaque carte a une personne, une action et un objet. Trois cartes forment une seule image : la personne de la 1<sup>re</sup>, l’action de la 2<sup>e</sup>, l’objet de la 3<sup>e</sup>.`}</p></div>
      ${tabsHTML([['config', t`Configurer`], ['drill', t`S’entraîner`], ['deck', t`Mémoriser un paquet`]], this.tab)}<div id="view"></div>`;
    $$('[data-tab]').forEach(b => b.onclick = () => {
      this.tab = b.dataset.tab; this.study = this.recall = this.drill = null; this.entry = false; this.render();
    });
    this.views[this.tab]();
  },

  /* Configuration */
  config() {
    const count = s => RANKS.filter(r => this.complete(s + r)).length;
    const suits = () => Object.entries(SUITS).map(([k, [sym, name]]) => [k, `${sym} ${t(name)} ${count(k)}/13`]);
    $('#view').innerHTML = `<div class="setup"><fieldset><legend>${t`Couleur`}</legend>${radios('suit', suits(), this.suit)}</fieldset>
      <div><div class="pao-row pao-head"><span>${t`Carte`}</span><span>${t`Personne`}</span><span>${t`Action`}</span><span>${t`Objet`}</span></div>
      ${RANKS.map(r => { const id = this.suit + r; return `<div class="pao-row">${cardHTML(id)}${Object.entries(PARTS).map(([k, label]) =>
        `<input class="field" data-id="${id}" data-part="${k}" value="${esc(Store.data.pao[id]?.[k] || '')}" placeholder="${t(label)}" aria-label="${t(label)}, ${cardName(id)}" autocomplete="off">`).join('')}</div>`; }).join('')}</div>
      <p class="soft">${Compte.user ? t`Enregistré automatiquement dans votre compte.` : t`Enregistré automatiquement dans ce navigateur.`}</p></div>`;
    $$('[name=suit]').forEach(r => r.onchange = () => { this.suit = r.value; this.config(); $('[name=suit]:checked').focus(); });
    $$('[data-part]').forEach(input => input.oninput = () => {
      const e = Store.data.pao[input.dataset.id] ??= { p: '', a: '', o: '' };
      e[input.dataset.part] = input.value;
      Store.save();
      suits().forEach(([k, label]) => { $(`[name=suit][value=${k}] + span`).textContent = label; });
    });
  },

  /* Cartes éclair */
  drillNext() {
    const ready = CARD_IDS.filter(id => this.complete(id));
    const d = this.drill ??= { dir: 'card', queue: [], seen: 0, known: 0 };
    if (!d.queue.length) {
      d.queue = shuffle(ready);
      if (d.queue.length > 1 && d.queue[0] === d.id) d.queue.push(d.queue.shift());
    }
    d.id = d.queue.shift();
    d.part = shuffle(Object.keys(PARTS))[0];
    d.open = false;
  },
  drill_view() {
    const d = this.drill, id = d.id;
    const all = `<div class="trio">${Object.entries(PARTS).map(([k, l]) => `<div><span class="soft">${t(l)}</span><strong>${esc(this.get(id, k))}</strong></div>`).join('')}</div>`;
    $('#view').innerHTML = `<div class="setup"><fieldset><legend>${t`Sens`}</legend>${radios('dir', [['card', t`Carte → PAO`], ['image', t`Image → carte`]], d.dir)}</fieldset>
      <div class="stage">${d.dir === 'card' || d.open ? cardHTML(id, 'large') : ''}
      ${d.dir === 'image' && !d.open ? `<div><p class="soft">${t(PARTS[d.part])}</p><p class="big">${esc(this.get(id, d.part))}</p></div>` : ''}
      ${d.open ? all : ''}
      <div class="row">${d.open ? `<button class="btn" data-know="0">${t`À revoir`}</button><button class="btn primary" data-know="1">${t`Je savais`}</button>` : `<button class="btn primary" id="show">${t`Voir la réponse`}</button>`}</div>
      <p class="soft num">${t`${d.known} su${d.known > 1 ? 's' : ''} sur ${d.seen}`}</p></div></div>`;
    $$('[name=dir]').forEach(r => r.onchange = () => { d.dir = r.value; this.drillNext(); this.drill_view(); });
    if (!d.open) $('#show').onclick = () => { d.open = true; this.drill_view(); $('[data-know="1"]').focus(); };
    $$('[data-know]').forEach(b => b.onclick = () => {
      d.seen++;
      if (b.dataset.know === '1') d.known++; else d.queue.splice(Math.min(3, d.queue.length), 0, d.id);
      this.drillNext(); this.drill_view(); $('#show').focus();
    });
  },

  /* Paquet */
  deck() {
    const deck = Store.data.deck;
    if (this.entry) return this.deckEntry();
    if (this.study) return this.deckStudy();
    if (this.recall) return this.deckRecall();
    const full = deck.length === 52;
    $('#view').innerHTML = `<div class="setup"><div class="row"><button class="btn ${full ? '' : 'primary'}" id="mix">${t`Mélanger un paquet`}</button><button class="btn" id="enter">${t`Saisir l’ordre de mon paquet`}</button></div>
      ${full ? `<div class="strip">${deck.map((id, i) => `<figure>${cardHTML(id)}<figcaption class="num">${i + 1}</figcaption></figure>`).join('')}</div>
      <div class="row"><button class="btn primary" id="study">${t`Mémoriser 3 par 3`}</button><button class="btn" id="recall">${t`Réciter l’ordre`}</button></div>`
      : `<p>${deck.length ? t`Votre saisie s’est arrêtée à ${deck.length} cartes sur 52. Reprenez-la ou mélangez un paquet.` : t`Mélangez un paquet virtuel, ou saisissez l’ordre du vrai paquet que vous avez en main.`}</p>`}</div>`;
    $('#mix').onclick = () => { Store.data.deck = shuffle(CARD_IDS); Store.save(); this.deck(); };
    $('#enter').onclick = () => { if (full) Store.data.deck = []; this.entry = true; this.deck(); };
    if (full) {
      $('#study').onclick = () => { this.study = { i: 0, t0: Date.now() }; this.deck(); };
      $('#recall').onclick = () => { this.recall = { given: [], t0: Date.now() }; this.deck(); };
    }
  },
  deckEntry() {
    const deck = Store.data.deck;
    $('#view').innerHTML = `<div class="setup"><div class="row between"><h2 class="num">${t`Touchez la carte n° ${deck.length + 1}`}</h2><div class="row"><button class="btn" id="undo" ${deck.length ? '' : 'disabled'}>${t`Annuler la dernière`}</button><button class="btn" id="stop">${t`Fermer`}</button></div></div>
      ${pickerHTML(deck)}<div class="strip">${deck.map(id => cardHTML(id)).join('')}</div></div>`;
    $$('[data-card]').forEach(b => b.onclick = () => {
      deck.push(b.dataset.card); Store.save();
      if (deck.length === 52) { this.entry = false; toast(t`Paquet enregistré.`); }
      this.deck();
    });
    $('#undo').onclick = () => { deck.pop(); Store.save(); this.deck(); };
    $('#stop').onclick = () => { this.entry = false; this.deck(); };
  },
  deckStudy() {
    const s = this.study, ids = Store.data.deck.slice(s.i, s.i + 3), last = s.i + 3 >= 52;
    $('#view').innerHTML = `<div class="setup"><div class="row between"><span class="num">${ids.length > 1 ? t`Cartes ${s.i + 1} à ${s.i + ids.length} sur 52` : t`Carte ${s.i + 1} sur 52`}</span><button class="link" id="stop">${t`Arrêter`}</button></div>
      <div class="progress"><i style="width:${(s.i + ids.length) / 52 * 100}%"></i></div>
      <div class="stage"><div class="trio">${ids.map((id, n) => { const k = 'pao'[n]; return `<div>${cardHTML(id, 'large')}<span class="soft">${t(PARTS[k])}</span><strong>${esc(this.get(id, k)) || `<span class="soft">${t`non renseigné`}</span>`}</strong></div>`; }).join('')}</div>
      <div class="row"><button class="btn" id="prev" ${s.i ? '' : 'disabled'}>${t`Précédent`}</button><button class="btn primary" id="next">${last ? t`Réciter l’ordre` : t`Suivant`}</button></div></div></div>`;
    $('#stop').onclick = () => { this.study = null; this.deck(); };
    $('#prev').onclick = () => { s.i -= 3; this.deck(); };
    $('#next').onclick = () => {
      if (last) { this.recall = { given: [], t0: Date.now(), studied: Date.now() - s.t0 }; this.study = null; } else s.i += 3;
      this.deck();
      $('#next')?.focus();
    };
  },
  deckRecall() {
    const r = this.recall, deck = Store.data.deck;
    if (r.over || r.given.length === 52) {
      r.time ??= Date.now() - r.t0;
      const good = r.given.filter((id, i) => id === deck[i]).length;
      $('#view').innerHTML = `<div class="setup"><div class="head"><h2 class="big num">${t`${good} sur ${52}`}</h2><p>${t`Récitation : ${clock(r.time)}.`}${r.studied ? ` ${t`Mémorisation : ${clock(r.studied)}.`}` : ''}</p></div>
        <p>${t`Voici le bon ordre. Les cartes entourées de rouge ont été ratées.`}</p>
        <div class="strip">${deck.map((id, i) => `<figure class="${r.given[i] === id ? '' : 'bad'}">${cardHTML(id)}<figcaption class="num">${i + 1}</figcaption></figure>`).join('')}</div>
        <div class="row"><button class="btn primary" id="again">${t`Réciter encore`}</button><button class="btn" id="stop">${t`Retour au paquet`}</button></div></div>`;
      $('#again').onclick = () => { this.recall = { given: [], t0: Date.now() }; this.deck(); };
    } else {
      $('#view').innerHTML = `<div class="setup"><div class="row between"><h2 class="num">${t`Quelle est la carte n° ${r.given.length + 1} ?`}</h2><div class="row"><button class="btn" id="undo" ${r.given.length ? '' : 'disabled'}>${t`Annuler la dernière`}</button><button class="btn" id="finish">${t`Terminer`}</button><button class="link" id="stop">${t`Quitter`}</button></div></div>
        ${pickerHTML(r.given)}<div class="strip">${r.given.map(id => cardHTML(id)).join('')}</div></div>`;
      $$('[data-card]').forEach(b => b.onclick = () => { r.given.push(b.dataset.card); this.deck(); });
      $('#undo').onclick = () => { r.given.pop(); this.deck(); };
      $('#finish').onclick = () => { r.over = true; this.deck(); };
    }
    $('#stop').onclick = () => { this.recall = null; this.deck(); };
  },
};
// Contenu de chaque onglet.
Pao.views = {
  config: () => Pao.config(),
  deck: () => Pao.deck(),
  drill: () => {
    if (!CARD_IDS.some(id => Pao.complete(id))) {
      $('#view').innerHTML = `<p>${t`Remplissez la personne, l’action et l’objet d’au moins une carte dans « Configurer » pour commencer.`}</p>`;
      return;
    }
    Pao.drillNext(); Pao.drill_view();
  },
};

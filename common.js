const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const app = $('#app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const clock = ms => {
  const s = Math.round(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

function toast(text) {
  $('#toast').textContent = text;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => { $('#toast').textContent = ''; }, 3500);
}

function download(data, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

const isObject = v => v !== null && typeof v === 'object' && !Array.isArray(v);

/* Sauvegarde locale */
const Store = {
  key: 'atlas-memoire',
  data: { weak: {}, pao: {}, deck: [], piNotes: {}, piBest: 0, piSize: 5 },
  // Ne garde que les champs connus et bien formés (le fichier importé peut être quelconque).
  clean(raw) {
    const out = { weak: {}, pao: {}, deck: [], piNotes: {}, piBest: 0, piSize: 5 };
    if (!isObject(raw)) return out;
    if (isObject(raw.weak)) for (const [k, v] of Object.entries(raw.weak)) if (v === 1 || v === 2) out.weak[k] = v;
    if (isObject(raw.pao)) for (const id of CARD_IDS) {
      const e = raw.pao[id];
      if (isObject(e)) out.pao[id] = Object.fromEntries(['p', 'a', 'o'].map(k => [k, typeof e[k] === 'string' ? e[k] : '']));
    }
    if (Array.isArray(raw.deck)) out.deck = [...new Set(raw.deck.filter(id => CARD_IDS.includes(id)))];
    if (isObject(raw.piNotes)) for (const [k, v] of Object.entries(raw.piNotes)) if (typeof v === 'string') out.piNotes[k] = v;
    if (Number.isInteger(raw.piBest) && raw.piBest >= 0 && raw.piBest <= 100) out.piBest = raw.piBest;
    if ([2, 4, 5, 10].includes(raw.piSize)) out.piSize = raw.piSize;
    return out;
  },
  load() {
    try { this.data = this.clean(JSON.parse(localStorage.getItem(this.key))); } catch { /* stockage absent ou illisible */ }
  },
  // Une réponse ratée reste dans « Mes erreurs » jusqu'à deux bonnes réponses.
  mark(key, ok) {
    const weak = this.data.weak;
    if (!ok) weak[key] = 2; else if (weak[key] > 1) weak[key]--; else delete weak[key];
    this.save();
  },
  save() { this.write(); this.onsave?.(); },
  write() {
    try { localStorage.setItem(this.key, JSON.stringify(this.data)); }
    catch { toast(t`Enregistrement impossible dans ce navigateur.`); }
  },
};

/* Cartes à jouer */
const SUITS = { S: ['♠', 'Pique'], H: ['♥', 'Cœur'], D: ['♦', 'Carreau'], C: ['♣', 'Trèfle'] };
const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'V', 'D', 'R'];
const RANK_NAMES = { A: 'As', V: 'Valet', D: 'Dame', R: 'Roi' };
const CARD_IDS = Object.keys(SUITS).flatMap(s => RANKS.map(r => s + r));
const cardName = id => t`${t(RANK_NAMES[id.slice(1)] || id.slice(1))} de ${t(SUITS[id[0]][1]).toLowerCase()}`;
// Les cartes sont enregistrées avec V, D et R, affichés J, Q et K en anglais.
const cardRank = id => t(id.slice(1));
const cardClass = id => 'card' + ('HD'.includes(id[0]) ? ' red' : '');
const cardHTML = (id, extra = '') =>
  `<span class="${cardClass(id)} ${extra}" role="img" aria-label="${cardName(id)}"><span>${cardRank(id)}</span><span>${SUITS[id[0]][0]}</span></span>`;
const pickerHTML = used => `<div class="picker">${CARD_IDS.map(id =>
  `<button class="${cardClass(id)}" data-card="${id}" aria-label="${cardName(id)}" ${used.includes(id) ? 'disabled' : ''}><span>${cardRank(id)}</span><span>${SUITS[id[0]][0]}</span></button>`).join('')}</div>`;

const radios = (name, options, value) => `<div class="opts">${options.map(([v, label, off]) =>
  `<label class="opt"><input type="radio" name="${name}" value="${esc(v)}" ${String(v) === String(value) ? 'checked' : ''} ${off ? 'disabled' : ''}><span>${esc(label)}</span></label>`).join('')}</div>`;
const tabsHTML = (tabs, current) => `<div class="tabs">${tabs.map(([id, label]) =>
  `<button data-tab="${id}" aria-pressed="${id === current}">${label}</button>`).join('')}</div>`;

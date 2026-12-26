/* Langue du site : « fr » ou « en ». Sans choix enregistré, celle du navigateur (français, sinon anglais).
   Changer de langue recharge la page : LANG ne varie donc jamais en cours de route. */
const LANG_KEY = 'atlas-memoire-langue';
const LANG = (() => {
  let saved = null;
  try { saved = localStorage.getItem(LANG_KEY); } catch { /* stockage absent */ }
  if (saved === 'fr' || saved === 'en') return saved;
  return (navigator.languages || [navigator.language]).some(l => /^fr\b/i.test(l)) ? 'fr' : 'en';
})();

/* Traductions anglaises : texte français → texte anglais, remplies par en.js. */
const EN = {};

/* t`Question ${a} / ${b}` cherche « Question {0} / {1} » ; t(texte) cherche le texte tel quel.
   Un texte sans traduction reste en français. */
function t(text, ...values) {
  const key = typeof text === 'string' ? text : text.reduce((out, part, i) => `${out}{${i - 1}}${part}`);
  const found = LANG === 'en' && Object.hasOwn(EN, key) ? EN[key] : key;
  return values.length ? found.replace(/\{(\d+)\}/g, (_, i) => values[i]) : found;
}

/* Traduit les textes fixes de index.html. */
function translatePage() {
  document.documentElement.lang = LANG;
  if (LANG === 'fr') return;
  document.title = t(document.title);
  const about = document.querySelector('meta[name=description]');
  about.content = t(about.content);
  const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (texts.nextNode()) {
    const node = texts.currentNode, text = node.data.trim();
    if (text && !node.parentElement.closest('script, style, noscript')) node.data = node.data.replace(text, () => t(text));
  }
  document.querySelectorAll('[aria-label], [title]').forEach(el => {
    for (const name of ['aria-label', 'title']) if (el.hasAttribute(name)) el.setAttribute(name, t(el.getAttribute(name)));
  });
}

function setLang(lang) {
  try { localStorage.setItem(LANG_KEY, lang); } catch { toast(t`Enregistrement impossible dans ce navigateur.`); return; }
  location.reload();
}

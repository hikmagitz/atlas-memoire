const PAGES = { geo: Geo, langues: Langues, maths: Maths, pao: Pao, pi: Pi, ...(Compte.enabled && { compte: Compte }) };
const page = () => PAGES[location.hash.slice(1)] || Geo;

function route() {
  const current = page();
  $$('.top nav a, #account').forEach(a => {
    if (PAGES[a.hash.slice(1)] === current) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  current.render();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
document.addEventListener('keydown', e => { if (!e.ctrlKey && !e.metaKey && !e.altKey) page().key?.(e); });

$('#export').onclick = () => download(Store.data, 'atlas-memoire.json');
$('#import').onclick = () => $('#import-file').click();
$('#import-file').onchange = async e => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  try {
    const raw = JSON.parse(await file.text());
    if (!isObject(raw) || !isObject(raw.pao)) throw new Error('format');
    if (!confirm(`Remplacer vos données actuelles${Compte.user ? ', y compris dans votre compte,' : ''} par celles de ce fichier ?`)) return;
    Store.data = Store.clean(raw);
    Store.save();
    Geo.quiz = Langues.quiz = Maths.quiz = Pao.drill = Pao.study = Pao.recall = Pi.run = null;
    Pao.entry = false;
    route();
    toast('Données restaurées.');
  } catch { toast('Ce fichier n’est pas une sauvegarde Atlas & Mémoire.'); }
};

Store.load();
Sync.loadMeta();
route();
Compte.init();

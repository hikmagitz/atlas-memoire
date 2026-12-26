const PAGES = { geo: Geo, langues: Langues, pao: Pao, pi: Pi };
const page = () => PAGES[location.hash.slice(1)] || Geo;

function route() {
  const current = page();
  $$('.top nav a').forEach(a => {
    if (PAGES[a.hash.slice(1)] === current) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  current.render();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
document.addEventListener('keydown', e => { if (!e.ctrlKey && !e.metaKey && !e.altKey) page().key?.(e); });

$('#export').onclick = () => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(Store.data, null, 2)], { type: 'application/json' }));
  a.download = 'atlas-memoire.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
$('#import').onclick = () => $('#import-file').click();
$('#import-file').onchange = async e => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  try {
    const raw = JSON.parse(await file.text());
    if (!isObject(raw) || !isObject(raw.pao)) throw new Error('format');
    if (!confirm('Remplacer vos données actuelles par celles de ce fichier ?')) return;
    Store.data = Store.clean(raw);
    Store.save();
    Geo.quiz = Langues.quiz = Pao.drill = Pao.study = Pao.recall = Pi.run = null;
    Pao.entry = false;
    route();
    toast('Données restaurées.');
  } catch { toast('Ce fichier n’est pas une sauvegarde Atlas & Mémoire.'); }
};

Store.load();
route();

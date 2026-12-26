/* Mode clair ou sombre. Chargé dans <head>, avant l'affichage, pour éviter un flash de la mauvaise couleur.
   Sans choix enregistré, le site suit le réglage de l'appareil. */
const Theme = {
  key: 'atlas-memoire-theme', // propre à l'appareil : ni sauvegardé dans le fichier, ni envoyé au compte
  system: matchMedia('(prefers-color-scheme: dark)'),
  choice: null,

  get current() { return this.choice || (this.system.matches ? 'dark' : 'light'); },
  read() {
    let v = null;
    try { v = localStorage.getItem(this.key); } catch { /* stockage absent */ }
    this.choice = v === 'light' || v === 'dark' ? v : null;
  },
  apply() {
    const root = document.documentElement;
    root.dataset.theme = this.current;
    // Couleur de la barre du navigateur sur téléphone, prise dans style.css.
    document.querySelector('meta[name=theme-color]').content = getComputedStyle(root).getPropertyValue('--panel').trim();
  },
  toggle() {
    const next = this.current === 'dark' ? 'light' : 'dark';
    // Revenir au réglage de l'appareil efface le choix : le site le suit de nouveau.
    this.choice = next === (this.system.matches ? 'dark' : 'light') ? null : next;
    try { if (this.choice) localStorage.setItem(this.key, next); else localStorage.removeItem(this.key); } catch { /* stockage absent */ }
    this.apply();
  },
  init() {
    this.read();
    this.apply();
    this.system.addEventListener('change', () => this.apply());
    window.addEventListener('storage', e => { if (e.key === this.key || e.key === null) { this.read(); this.apply(); } });
    document.addEventListener('DOMContentLoaded', () => { document.querySelector('#theme').onclick = () => this.toggle(); });
  },
};
Theme.init();

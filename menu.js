/* Menu latéral : toujours visible sur grand écran, coulissant sur petit écran */
const Menu = {
  wide: matchMedia('(min-width: 960px)'), // même seuil que dans style.css
  isOpen: () => document.body.classList.contains('menu-open'),
  toggle(open) {
    if (open === this.isOpen()) return;
    document.body.classList.toggle('menu-open', open);
    $('#menu').setAttribute('aria-expanded', open);
    // Le reste de la page est hors d'atteinte tant que le menu la recouvre.
    app.inert = $('.bar').inert = open;
    $(open ? '#menu-close' : '#menu').focus({ preventScroll: true });
  },
  // Signale la page affichée dans le menu et dans la barre du haut.
  show(isCurrent) {
    $$('.side nav a, #account').forEach(a => {
      if (isCurrent(a.hash.slice(1))) { a.setAttribute('aria-current', 'page'); $('#where').textContent = a.textContent; }
      else a.removeAttribute('aria-current');
    });
  },
  init() {
    $('#menu').onclick = () => this.toggle(true);
    $('#menu-close').onclick = $('#shade').onclick = () => this.toggle(false);
    $('#side').addEventListener('click', e => { if (e.target.closest('a, #export, #import')) this.toggle(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') this.toggle(false); });
    this.wide.addEventListener('change', () => this.toggle(false));
  },
};

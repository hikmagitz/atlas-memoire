const Maths = {
  tab: 'quiz',
  cfg: { theme: 'all', answer: 'qcm', count: '10', weak: false },
  quiz: null,

  tex: s => katex.renderToString(`\\displaystyle ${s}`, { throwOnError: false }),
  // Une formule complète peut passer à la ligne après le signe égal sur un écran étroit.
  formula(f) { return `<span class="tex">${this.tex(f.left)}</span> <span class="tex">${this.tex(`{}=${f.right}`)}</span>`; },
  weakKey: f => `maths:${f.id}`,
  pool() { return FORMULAS.filter(f => this.cfg.theme === 'all' || f.theme === this.cfg.theme); },
  themeField() {
    return `<fieldset><legend>${t`Thème`}</legend>${radios('theme', [['all', t`Tout`], ...Object.entries(FORMULA_THEMES)], this.cfg.theme)}</fieldset>`;
  },

  render() {
    if (this.quiz) return this.renderQuiz();
    app.innerHTML = `<div class="head"><h1>${t`Mathématiques`}</h1><p class="soft">${t`${FORMULAS.length} formules à connaître : dérivées, intégrales et trigonométrie.`}</p></div>
      ${tabsHTML([['quiz', t`Quiz`], ['list', t`Formules à apprendre`]], this.tab)}<div id="view"></div>`;
    $$('[data-tab]').forEach(b => b.onclick = () => { this.tab = b.dataset.tab; this.render(); });
    this.tab === 'quiz' ? this.renderSetup() : this.renderList();
  },

  renderSetup() {
    const c = this.cfg, all = this.pool();
    const weak = all.filter(f => Store.data.weak[this.weakKey(f)]);
    if (!weak.length) c.weak = false;
    const pool = c.weak ? weak : all;
    $('#view').innerHTML = `<form class="setup">
      ${this.themeField()}
      <fieldset><legend>${t`Réponse`}</legend>${radios('answer', [['qcm', t`Choix multiple`], ['self', t`De tête`]], c.answer)}</fieldset>
      <fieldset><legend>${t`Questions`}</legend>${radios('count', [['10', '10'], ['20', '20'], ['all', t`Toutes (${pool.length})`]], c.count)}</fieldset>
      <fieldset><legend>${t`Sélection`}</legend>${radios('weak', [['false', t`Tout mélanger`], ['true', t`Mes erreurs (${weak.length})`, !weak.length]], c.weak)}</fieldset>
      <div><button class="btn primary">${t`Commencer le quiz`}</button></div></form>`;
    const form = $('form');
    form.onchange = e => {
      const { name, value } = e.target;
      c[name] = name === 'weak' ? value === 'true' : value;
      this.renderSetup();
      $(`input[name="${name}"]:checked`).focus();
    };
    form.onsubmit = e => {
      e.preventDefault();
      this.start(shuffle(pool).slice(0, c.count === 'all' ? undefined : Number(c.count)));
    };
  },

  renderList() {
    const groups = new Map();
    for (const f of this.pool()) groups.set(f.group, [...(groups.get(f.group) || []), f]);
    $('#view').innerHTML = `<div class="setup">${this.themeField()}
      ${[...groups].map(([name, list]) => `<section class="formulas"><h2>${t`${FORMULA_THEMES[list[0].theme]} : ${name[0].toLowerCase() + name.slice(1)}`}</h2>
        <ul>${list.map(f => `<li>${this.formula(f)}${f.note ? `<span class="soft note">${esc(f.note)}</span>` : ''}</li>`).join('')}</ul></section>`).join('')}</div>`;
    $$('[name=theme]').forEach(r => r.onchange = () => { this.cfg.theme = r.value; this.renderList(); $('[name=theme]:checked').focus(); });
  },

  start(items) { this.quiz = { items, i: 0, right: 0, missed: [], done: false }; this.renderQuiz(); },
  stop() { this.quiz = null; this.render(); },

  renderQuiz() {
    const q = this.quiz;
    if (q.i >= q.items.length) return this.renderResult();
    q.done = false;
    const f = q.items[q.i], self = this.cfg.answer === 'self';
    const choices = self ? [] : shuffle([f.right, ...f.wrong]);
    app.innerHTML = `<div class="quiz">
      <div class="row between"><span class="num">${t`Question ${q.i + 1} / ${q.items.length} · ${q.right} juste${q.right > 1 ? 's' : ''}`}</span><button class="link" id="quit">${t`Quitter le quiz`}</button></div>
      <div class="progress"><i style="width:${q.i / q.items.length * 100}%"></i></div>
      <div class="ask"><p class="soft">${t`Complétez la formule`}</p>
        <h1 class="big-tex">${this.tex(`${f.left}=\\;?`)}</h1>${f.note ? `<p class="soft">${esc(f.note)}</p>` : ''}</div>
      ${self ? `<div class="row reveal"><button class="btn primary" id="show">${t`Voir la réponse`}</button></div>`
        : `<div class="choices maths">${choices.map((s, i) => `<button class="choice" data-i="${i}"><kbd>${i + 1}</kbd><span class="tex">${this.tex(s)}</span></button>`).join('')}</div>`}
      <div id="fb" aria-live="polite"></div></div>`;
    $('#quit').onclick = () => this.stop();
    $$('.choice').forEach(b => b.onclick = () => {
      if (q.done) return;
      $$('.choice').forEach(o => {
        o.disabled = true;
        if (choices[o.dataset.i] === f.right) o.classList.add('ok'); else if (o === b) o.classList.add('ko');
      });
      this.answer(f, choices[b.dataset.i] === f.right);
    });
    if (!self) return;
    $('#show').onclick = () => {
      $('.reveal').innerHTML = `<div class="tex">${this.formula(f)}</div>
        <div class="row"><button class="btn" data-ok="">${t`Je ne savais pas`}</button><button class="btn" data-ok="1">${t`Je savais`}</button></div>`;
      $$('[data-ok]').forEach(b => b.onclick = () => { this.score(f, !!b.dataset.ok); this.next(); });
      $('[data-ok]').focus({ preventScroll: true });
    };
    $('#show').focus({ preventScroll: true });
  },

  score(f, ok) {
    const q = this.quiz;
    q.done = true;
    if (ok) q.right++; else q.missed.push(f);
    Store.mark(this.weakKey(f), ok);
  },
  next() { this.quiz.i++; this.renderQuiz(); window.scrollTo(0, 0); },

  answer(f, ok) {
    const q = this.quiz;
    this.score(f, ok);
    $('#fb').innerHTML = `<div class="feedback ${ok ? 'ok' : 'ko'}"><div class="tex"><strong>${ok ? t`Juste` : t`Raté`}</strong>${this.formula(f)}</div>
      <button class="btn primary" id="next">${q.i + 1 === q.items.length ? t`Voir le résultat` : t`Question suivante`}</button></div>`;
    $('#next').onclick = () => this.next();
    $('#next').focus({ preventScroll: true });
    $('#fb').scrollIntoView({ block: 'nearest' });
  },

  renderResult() {
    const q = this.quiz;
    app.innerHTML = `<div class="head"><h1>${t`${q.right} sur ${q.items.length}`}</h1>
      <p>${q.missed.length ? t`À revoir. Ces formules restent dans « Mes erreurs » jusqu’à deux bonnes réponses.` : t`Sans faute.`}</p></div>
      ${q.missed.length ? `<div class="formulas"><ul>${q.missed.map(f => `<li>${this.formula(f)}</li>`).join('')}</ul></div>` : ''}
      <div class="row">${q.missed.length ? `<button class="btn primary" id="retry">${t`Refaire mes erreurs`}</button>` : ''}<button class="btn" id="back">${t`Nouveau quiz`}</button></div>`;
    if (q.missed.length) $('#retry').onclick = () => this.start(shuffle(q.missed));
    $('#back').onclick = () => this.stop();
  },

  key(e) {
    if (!this.quiz || this.quiz.done) return;
    $$('.choice')[Number(e.key) - 1]?.click();
  },
};

const Langues = {
  tab: 'quiz',
  cfg: { lang: Object.keys(LANGUAGES)[0], dir: 'to', answer: 'qcm', count: '10', weak: false },
  quiz: null,

  lang() { return LANGUAGES[this.cfg.lang]; },
  weakKey(w) { return `${this.cfg.lang}:${this.cfg.dir}:${w.fr}`; },
  langOptions: () => Object.entries(LANGUAGES).map(([k, l]) => [k, l.label]),
  // Mot dans la langue apprise, balisé pour les lecteurs d'écran et les écritures de droite à gauche.
  foreign(text) { return `<span lang="${this.cfg.lang}" dir="auto">${esc(text)}</span>`; },
  // Deux mots se confondent s'ils partagent une traduction (le, la, les → the).
  overlap: (a, b) => a.all.some(t => b.all.includes(t)),

  render() {
    if (this.quiz) return this.renderQuiz();
    app.innerHTML = `<div class="head"><h1>Apprendre une langue</h1><p class="soft">Les ${this.lang().words.length} mots du quotidien à connaître en premier.</p></div>
      ${tabsHTML([['quiz', 'Quiz'], ['list', 'Liste à apprendre']], this.tab)}<div id="view"></div>`;
    $$('[data-tab]').forEach(b => b.onclick = () => { this.tab = b.dataset.tab; this.render(); });
    this.tab === 'quiz' ? this.renderSetup() : this.renderList();
  },

  renderSetup() {
    const c = this.cfg, { label, words } = this.lang();
    const weak = words.filter(w => Store.data.weak[this.weakKey(w)]);
    if (!weak.length) c.weak = false;
    const pool = c.weak ? weak : words;
    $('#view').innerHTML = `<form class="setup">
      <fieldset><legend>Langue</legend>${radios('lang', this.langOptions(), c.lang)}</fieldset>
      <fieldset><legend>Sens</legend>${radios('dir', [['to', `Français → ${label.toLowerCase()}`], ['from', `${label} → français`]], c.dir)}</fieldset>
      <fieldset><legend>Réponse</legend>${radios('answer', [['qcm', 'Choix multiple'], ['type', 'À écrire']], c.answer)}</fieldset>
      <fieldset><legend>Questions</legend>${radios('count', [['10', '10'], ['20', '20'], ['all', `Toutes (${pool.length})`]], c.count)}</fieldset>
      <fieldset><legend>Sélection</legend>${radios('weak', [['false', 'Tout mélanger'], ['true', `Mes erreurs (${weak.length})`, !weak.length]], c.weak)}</fieldset>
      <div><button class="btn primary">Commencer le quiz</button></div></form>`;
    const form = $('form');
    form.onchange = e => {
      const { name, value } = e.target;
      c[name] = name === 'weak' ? value === 'true' : value;
      this.renderSetup();
      $(`input[name="${name}"]:checked`)?.focus();
    };
    form.onsubmit = e => {
      e.preventDefault();
      this.start(shuffle(pool).slice(0, c.count === 'all' ? undefined : Number(c.count)));
    };
  },

  renderList() {
    const { label, words } = this.lang();
    $('#view').innerHTML = `<div class="setup"><fieldset><legend>Langue</legend>${radios('lang', this.langOptions(), this.cfg.lang)}</fieldset>
      <label><strong>Rechercher</strong><input class="field" type="search" id="q" autocomplete="off"></label>
      <div class="scroll"><table><thead><tr><th>Français</th><th>${label}</th><th>Aussi accepté</th></tr></thead><tbody></tbody></table></div></div>`;
    const rows = () => {
      const q = Match.norm($('#q').value);
      $('tbody').innerHTML = words.filter(w => [...w.frAll, ...w.all].some(s => Match.norm(s).includes(q))).map(w => `<tr>
        <td><strong>${esc(w.fr)}</strong>${w.hint ? `<br><span class="soft">${esc(w.hint)}</span>` : ''}</td>
        <td>${this.foreign(w.all[0])}</td><td class="soft">${this.foreign(w.all.slice(1).join(', '))}</td></tr>`).join('')
        || '<tr><td colspan="3">Aucun résultat.</td></tr>';
    };
    rows();
    $('#q').oninput = rows;
    $$('[name=lang]').forEach(r => r.onchange = () => { this.cfg.lang = r.value; this.render(); $('[name=lang]:checked').focus(); });
  },

  start(items) { this.quiz = { items, i: 0, right: 0, missed: [], done: false }; this.renderQuiz(); },
  stop() { this.quiz = null; this.render(); },

  renderQuiz() {
    const q = this.quiz, c = this.cfg, { label, words } = this.lang();
    if (q.i >= q.items.length) return this.renderResult();
    q.done = false;
    const w = q.items[q.i], to = c.dir === 'to', typed = c.answer === 'type';
    const show = x => to ? this.foreign(x.all[0]) : esc(x.fr);
    const choices = typed ? [] : shuffle([w, ...shuffle(words.filter(x => x !== w && !this.overlap(x, w))).slice(0, 3)]);
    app.innerHTML = `<div class="quiz">
      <div class="row between"><span class="num">Question ${q.i + 1} / ${q.items.length} · ${q.right} juste${q.right > 1 ? 's' : ''}</span><button class="link" id="quit">Quitter le quiz</button></div>
      <div class="progress"><i style="width:${q.i / q.items.length * 100}%"></i></div>
      <div class="ask"><p class="soft">Traduisez en ${to ? label.toLowerCase() : 'français'}</p>
        <h1 class="big">${to ? esc(w.fr) : this.foreign(w.all[0])}</h1>${to && w.hint ? `<p class="soft">${esc(w.hint)}</p>` : ''}</div>
      ${typed ? `<form class="typed"><input class="field" aria-label="Votre réponse" dir="auto" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn primary">Valider</button></form>`
        : `<div class="choices">${choices.map((x, i) => `<button class="choice" data-i="${i}"><kbd>${i + 1}</kbd>${show(x)}</button>`).join('')}</div>`}
      <div id="fb" aria-live="polite"></div></div>`;
    $('#quit').onclick = () => this.stop();
    $$('.choice').forEach(b => b.onclick = () => {
      if (q.done) return;
      $$('.choice').forEach(o => {
        o.disabled = true;
        if (choices[o.dataset.i] === w) o.classList.add('ok'); else if (o === b) o.classList.add('ko');
      });
      this.answer(w, choices[b.dataset.i] === w);
    });
    if (!typed) return;
    const input = $('.typed input');
    input.focus();
    $('.typed').onsubmit = e => {
      e.preventDefault();
      if (q.done || !input.value.trim()) return;
      // Vers le français, « the » peut se traduire par le, la ou les : on accepte chacun d'eux.
      const same = to ? [w] : words.filter(x => x.all.includes(w.all[0]));
      const answers = x => to ? x.all : x.frAll;
      input.disabled = true;
      this.answer(w, Match.ok(input.value, same.flatMap(answers), words.filter(x => !same.includes(x)).flatMap(answers)));
    };
  },

  answer(w, ok) {
    const q = this.quiz;
    q.done = true;
    if (ok) q.right++; else q.missed.push(w);
    Store.mark(this.weakKey(w), ok);
    const more = w.all.slice(1);
    $('#fb').innerHTML = `<div class="feedback ${ok ? 'ok' : 'ko'}"><div><strong>${ok ? 'Juste' : 'Raté'}</strong>
      ${esc(w.fr)} : ${this.foreign(w.all[0])}${more.length ? `<p class="soft">Aussi : ${this.foreign(more.join(', '))}</p>` : ''}</div>
      <button class="btn primary" id="next">${q.i + 1 === q.items.length ? 'Voir le résultat' : 'Question suivante'}</button></div>`;
    $('#next').onclick = () => { q.i++; this.renderQuiz(); window.scrollTo(0, 0); };
    $('#next').focus({ preventScroll: true });
    $('#fb').scrollIntoView({ block: 'nearest' });
  },

  renderResult() {
    const q = this.quiz;
    app.innerHTML = `<div class="head"><h1>${q.right} sur ${q.items.length}</h1>
      <p>${q.missed.length ? 'À revoir. Ces mots restent dans « Mes erreurs » jusqu’à deux bonnes réponses.' : 'Sans faute.'}</p></div>
      ${q.missed.length ? `<div class="scroll"><table><tbody>${q.missed.map(w => `<tr><td><strong>${esc(w.fr)}</strong></td><td>${this.foreign(w.all[0])}</td></tr>`).join('')}</tbody></table></div>` : ''}
      <div class="row">${q.missed.length ? '<button class="btn primary" id="retry">Refaire mes erreurs</button>' : ''}<button class="btn" id="back">Nouveau quiz</button></div>`;
    if (q.missed.length) $('#retry').onclick = () => this.start(shuffle(q.missed));
    $('#back').onclick = () => this.stop();
  },

  key(e) {
    if (!this.quiz || this.quiz.done || e.target.matches('input')) return;
    $$('.choice')[Number(e.key) - 1]?.click();
  },
};

const Langues = {
  tab: 'quiz',
  // from : langue connue ; lang : langue à apprendre ; dir : sens des questions.
  cfg: { from: LANG, lang: LANG === 'fr' ? 'en' : 'fr', dir: 'to', answer: 'qcm', count: '10', weak: false },
  quiz: null,

  // Langue de la question et langue de la réponse.
  pair() { const { from, lang, dir } = this.cfg; return dir === 'to' ? [from, lang] : [lang, from]; },
  words() { const { from, lang } = this.cfg; return WORDS.filter(w => w.in[from] && w.in[lang]); },
  name: code => LANG === 'en' ? LANGUAGES[code].label : LANGUAGES[code].label.toLowerCase(),
  // Les clés avec le français gardent leur forme d'origine pour conserver les erreurs déjà enregistrées.
  weakKey(w) {
    const [src, dst] = this.pair();
    return `${src === 'fr' ? `${dst}:to` : dst === 'fr' ? `${src}:from` : `${src}>${dst}`}:${w.id}`;
  },
  langOptions: () => Object.entries(LANGUAGES).map(([k, l]) => [k, l.label]),
  // Choisir la même langue des deux côtés les échange.
  setLang(name, value) {
    const c = this.cfg, other = name === 'lang' ? 'from' : 'lang';
    if (c[other] === value) c[other] = c[name];
    c[name] = value;
  },
  langFields() {
    return `<fieldset><legend>${t`Langue à apprendre`}</legend>${radios('lang', this.langOptions(), this.cfg.lang)}</fieldset>
      <fieldset><legend>${t`À partir de`}</legend>${radios('from', this.langOptions(), this.cfg.from)}</fieldset>`;
  },
  // Texte balisé pour les lecteurs d'écran et les écritures de droite à gauche.
  text: (code, text) => `<span lang="${code}" dir="auto">${esc(text)}</span>`,
  // Traduction principale, suivie de sa prononciation quand l'alphabet est différent.
  main(w, code) {
    const { all, read } = w.in[code];
    return `<span class="word">${this.text(code, all[0])}${read ? ` <span class="soft read">${esc(read)}</span>` : ''}</span>`;
  },
  // Réponses admises. La prononciation s'écrit avec ou sans ses signes : « ma‘a » ou « maa ».
  answers(w, code) {
    const { all, read } = w.in[code];
    return read ? [...all, read, read.replace(/[‘’-]/g, '')] : all;
  },
  // Deux mots se confondent s'ils partagent une traduction (le, la, les → the).
  overlap: (a, b, code) => a.in[code].all.some(t => b.in[code].all.includes(t)),

  render() {
    if (this.quiz) return this.renderQuiz();
    app.innerHTML = `<div class="head"><h1>${t`Apprendre une langue`}</h1><p class="soft">${t`Les ${this.words().length} mots du quotidien à connaître en premier.`}</p>${[this.cfg.lang, this.cfg.from].map(k => LANGUAGES[k].note).filter(Boolean).map(n => `<p class="soft">${esc(n)}</p>`).join('')}</div>
      ${tabsHTML([['quiz', t`Quiz`], ['list', t`Liste à apprendre`]], this.tab)}<div id="view"></div>`;
    $$('[data-tab]').forEach(b => b.onclick = () => { this.tab = b.dataset.tab; this.render(); });
    this.tab === 'quiz' ? this.renderSetup() : this.renderList();
  },

  renderSetup() {
    const c = this.cfg, words = this.words();
    const weak = words.filter(w => Store.data.weak[this.weakKey(w)]);
    if (!weak.length) c.weak = false;
    const pool = c.weak ? weak : words;
    $('#view').innerHTML = `<form class="setup">
      ${this.langFields()}
      <fieldset><legend>${t`Sens`}</legend>${radios('dir', [['to', `${LANGUAGES[c.from].label} → ${this.name(c.lang)}`], ['from', `${LANGUAGES[c.lang].label} → ${this.name(c.from)}`]], c.dir)}</fieldset>
      <fieldset><legend>${t`Réponse`}</legend>${radios('answer', [['qcm', t`Choix multiple`], ['type', t`À écrire`]], c.answer)}</fieldset>
      <fieldset><legend>${t`Questions`}</legend>${radios('count', [['10', '10'], ['20', '20'], ['all', t`Toutes (${pool.length})`]], c.count)}</fieldset>
      <fieldset><legend>${t`Sélection`}</legend>${radios('weak', [['false', t`Tout mélanger`], ['true', t`Mes erreurs (${weak.length})`, !weak.length]], c.weak)}</fieldset>
      <div><button class="btn primary">${t`Commencer le quiz`}</button></div></form>`;
    const form = $('form');
    form.onchange = e => {
      const { name, value } = e.target;
      if (name === 'lang' || name === 'from') this.setLang(name, value);
      else c[name] = name === 'weak' ? value === 'true' : value;
      this.render();
      $(`input[name="${name}"]:checked`)?.focus();
    };
    form.onsubmit = e => {
      e.preventDefault();
      this.start(shuffle(pool).slice(0, c.count === 'all' ? undefined : Number(c.count)));
    };
  },

  renderList() {
    const { from, lang } = this.cfg, words = this.words();
    $('#view').innerHTML = `<div class="setup">${this.langFields()}
      <label><strong>${t`Rechercher`}</strong><input class="field" type="search" id="q" autocomplete="off"></label>
      <div class="scroll"><table><thead><tr><th>${LANGUAGES[from].label}</th><th>${LANGUAGES[lang].label}</th><th>${t`Aussi accepté`}</th></tr></thead><tbody></tbody></table></div></div>`;
    const rows = () => {
      const q = Match.norm($('#q').value);
      const cell = (w, code) => this.main(w, code) + (code === 'fr' && w.hint ? `<br><span class="soft read">${esc(w.hint)}</span>` : '');
      $('tbody').innerHTML = words.filter(w => [...this.answers(w, from), ...this.answers(w, lang)].some(s => Match.norm(s).includes(q))).map(w => `<tr>
        <td><strong>${cell(w, from)}</strong></td><td>${cell(w, lang)}</td>
        <td class="soft">${this.text(lang, w.in[lang].all.slice(1).join(', '))}</td></tr>`).join('')
        || `<tr><td colspan="3">${t`Aucun résultat.`}</td></tr>`;
    };
    rows();
    $('#q').oninput = rows;
    $$('#view input[type=radio]').forEach(r => r.onchange = () => { this.setLang(r.name, r.value); this.render(); $(`[name=${r.name}]:checked`).focus(); });
  },

  start(items) { this.quiz = { items, i: 0, right: 0, missed: [], done: false }; this.renderQuiz(); },
  stop() { this.quiz = null; this.render(); },

  renderQuiz() {
    const q = this.quiz, words = this.words(), [src, dst] = this.pair();
    if (q.i >= q.items.length) return this.renderResult();
    q.done = false;
    const w = q.items[q.i], typed = this.cfg.answer === 'type';
    const choices = typed ? [] : shuffle([w, ...shuffle(words.filter(x => x !== w && !this.overlap(x, w, src) && !this.overlap(x, w, dst))).slice(0, 3)]);
    app.innerHTML = `<div class="quiz">
      <div class="row between"><span class="num">${t`Question ${q.i + 1} / ${q.items.length} · ${q.right} juste${q.right > 1 ? 's' : ''}`}</span><button class="link" id="quit">${t`Quitter le quiz`}</button></div>
      <div class="progress"><i style="width:${q.i / q.items.length * 100}%"></i></div>
      <div class="ask"><p class="soft">${t`Traduisez en ${this.name(dst)}`}</p>
        <h1 class="big">${this.text(src, w.in[src].all[0])}</h1>${[w.in[src].read, src === 'fr' && w.hint].filter(Boolean).map(t => `<p class="soft">${esc(t)}</p>`).join('')}</div>
      ${typed ? `<form class="typed"><input class="field" aria-label="${t`Votre réponse`}" dir="auto" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn primary">${t`Valider`}</button></form>`
        : `<div class="choices">${choices.map((x, i) => `<button class="choice" data-i="${i}"><kbd>${i + 1}</kbd>${this.main(x, dst)}</button>`).join('')}</div>`}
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
      // « the » peut se traduire par le, la ou les : on accepte chacun d'eux.
      const same = words.filter(x => x.in[src].all.includes(w.in[src].all[0]));
      input.disabled = true;
      this.answer(w, Match.ok(input.value, same.flatMap(x => this.answers(x, dst)), words.filter(x => !same.includes(x)).flatMap(x => this.answers(x, dst))));
    };
  },

  answer(w, ok) {
    const q = this.quiz;
    q.done = true;
    if (ok) q.right++; else q.missed.push(w);
    Store.mark(this.weakKey(w), ok);
    const [src, dst] = this.pair(), more = w.in[dst].all.slice(1);
    $('#fb').innerHTML = `<div class="feedback ${ok ? 'ok' : 'ko'}"><div><strong>${ok ? t`Juste` : t`Raté`}</strong>
      ${t`${this.text(src, w.in[src].all[0])} : ${this.main(w, dst)}`}${more.length ? `<p class="soft">${t`Aussi : ${this.text(dst, more.join(', '))}`}</p>` : ''}</div>
      <button class="btn primary" id="next">${q.i + 1 === q.items.length ? t`Voir le résultat` : t`Question suivante`}</button></div>`;
    $('#next').onclick = () => { q.i++; this.renderQuiz(); window.scrollTo(0, 0); };
    $('#next').focus({ preventScroll: true });
    $('#fb').scrollIntoView({ block: 'nearest' });
  },

  renderResult() {
    const q = this.quiz, { from, lang } = this.cfg;
    app.innerHTML = `<div class="head"><h1>${t`${q.right} sur ${q.items.length}`}</h1>
      <p>${q.missed.length ? t`À revoir. Ces mots restent dans « Mes erreurs » jusqu’à deux bonnes réponses.` : t`Sans faute.`}</p></div>
      ${q.missed.length ? `<div class="scroll"><table><tbody>${q.missed.map(w => `<tr><td><strong>${this.main(w, from)}</strong></td><td>${this.main(w, lang)}</td></tr>`).join('')}</tbody></table></div>` : ''}
      <div class="row">${q.missed.length ? `<button class="btn primary" id="retry">${t`Refaire mes erreurs`}</button>` : ''}<button class="btn" id="back">${t`Nouveau quiz`}</button></div>`;
    if (q.missed.length) $('#retry').onclick = () => this.start(shuffle(q.missed));
    $('#back').onclick = () => this.stop();
  },

  key(e) {
    if (!this.quiz || this.quiz.done || e.target.matches('input')) return;
    $$('.choice')[Number(e.key) - 1]?.click();
  },
};

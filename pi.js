const Pi = {
  tab: 'learn', hidden: false, run: null, from: 0,
  groups() {
    const n = Store.data.piSize;
    return Array.from({ length: Math.ceil(100 / n) }, (_, i) => PI.slice(i * n, i * n + n));
  },
  best() { const n = Store.data.piBest; return n > 1 ? t`Record depuis le début : ${n} décimales sans erreur` : t`Record depuis le début : ${n} décimale sans erreur`; },
  errors: n => n > 1 ? t`${n} erreurs` : n ? t`1 erreur` : t`0 erreur`,
  noteKey: i => `${Store.data.piSize}:${i}`,

  render() {
    app.innerHTML = `<div class="head"><h1>${t`100 décimales de pi`}</h1><p class="soft num">${this.best()}</p></div>
      ${tabsHTML([['learn', t`Apprendre`], ['test', t`Réciter`]], this.tab)}<div id="view"></div>`;
    $$('[data-tab]').forEach(b => b.onclick = () => { this.tab = b.dataset.tab; this.run = null; this.render(); });
    this.tab === 'learn' ? this.learn() : this.test();
  },

  learn() {
    const size = Store.data.piSize, groups = this.groups();
    $('#view').innerHTML = `<div class="setup"><fieldset><legend>${t`Chiffres par groupe`}</legend>${radios('size', [2, 4, 5, 10].map(n => [n, n]), size)}</fieldset>
      <div class="digits"><span>${t`3,`}</span>${groups.map(g => `<span>${this.hidden ? '•'.repeat(g.length) : g}</span>`).join('')}</div>
      <div><button class="btn" id="hide">${this.hidden ? t`Afficher les chiffres` : t`Masquer les chiffres`}</button></div>
      <div class="head"><h2>${t`Vos images`}</h2><p class="soft">${t`Associez une image à chaque groupe. Masquez les chiffres pour vous tester à partir des images.`}</p></div>
      <div class="pegs">${groups.map((g, i) => `<label class="peg"><b>${this.hidden ? '•'.repeat(g.length) : g}</b><input class="field" data-i="${i}" value="${esc(Store.data.piNotes[this.noteKey(i)] || '')}" aria-label="${t`Image du groupe ${i + 1}`}" autocomplete="off"></label>`).join('')}</div></div>`;
    $$('[name=size]').forEach(r => r.onchange = () => { Store.data.piSize = Number(r.value); Store.save(); this.learn(); $('[name=size]:checked').focus(); });
    $('#hide').onclick = () => { this.hidden = !this.hidden; this.learn(); $('#hide').focus(); };
    $$('.peg input').forEach(i => i.oninput = () => { Store.data.piNotes[this.noteKey(i.dataset.i)] = i.value; Store.save(); });
  },

  test() {
    const r = this.run ??= { pos: this.from, errors: [], t0: 0 };
    const over = r.pos >= 100, size = Store.data.piSize;
    let html = '';
    for (let i = this.from; i < 100; i += size - (i % size)) {
      html += '<span>';
      for (let j = i; j < Math.min(100, i + size - (i % size)); j++) {
        html += j < r.pos ? `<span class="${r.errors.includes(j) ? 'bad' : ''}">${PI[j]}</span>` : `<span class="wait ${j === r.pos ? 'cur' : ''}">•</span>`;
      }
      html += '</span>';
    }
    const streak = (r.errors[0] ?? r.pos) - this.from;
    $('#view').innerHTML = `<div class="setup"><fieldset><legend>${t`Commencer à la décimale`}</legend>${radios('from', [0, 25, 50, 75].map(n => [n, n + 1]), this.from)}</fieldset>
      <p>${over ? `<strong>${t`Terminé en ${clock(r.time)}.`}</strong> ${r.errors.length ? t`${this.errors(r.errors.length)}, ${streak} décimales avant la première.` : t`Sans faute.`}` : t`Tapez les chiffres au clavier ou sur le pavé. Une erreur affiche le bon chiffre en rouge.`}</p>
      <div class="digits"><span>${this.from ? '…' : t`3,`}</span>${html}</div>
      <p class="num">${r.pos - this.from} / ${100 - this.from} · ${this.errors(r.errors.length)}</p>
      ${over ? '' : `<div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(n => `<button data-n="${n}">${n}</button>`).join('')}</div>`}
      <div><button class="btn ${over ? 'primary' : ''}" id="reset">${t`Recommencer`}</button></div></div>`;
    $$('[name=from]').forEach(x => x.onchange = () => { this.from = Number(x.value); this.run = null; this.test(); $('[name=from]:checked').focus(); });
    $$('[data-n]').forEach(b => b.onclick = () => { this.digit(b.dataset.n); $(`[data-n="${b.dataset.n}"]`)?.focus({ preventScroll: true }); });
    $('#reset').onclick = () => { this.run = null; this.test(); };
  },
  digit(n) {
    const r = this.run;
    if (!r || r.pos >= 100) return;
    r.t0 ||= Date.now();
    if (PI[r.pos] !== n) r.errors.push(r.pos);
    r.pos++;
    if (this.from === 0 && !r.errors.length && r.pos > Store.data.piBest) {
      Store.data.piBest = r.pos; Store.save();
      $('.head p').textContent = this.best();
    }
    if (r.pos === 100) r.time = Date.now() - r.t0;
    this.test();
  },
  key(e) { if (this.tab === 'test' && /^\d$/.test(e.key)) { e.preventDefault(); this.digit(e.key); } },
};

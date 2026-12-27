/* Ouvertures d'échecs : découverte coup par coup, puis entraînement sur l'échiquier */
const Echecs = {
  opening: null, tab: 'learn', ply: 0, run: null, timer: 0,
  pieces: {
    wk: 'roi blanc', wq: 'dame blanche', wr: 'tour blanche', wb: 'fou blanc', wn: 'cavalier blanc', wp: 'pion blanc',
    bk: 'roi noir', bq: 'dame noire', br: 'tour noire', bb: 'fou noir', bn: 'cavalier noir', bp: 'pion noir',
  },
  weakKey: o => `echecs:${o.id}`,
  // Notation affichée : R D T F C en français, K Q R B N en anglais.
  notation: san => LANG === 'en' ? san : san.replace(/[KQRBN]/g, c => ({ K: 'R', Q: 'D', R: 'T', B: 'F', N: 'C' }[c])),
  numbered(o, i) { return `${(i >> 1) + 1}${i % 2 ? '…' : '.'} ${this.notation(o.moves[i].san)}`; },
  // Positions et coups d'une ouverture, calculés une seule fois : at[n] est la position après n demi-coups.
  line(o) {
    if (!o.at) {
      o.at = [Chess.start];
      o.path = o.moves.map((m, i) => {
        const move = Chess.find(o.at[i], m.san);
        o.at.push(Chess.play(o.at[i], ...move));
        return move;
      });
    }
    return o;
  },

  boardHTML(pos, { flip = false, last = [], label = '', play = '' } = {}) {
    const order = [...Array(64).keys()];
    if (flip) order.reverse();
    const squares = order.map((i, n) => {
      const piece = pos.board[i], name = Chess.name(i), tag = play ? 'button' : 'span';
      const cls = `sq${(i + (i >> 3)) % 2 ? ' dark' : ''}${last.includes(i) ? ' last' : ''}${play && piece?.[0] === play ? ' own' : ''}`;
      return `<${tag} class="${cls}" data-sq="${i}" ${play ? `tabindex="-1" aria-label="${name}, ${piece ? t(this.pieces[piece]) : t`case vide`}"` : ''}>${
        n % 8 ? '' : `<i class="rank" aria-hidden="true">${name[1]}</i>`}${n < 56 ? '' : `<i class="file" aria-hidden="true">${name[0]}</i>`}${
        piece ? `<img src="vendor/echecs/${piece}.svg" alt="" draggable="false">` : ''}</${tag}>`;
    }).join('');
    return `<div class="board${play ? ' play' : ''}" role="${play ? 'group' : 'img'}" aria-label="${esc(label)}">${squares}</div>`;
  },
  // Fait glisser la pièce qui vient d'arriver depuis sa case de départ.
  slide([from, to]) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const a = $(`#board [data-sq="${from}"]`).getBoundingClientRect(), b = $(`#board [data-sq="${to}"]`).getBoundingClientRect();
    $(`#board [data-sq="${to}"] img`).animate([{ transform: `translate(${a.x - b.x}px, ${a.y - b.y}px)` }, { transform: 'none' }], { duration: 180, easing: 'ease-out' });
  },
  movesHTML(o, count, current, clickable) {
    return `<p class="moves num">${o.moves.slice(0, count).map((m, i) => {
      const text = this.notation(m.san);
      return `${i % 2 ? '' : `<span class="pair"><span class="soft">${(i >> 1) + 1}.</span>`}${clickable
        ? `<button data-ply="${i + 1}" ${i + 1 === current ? 'aria-current="step"' : ''}>${text}</button>` : `<span class="move">${text}</span>`}${i % 2 || i + 1 === count ? '</span>' : ''}`;
    }).join('')}</p>`;
  },
  whyHTML(o, i) { return `<p><strong class="num">${this.numbered(o, i)}</strong> ${esc(o.moves[i].why)}</p>`; },

  open(o, tab) {
    this.opening = o; this.tab = tab; this.ply = 0; this.run = null;
    this.render();
    window.scrollTo(0, 0);
  },
  // Sur téléphone, amène l'échiquier et la consigne ensemble à l'écran.
  showBoard() { if (matchMedia('(max-width: 760px)').matches) $('.chess').scrollIntoView(); },
  random() {
    const others = OPENINGS.filter(o => o !== this.opening);
    this.open(others[Math.floor(Math.random() * others.length)], 'train');
    this.showBoard();
  },

  render() {
    clearTimeout(this.timer);
    if (!this.opening) return this.renderList();
    const o = this.line(this.opening);
    app.innerHTML = `<div class="head"><div><button class="link" id="all">${t`Toutes les ouvertures`}</button></div>
        <h1>${esc(o.name)}</h1><p class="soft">${esc(o.idea)}</p></div>
      ${tabsHTML([['learn', t`Découvrir`], ['train', t`S’entraîner`]], this.tab)}
      <div class="chess"><div id="board"></div><div class="chess-side" id="panel"></div></div>`;
    $('#all').onclick = () => { this.opening = this.run = null; this.render(); window.scrollTo(0, 0); };
    $$('[data-tab]').forEach(b => b.onclick = () => {
      this.tab = b.dataset.tab; this.run = null; this.render(); this.showBoard();
      $(`[data-tab="${this.tab}"]`).focus({ preventScroll: true });
    });
    this.tab === 'learn' ? this.renderLearn() : this.renderTrain();
  },

  renderList() {
    const group = (side, title) => `<section class="openings"><h2>${title}</h2><ul>${OPENINGS.filter(o => o.side === side).map(o => {
      const { at } = this.line(o);
      return `<li><button data-id="${o.id}"><span aria-hidden="true">${this.boardHTML(at.at(-1), { flip: side === 'b' })}</span>
        <span><strong>${esc(o.name)}</strong>${Store.data.weak[this.weakKey(o)] ? `<em>${t`À revoir`}</em>` : ''}<span class="soft">${esc(o.idea)}</span></span></button></li>`;
    }).join('')}</ul></section>`;
    app.innerHTML = `<div class="head"><h1>${t`Ouvertures d’échecs`}</h1><p class="soft">${t`${OPENINGS.length} ouvertures classiques, expliquées coup par coup.`}</p></div>
      <div><button class="btn primary" id="random">${t`S’entraîner au hasard`}</button></div>
      ${group('w', t`Avec les Blancs`)}${group('b', t`Avec les Noirs`)}`;
    $('#random').onclick = () => this.random();
    $$('[data-id]').forEach(b => b.onclick = () => this.open(OPENINGS.find(o => o.id === b.dataset.id), 'learn'));
  },

  /* Découvrir */
  renderLearn() {
    const o = this.opening, end = o.moves.length;
    const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
    $('#panel').innerHTML = `<div class="steps">
        <button class="btn" data-go="0" aria-label="${t`Position de départ`}">${icon('M18 6l-7 6 7 6M6 6v12')}</button>
        <button class="btn" data-go="-" aria-label="${t`Coup précédent`}">${icon('M15 6l-7 6 7 6')}</button>
        <button class="btn primary" data-go="+" aria-label="${t`Coup suivant`}">${icon('M9 6l7 6-7 6')}</button>
        <button class="btn" data-go="${end}" aria-label="${t`Dernière position`}">${icon('M6 6l7 6-7 6M18 6v12')}</button></div>
      <div class="why" aria-live="polite"></div>
      ${this.movesHTML(o, end, this.ply, true)}
      <div><button class="btn" id="train">${t`S’entraîner`}</button></div>`;
    $$('[data-go]').forEach(b => b.onclick = () => this.go({ '-': this.ply - 1, '+': this.ply + 1 }[b.dataset.go] ?? Number(b.dataset.go)));
    $$('[data-ply]').forEach(b => b.onclick = () => this.go(Number(b.dataset.ply)));
    $('#train').onclick = () => { this.tab = 'train'; this.run = null; this.render(); this.showBoard(); };
    this.showPly();
  },
  go(ply) {
    const next = Math.max(0, Math.min(this.opening.moves.length, ply)), forward = next === this.ply + 1;
    if (next === this.ply) return;
    this.ply = next;
    this.showPly();
    if (forward) this.slide(this.opening.path[next - 1]);
  },
  showPly() {
    const o = this.opening, n = this.ply, end = o.moves.length;
    $('#board').innerHTML = this.boardHTML(o.at[n], {
      flip: o.side === 'b', last: n ? o.path[n - 1] : [],
      label: n ? t`Échiquier après ${this.numbered(o, n - 1)}` : t`Position de départ`,
    });
    $('.why').innerHTML = n ? this.whyHTML(o, n - 1) : `<p class="soft">${t`Avancez coup par coup avec les boutons ou les flèches du clavier.`}</p>`;
    $$('[data-ply]').forEach(b => Number(b.dataset.ply) === n ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
    const focused = document.activeElement;
    $$('[data-go]').forEach(b => { b.disabled = '0-'.includes(b.dataset.go) ? n === 0 : n === end; });
    if (focused?.disabled) $('[data-go]:not(:disabled)').focus({ preventScroll: true });
    $('#train').classList.toggle('primary', n === end);
  },

  /* S'entraîner : l'adversaire répond seul, on ne joue que les coups de son camp */
  mine(ply) { return (ply % 2 ? 'b' : 'w') === this.opening.side; },
  renderTrain(moved) {
    const o = this.opening, r = this.run ??= { ply: 0, tries: 0, failed: new Set(), shown: false, wrong: '', sel: -1 };
    const over = r.ply === o.moves.length, mine = !over && this.mine(r.ply), n = (r.ply >> 1) + 1, white = r.ply % 2 === 0;
    const last = r.ply ? o.path[r.ply - 1] : [], focused = document.activeElement.dataset?.sq;
    clearTimeout(this.timer);
    r.sel = -1;
    $('#board').innerHTML = this.boardHTML(o.at[r.ply], {
      flip: o.side === 'b', last, play: o.side, label: r.ply ? t`Échiquier après ${this.numbered(o, r.ply - 1)}` : t`Échiquier`,
    });
    if (focused) {
      const square = $(`#board [data-sq="${focused}"]`);
      square.tabIndex = 0;
      square.focus({ preventScroll: true });
    }
    if (moved) this.slide(last);

    // Le dernier coup joué par la personne et la réponse adverse restent expliqués.
    const recent = [r.ply - 2, r.ply - 1].filter(i => i >= 0 && (over || !mine ? i === r.ply - 1 : true));
    const status = over ? (r.failed.size ? (r.failed.size === 1 ? t`1 coup à revoir.` : t`${r.failed.size} coups à revoir.`) : t`Sans faute.`)
      : mine ? (white ? t`À vous de jouer : trouvez le coup ${n} des Blancs.` : t`À vous de jouer : trouvez le coup ${n} des Noirs.`)
        : !r.ply ? t`Les Blancs commencent…` : white ? t`Les Blancs répondent…` : t`Les Noirs répondent…`;
    $('#panel').innerHTML = `<div class="progress"><i style="width:${r.ply / o.moves.length * 100}%"></i></div>
      <div aria-live="polite" class="talk"><h2>${status}</h2><div id="hint"></div>
        <div class="why">${recent.map(i => this.whyHTML(o, i)).join('') || `<p class="soft">${t`Touchez une pièce puis sa case d’arrivée, ou faites-la glisser.`}</p>`}</div></div>
      ${r.ply ? this.movesHTML(o, r.ply) : ''}
      <div class="row">${over ? `<button class="btn primary" id="again">${t`Recommencer`}</button><button class="btn" id="other">${t`Une autre ouverture`}</button>`
        : `<button class="btn" id="show" ${mine ? '' : 'disabled'}>${t`Voir le coup`}</button>`}</div>`;
    if (over) {
      $('#again').onclick = () => { this.run = null; this.renderTrain(); };
      $('#other').onclick = () => this.random();
      return;
    }
    if (mine) {
      $('#show').onclick = () => { r.shown = true; r.failed.add(r.ply); this.paint(); };
      this.bindBoard();
      this.paint();
    } else {
      this.timer = setTimeout(() => { if (page() === this && this.run === r) this.advance(); }, r.ply ? 700 : 500);
    }
  },
  advance() {
    const r = this.run, o = this.opening;
    Object.assign(r, { ply: r.ply + 1, tries: 0, shown: false, wrong: '' });
    if (r.ply === o.moves.length) Store.mark(this.weakKey(o), !r.failed.size);
    this.renderTrain(true);
  },
  targets(from) { return Chess.moves(this.opening.at[this.run.ply]).filter(m => m[0] === from).map(m => m[1]); },
  // Met à jour la sélection, les cases possibles et l'aide sans redessiner l'échiquier.
  paint() {
    const r = this.run, o = this.opening, [from, to] = o.path[r.ply], targets = r.sel < 0 ? [] : this.targets(r.sel);
    const focus = document.activeElement.dataset?.sq ?? (r.sel < 0 ? from : r.sel);
    $$('#board .sq').forEach(b => {
      const i = Number(b.dataset.sq);
      b.classList.toggle('sel', i === r.sel);
      b.classList.toggle('to', targets.includes(i));
      b.classList.toggle('aim', (r.shown && (i === from || i === to)) || (r.tries > 1 && i === from));
      b.setAttribute('aria-pressed', i === r.sel);
      b.tabIndex = i === Number(focus) ? 0 : -1;
    });
    $('#hint').innerHTML = r.shown ? `<div class="feedback">${t`Le coup à jouer est ${this.notation(o.moves[r.ply].san)}.`}</div>`
      : r.wrong ? `<div class="feedback ko">${t`${this.notation(r.wrong)} est possible, mais ce n’est pas le coup de cette ouverture.`}${r.tries > 1 ? ` ${t`La pièce à jouer est entourée.`}` : ''}</div>` : '';
  },
  select(i) { this.run.sel = i; this.paint(); },
  pick(i) {
    const r = this.run, own = this.opening.at[r.ply].board[i]?.[0] === this.opening.side;
    if (r.sel >= 0 && this.targets(r.sel).includes(i)) return this.attempt(r.sel, i);
    this.select(own && i !== r.sel ? i : -1);
  },
  attempt(from, to) {
    const r = this.run, o = this.opening, [f, d] = o.path[r.ply];
    if (from === f && to === d) {
      this.advance();
      return;
    }
    r.wrong = Chess.san(o.at[r.ply], from, to);
    r.tries++;
    r.failed.add(r.ply);
    this.select(-1);
  },
  bindBoard() {
    const board = $('#board .board'), side = this.opening.side;
    let drag = null, dragged = false, handled = false;
    board.onclick = e => {
      const square = e.target.closest('[data-sq]');
      // Un clic du clavier a un compteur à zéro ; celui qui suit un appui déjà traité est ignoré.
      if (square && (!handled || !e.detail)) this.pick(Number(square.dataset.sq));
    };
    board.onpointerdown = e => {
      const square = e.target.closest('[data-sq]'), i = Number(square?.dataset.sq);
      dragged = handled = false;
      drag = square && e.isPrimary && e.button === 0 && this.opening.at[this.run.ply].board[i]?.[0] === side
        ? { i, img: $('img', square), x: e.clientX, y: e.clientY } : null;
      if (drag) board.setPointerCapture(e.pointerId);
    };
    board.onpointermove = e => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!dragged && Math.hypot(dx, dy) < 6) return;
      if (!dragged) { dragged = true; this.select(drag.i); drag.img.classList.add('held'); }
      drag.img.style.transform = `translate(${dx}px, ${dy}px)`;
    };
    board.onpointerup = board.onpointercancel = e => {
      if (!drag) return;
      const { i, img } = drag;
      drag = null;
      handled = true;
      img.style.transform = '';
      img.classList.remove('held');
      const square = document.elementFromPoint(e.clientX, e.clientY)?.closest('#board [data-sq]');
      if (!dragged) { if (e.type === 'pointerup') this.pick(i); }
      else if (e.type === 'pointerup' && square && this.targets(i).includes(Number(square.dataset.sq))) this.attempt(i, Number(square.dataset.sq));
      else this.select(-1);
    };
  },

  key(e) {
    if (!this.opening) return;
    if (this.tab === 'learn') {
      const next = { ArrowLeft: this.ply - 1, ArrowRight: this.ply + 1, Home: 0, End: this.opening.moves.length }[e.key];
      if (next !== undefined) { e.preventDefault(); this.go(next); }
      return;
    }
    const square = document.activeElement.closest('#board [data-sq]');
    const [dx, dy] = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key] || [];
    if (!square || dx === undefined) return;
    e.preventDefault();
    const all = $$('#board [data-sq]'), at = all.indexOf(square), x = at % 8 + dx, y = (at >> 3) + dy;
    if (x < 0 || x > 7 || y < 0 || y > 7) return;
    square.tabIndex = -1;
    all[y * 8 + x].tabIndex = 0;
    all[y * 8 + x].focus();
  },
};

/* Synchronisation des données avec le compte.
   `meta` décrit le dernier état commun avec le compte : { user, rev, base }.
   Il est toujours écrit après les données, pour qu'un autre onglet ne prenne jamais un retard pour une suppression. */
const canon = v => Array.isArray(v) ? v.map(canon)
  : isObject(v) ? Object.fromEntries(Object.keys(v).sort().map(k => [k, canon(v[k])])) : v;
const same = (a, b) => JSON.stringify(canon(a)) === JSON.stringify(canon(b));
const copy = v => JSON.parse(JSON.stringify(v));

// Fusion à trois : chaque champ modifié d'un seul côté l'emporte. Modifié des deux côtés, `prefer` décide.
function mergeData(base, local, remote, prefer) {
  let conflicts = 0;
  const pick = (b, l, r) => {
    if (same(l, r) || same(r, b)) return l;
    if (same(l, b)) return r;
    conflicts++;
    return prefer === 'remote' ? r : l;
  };
  const keys = field => new Set([base, local, remote].flatMap(d => Object.keys(d[field])));
  const out = Store.clean(null);
  for (const k of keys('weak')) {
    const v = pick(base.weak[k] ?? 0, local.weak[k] ?? 0, remote.weak[k] ?? 0);
    if (v) out.weak[k] = v;
  }
  for (const k of keys('piNotes')) {
    const v = pick(base.piNotes[k] ?? '', local.piNotes[k] ?? '', remote.piNotes[k] ?? '');
    if (v) out.piNotes[k] = v;
  }
  for (const id of keys('pao')) {
    const e = Object.fromEntries(['p', 'a', 'o'].map(k =>
      [k, pick(base.pao[id]?.[k] ?? '', local.pao[id]?.[k] ?? '', remote.pao[id]?.[k] ?? '')]));
    if (e.p || e.a || e.o) out.pao[id] = e;
  }
  out.deck = [...pick(base.deck, local.deck, remote.deck)];
  out.piSize = pick(base.piSize, local.piSize, remote.piSize);
  out.piBest = Math.max(local.piBest, remote.piBest);
  return { data: out, conflicts };
}

const readJSON = key => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };
const writeJSON = (key, v) => {
  try { if (v === null) localStorage.removeItem(key); else localStorage.setItem(key, JSON.stringify(v)); } catch { /* stockage absent */ }
};

const Sync = {
  metaKey: 'atlas-memoire-sync',
  asideKey: 'atlas-memoire-avant-compte',
  leftKey: uid => `atlas-memoire-non-envoye-${uid}`,
  meta: null, client: null, uid: null, state: 'idle', running: null, again: false, timer: 0,
  onstate: () => {}, onchange: () => {},

  loadMeta() {
    const m = readJSON(this.metaKey);
    // Sans données locales lisibles, l'état commun ne veut plus rien dire : on repart d'une fusion simple.
    this.meta = isObject(m) && typeof m.user === 'string' && Number.isInteger(m.rev) && isObject(readJSON(Store.key))
      ? { user: m.user, rev: m.rev, base: Store.clean(m.base) } : null;
  },
  setMeta(meta) { this.meta = meta; writeJSON(this.metaKey, meta); },
  // Relit ce qu'un autre onglet a pu écrire.
  reload() {
    const before = Store.data;
    Store.data = Store.clean(null);
    Store.load();
    this.loadMeta();
    if (!same(before, Store.data)) this.onchange(!same(before.deck, Store.data.deck));
  },
  apply(data) {
    if (same(data, Store.data)) return;
    const deckChanged = !same(data.deck, Store.data.deck);
    Store.data = data;
    Store.write();
    this.onchange(deckChanged);
  },
  setState(s) { if (this.state !== s) { this.state = s; this.onstate(); } },

  start(client, uid) {
    this.client = client;
    this.uid = uid;
    if (this.meta && this.meta.user !== uid) {
      // Ces données sont à un autre compte : ne pas les mélanger, et garder ce qui n'était pas envoyé.
      if (!same(Store.data, this.meta.base)) writeJSON(this.leftKey(this.meta.user), { data: Store.data, meta: this.meta });
      this.setMeta(null);
      this.apply(Store.clean(null));
    }
    const left = readJSON(this.leftKey(uid));
    if (left && !this.meta && same(Store.data, Store.clean(null))) {
      this.apply(Store.clean(left.data));
      this.setMeta({ ...left.meta, base: Store.clean(left.meta.base) });
      writeJSON(this.leftKey(uid), null);
    }
    return this.now();
  },
  // Fin de session : les données restent sur l'appareil, rattachées à leur compte.
  stop() { this.uid = null; clearTimeout(this.timer); this.setState('idle'); },
  // Déconnexion voulue : les données sont dans le compte, on vide l'appareil.
  forget() { this.stop(); this.setMeta(null); this.apply(Store.clean(null)); },

  later() {
    if (!this.uid) return;
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.now(), 1500);
  },
  now() {
    if (!this.uid) return Promise.resolve(false);
    clearTimeout(this.timer);
    if (this.running) { this.again = true; return this.running; }
    this.setState('busy');
    this.running = (async () => {
      let ok = false;
      try {
        do { this.again = false; ok = await this.pass(this.uid); } while (this.again && this.uid);
      } catch { ok = false; }
      this.running = null;
      this.setState(!this.uid ? 'idle' : ok ? 'ok' : 'error');
      return ok;
    })();
    return this.running;
  },
  async pass(uid) {
    const table = () => this.client.from('atlas_saves');
    for (let attempt = 0; attempt < 4; attempt++) {
      const { data: row, error } = await table().select('data, rev').eq('user_id', uid).maybeSingle();
      if (this.uid !== uid) return false;
      if (error) return false;
      const remote = Store.clean(row?.data), first = !this.meta;
      if (row) {
        const { data, conflicts } = mergeData(first ? Store.clean(null) : this.meta.base, Store.data, remote, first ? 'remote' : 'local');
        if (first && conflicts) writeJSON(this.asideKey, { user: uid, data: Store.data });
        this.apply(data);
      }
      if (readJSON(Store.key) === null) Store.write();
      this.setMeta({ user: uid, rev: row?.rev ?? 0, base: remote });
      if (row && same(Store.data, remote)) return true;

      const sent = copy(Store.data), rev = this.meta.rev + 1;
      const res = row
        ? await table().update({ data: sent, rev }).eq('user_id', uid).eq('rev', this.meta.rev).select('rev')
        : await table().insert({ user_id: uid, data: sent, rev }).select('rev');
      if (this.uid !== uid) return false;
      if (res.error && res.error.code !== '23505') return false;
      if (!res.error && res.data.length) { this.setMeta({ user: uid, rev, base: sent }); return true; }
      // Un autre appareil a envoyé entre-temps : relire, fusionner, recommencer.
    }
    return false;
  },
};

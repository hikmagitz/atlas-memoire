/* Adresse et clé publique du serveur de comptes. Vides : l'application marche sans comptes. */
const SERVER = { url: 'https://senjthzbtscysxqvuavr.supabase.co', key: 'sb_publishable_PZ0q6MnjianZKh1kmIyy5g_dzx2PyUB', google: true };

const AUTH_ERRORS = {
  invalid_credentials: 'Adresse ou mot de passe incorrect.',
  email_not_confirmed: 'Confirmez d’abord votre adresse avec le lien reçu par e-mail.',
  user_already_exists: 'Un compte existe déjà avec cette adresse. Connectez-vous.',
  email_exists: 'Un compte existe déjà avec cette adresse. Connectez-vous.',
  weak_password: 'Ce mot de passe est trop facile à deviner. Choisissez-en un plus long.',
  same_password: 'Choisissez un mot de passe différent de l’ancien.',
  email_address_invalid: 'Cette adresse e-mail n’est pas valide.',
  email_address_not_authorized: 'Le serveur ne peut pas encore envoyer d’e-mail à cette adresse.',
  over_email_send_rate_limit: 'Trop d’e-mails demandés. Réessayez dans une heure.',
  over_request_rate_limit: 'Trop d’essais. Réessayez dans quelques minutes.',
  signup_disabled: 'La création de compte est fermée pour le moment.',
};
const authError = e => t(AUTH_ERRORS[e.code] || '')
  || (e.name === 'AuthRetryableFetchError' ? t`Connexion au serveur impossible. Vérifiez votre accès à Internet.` : t`Cela n’a pas marché. Réessayez dans un instant.`);

const Compte = {
  enabled: Boolean(SERVER.url && SERVER.key),
  client: null, auth: null, user: null, mode: 'in', email: '', notice: null, recovery: false, pending: false,
  home: () => location.origin + location.pathname,

  async init() {
    if (!this.enabled) return;
    const params = new URLSearchParams(location.search);
    const back = params.has('code') || params.has('error');
    const client = this.client = supabase.createClient(SERVER.url, SERVER.key, {
      auth: { flowType: 'pkce', storageKey: 'atlas-memoire-auth' },
    });
    this.auth = client.auth;
    $('#account').hidden = false;
    this.link();

    Sync.onstate = () => this.status();
    Sync.onchange = deckChanged => {
      if (deckChanged) { Pao.study = Pao.recall = null; Pao.entry = false; }
      const typing = document.activeElement?.matches('input:not([type=radio])');
      if (deckChanged || !(typing || Geo.quiz || Langues.quiz || Maths.quiz || Pao.drill || Pao.study || Pao.recall || Pi.run)) page().render();
    };
    Store.onsave = () => Sync.later();

    // Pas d'appel au serveur directement dans ce rappel : la bibliothèque y tient un verrou.
    this.auth.onAuthStateChange((event, session) => setTimeout(() => {
      if (event === 'PASSWORD_RECOVERY') { this.recovery = true; location.hash = '#compte'; }
      this.setUser(session?.user ?? null, event === 'PASSWORD_RECOVERY');
    }));
    window.addEventListener('storage', e => { if (e.key === null || e.key === Store.key || e.key === Sync.metaKey) Sync.reload(); });
    window.addEventListener('online', () => Sync.now());
    document.addEventListener('visibilitychange', () => {
      if (!this.user) return;
      if (!document.hidden) Sync.reload();
      Sync.now();
    });

    if (back) {
      const { error } = await this.auth.initialize();
      history.replaceState(null, '', this.home() + '#compte');
      const { data: { session } } = await this.auth.getSession();
      if (error || params.has('error') || !session) {
        this.say(params.get('error_code') === 'otp_expired' ? t`Ce lien a expiré ou a déjà servi. Demandez-en un nouveau.`
          : t`La connexion n’a pas pu se terminer ici. Si vous veniez de confirmer votre adresse, connectez-vous avec votre mot de passe.`, true);
      }
      route();
    }
  },

  setUser(user, force) {
    const changed = user?.id !== this.user?.id;
    this.user = user;
    if (changed) {
      this.notice = null;
      this.link();
      if (user) { this.mode = 'in'; Sync.start(this.client, user.id); } else { this.recovery = false; Sync.stop(); }
    }
    if ((changed || force) && page() === this) this.render();
  },
  link() {
    const label = this.user ? t`Mon compte` : t`Se connecter`;
    $('#account span').textContent = label;
    if (page() === this) $('#where').textContent = label;
  },
  say(text, bad = false) { this.notice = { text, bad }; if (page() === this) this.showNotice(); },
  showNotice() {
    const box = $('#notice');
    if (!box) return;
    box.innerHTML = this.notice ? `<p class="feedback ${this.notice.bad ? 'ko' : 'ok'}">${esc(this.notice.text)}</p>` : '';
  },
  status() {
    const el = $('#sync');
    if (el) el.textContent = {
      idle: '', busy: t`Synchronisation en cours…`, ok: t`Vos données sont à jour dans votre compte.`,
      error: t`Synchronisation impossible pour le moment. Vos données restent sur cet appareil et seront envoyées dès que possible.`,
    }[Sync.state];
  },

  render() {
    if (this.user && this.recovery) return this.renderPassword();
    if (this.user) return this.renderUser();
    const m = this.mode;
    const title = { in: t`Se connecter`, up: t`Créer un compte`, reset: t`Mot de passe oublié` }[m];
    app.innerHTML = `<div class="head"><h1>${title}</h1><p class="soft">${m === 'reset'
      ? t`Recevez un lien par e-mail pour choisir un nouveau mot de passe. Ouvrez-le dans ce navigateur.`
      : t`Retrouvez vos fiches, vos erreurs à revoir et votre record sur tous vos appareils. Ce que vous avez déjà ici sera ajouté à votre compte.`}</p></div>
      <div class="account">${m === 'reset' || !SERVER.google ? '' : `<button class="btn" id="google">${t`Continuer avec Google`}</button><p class="soft or">${t`ou avec votre adresse e-mail`}</p>`}
      <form><label>${t`Adresse e-mail`}<input class="field" type="email" name="email" autocomplete="email" required value="${esc(this.email)}"></label>
      ${m === 'reset' ? '' : `<label>${m === 'up' ? t`Mot de passe (8 caractères au moins)` : t`Mot de passe`}<input class="field" type="password" name="password" required ${m === 'up' ? 'minlength="8" autocomplete="new-password"' : 'autocomplete="current-password"'}></label>`}
      <button class="btn primary">${m === 'reset' ? t`Recevoir le lien` : title}</button></form>
      <div id="notice" role="status"></div>
      <div class="row">${[['in', t`J’ai déjà un compte`], ['up', t`Créer un compte`], ['reset', t`Mot de passe oublié`]].filter(([k]) => k !== m)
        .map(([k, label]) => `<button class="link" data-mode="${k}">${label}</button>`).join('')}</div></div>`;
    this.showNotice();
    $('form').onsubmit = e => { e.preventDefault(); this.submit(e.target); };
    $$('[data-mode]').forEach(b => b.onclick = () => {
      this.email = $('[name=email]').value; this.mode = b.dataset.mode; this.notice = null; this.render(); $('[name=email]').focus();
    });
    if ($('#google')) $('#google').onclick = () => this.run($('#google'), () =>
      this.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: this.home() } }));
  },

  renderUser() {
    const aside = readJSON(Sync.asideKey);
    app.innerHTML = `<div class="head"><h1>${t`Mon compte`}</h1><p class="soft">${esc(this.user.email || '')}</p></div>
      <div class="account"><p id="sync" role="status"></p><div id="notice" role="status"></div>
      ${aside?.user === this.user.id ? `<p>${t`Certaines fiches de cet appareil étaient différentes de celles du compte. Celles du compte ont été gardées.`}</p><div><button class="btn" id="aside">${t`Télécharger les anciennes fiches`}</button></div>` : ''}
      <div><button class="btn" id="out">${t`Se déconnecter`}</button></div>
      <p class="soft">${t`La déconnexion retire vos fiches de cet appareil. Elles restent dans votre compte.`}</p></div>`;
    this.status();
    this.showNotice();
    if ($('#aside')) $('#aside').onclick = () => download(aside.data, 'atlas-memoire-anciennes-fiches.json');
    $('#out').onclick = () => this.signOut();
  },

  renderPassword() {
    app.innerHTML = `<div class="head"><h1>${t`Nouveau mot de passe`}</h1></div><div class="account"><form>
      <label>${t`Nouveau mot de passe (8 caractères au moins)`}<input class="field" type="password" name="password" minlength="8" autocomplete="new-password" required></label>
      <button class="btn primary">${t`Enregistrer`}</button></form><div id="notice" role="status"></div></div>`;
    this.showNotice();
    $('form').onsubmit = async e => {
      e.preventDefault();
      const password = e.target.password.value;
      if (await this.run($('form .btn'), () => this.auth.updateUser({ password }))) {
        this.recovery = false; this.notice = { text: t`Mot de passe enregistré.` }; this.render();
      }
    };
  },

  // Exécute une demande au serveur et affiche l'erreur éventuelle. Rend la réponse, ou null.
  async run(button, call) {
    if (this.pending) return null;
    this.pending = true; button.disabled = true;
    this.notice = null; this.showNotice();
    let res;
    try { res = await call(); } catch (error) { res = { error }; }
    this.pending = false; button.disabled = false;
    if (res.error) { this.say(authError(res.error), true); return null; }
    return res.data ?? {};
  },
  async submit(form) {
    const email = this.email = form.email.value.trim(), password = form.password?.value, redirectTo = this.home();
    const button = $('.btn.primary', form);
    if (this.mode === 'in') await this.run(button, () => this.auth.signInWithPassword({ email, password }));
    else if (this.mode === 'up') {
      const data = await this.run(button, () => this.auth.signUp({ email, password, options: { emailRedirectTo: redirectTo } }));
      if (data && !data.session) this.say(t`Ouvrez le lien que nous venons d’envoyer à cette adresse pour activer votre compte. Rien reçu ? Vous avez peut-être déjà un compte : essayez de vous connecter.`);
    } else if (await this.run(button, () => this.auth.resetPasswordForEmail(email, { redirectTo }))) {
      this.say(t`Si un compte existe avec cette adresse, un lien vient de partir. Ouvrez-le dans ce navigateur.`);
    }
  },
  async signOut() {
    if (this.pending) return;
    this.pending = true; $('#out').disabled = true;
    const sent = await Sync.now() && same(Store.data, Sync.meta?.base);
    this.pending = false; if ($('#out')) $('#out').disabled = false;
    if (!sent && !confirm(t`Vos dernières modifications n’ont pas pu être envoyées à votre compte. Se déconnecter et les perdre ?`)) return;
    Sync.forget();
    Geo.quiz = Langues.quiz = Maths.quiz = Pao.drill = Pao.study = Pao.recall = Pi.run = null;
    Pao.entry = false;
    await this.auth.signOut({ scope: 'local' });
    this.setUser(null);
    toast(t`Vous êtes déconnecté.`);
  },
};

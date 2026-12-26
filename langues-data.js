/* Mots de base à connaître en premier.
   Format : mot français|autres réponses françaises acceptées|précision affichée
   (les variantes sont séparées par « ; ») */
const RAW_WORDS = `
À||direction ou lieu
Avoir (j’ai)|avoir;j’ai
Aimer
Amis|ami
Alors
Après
Au revoir
Aussi
Autre
Avant
Avec
Beaucoup
Bon|bonne
Bonjour|salut
Ce, ci|ce;ci;cet;cette|devant un nom : ce livre
Ceci, cela|ceci;cela;ça|employé seul
Chose
Comment
Content|contente;heureux
Dans
De
Dehors
Dernier|dernière
Donc
Dire
Elle
En haut
Encore||une nouvelle fois
Et
Faire
Grand|grande
Gens|personnes
Ici
Il
Ils
Il y a||existence : il y a du pain
Je
Le||article masculin
La||article féminin
Les||article pluriel
Leur|leurs|possessif : leur maison
Mais
Même||identique : le même jour
Merci
Moi
Mon, ma|mon;ma;mes
Ne (pas)|ne;pas;ne pas|négation dans une phrase
Non||contraire de oui
Notre|nos
Nous
Nouveau|nouvelle;neuf
Oui
Ou||choix : thé ou café
Où||lieu : où es-tu ?
Par-dessus|au-dessus
Parce que
Penser
Petit|petite
Pouvoir|je peux;peut
Place|endroit;lieu|endroit, lieu
Plupart|la plupart
Plus||davantage
Pour
Pourquoi
Premier|première
Presque
Quand
Quelque|quelques;du;des|une certaine quantité
Quel|quelle;quels
Quelquefois|quelque fois;parfois
Qui||question sur une personne
S’il vous plaît|s’il te plaît
Savoir|je sais
Seulement|juste
Si||condition : si tu viens
Soit||soit l’un, soit l’autre
Sous
Souvent
Je suis|être|verbe être
Sur
Tel|telle
Téléphone
Temps||celui qui passe
Ton, ta|ton;ta;tes;votre
Toujours
Tous|tout;toutes
Très
Trouver
Tu (vous)|tu;vous;toi
Un (1)|un;une;1|le nombre
Un (déterminant)|un;une|article : un livre
Utiliser
Venir
Je vais (aller)|je vais;aller|sert aussi à former le futur
`;

/* Une langue = un bloc « mot français|traduction;variantes acceptées ».
   La première traduction est celle affichée. Un mot absent d'un bloc est ignoré pour cette langue.
   Pour ajouter une langue : ajouter une entrée avec son code (en, es, ar…), son nom et ses mots. */
const LANGUAGES = {
  en: { label: 'Anglais', raw: `
À|to;at
Avoir (j’ai)|to have;have;I have
Aimer|to like;like;to love;love
Amis|friends;friend
Alors|then;so
Après|after
Au revoir|goodbye;bye
Aussi|also;too;as well
Autre|other;another
Avant|before
Avec|with
Beaucoup|a lot;lots;many;much
Bon|good
Bonjour|hello;good morning;hi
Ce, ci|this;that
Ceci, cela|this;that
Chose|thing
Comment|how
Content|happy;glad
Dans|in;inside;into
De|of;from
Dehors|outside;out
Dernier|last
Donc|so;therefore
Dire|to say;say;to tell;tell
Elle|she;her
En haut|up;above;upstairs;at the top
Encore|again;still
Et|and
Faire|to do;do;to make;make
Grand|big;large;tall;great
Gens|people
Ici|here
Il|he
Ils|they
Il y a|there is;there are
Je|I
Le|the
La|the
Les|the
Leur|their
Mais|but
Même|same;the same
Merci|thank you;thanks
Moi|me
Mon, ma|my
Ne (pas)|not
Non|no
Notre|our
Nous|we;us
Nouveau|new
Oui|yes
Ou|or
Où|where
Par-dessus|over;above
Parce que|because
Penser|to think;think
Petit|small;little
Pouvoir|can;to be able to;be able to
Place|place
Plupart|most
Plus|more
Pour|for
Pourquoi|why
Premier|first
Presque|almost;nearly
Quand|when
Quelque|some
Quel|which;what
Quelquefois|sometimes
Qui|who
S’il vous plaît|please
Savoir|to know;know
Seulement|only;just
Si|if
Soit|either;either or
Sous|under;below
Souvent|often
Je suis|I am;I’m
Sur|on
Tel|such
Téléphone|phone;telephone
Temps|time
Ton, ta|your
Toujours|always
Tous|all;everyone;everybody
Très|very
Trouver|to find;find
Tu (vous)|you
Un (1)|one
Un (déterminant)|a;an
Utiliser|to use;use
Venir|to come;come
Je vais (aller)|I’m going;I’m going to;I am going;I am going to;I go;to go;go;I will
` },
  es: { label: 'Espagnol', raw: `
À|a;en
Avoir (j’ai)|tener;tengo;haber
Aimer|gustar;querer;amar;me gusta
Amis|amigos;amigas;amigo
Alors|entonces
Après|después;después de;tras
Au revoir|adiós;hasta luego
Aussi|también
Autre|otro;otra
Avant|antes;antes de
Avec|con
Beaucoup|mucho;mucha;muchos;muchas
Bon|bueno;buen;buena
Bonjour|hola;buenos días
Ce, ci|este;esta;ese;esa
Ceci, cela|esto;eso
Chose|cosa
Comment|cómo
Content|contento;contenta;feliz
Dans|en;dentro de
De|de
Dehors|fuera;afuera
Dernier|último;última
Donc|así que;entonces;por lo tanto;por eso
Dire|decir
Elle|ella
En haut|arriba
Encore|otra vez;de nuevo;todavía;aún
Et|y;e
Faire|hacer
Grand|grande;gran;alto;alta
Gens|gente;personas
Ici|aquí;acá
Il|él
Ils|ellos
Il y a|hay
Je|yo
Le|el
La|la
Les|los;las
Leur|su;sus
Mais|pero
Même|mismo;misma
Merci|gracias
Moi|mí;a mí;yo
Mon, ma|mi;mis
Ne (pas)|no
Non|no
Notre|nuestro;nuestra
Nous|nosotros;nosotras;nos
Nouveau|nuevo;nueva
Oui|sí
Ou|o;u
Où|dónde
Par-dessus|por encima;por encima de;encima
Parce que|porque
Penser|pensar
Petit|pequeño;pequeña
Pouvoir|poder;puedo
Place|lugar;sitio
Plupart|la mayoría
Plus|más
Pour|para;por
Pourquoi|por qué
Premier|primero;primer;primera
Presque|casi
Quand|cuándo;cuando
Quelque|algún;alguno;alguna;algunos;algunas
Quel|cuál;qué
Quelquefois|a veces;algunas veces
Qui|quién;quiénes
S’il vous plaît|por favor
Savoir|saber
Seulement|solo;solamente
Si|si
Soit|ya sea;o… o
Sous|debajo de;debajo;bajo
Souvent|a menudo;muchas veces;frecuentemente
Je suis|soy;estoy;yo soy;yo estoy
Sur|sobre;encima de;en
Tel|tal
Téléphone|teléfono
Temps|tiempo
Ton, ta|tu;tus
Toujours|siempre
Tous|todos;todas;todo
Très|muy
Trouver|encontrar;hallar
Tu (vous)|tú;usted;ustedes;vosotros
Un (1)|uno;un;una
Un (déterminant)|un;una
Utiliser|usar;utilizar
Venir|venir
Je vais (aller)|voy;voy a;yo voy;ir
` },
};

{
  const list = s => s ? s.split(';') : [];
  const base = RAW_WORDS.trim().split('\n').map(line => {
    const [fr, others, hint = ''] = line.split('|');
    return { fr, frAll: [fr, ...list(others)], hint };
  });
  for (const lang of Object.values(LANGUAGES)) {
    const words = new Map(lang.raw.trim().split('\n').map(line => line.split('|')));
    lang.words = base.filter(w => words.has(w.fr)).map(w => ({ ...w, all: list(words.get(w.fr)) }));
  }
}

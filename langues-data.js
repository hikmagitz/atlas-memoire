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

/* Une langue = un bloc « mot français|traduction;variantes acceptées|prononciation (facultative) ».
   La première traduction est celle affichée. Un mot absent d'un bloc est ignoré pour cette langue.
   Pour ajouter une langue : ajouter une entrée avec son code (en, es, ar…), son nom, ses mots et une note facultative. */
const LANGUAGES = {
  fr: { label: 'Français' }, // ses mots sont dans RAW_WORDS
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
  de: { label: 'Allemand', raw: `
À|zu;nach;an;in;um
Avoir (j’ai)|haben;ich habe
Aimer|mögen;lieben;ich mag;gern haben
Amis|Freunde;die Freunde;Freund;Freundinnen
Alors|dann;also
Après|nach;danach;nachher
Au revoir|auf Wiedersehen;tschüss
Aussi|auch;ebenfalls
Autre|andere;anderer;anderes;anders
Avant|vor;vorher;bevor
Avec|mit
Beaucoup|viel;viele
Bon|gut;guter;gute
Bonjour|guten Tag;hallo;guten Morgen
Ce, ci|dieser;diese;dieses
Ceci, cela|das;dies;dieses
Chose|die Sache;Sache;das Ding;Ding
Comment|wie
Content|froh;zufrieden;glücklich
Dans|in;im
De|von;aus
Dehors|draußen;draussen;außerhalb
Dernier|letzter;letzte;letztes
Donc|also;deshalb;daher
Dire|sagen
Elle|sie
En haut|oben;nach oben
Encore|noch einmal;noch;nochmal;wieder
Et|und
Faire|machen;tun
Grand|groß;gross;große;großer
Gens|die Leute;Leute;die Menschen;Menschen
Ici|hier
Il|er
Ils|sie
Il y a|es gibt
Je|ich
Le|der
La|die
Les|die
Leur|ihr;ihre
Mais|aber;sondern
Même|gleich;derselbe;dieselbe;dasselbe;der gleiche
Merci|danke;danke schön;vielen Dank
Moi|mich;mir;ich
Mon, ma|mein;meine
Ne (pas)|nicht;kein
Non|nein
Notre|unser;unsere
Nous|wir;uns
Nouveau|neu;neue;neuer
Oui|ja
Ou|oder
Où|wo;wohin
Par-dessus|über;darüber
Parce que|weil;denn
Penser|denken
Petit|klein;kleine;kleiner
Pouvoir|können;ich kann
Place|der Ort;Ort;der Platz;Platz
Plupart|die meisten;meisten;die Mehrheit
Plus|mehr
Pour|für
Pourquoi|warum;wieso;weshalb
Premier|erster;erste;erstes
Presque|fast;beinahe
Quand|wann;wenn;als
Quelque|einige;etwas;manche;ein paar
Quel|welcher;welche;welches
Quelquefois|manchmal
Qui|wer;wen;wem
S’il vous plaît|bitte
Savoir|wissen;ich weiß
Seulement|nur;bloß
Si|wenn;falls;ob
Soit|entweder;entweder oder
Sous|unter
Souvent|oft;häufig
Je suis|ich bin;bin;sein
Sur|auf;über
Tel|solcher;solche;solches;solch
Téléphone|das Telefon;Telefon;das Handy;Handy
Temps|die Zeit;Zeit
Ton, ta|dein;deine;Ihr
Toujours|immer
Tous|alle;alles
Très|sehr
Trouver|finden
Tu (vous)|du;Sie;ihr
Un (1)|eins;ein;eine
Un (déterminant)|ein;eine;einen
Utiliser|benutzen;verwenden;gebrauchen
Venir|kommen
Je vais (aller)|ich gehe;gehen;ich werde;ich fahre
` },
  ro: { label: 'Roumain', raw: `
À|la;în
Avoir (j’ai)|a avea;avea;am;eu am
Aimer|a plăcea;a iubi;îmi place;iubesc
Amis|prieteni;prietene;prieten
Alors|atunci
Après|după;apoi;după aceea
Au revoir|la revedere;pa
Aussi|de asemenea;și
Autre|alt;altă;altul;alta;alți;alte
Avant|înainte;înainte de
Avec|cu
Beaucoup|mult;multă;mulți;multe
Bon|bun;bună
Bonjour|bună ziua;bună;salut;bună dimineața
Ce, ci|acest;această;acesta;aceasta
Ceci, cela|asta;aceasta;aia;aceea
Chose|lucru
Comment|cum
Content|fericit;mulțumit;bucuros;fericită;mulțumită;bucuroasă
Dans|în;înăuntru
De|de;din;de la
Dehors|afară
Dernier|ultimul;ultima;ultim
Donc|deci;așadar;prin urmare
Dire|a spune;spune;a zice;spun
Elle|ea
En haut|sus
Encore|încă;din nou;iar;încă o dată
Et|și;iar
Faire|a face;face;fac
Grand|mare;înalt
Gens|oameni;oamenii
Ici|aici
Il|el
Ils|ei
Il y a|există;este;sunt;e
Je|eu
Le|-ul;-l;-le
La|-a;-ua
Les|-i;-le;-ii
Leur|lor
Mais|dar;însă;ci
Même|același;aceeași;aceiași;aceleași
Merci|mulțumesc;mersi
Moi|mine;pe mine;eu
Mon, ma|meu;mea;mei;mele
Ne (pas)|nu
Non|nu
Notre|nostru;noastră;noștri;noastre
Nous|noi
Nouveau|nou;nouă
Oui|da
Ou|sau;ori
Où|unde
Par-dessus|peste;deasupra
Parce que|pentru că;fiindcă;deoarece
Penser|a gândi;a se gândi;gândesc;a crede
Petit|mic;mică
Pouvoir|a putea;putea;pot
Place|loc
Plupart|majoritatea;cei mai mulți;cele mai multe
Plus|mai mult;mai;mai mulți
Pour|pentru
Pourquoi|de ce
Premier|primul;prima;prim;întâi
Presque|aproape
Quand|când
Quelque|câțiva;câteva;niște;unii;unele
Quel|care;ce
Quelquefois|uneori;câteodată
Qui|cine
S’il vous plaît|vă rog;te rog
Savoir|a ști;ști;știu
Seulement|doar;numai
Si|dacă
Soit|fie;ori;sau
Sous|sub;dedesubt
Souvent|des;adesea;deseori
Je suis|sunt;eu sunt;a fi
Sur|pe
Tel|astfel de;asemenea;așa
Téléphone|telefon
Temps|timp;vreme
Ton, ta|tău;ta;tăi;tale
Toujours|mereu;întotdeauna
Tous|toți;toate;tot
Très|foarte
Trouver|a găsi;găsi;găsesc
Tu (vous)|tu;voi;dumneavoastră
Un (1)|unu;un;una;o
Un (déterminant)|un;o
Utiliser|a folosi;a utiliza;folosi;folosesc
Venir|a veni;veni;vin
Je vais (aller)|merg;eu merg;a merge;mă duc;voi
` },
  ar: { label: 'Arabe', note: 'Arabe standard. Les verbes sont au présent, à la 3e personne : يَقول, « il dit ». À l’écrit, l’alphabet arabe et la prononciation en lettres latines sont acceptés.', raw: `
À|إلى;في|ilā
Avoir (j’ai)|عِنْدي;لديّ;لي;يملك|‘indī
Aimer|يُحِبّ;أحبّ;حبّ|youhibb
Amis|أَصْدِقاء;أصحاب;صديق|asdiqā’
Alors|إذَن;إذًا;ثمّ|idhan
Après|بَعْدَ;بعد ذلك|ba‘da
Au revoir|مَعَ السَّلامة;إلى اللقاء;وداعًا|ma‘a s-salāma
Aussi|أَيْضًا;كذلك|aydan
Autre|آخَر;أخرى|ākhar
Avant|قَبْلَ|qabla
Avec|مَعَ|ma‘a
Beaucoup|كَثيرًا;كثير;الكثير|kathīran
Bon|جَيِّد;جيدة;طيّب|jayyid
Bonjour|مَرْحَبًا;السلام عليكم;صباح الخير;أهلًا|marhaban
Ce, ci|هٰذا;هٰذه;ذٰلك;تلك|hādhā
Ceci, cela|هٰذا;ذٰلك|hādhā
Chose|شَيْء|chay’
Comment|كَيْفَ|kayfa
Content|سَعيد;سعيدة;مسرور;فرحان|sa‘īd
Dans|في;داخل|fī
De|مِن;عن|min
Dehors|في الخارِج;خارج;خارجًا|fī l-khārij
Dernier|أَخير;الأخير;أخيرة;آخِر|akhīr
Donc|لِذٰلِكَ;إذَن;لذا|lidhālika
Dire|يَقول;قال;أقول|yaqoūl
Elle|هِيَ|hiya
En haut|فَوْق;أعلى;في الأعلى|fawq
Encore|مَرّة أُخْرى;ما زال|marra oukhrā
Et|وَ|wa
Faire|يَفْعَل;فعل;يعمل;يصنع|yaf‘al
Grand|كَبير;كبيرة;طويل|kabīr
Gens|ناس;الناس;أشخاص|nās
Ici|هُنا|hounā
Il|هُوَ|houwa
Ils|هُم|houm
Il y a|هُناكَ;يوجد;توجد|hounāka
Je|أَنا|anā
Le|ال|al-
La|ال|al-
Les|ال|al-
Leur|ـهُم;هم;لهم|-houm
Mais|لٰكِن;ولكن|lākin
Même|نَفْس;نفسه;ذات|nafs
Merci|شُكْرًا|choukran
Moi|أَنا|anā
Mon, ma|ـي;ي|-ī
Ne (pas)|لا;لم;لن;ليس;ما|lā
Non|لا;كلّا|lā
Notre|ـنا;نا;لنا|-nā
Nous|نَحْنُ|nahnou
Nouveau|جَديد;جديدة|jadīd
Oui|نَعَم;أجل|na‘am
Ou|أَوْ;أم|aw
Où|أَيْنَ|ayna
Par-dessus|فَوْق;من فوق;على|fawq
Parce que|لِأَنَّ;لأنه|li’anna
Penser|يُفَكِّر;فكّر;يظنّ;يعتقد|youfakkir
Petit|صَغير;صغيرة|saghīr
Pouvoir|يَسْتَطيع;يمكن;يقدر;أستطيع;استطاع|yastatī‘
Place|مَكان;موضع|makān
Plupart|مُعْظَم;أغلب;أغلبية;غالبية|mou‘zam
Plus|أَكْثَر;المزيد;مزيد|akthar
Pour|مِن أَجْل;لأجل;ل|min ajl
Pourquoi|لِماذا;لمَ|limādhā
Premier|أَوَّل;الأول;أولى|awwal
Presque|تَقْريبًا;يكاد|taqrīban
Quand|مَتى;عندما;حين|matā
Quelque|بَعْض|ba‘d
Quel|أَيّ;أية;ما|ayy
Quelquefois|أَحْيانًا|ahyānan
Qui|مَن|man
S’il vous plaît|مِن فَضْلِك;رجاءً;لو سمحت|min fadlik
Savoir|يَعْرِف;يعلم;عرف;أعرف|ya‘rif
Seulement|فَقَط|faqat
Si|إذا;لو;إن|idhā
Soit|إمّا|immā
Sous|تَحْتَ|tahta
Souvent|غالِبًا;كثيرًا ما|ghāliban
Je suis|أَنا;أكون|anā
Sur|عَلى;فَوْق|‘alā
Tel|مِثْل;مثل هذا;كهذا|mithl
Téléphone|هاتِف;تلفون;جوال;موبايل|hātif
Temps|وَقْت;زمن|waqt
Ton, ta|ـكَ;ك;لك|-ka
Toujours|دائِمًا|dā’iman
Tous|كُلّ;جميع;الكل;الجميع|koull
Très|جِدًّا;للغاية|jiddan
Trouver|يَجِد;وجد;أجد|yajid
Tu (vous)|أَنْتَ;أنتِ;أنتم|anta
Un (1)|واحِد;واحدة|wāhid
Utiliser|يَسْتَخْدِم;يستعمل;استخدم;استعمل|yastakhdim
Venir|يَأْتي;يجيء;أتى;جاء|ya’tī
Je vais (aller)|أَذْهَب;سأذهب;يذهب;ذهب;أنا ذاهب|adhhab
` },
};

/* WORDS : { id, hint, in: { fr: {all, read}, en: … } }, l'identifiant étant le mot français. */
const WORDS = RAW_WORDS.trim().split('\n').map(line => {
  const [id, others, hint = ''] = line.split('|');
  return { id, hint, in: { fr: { all: [id, ...(others ? others.split(';') : [])], read: '' } } };
});
for (const [code, lang] of Object.entries(LANGUAGES)) {
  if (!lang.raw) continue;
  for (const line of lang.raw.trim().split('\n')) {
    const [id, all, read = ''] = line.split('|');
    WORDS.find(w => w.id === id).in[code] = { all: all.split(';'), read };
  }
}

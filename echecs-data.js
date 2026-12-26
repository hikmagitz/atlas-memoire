/* Ouvertures d'échecs, expliquées coup par coup.
   « # identifiant | camp étudié (w : Blancs, b : Noirs) | nom français | nom anglais | idée en français | idée en anglais » commence une ouverture,
   puis un coup par ligne, Blancs et Noirs en alternance : coup en notation anglaise (K Q R B N) | explication en français | en anglais
   L'identifiant sert à retrouver les erreurs enregistrées : ne pas le changer. */
const RAW_OPENINGS = `
# italienne | w | Partie italienne | Italian Game | Développer vite, viser f7 et préparer la poussée d4. | Develop fast, aim at f7 and prepare the d4 push.
e4 | Le pion occupe le centre et libère la dame et le fou. | The pawn takes the centre and frees the queen and bishop.
e5 | Les Noirs prennent leur part du centre. | Black claims a share of the centre.
Nf3 | Le cavalier se développe en attaquant le pion e5. | The knight develops and attacks the e5 pawn.
Nc6 | Le cavalier défend e5 en se développant. | The knight defends e5 while developing.
Bc4 | Le fou vise f7, la case la plus faible des Noirs : seul le roi la défend. | The bishop aims at f7, Black’s weakest square: only the king defends it.
Bc5 | Les Noirs font de même et visent f2. | Black does the same and aims at f2.
c3 | Ce coup prépare d4, pour construire un grand centre. | This prepares d4, to build a big centre.
Nf6 | Les Noirs attaquent le pion e4. | Black attacks the e4 pawn.
d3 | Les Blancs protègent e4 et gardent d4 pour plus tard. | White protects e4 and saves d4 for later.
d6 | Les Noirs consolident e5 et ouvrent la voie au fou c8. | Black supports e5 and opens the way for the c8 bishop.
O-O | Le roi est à l’abri et la tour entre en jeu. | The king is safe and the rook comes into play.
O-O | Les deux camps sont développés : la bataille se jouera autour de d4. | Both sides are developed: the fight will be about d4.

# espagnole | w | Partie espagnole | Ruy Lopez | Mettre une pression durable sur le cavalier c6, défenseur de e5. | Put lasting pressure on the c6 knight, which defends e5.
e4 | Le pion occupe le centre. | The pawn takes the centre.
e5 | Les Noirs répondent au centre. | Black answers in the centre.
Nf3 | Le cavalier attaque e5. | The knight attacks e5.
Nc6 | Le cavalier défend e5. | The knight defends e5.
Bb5 | Le fou met sous pression le cavalier qui défend e5. | The bishop puts pressure on the knight that defends e5.
a6 | Les Noirs demandent au fou de choisir : prendre ou reculer. | Black asks the bishop to choose: take or retreat.
Ba4 | Le fou recule en gardant la pression sur c6. | The bishop retreats and keeps the pressure on c6.
Nf6 | Les Noirs se développent en attaquant e4. | Black develops and attacks e4.
O-O | Les Blancs roquent : si les Noirs prennent e4, la colonne e s’ouvre contre leur roi. | White castles: if Black takes on e4, the e-file opens against their king.
Be7 | Les Noirs ferment la colonne e et préparent le roque. | Black blocks the e-file and prepares to castle.
Re1 | La tour protège e4 : la prise en e5 devient une vraie menace. | The rook protects e4, so taking on e5 is now a real threat.
b5 | Les Noirs repoussent le fou avant qu’il ne prenne c6. | Black chases the bishop away before it takes on c6.
Bb3 | Le fou se replace sur la diagonale qui vise f7. | The bishop moves to the diagonal that aims at f7.
d6 | Le pion e5 est solidement défendu. | The e5 pawn is firmly defended.
c3 | Ce coup prépare d4 et offre la case c2 au fou. | This prepares d4 and gives the bishop the c2 square.
O-O | C’est la position de base de l’Espagnole fermée. | This is the basic position of the Closed Ruy Lopez.

# ecossaise | w | Partie écossaise | Scotch Game | Ouvrir le centre dès le troisième coup pour un jeu direct. | Open the centre on move three for direct play.
e4 | Le pion occupe le centre. | The pawn takes the centre.
e5 | Les Noirs répondent au centre. | Black answers in the centre.
Nf3 | Le cavalier attaque e5. | The knight attacks e5.
Nc6 | Le cavalier défend e5. | The knight defends e5.
d4 | Les Blancs ouvrent le centre tout de suite. | White opens the centre at once.
exd4 | Les Noirs échangent, sinon leur centre est sous pression. | Black exchanges, otherwise their centre comes under pressure.
Nxd4 | Le cavalier reprend et domine le centre. | The knight recaptures and dominates the centre.
Bc5 | Le fou se développe en attaquant le cavalier d4. | The bishop develops and attacks the d4 knight.
Be3 | Le fou défend le cavalier et menace de prendre c6 en découvrant l’attaque sur c5. | The bishop defends the knight and threatens to take on c6, uncovering an attack on c5.
Qf6 | La dame ajoute un attaquant sur d4. | The queen adds an attacker on d4.
c3 | Le pion soutient d4 une fois pour toutes. | The pawn supports d4 once and for all.
Nge7 | L’autre cavalier soutient c6 et laisse les Noirs roquer. | The other knight supports c6 and lets Black castle.
Bc4 | Le fou prend une diagonale active vers f7, et les Blancs peuvent roquer. | The bishop takes an active diagonal towards f7, and White can castle.

# gambit-dame | w | Gambit dame refusé | Queen’s Gambit Declined | Attaquer d5 avec le pion c pour gagner de l’espace au centre. | Attack d5 with the c-pawn to gain space in the centre.
d4 | Le pion occupe le centre, déjà protégé par la dame. | The pawn takes the centre, already protected by the queen.
d5 | Les Noirs empêchent e4. | Black stops e4.
c4 | Les Blancs attaquent d5. S’ils perdent le pion c4, ils peuvent en général le reprendre. | White attacks d5. If the c4 pawn is taken, White can usually win it back.
e6 | Les Noirs tiennent d5, mais enferment leur fou c8. | Black holds d5, but shuts in the c8 bishop.
Nc3 | Le cavalier ajoute de la pression sur d5. | The knight adds pressure on d5.
Nf6 | Le cavalier défend d5 et contrôle e4. | The knight defends d5 and controls e4.
Bg5 | Le fou cloue le cavalier, défenseur de d5. | The bishop pins the knight, a defender of d5.
Be7 | Les Noirs annulent le clouage. | Black breaks the pin.
e3 | Les Blancs protègent c4 et libèrent leur fou f1. | White protects c4 and frees the f1 bishop.
O-O | Le roi noir se met à l’abri. | The black king gets to safety.
Nf3 | Le dernier cavalier se développe et contrôle e5. | The last knight develops and controls e5.
Nbd7 | Le cavalier soutient f6 et prépare c5. | The knight supports f6 and prepares c5.
Rc1 | La tour se place sur la colonne c, qui s’ouvrira souvent. | The rook goes to the c-file, which will often open.
c6 | Les Noirs renforcent d5. Leur plan : prendre c4 puis jouer e5 ou c5. | Black reinforces d5. The plan: take on c4, then play e5 or c5.

# londres | w | Système de Londres | London System | Installer toujours la même structure solide : pions d4, e3, c3 et fou f4. | Always set up the same solid structure: pawns on d4, e3, c3 and bishop on f4.
d4 | Le pion occupe le centre. | The pawn takes the centre.
d5 | Les Noirs font de même. | Black does the same.
Bf4 | Le fou sort avant e3, sinon il resterait enfermé. | The bishop comes out before e3, otherwise it would be shut in.
Nf6 | Les Noirs se développent et contrôlent e4. | Black develops and controls e4.
e3 | Le pion soutient d4 et ouvre la voie au fou f1. | The pawn supports d4 and opens the way for the f1 bishop.
c5 | Les Noirs attaquent le centre blanc. | Black attacks White’s centre.
c3 | La chaîne de pions b2, c3, d4 est très solide. | The pawn chain b2, c3, d4 is very solid.
Nc6 | Les Noirs ajoutent de la pression sur d4. | Black adds pressure on d4.
Nd2 | Le cavalier passe par d2 pour contrôler e4 et c4. | The knight goes to d2 to control e4 and c4.
e6 | Les Noirs préparent la sortie du fou f8. | Black prepares to bring out the f8 bishop.
Ngf3 | Le cavalier contrôle e5, future case forte des Blancs. | The knight controls e5, a future strong square for White.
Bd6 | Les Noirs proposent d’échanger le bon fou des Blancs. | Black offers to exchange White’s good bishop.
Bg3 | Le fou recule : si les Noirs prennent, hxg3 ouvre la colonne h. | The bishop retreats: if Black takes, hxg3 opens the h-file.
O-O | Le roi noir se met à l’abri. | The black king gets to safety.
Bd3 | Le fou vise h7. Le plan : jouer Ce5, puis attaquer le roi. | The bishop aims at h7. The plan: play Ne5, then attack the king.

# anglaise | w | Partie anglaise | English Opening | Contrôler d5 depuis l’aile, avec un fou puissant en g2. | Control d5 from the flank, with a powerful bishop on g2.
c4 | Le pion contrôle d5 sans occuper le centre. | The pawn controls d5 without occupying the centre.
e5 | Les Noirs prennent le centre : c’est une Sicilienne avec les couleurs inversées. | Black takes the centre: this is a Sicilian with colours reversed.
Nc3 | Le cavalier renforce le contrôle de d5. | The knight strengthens control of d5.
Nf6 | Les Noirs préparent la poussée d5. | Black prepares the d5 push.
Nf3 | Le cavalier attaque e5. | The knight attacks e5.
Nc6 | Le cavalier défend e5. | The knight defends e5.
g3 | Les Blancs préparent le fou en g2. | White prepares the bishop on g2.
d5 | Les Noirs ouvrent le centre. | Black opens the centre.
cxd5 | Les Blancs échangent un pion de l’aile contre un pion du centre. | White trades a flank pawn for a centre pawn.
Nxd5 | Le cavalier reprend au centre. | The knight recaptures in the centre.
Bg2 | Le fou domine la grande diagonale, jusqu’à b7. | The bishop rules the long diagonal, all the way to b7.
Nb6 | Le cavalier quitte la diagonale du fou et surveille d5 et c4. | The knight leaves the bishop’s diagonal and watches d5 and c4.
O-O | Le roi est à l’abri derrière le fou g2. | The king is safe behind the g2 bishop.
Be7 | Les Noirs préparent le roque. Les Blancs joueront sur la colonne c et à l’aile dame. | Black prepares to castle. White will play on the c-file and the queenside.

# sicilienne | b | Défense sicilienne, Najdorf | Sicilian Defence, Najdorf | Refuser la symétrie pour jouer le gain avec les Noirs. | Avoid symmetry and play for a win with Black.
e4 | Les Blancs occupent le centre. | White takes the centre.
c5 | Les Noirs contrôlent d4 avec un pion de l’aile. | Black controls d4 with a flank pawn.
Nf3 | Les Blancs préparent d4. | White prepares d4.
d6 | Le pion contrôle e5 et libère le fou c8. | The pawn controls e5 and frees the c8 bishop.
d4 | Les Blancs ouvrent le centre. | White opens the centre.
cxd4 | Les Noirs échangent leur pion c contre un pion du centre. | Black trades the c-pawn for a centre pawn.
Nxd4 | Le cavalier reprend au centre. | The knight recaptures in the centre.
Nf6 | Le cavalier attaque e4 et oblige les Blancs à le défendre. | The knight attacks e4 and forces White to defend it.
Nc3 | Le cavalier protège e4. | The knight protects e4.
a6 | Le coup de la Najdorf : il interdit b5 aux pièces blanches et prépare b5. | The Najdorf move: it keeps White’s pieces off b5 and prepares b5.
Be2 | Les Blancs se développent calmement et préparent le roque. | White develops calmly and prepares to castle.
e5 | Les Noirs chassent le cavalier et gagnent de l’espace. | Black chases the knight and gains space.
Nb3 | Le cavalier se retire. | The knight steps back.
Be7 | Les Noirs préparent le roque, puis le jeu sur la colonne c. | Black prepares to castle, then to play on the c-file.

# francaise | b | Défense française, avance | French Defence, Advance | Laisser les Blancs avancer, puis attaquer la base de leur chaîne de pions en d4. | Let White advance, then attack the base of their pawn chain on d4.
e4 | Les Blancs occupent le centre. | White takes the centre.
e6 | Les Noirs préparent d5, avec un soutien solide. | Black prepares d5, with solid support.
d4 | Les Blancs prennent tout le centre. | White takes the whole centre.
d5 | Les Noirs attaquent e4. | Black attacks e4.
e5 | Les Blancs avancent et gagnent de l’espace. | White advances and gains space.
c5 | Le coup clé : attaquer d4, la base de la chaîne. | The key move: attack d4, the base of the chain.
c3 | Les Blancs soutiennent d4. | White supports d4.
Nc6 | Le cavalier ajoute un attaquant sur d4. | The knight adds an attacker on d4.
Nf3 | Les Blancs ajoutent un défenseur. | White adds a defender.
Qb6 | La dame attaque d4 et b2 à la fois. | The queen attacks d4 and b2 at the same time.
a3 | Les Blancs préparent b4 pour gagner de l’espace. | White prepares b4 to gain space.
Nh6 | Le cavalier part vers f5, où il attaquera encore d4. | The knight heads for f5, where it will attack d4 again.
b4 | Les Blancs gagnent de l’espace et attaquent le pion c5. | White gains space and attacks the c5 pawn.
cxd4 | Les Noirs échangent pour fixer la faiblesse en d4. | Black exchanges to fix the weakness on d4.
cxd4 | Les Blancs reprennent, mais d4 n’a plus de pion pour le défendre. | White recaptures, but no pawn defends d4 any more.
Nf5 | Trois pièces noires attaquent d4 : le plan a réussi. | Three black pieces attack d4: the plan has worked.

# caro-kann | b | Défense Caro-Kann, classique | Caro-Kann Defence, Classical | Une structure solide, sans enfermer le fou c8. | A solid structure that does not shut in the c8 bishop.
e4 | Les Blancs occupent le centre. | White takes the centre.
c6 | Les Noirs préparent d5 en gardant la diagonale du fou c8 ouverte. | Black prepares d5 and keeps the c8 bishop’s diagonal open.
d4 | Les Blancs prennent tout le centre. | White takes the whole centre.
d5 | Les Noirs attaquent e4. | Black attacks e4.
Nc3 | Le cavalier défend e4. | The knight defends e4.
dxe4 | Les Noirs échangent pour libérer leur jeu. | Black exchanges to free their game.
Nxe4 | Le cavalier reprend au centre. | The knight recaptures in the centre.
Bf5 | Le fou sort avant e6 en attaquant le cavalier. | The bishop comes out before e6 and attacks the knight.
Ng3 | Le cavalier attaque le fou à son tour. | The knight attacks the bishop in turn.
Bg6 | Le fou recule sur une bonne diagonale. | The bishop retreats to a good diagonal.
h4 | Les Blancs menacent d’enfermer le fou avec h5. | White threatens to trap the bishop with h5.
h6 | Ce coup offre la case h7 au fou. | This gives the bishop the h7 square.
Nf3 | Le cavalier se développe et vise e5. | The knight develops and eyes e5.
Nd7 | Le cavalier contrôle e5 et prépare Cf6. | The knight controls e5 and prepares Nf6.
h5 | Les Blancs gagnent de l’espace à l’aile roi. | White gains space on the kingside.
Bh7 | Le fou est en sécurité. | The bishop is safe.
Bd3 | Les Blancs proposent d’échanger ce bon fou. | White offers to exchange this good bishop.
Bxd3 | Les Noirs acceptent l’échange. | Black accepts the exchange.
Qxd3 | La dame reprend. | The queen recaptures.
e6 | Structure solide, aucun problème de fou : l’ouverture est réussie. | A solid structure and no bishop problem: the opening is a success.

# scandinave | b | Défense scandinave | Scandinavian Defence | Attaquer e4 au premier coup, avec peu de théorie à retenir. | Attack e4 on move one, with little theory to remember.
e4 | Les Blancs occupent le centre. | White takes the centre.
d5 | Les Noirs attaquent e4 tout de suite. | Black attacks e4 at once.
exd5 | Les Blancs prennent. | White takes.
Qxd5 | La dame reprend, même si elle sort tôt. | The queen recaptures, even though it comes out early.
Nc3 | Les Blancs gagnent un temps en attaquant la dame. | White gains time by attacking the queen.
Qa5 | La dame se met à l’abri et reste active. | The queen finds a safe square and stays active.
d4 | Les Blancs occupent le centre. | White takes the centre.
Nf6 | Le cavalier contrôle e4 et d5. | The knight controls e4 and d5.
Nf3 | Les Blancs se développent. | White develops.
Bf5 | Le fou sort avant e6, sinon il serait enfermé. | The bishop comes out before e6, otherwise it would be shut in.
Bc4 | Le fou vise f7. | The bishop aims at f7.
e6 | Ce coup bloque la diagonale du fou c4 et libère le fou f8. | This blocks the c4 bishop’s diagonal and frees the f8 bishop.
Bd2 | Les Blancs préparent un saut du cavalier c3 qui attaquerait la dame. | White prepares a jump of the c3 knight that would attack the queen.
c6 | Ce coup contrôle d5 et ouvre une retraite à la dame par c7 ou d8. | This controls d5 and gives the queen a way back to c7 or d8.

# slave | b | Défense slave | Slav Defence | Défendre d5 avec le pion c pour garder le fou c8 libre. | Defend d5 with the c-pawn to keep the c8 bishop free.
d4 | Les Blancs occupent le centre. | White takes the centre.
d5 | Les Noirs empêchent e4. | Black stops e4.
c4 | Les Blancs attaquent d5. | White attacks d5.
c6 | Le pion défend d5 sans bloquer le fou c8. | The pawn defends d5 without blocking the c8 bishop.
Nf3 | Les Blancs se développent. | White develops.
Nf6 | Le cavalier défend d5 et contrôle e4. | The knight defends d5 and controls e4.
Nc3 | Le cavalier ajoute de la pression sur d5. | The knight adds pressure on d5.
dxc4 | Les Noirs prennent, avec l’idée de défendre c4 par b5. | Black takes, with the idea of defending c4 with b5.
a4 | Les Blancs empêchent b5 pour reprendre le pion. | White stops b5 in order to win the pawn back.
Bf5 | Le fou sort et contrôle e4. | The bishop comes out and controls e4.
e3 | Les Blancs vont reprendre en c4. | White is about to recapture on c4.
e6 | Les Noirs libèrent leur autre fou, maintenant que le premier est sorti. | Black frees the other bishop, now that the first one is out.
Bxc4 | Les Blancs récupèrent le pion. | White wins the pawn back.
Bb4 | Le fou met le cavalier c3 sous pression et permet le roque. | The bishop puts pressure on the c3 knight and allows castling.

# est-indienne | b | Défense est-indienne | King’s Indian Defence | Laisser le centre aux Blancs, puis le frapper et attaquer leur roi. | Give White the centre, then strike at it and attack their king.
d4 | Les Blancs occupent le centre. | White takes the centre.
Nf6 | Le cavalier empêche e4 pour le moment. | The knight stops e4 for now.
c4 | Les Blancs gagnent de l’espace. | White gains space.
g6 | Les Noirs préparent le fou en g7. | Black prepares the bishop on g7.
Nc3 | Les Blancs préparent e4. | White prepares e4.
Bg7 | Le fou vise le centre depuis la grande diagonale. | The bishop targets the centre from the long diagonal.
e4 | Les Blancs ont un très grand centre. | White has a very large centre.
d6 | Ce coup empêche e5 et prépare la riposte. | This stops e5 and prepares the counterattack.
Nf3 | Les Blancs se développent. | White develops.
O-O | Les Noirs mettent leur roi à l’abri avant d’ouvrir le jeu. | Black gets the king safe before opening the game.
Be2 | Les Blancs préparent le roque. | White prepares to castle.
e5 | Le coup clé : les Noirs attaquent d4. Si les Blancs prennent deux fois en e5, le pion se regagne. | The key move: Black attacks d4. If White wins the e5 pawn, Black can win one back.
O-O | Les Blancs roquent. | White castles.
Nc6 | Les Noirs augmentent la pression sur d4. | Black increases the pressure on d4.
d5 | Les Blancs ferment le centre et attaquent le cavalier. | White closes the centre and attacks the knight.
Ne7 | Le cavalier passe à l’aile roi. Le plan : jouer f5 et attaquer. | The knight moves to the kingside. The plan: play f5 and attack.
`;

const OPENINGS = RAW_OPENINGS.trim().split(/\n(?=#)/).map(block => {
  const [head, ...lines] = block.trim().split('\n').map(line => line.replace(/^# /, '').split(' | '));
  const pick = (fr, en) => LANG === 'en' ? en : fr;
  const [id, side, nameFr, nameEn, ideaFr, ideaEn] = head;
  return { id, side, name: pick(nameFr, nameEn), idea: pick(ideaFr, ideaEn), moves: lines.map(([san, fr, en]) => ({ san, why: pick(fr, en) })) };
});

Object.assign(EN, {
  'Ouvertures d’échecs': 'Chess openings',
  '{0} ouvertures classiques, expliquées coup par coup.': '{0} classic openings, explained move by move.',
  'S’entraîner au hasard': 'Practise a random one',
  'Avec les Blancs': 'With White',
  'Avec les Noirs': 'With Black',
  'À revoir': 'To review',
  'Toutes les ouvertures': 'All openings',
  'Découvrir': 'Learn',
  'S’entraîner': 'Practise',
  'Échiquier': 'Chessboard',
  'Échiquier après {0}': 'Chessboard after {0}',
  'Position de départ': 'Starting position',
  'Coup précédent': 'Previous move',
  'Coup suivant': 'Next move',
  'Dernière position': 'Final position',
  'Avancez coup par coup avec les boutons ou les flèches du clavier.': 'Step through the moves with the buttons or the arrow keys.',
  'À vous de jouer : trouvez le coup {0} des Blancs.': 'Your turn: find White’s move {0}.',
  'À vous de jouer : trouvez le coup {0} des Noirs.': 'Your turn: find Black’s move {0}.',
  'Les Blancs répondent…': 'White is replying…',
  'Les Noirs répondent…': 'Black is replying…',
  'Les Blancs commencent…': 'White starts…',
  'Touchez une pièce puis sa case d’arrivée, ou faites-la glisser.': 'Tap a piece, then its destination, or drag it.',
  '{0} est possible, mais ce n’est pas le coup de cette ouverture.': '{0} is possible, but it is not the move in this opening.',
  'La pièce à jouer est entourée.': 'The piece to move is outlined.',
  'Le coup à jouer est {0}.': 'The move to play is {0}.',
  'Voir le coup': 'Show the move',
  'Sans faute.': 'No mistakes.',
  '1 coup à revoir.': '1 move to review.',
  '{0} coups à revoir.': '{0} moves to review.',
  'Recommencer': 'Start again',
  'Une autre ouverture': 'Another opening',
  'case vide': 'empty square',
  'roi blanc': 'white king', 'dame blanche': 'white queen', 'tour blanche': 'white rook',
  'fou blanc': 'white bishop', 'cavalier blanc': 'white knight', 'pion blanc': 'white pawn',
  'roi noir': 'black king', 'dame noire': 'black queen', 'tour noire': 'black rook',
  'fou noir': 'black bishop', 'cavalier noir': 'black knight', 'pion noir': 'black pawn',
});

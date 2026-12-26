/* Contenu à réviser, en anglais. Remplace les textes de data.js, langues-data.js et maths-data.js quand le site est en anglais.
   Les codes et identifiants ne changent pas : les erreurs enregistrées sont les mêmes dans les deux langues.
   Lieux : code|nom|capitale|autres noms acceptés|autres capitales acceptées. Un lieu absent s'écrit comme en français. */
if (LANG === 'en') {
  const PLACES = `
za|South Africa|Pretoria||Cape Town;Bloemfontein
dz|Algeria|Algiers
bj|Benin|Porto-Novo
cm|Cameroon|Yaoundé
cv|Cape Verde|Praia|Cabo Verde
km|Comoros|Moroni
cg|Republic of the Congo|Brazzaville|Congo;Congo-Brazzaville
cd|Democratic Republic of the Congo|Kinshasa|DRC;DR Congo;Congo-Kinshasa
ci|Ivory Coast|Yamoussoukro|Côte d’Ivoire
eg|Egypt|Cairo
er|Eritrea|Asmara
et|Ethiopia|Addis Ababa
gm|Gambia|Banjul
gn|Guinea|Conakry
gw|Guinea-Bissau|Bissau
gq|Equatorial Guinea|Ciudad de la Paz||Malabo;Djibloho;Oyala
ly|Libya|Tripoli
mg|Madagascar|Antananarivo||Tananarive
ma|Morocco|Rabat
mu|Mauritius|Port Louis
mr|Mauritania|Nouakchott
na|Namibia|Windhoek
ug|Uganda|Kampala
st|São Tomé and Príncipe|São Tomé|São Tomé
sn|Senegal|Dakar
so|Somalia|Mogadishu
sd|Sudan|Khartoum
ss|South Sudan|Juba
tz|Tanzania|Dodoma
td|Chad|N’Djamena
tn|Tunisia|Tunis
zm|Zambia|Lusaka
cf|Central African Republic|Bangui|CAR
ag|Antigua and Barbuda|Saint John’s|Antigua & Barbuda;Antigua
ar|Argentina|Buenos Aires
bb|Barbados|Bridgetown
bo|Bolivia|Sucre||La Paz
br|Brazil|Brasília
cl|Chile|Santiago||Santiago de Chile
co|Colombia|Bogotá
cu|Cuba|Havana
dm|Dominica|Roseau
do|Dominican Republic|Santo Domingo
ec|Ecuador|Quito
us|United States|Washington, D.C.|USA;US;United States of America;America|Washington;Washington DC
gd|Grenada|Saint George’s
gt|Guatemala|Guatemala City||Guatemala
ht|Haiti|Port-au-Prince
jm|Jamaica|Kingston
mx|Mexico|Mexico City
pa|Panama|Panama City||Panama
py|Paraguay|Asunción
pe|Peru|Lima
kn|Saint Kitts and Nevis|Basseterre|Saint Kitts & Nevis;Saint Kitts
lc|Saint Lucia|Castries
vc|Saint Vincent and the Grenadines|Kingstown|Saint Vincent & the Grenadines;Saint Vincent
sv|El Salvador|San Salvador|Salvador
tt|Trinidad and Tobago|Port of Spain|Trinidad & Tobago;Trinidad
af|Afghanistan|Kabul
sa|Saudi Arabia|Riyadh
am|Armenia|Yerevan
az|Azerbaijan|Baku
bh|Bahrain|Manama
bd|Bangladesh|Dhaka||Dacca
bt|Bhutan|Thimphu
mm|Myanmar|Naypyidaw|Burma
kh|Cambodia|Phnom Penh
cn|China|Beijing||Peking
kp|North Korea|Pyongyang
kr|South Korea|Seoul
ae|United Arab Emirates|Abu Dhabi|UAE;Emirates
ge|Georgia|Tbilisi
in|India|New Delhi||Delhi
id|Indonesia|Jakarta
iq|Iraq|Baghdad
ir|Iran|Tehran
il|Israel|Jerusalem
jp|Japan|Tokyo
jo|Jordan|Amman
kg|Kyrgyzstan|Bishkek
kw|Kuwait|Kuwait City||Kuwait
lb|Lebanon|Beirut
my|Malaysia|Kuala Lumpur
mn|Mongolia|Ulaanbaatar||Ulan Bator
np|Nepal|Kathmandu
om|Oman|Muscat
uz|Uzbekistan|Tashkent
ps|Palestine|Ramallah||East Jerusalem
ph|Philippines|Manila
sg|Singapore|Singapore
sy|Syria|Damascus
tj|Tajikistan|Dushanbe
tw|Taiwan|Taipei
th|Thailand|Bangkok
tl|Timor-Leste|Dili|East Timor
tm|Turkmenistan|Ashgabat
tr|Turkey|Ankara|Türkiye
vn|Vietnam|Hanoi|Viet Nam
ye|Yemen|Sanaa||Sana’a
al|Albania|Tirana
de|Germany|Berlin
ad|Andorra|Andorra la Vella
at|Austria|Vienna
be|Belgium|Brussels
by|Belarus|Minsk
ba|Bosnia and Herzegovina|Sarajevo|Bosnia & Herzegovina;Bosnia
bg|Bulgaria|Sofia
cy|Cyprus|Nicosia
hr|Croatia|Zagreb
dk|Denmark|Copenhagen
es|Spain|Madrid
ee|Estonia|Tallinn
fi|Finland|Helsinki
gr|Greece|Athens
hu|Hungary|Budapest
ie|Ireland|Dublin
is|Iceland|Reykjavik
it|Italy|Rome
lv|Latvia|Riga
lt|Lithuania|Vilnius
mk|North Macedonia|Skopje|Macedonia
mt|Malta|Valletta
md|Moldova|Chișinău
me|Montenegro|Podgorica
no|Norway|Oslo
nl|Netherlands|Amsterdam|Holland
pl|Poland|Warsaw
pt|Portugal|Lisbon
ro|Romania|Bucharest
gb|United Kingdom|London|UK;Great Britain
ru|Russia|Moscow
sm|San Marino|San Marino
rs|Serbia|Belgrade
sk|Slovakia|Bratislava
si|Slovenia|Ljubljana
se|Sweden|Stockholm
ch|Switzerland|Bern
cz|Czechia|Prague|Czech Republic
ua|Ukraine|Kyiv||Kiev
va|Vatican City|Vatican City|Vatican;Holy See|Vatican
au|Australia|Canberra
fj|Fiji|Suva
ki|Kiribati|South Tarawa||Tarawa
mh|Marshall Islands|Majuro
sb|Solomon Islands|Honiara
fm|Micronesia|Palikir|Federated States of Micronesia
nz|New Zealand|Wellington
pw|Palau|Ngerulmud||Melekeok
pg|Papua New Guinea|Port Moresby|PNG
vu|Vanuatu|Port Vila
us-ca|California|Sacramento
us-nc|North Carolina|Raleigh
us-sc|South Carolina|Columbia
us-nd|North Dakota|Bismarck
us-sd|South Dakota|Pierre
us-fl|Florida|Tallahassee
us-ga|Georgia|Atlanta
us-hi|Hawaii|Honolulu
us-la|Louisiana|Baton Rouge
us-nm|New Mexico|Santa Fe
us-pa|Pennsylvania|Harrisburg
us-va|Virginia|Richmond
us-wv|West Virginia|Charleston
us-wa|Washington|Olympia|Washington State
fr-27|Burgundy-Franche-Comté|Dijon|Bourgogne-Franche-Comté
fr-53|Brittany|Rennes|Bretagne
fr-94|Corsica|Ajaccio|Corse
fr-28|Normandy|Rouen|Normandie
fr-76|Occitania|Toulouse|Occitanie
fr-93|Provence-Alpes-Côte d’Azur|Marseille|PACA
fr-03|French Guiana|Cayenne|Guyane
fr-04|Réunion|Saint-Denis|La Réunion
`;
  const PLACE_NOTES = {
    gq: 'Official capital since January 2026; it was previously Malabo, still accepted here.',
    za: 'Three capitals: Pretoria (executive), Cape Town (parliament), Bloemfontein (judiciary).',
    bo: 'Sucre is the constitutional capital; the government sits in La Paz.',
    nl: 'Amsterdam is the capital; the government sits in The Hague.',
    lk: 'Colombo remains the commercial capital.',
    il: 'Disputed status: most countries have their embassy in Tel Aviv.',
    ps: 'Ramallah is the administrative centre; East Jerusalem is the claimed capital.',
    sz: 'Mbabane is the administrative capital, Lobamba the royal and legislative capital.',
    ci: 'Abidjan is the economic capital.',
    bj: 'The government sits in Cotonou.',
    xk: 'Independence recognised by only some countries.',
    tw: 'State with limited international recognition.',
    pw: 'Ngerulmud is in the state of Melekeok.',
    nr: 'No official capital: Yaren is the seat of government.',
  };
  const places = new Map(PLACES.trim().split('\n').map(line => {
    const [code, name, capital, names = '', capitals = ''] = line.split('|');
    const list = s => s ? s.split(';') : [];
    return [code, { name, capital, names: list(names), capitals: list(capitals) }];
  }));
  DATASETS.world.label = 'World countries';
  DATASETS.us.label = 'US states';
  DATASETS.fr.label = 'Regions of France';
  for (const { items } of Object.values(DATASETS)) {
    for (const i of items) Object.assign(i, places.get(i.code), { note: PLACE_NOTES[i.code] || '' });
    const groups = [...new Set(items.map(i => i.group))];
    items.sort((a, b) => groups.indexOf(a.group) - groups.indexOf(b.group) || a.name.localeCompare(b.name, 'en'));
  }

  /* Onglet Langues */
  const NAMES = { fr: 'French', en: 'English', es: 'Spanish', de: 'German', ro: 'Romanian', ar: 'Arabic' };
  for (const [code, name] of Object.entries(NAMES)) LANGUAGES[code].label = name;
  LANGUAGES.ar.note = 'Standard Arabic. Verbs are in the present tense, third person: يَقول, “he says”. When typing, both the Arabic alphabet and the pronunciation in Latin letters are accepted.';
  // Précisions sur les mots français : l'explication est traduite, l'exemple reste en français.
  const HINTS = {
    'direction ou lieu': 'direction or place', 'devant un nom : ce livre': 'before a noun: ce livre', 'employé seul': 'used on its own',
    'une nouvelle fois': 'once more', 'existence : il y a du pain': 'existence: il y a du pain',
    'article masculin': 'masculine article', 'article féminin': 'feminine article', 'article pluriel': 'plural article',
    'possessif : leur maison': 'possessive: leur maison', 'identique : le même jour': 'identical: le même jour',
    'négation dans une phrase': 'negation in a sentence', 'contraire de oui': 'opposite of oui', 'choix : thé ou café': 'choice: thé ou café',
    'lieu : où es-tu ?': 'place: où es-tu ?', 'endroit, lieu': 'spot, location', 'davantage': 'a greater amount',
    'une certaine quantité': 'a certain amount', 'question sur une personne': 'question about a person', 'condition : si tu viens': 'condition: si tu viens',
    'soit l’un, soit l’autre': 'as in: soit l’un, soit l’autre', 'verbe être': 'verb être', 'celui qui passe': 'the kind that passes',
    'le nombre': 'the number', 'article : un livre': 'article: un livre', 'sert aussi à former le futur': 'also used to form the future',
  };
  for (const w of WORDS) {
    w.hint = HINTS[w.hint] || w.hint;
    w.in.fr.all = w.in.fr.all.map(s => s.replace('(déterminant)', '(article)'));
    // Prononciation de l'arabe : « ou » et « ch » du français deviennent « u » et « sh ».
    if (w.in.ar) w.in.ar.read = w.in.ar.read.replace(/oū/g, 'ū').replace(/ou/g, 'u').replace(/ch/g, 'sh');
  }

  /* Onglet Maths */
  Object.assign(FORMULA_THEMES, { der: 'Derivatives', int: 'Integrals', trig: 'Trigonometry' });
  const FORMULA_TEXTS = {
    'Fonctions usuelles': 'Common functions', 'Opérations et fonctions composées': 'Operations and composite functions',
    'Primitives usuelles': 'Common antiderivatives', 'Primitives de fonctions composées': 'Antiderivatives of composite functions',
    'Propriétés de l’intégrale': 'Properties of the integral', 'Dans un triangle': 'In a triangle', 'Relations de base': 'Basic identities',
    'Valeurs remarquables': 'Special values', 'Angles associés': 'Related angles', 'Addition et duplication': 'Sum and double angles', 'Produits et sommes': 'Products and sums',
    'k constante': 'k constant', 'x > 0, a > 0 et a ≠ 1': 'x > 0, a > 0 and a ≠ 1', 'a > 0 et a ≠ 1': 'a > 0 and a ≠ 1',
    'dérivée d’une fonction composée': 'chain rule', 'F est une primitive de f': 'F is an antiderivative of f', 'intégration par parties': 'integration by parts',
    'changement de variable t = u(x)': 'substitution t = u(x)', 'linéarité, α et β constantes': 'linearity, α and β constant',
    'relation de Chasles': 'additivity over intervals', 'sur l’intervalle [a ; b]': 'on the interval [a, b]', 'triangle rectangle': 'right-angled triangle',
    'loi des cosinus (Al-Kashi), côté a opposé à l’angle A': 'law of cosines, side a opposite angle A', 'loi des sinus, côté a opposé à l’angle A': 'law of sines, side a opposite angle A',
    'aussi égal à 2 cos² a − 1 et à 1 − 2 sin² a': 'also equal to 2 cos² a − 1 and to 1 − 2 sin² a',
  };
  const tex = s => s.replaceAll('opposé', 'opposite').replaceAll('hypoténuse', 'hypotenuse').replace('Valeur moyenne de ', 'Mean value of ').replace(/\\widehat\{(\w)\}/g, ' $1');
  for (const f of FORMULAS) {
    f.group = FORMULA_TEXTS[f.group] || f.group;
    f.note = FORMULA_TEXTS[f.note] || f.note;
    f.left = tex(f.left); f.right = tex(f.right); f.wrong = f.wrong.map(tex);
  }
}

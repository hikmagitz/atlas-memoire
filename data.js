/* Données de révision.
   Format : code|identifiant carte|nom|capitale|groupe|autres noms acceptés|autres capitales acceptées
   (les variantes sont séparées par « ; ») */

const RAW_WORLD = `
za|710|Afrique du Sud|Pretoria|Afrique||Le Cap;Bloemfontein
dz|012|Algérie|Alger|Afrique
ao|024|Angola|Luanda|Afrique
bj|204|Bénin|Porto-Novo|Afrique
bw|072|Botswana|Gaborone|Afrique
bf|854|Burkina Faso|Ouagadougou|Afrique|Burkina
bi|108|Burundi|Gitega|Afrique
cm|120|Cameroun|Yaoundé|Afrique
cv|132|Cap-Vert|Praia|Afrique|Cabo Verde
km|174|Comores|Moroni|Afrique
cg|178|Congo|Brazzaville|Afrique|Congo-Brazzaville;République du Congo
cd|180|République démocratique du Congo|Kinshasa|Afrique|RDC;RD Congo;Congo-Kinshasa
ci|384|Côte d’Ivoire|Yamoussoukro|Afrique
dj|262|Djibouti|Djibouti|Afrique
eg|818|Égypte|Le Caire|Afrique
er|232|Érythrée|Asmara|Afrique
sz|748|Eswatini|Mbabane|Afrique|Swaziland|Lobamba
et|231|Éthiopie|Addis-Abeba|Afrique
ga|266|Gabon|Libreville|Afrique
gm|270|Gambie|Banjul|Afrique
gh|288|Ghana|Accra|Afrique
gn|324|Guinée|Conakry|Afrique
gw|624|Guinée-Bissau|Bissau|Afrique
gq|226|Guinée équatoriale|Ciudad de la Paz|Afrique||Malabo;Djibloho;Oyala
ke|404|Kenya|Nairobi|Afrique
ls|426|Lesotho|Maseru|Afrique
lr|430|Liberia|Monrovia|Afrique
ly|434|Libye|Tripoli|Afrique
mg|450|Madagascar|Antananarivo|Afrique||Tananarive
mw|454|Malawi|Lilongwe|Afrique
ml|466|Mali|Bamako|Afrique
ma|504|Maroc|Rabat|Afrique
mu|480|Maurice|Port-Louis|Afrique|Île Maurice
mr|478|Mauritanie|Nouakchott|Afrique
mz|508|Mozambique|Maputo|Afrique
na|516|Namibie|Windhoek|Afrique
ne|562|Niger|Niamey|Afrique
ng|566|Nigeria|Abuja|Afrique
ug|800|Ouganda|Kampala|Afrique
rw|646|Rwanda|Kigali|Afrique
st|678|Sao Tomé-et-Principe|São Tomé|Afrique|Sao Tomé
sn|686|Sénégal|Dakar|Afrique
sc|690|Seychelles|Victoria|Afrique
sl|694|Sierra Leone|Freetown|Afrique
so|706|Somalie|Mogadiscio|Afrique
sd|729|Soudan|Khartoum|Afrique
ss|728|Soudan du Sud|Djouba|Afrique||Juba
tz|834|Tanzanie|Dodoma|Afrique
td|148|Tchad|N’Djaména|Afrique
tg|768|Togo|Lomé|Afrique
tn|788|Tunisie|Tunis|Afrique
zm|894|Zambie|Lusaka|Afrique
zw|716|Zimbabwe|Harare|Afrique
cf|140|République centrafricaine|Bangui|Afrique|Centrafrique
ag|028|Antigua-et-Barbuda|Saint John’s|Amérique
ar|032|Argentine|Buenos Aires|Amérique
bs|044|Bahamas|Nassau|Amérique
bb|052|Barbade|Bridgetown|Amérique
bz|084|Belize|Belmopan|Amérique
bo|068|Bolivie|Sucre|Amérique||La Paz
br|076|Brésil|Brasilia|Amérique
ca|124|Canada|Ottawa|Amérique
cl|152|Chili|Santiago|Amérique||Santiago du Chili
co|170|Colombie|Bogota|Amérique
cr|188|Costa Rica|San José|Amérique
cu|192|Cuba|La Havane|Amérique
dm|212|Dominique|Roseau|Amérique
do|214|République dominicaine|Saint-Domingue|Amérique
ec|218|Équateur|Quito|Amérique
us|840|États-Unis|Washington|Amérique|USA;États-Unis d’Amérique|Washington DC;Washington D.C.
gd|308|Grenade|Saint-Georges|Amérique||Saint George’s
gt|320|Guatemala|Guatemala|Amérique||Guatemala City;Ciudad de Guatemala
gy|328|Guyana|Georgetown|Amérique
ht|332|Haïti|Port-au-Prince|Amérique
hn|340|Honduras|Tegucigalpa|Amérique
jm|388|Jamaïque|Kingston|Amérique
mx|484|Mexique|Mexico|Amérique
ni|558|Nicaragua|Managua|Amérique
pa|591|Panama|Panama|Amérique||Panama City
py|600|Paraguay|Asuncion|Amérique
pe|604|Pérou|Lima|Amérique
kn|659|Saint-Christophe-et-Niévès|Basseterre|Amérique|Saint-Kitts-et-Nevis
lc|662|Sainte-Lucie|Castries|Amérique
vc|670|Saint-Vincent-et-les-Grenadines|Kingstown|Amérique|Saint-Vincent
sv|222|Salvador|San Salvador|Amérique|El Salvador
sr|740|Suriname|Paramaribo|Amérique
tt|780|Trinité-et-Tobago|Port-d’Espagne|Amérique||Port of Spain
uy|858|Uruguay|Montevideo|Amérique
ve|862|Venezuela|Caracas|Amérique
af|004|Afghanistan|Kaboul|Asie
sa|682|Arabie saoudite|Riyad|Asie
am|051|Arménie|Erevan|Asie
az|031|Azerbaïdjan|Bakou|Asie
bh|048|Bahreïn|Manama|Asie
bd|050|Bangladesh|Dacca|Asie||Dhaka
bt|064|Bhoutan|Thimphou|Asie||Thimphu
mm|104|Birmanie|Naypyidaw|Asie|Myanmar
bn|096|Brunei|Bandar Seri Begawan|Asie
kh|116|Cambodge|Phnom Penh|Asie
cn|156|Chine|Pékin|Asie||Beijing
kp|408|Corée du Nord|Pyongyang|Asie
kr|410|Corée du Sud|Séoul|Asie
ae|784|Émirats arabes unis|Abou Dabi|Asie|Émirats;EAU|Abu Dhabi
ge|268|Géorgie|Tbilissi|Asie
in|356|Inde|New Delhi|Asie||Delhi
id|360|Indonésie|Jakarta|Asie
iq|368|Irak|Bagdad|Asie
ir|364|Iran|Téhéran|Asie
il|376|Israël|Jérusalem|Asie
jp|392|Japon|Tokyo|Asie
jo|400|Jordanie|Amman|Asie
kz|398|Kazakhstan|Astana|Asie
kg|417|Kirghizistan|Bichkek|Asie|Kirghizstan
kw|414|Koweït|Koweït|Asie||Koweït City
la|418|Laos|Vientiane|Asie
lb|422|Liban|Beyrouth|Asie
my|458|Malaisie|Kuala Lumpur|Asie
mv|462|Maldives|Malé|Asie
mn|496|Mongolie|Oulan-Bator|Asie
np|524|Népal|Katmandou|Asie
om|512|Oman|Mascate|Asie
uz|860|Ouzbékistan|Tachkent|Asie
pk|586|Pakistan|Islamabad|Asie
ps|275|Palestine|Ramallah|Asie||Jérusalem-Est
ph|608|Philippines|Manille|Asie
qa|634|Qatar|Doha|Asie
sg|702|Singapour|Singapour|Asie
lk|144|Sri Lanka|Sri Jayawardenepura Kotte|Asie||Kotte;Colombo
sy|760|Syrie|Damas|Asie
tj|762|Tadjikistan|Douchanbé|Asie
tw|158|Taïwan|Taipei|Asie
th|764|Thaïlande|Bangkok|Asie
tl|626|Timor oriental|Dili|Asie|Timor-Leste
tm|795|Turkménistan|Achgabat|Asie
tr|792|Turquie|Ankara|Asie
vn|704|Viêt Nam|Hanoï|Asie|Vietnam
ye|887|Yémen|Sanaa|Asie
al|008|Albanie|Tirana|Europe
de|276|Allemagne|Berlin|Europe
ad|020|Andorre|Andorre-la-Vieille|Europe
at|040|Autriche|Vienne|Europe
be|056|Belgique|Bruxelles|Europe
by|112|Biélorussie|Minsk|Europe|Bélarus
ba|070|Bosnie-Herzégovine|Sarajevo|Europe|Bosnie
bg|100|Bulgarie|Sofia|Europe
cy|196|Chypre|Nicosie|Europe
hr|191|Croatie|Zagreb|Europe
dk|208|Danemark|Copenhague|Europe
es|724|Espagne|Madrid|Europe
ee|233|Estonie|Tallinn|Europe
fi|246|Finlande|Helsinki|Europe
fr|250|France|Paris|Europe
gr|300|Grèce|Athènes|Europe
hu|348|Hongrie|Budapest|Europe
ie|372|Irlande|Dublin|Europe
is|352|Islande|Reykjavik|Europe
it|380|Italie|Rome|Europe
xk|Kosovo|Kosovo|Pristina|Europe
lv|428|Lettonie|Riga|Europe
li|438|Liechtenstein|Vaduz|Europe
lt|440|Lituanie|Vilnius|Europe
lu|442|Luxembourg|Luxembourg|Europe
mk|807|Macédoine du Nord|Skopje|Europe|Macédoine
mt|470|Malte|La Valette|Europe
md|498|Moldavie|Chisinau|Europe|Moldova
mc|492|Monaco|Monaco|Europe
me|499|Monténégro|Podgorica|Europe
no|578|Norvège|Oslo|Europe
nl|528|Pays-Bas|Amsterdam|Europe
pl|616|Pologne|Varsovie|Europe
pt|620|Portugal|Lisbonne|Europe
ro|642|Roumanie|Bucarest|Europe
gb|826|Royaume-Uni|Londres|Europe
ru|643|Russie|Moscou|Europe
sm|674|Saint-Marin|Saint-Marin|Europe
rs|688|Serbie|Belgrade|Europe
sk|703|Slovaquie|Bratislava|Europe
si|705|Slovénie|Ljubljana|Europe
se|752|Suède|Stockholm|Europe
ch|756|Suisse|Berne|Europe
cz|203|Tchéquie|Prague|Europe|République tchèque
ua|804|Ukraine|Kiev|Europe||Kyiv
va|336|Vatican|Cité du Vatican|Europe|Saint-Siège|Vatican
au|036|Australie|Canberra|Océanie
fj|242|Fidji|Suva|Océanie
ki|296|Kiribati|Tarawa-Sud|Océanie||Tarawa
mh|584|Îles Marshall|Majuro|Océanie|Marshall
sb|090|Îles Salomon|Honiara|Océanie|Salomon
fm|583|Micronésie|Palikir|Océanie
nr|520|Nauru|Yaren|Océanie
nz|554|Nouvelle-Zélande|Wellington|Océanie
pw|585|Palaos|Ngerulmud|Océanie|Palau|Melekeok
pg|598|Papouasie-Nouvelle-Guinée|Port Moresby|Océanie|Papouasie
ws|882|Samoa|Apia|Océanie
to|776|Tonga|Nuku’alofa|Océanie
tv|798|Tuvalu|Funafuti|Océanie
vu|548|Vanuatu|Port-Vila|Océanie
`;

const RAW_US = `
us-al|1|Alabama|Montgomery|Sud
us-ak|2|Alaska|Juneau|Ouest
us-az|4|Arizona|Phoenix|Ouest
us-ar|5|Arkansas|Little Rock|Sud
us-ca|6|Californie|Sacramento|Ouest|California
us-nc|37|Caroline du Nord|Raleigh|Sud|North Carolina
us-sc|45|Caroline du Sud|Columbia|Sud|South Carolina
us-co|8|Colorado|Denver|Ouest
us-ct|9|Connecticut|Hartford|Nord-Est
us-nd|38|Dakota du Nord|Bismarck|Midwest|North Dakota
us-sd|46|Dakota du Sud|Pierre|Midwest|South Dakota
us-de|10|Delaware|Dover|Sud
us-fl|12|Floride|Tallahassee|Sud|Florida
us-ga|13|Géorgie|Atlanta|Sud|Georgia
us-hi|15|Hawaï|Honolulu|Ouest|Hawaii
us-id|16|Idaho|Boise|Ouest
us-il|17|Illinois|Springfield|Midwest
us-in|18|Indiana|Indianapolis|Midwest
us-ia|19|Iowa|Des Moines|Midwest
us-ks|20|Kansas|Topeka|Midwest
us-ky|21|Kentucky|Frankfort|Sud
us-la|22|Louisiane|Baton Rouge|Sud|Louisiana
us-me|23|Maine|Augusta|Nord-Est
us-md|24|Maryland|Annapolis|Sud
us-ma|25|Massachusetts|Boston|Nord-Est
us-mi|26|Michigan|Lansing|Midwest
us-mn|27|Minnesota|Saint Paul|Midwest
us-ms|28|Mississippi|Jackson|Sud
us-mo|29|Missouri|Jefferson City|Midwest
us-mt|30|Montana|Helena|Ouest
us-ne|31|Nebraska|Lincoln|Midwest
us-nv|32|Nevada|Carson City|Ouest
us-nh|33|New Hampshire|Concord|Nord-Est
us-nj|34|New Jersey|Trenton|Nord-Est
us-ny|36|New York|Albany|Nord-Est
us-nm|35|Nouveau-Mexique|Santa Fe|Ouest|New Mexico
us-oh|39|Ohio|Columbus|Midwest
us-ok|40|Oklahoma|Oklahoma City|Sud
us-or|41|Oregon|Salem|Ouest
us-pa|42|Pennsylvanie|Harrisburg|Nord-Est|Pennsylvania
us-ri|44|Rhode Island|Providence|Nord-Est
us-tn|47|Tennessee|Nashville|Sud
us-tx|48|Texas|Austin|Sud
us-ut|49|Utah|Salt Lake City|Ouest
us-vt|50|Vermont|Montpelier|Nord-Est
us-va|51|Virginie|Richmond|Sud|Virginia
us-wv|54|Virginie-Occidentale|Charleston|Sud|West Virginia
us-wa|53|Washington|Olympia|Ouest|État de Washington
us-wi|55|Wisconsin|Madison|Midwest
us-wy|56|Wyoming|Cheyenne|Ouest
`;

const RAW_FR = `
fr-84|84|Auvergne-Rhône-Alpes|Lyon|Métropole
fr-27|27|Bourgogne-Franche-Comté|Dijon|Métropole
fr-53|53|Bretagne|Rennes|Métropole
fr-24|24|Centre-Val de Loire|Orléans|Métropole
fr-94|94|Corse|Ajaccio|Métropole
fr-44|44|Grand Est|Strasbourg|Métropole
fr-32|32|Hauts-de-France|Lille|Métropole
fr-11|11|Île-de-France|Paris|Métropole
fr-28|28|Normandie|Rouen|Métropole
fr-75|75|Nouvelle-Aquitaine|Bordeaux|Métropole
fr-76|76|Occitanie|Toulouse|Métropole
fr-52|52|Pays de la Loire|Nantes|Métropole
fr-93|93|Provence-Alpes-Côte d’Azur|Marseille|Métropole|PACA
fr-01|1|Guadeloupe|Basse-Terre|Outre-mer
fr-02|2|Martinique|Fort-de-France|Outre-mer
fr-03|3|Guyane|Cayenne|Outre-mer
fr-04|4|La Réunion|Saint-Denis|Outre-mer
fr-06|6|Mayotte|Mamoudzou|Outre-mer||Dzaoudzi
`;

/* Précisions affichées après la réponse quand « la » capitale ne va pas de soi. */
const NOTES = {
  gq: 'Capitale officielle depuis janvier 2026 ; c’était Malabo auparavant, encore acceptée ici.',
  za: 'Trois capitales : Pretoria (exécutif), Le Cap (parlement), Bloemfontein (justice).',
  bo: 'Sucre est la capitale constitutionnelle ; le gouvernement siège à La Paz.',
  nl: 'Amsterdam est la capitale ; le gouvernement siège à La Haye.',
  lk: 'Colombo reste la capitale économique.',
  il: 'Statut contesté : la plupart des pays ont leur ambassade à Tel-Aviv.',
  ps: 'Ramallah est le siège administratif ; Jérusalem-Est est la capitale revendiquée.',
  sz: 'Mbabane est la capitale administrative, Lobamba la capitale royale et législative.',
  ci: 'Abidjan est la capitale économique.',
  bj: 'Le gouvernement siège à Cotonou.',
  xk: 'Indépendance reconnue par une partie des pays seulement.',
  tw: 'État à la reconnaissance internationale limitée.',
  pw: 'Ngerulmud se trouve dans l’État de Melekeok.',
  nr: 'Pas de capitale officielle : Yaren est le siège du gouvernement.',
};

const parseRows = raw => raw.trim().split('\n').map(line => {
  const [code, map, name, capital, group, names = '', capitals = ''] = line.split('|');
  const list = s => s ? s.split(';') : [];
  return { code, map, name, capital, group, names: list(names), capitals: list(capitals), note: NOTES[code] || '' };
});

const DATASETS = {
  world: { label: 'Pays du monde', one: 'pays', capital: 'capitale', flags: true, items: parseRows(RAW_WORLD) },
  us: { label: 'États des États-Unis', one: 'État', capital: 'capitale', flags: true, items: parseRows(RAW_US) },
  fr: { label: 'Régions de France', one: 'région', capital: 'chef-lieu', flags: false, items: parseRows(RAW_FR) },
};

const PI = '1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679';

if (typeof module !== 'undefined') module.exports = { DATASETS, PI };

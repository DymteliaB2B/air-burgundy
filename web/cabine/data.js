/* AIR BURGUNDY - écran cabine : données fixes (anecdotes, villes repères, fuseaux horaires). */

/* Anecdotes « La Bourgogne vue d'en haut ». city = ville de baptême d'un avion (mise en avant à bord de celui-ci). */
window.AB_STORIES = [
  {t: 'Les Climats, patrimoine mondial', x: "Depuis 2015, les 1 247 « climats » du vignoble de Bourgogne sont inscrits au patrimoine mondial de l'UNESCO. Un climat, c'est une parcelle précisément délimitée, nommée et connue parfois depuis le Moyen Âge pour le caractère de son vin."},
  {t: '84 appellations', x: "La Bourgogne compte 84 appellations d'origine contrôlée, dont 33 grands crus. Deux cépages y règnent : le pinot noir pour les rouges et le chardonnay pour les blancs."},
  {t: 'Un village nommé Chardonnay', x: "Le cépage le plus planté au monde pour les vins blancs porte le nom d'un petit village du Mâconnais, en Saône-et-Loire : Chardonnay."},
  {t: 'La Romanée-Conti', x: "Le plus célèbre vignoble de Bourgogne tient sur moins de deux hectares, à Vosne-Romanée. Ses bouteilles comptent parmi les plus chères du monde."},
  {t: 'Les moines bâtisseurs de vignes', x: "Les moines de Cîteaux, abbaye fondée en 1098 au sud de Dijon, ont planté et clos de murs le Clos de Vougeot. L'ordre cistercien est né là, avant d'essaimer dans toute l'Europe."},
  {t: 'Les Chevaliers du Tastevin', x: "Fondée en 1934 à Nuits-Saint-Georges pour défendre les vins de Bourgogne, la Confrérie des Chevaliers du Tastevin tient ses chapitres au château du Clos de Vougeot."},
  {t: 'Cluny, la plus grande église', x: "Fondée en 910, l'abbaye de Cluny a régné sur des centaines de monastères. Son église abbatiale fut la plus grande de la chrétienté jusqu'à la construction de Saint-Pierre de Rome."},
  {t: 'Vézelay', x: "Perchée sur sa colline, la basilique Sainte-Marie-Madeleine de Vézelay est inscrite à l'UNESCO depuis 1979. Saint Bernard y prêcha la deuxième croisade en 1146, et l'un des chemins de Saint-Jacques-de-Compostelle y commence."},
  {t: 'Alésia', x: "C'est à Alise-Sainte-Reine, en Côte-d'Or, que l'on situe le siège d'Alésia, où Vercingétorix se rendit à César en 52 av. J.-C. Sa grande statue domine toujours le mont Auxois."},
  {t: 'Les grands ducs d\'Occident', x: "De 1363 à 1477, quatre ducs de Bourgogne, de Philippe le Hardi à Charles le Téméraire, ont gouverné depuis Dijon un État qui s'étendait jusqu'aux Pays-Bas."},
  {t: 'La moutarde de Dijon', x: "En 1856, le Dijonnais Jean Naigeon remplace le vinaigre par le verjus, le jus de raisin vert : la moutarde de Dijon moderne est née. Son nom désigne une recette, pas une origine."},
  {t: 'Le kir', x: "Un vin blanc aligoté et une touche de crème de cassis : l'apéritif doit son nom au chanoine Félix Kir, maire de Dijon de 1945 à 1968, qui en servait à tous ses invités."},
  {t: 'Gustave Eiffel, Dijonnais', x: "L'ingénieur de la tour la plus célèbre du monde est né à Dijon en 1832."},
  {t: 'L\'inventeur de la photographie', x: "Nicéphore Niépce, né à Chalon-sur-Saône en 1765, a réalisé vers 1827 la plus ancienne photographie connue, une vue prise depuis la fenêtre de sa maison."},
  {t: 'Les Hospices de Beaune', x: "Fondé en 1443 par le chancelier Nicolas Rolin, l'Hôtel-Dieu de Beaune et ses toits de tuiles vernissées accueillent chaque troisième dimanche de novembre la plus célèbre vente de vins aux enchères du monde, organisée depuis 1859."},
  {t: 'Le canal de Bourgogne', x: "Long de 242 km et jalonné de 189 écluses, le canal de Bourgogne relie l'Yonne à la Saône. À Pouilly-en-Auxois, il passe sous terre dans une voûte de plus de 3 km."},
  {t: 'Chablis et ses huîtres fossiles', x: "Le vignoble de Chablis, le plus au nord de la Bourgogne, pousse sur des sols du Kimméridgien truffés de petites huîtres fossiles, vieilles de plus de 150 millions d'années."},
  {t: 'La race charolaise', x: "La vache blanche des prés bourguignons vient du pays de Charolles, en Saône-et-Loire. On la retrouve aujourd'hui sur tous les continents."},
  {t: 'Le roi des fromages', x: "L'époisses, à la croûte orangée lavée au marc de Bourgogne, est né dans un village de l'Auxois. Brillat-Savarin l'aurait surnommé « le roi des fromages »."},
  {t: 'La gougère', x: "Petite pâte à choux au fromage, la gougère accompagne en Bourgogne les verres de vin des caves et des fêtes de vendanges."},
  {t: 'Le pain d\'épices', x: "Le pain d'épices de Dijon, au miel et aux épices, est une spécialité de la ville depuis des siècles. La maison Mulot & Petitjean le fabrique depuis 1796."},
  {t: 'La chouette porte-bonheur', x: "Sur le flanc de l'église Notre-Dame de Dijon, une petite chouette sculptée est polie par des millions de mains. On la caresse de la main gauche en faisant un vœu."},
  {t: 'Le bœuf bourguignon', x: "Du bœuf charolais mijoté longuement dans du vin rouge de Bourgogne, avec lardons, champignons et petits oignons : un plat de fête paysan devenu un classique mondial."},
  {t: 'Les escargots de Bourgogne', x: "Cuits au beurre persillé à l'ail, ils sont l'un des symboles de la région. Aujourd'hui, la plupart des escargots servis viennent pourtant d'Europe centrale."},
  {t: 'Le Morvan', x: "Au cœur de la Bourgogne, le massif granitique du Morvan, couvert de forêts et de lacs, est un parc naturel régional depuis 1970."},
  {t: 'Une base aérienne historique', x: "La base aérienne 102 de Dijon-Longvic, l'une des plus anciennes de France, a vu passer plusieurs générations d'avions de chasse avant sa fermeture en 2016. Le terrain de Dijon reste la maison d'AIR BURGUNDY."},

  {city: 'Dijon', t: 'Dijon, ville de baptême', x: "Le palais des ducs domine Dijon. La tour Philippe le Bon, haute de 46 m, s'atteint par 316 marches et offre une vue jusqu'aux reliefs du Jura par temps clair."},
  {city: 'Beaune', t: 'Beaune, ville de baptême', x: "Capitale des vins de Bourgogne, Beaune cache sous ses rues des kilomètres de caves où vieillissent les crus de la Côte."},
  {city: 'Autun', t: 'Autun, ville de baptême', x: "Fondée sous l'empereur Auguste sous le nom d'Augustodunum, Autun conserve l'un des plus grands théâtres romains de Gaule. Sur le tympan de sa cathédrale, le sculpteur a signé : « Gislebertus hoc fecit »."},
  {city: 'Montceau', t: 'Montceau-les-Mines, ville de baptême', x: "Montceau-les-Mines est née du charbon au XIXe siècle. Le bassin minier de Blanzy-Montceau a fait vivre des générations de mineurs pendant près de deux siècles."},
  {city: 'Mâcon', t: 'Mâcon, ville de baptême', x: "Le poète Alphonse de Lamartine est né à Mâcon en 1790. Au-dessus de la ville, les vignes du Pouilly-Fuissé grimpent jusqu'au pied de la roche de Solutré."},
  {city: 'Meursault', t: 'Meursault, ville de baptême', x: "Chaque année après les vendanges, la Paulée de Meursault réunit vignerons et amateurs autour d'un grand banquet où chacun apporte ses bouteilles. La tradition a été relancée en 1923."},
  {city: 'Meursault', t: 'Meursault au cinéma', x: "Une partie de « La Grande Vadrouille » (1966) a été tournée en Bourgogne, notamment à Meursault et aux Hospices de Beaune."},
  {city: 'Luzy', t: 'Luzy, ville de baptême', x: "À la porte sud du Morvan, la mairie de Luzy abrite une suite de tapisseries d'Aubusson du XVIIIe siècle qui raconte l'histoire de la reine Esther. La tour des Barons domine toujours la ville."},
  {city: 'Couches', t: 'Couches, ville de baptême', x: "Dans la côte du Couchois, entre Autun et Chalon, le château de Couches est dit « de Marguerite de Bourgogne » : la tradition y attache le souvenir de la reine, épouse de Louis X."}
];

/* Villes repères : « Nom|Pays|lat|lon ». Sert à la ville la plus proche et au nom de ville des aéroports. */
window.AB_CITIES = `Paris|France|48.857|2.352
Lyon|France|45.764|4.836
Marseille|France|43.296|5.370
Toulouse|France|43.605|1.444
Nice|France|43.710|7.262
Nantes|France|47.218|-1.554
Strasbourg|France|48.573|7.752
Montpellier|France|43.611|3.877
Bordeaux|France|44.838|-0.579
Lille|France|50.629|3.057
Rennes|France|48.117|-1.678
Reims|France|49.258|4.032
Dijon|France|47.322|5.041
Besançon|France|47.238|6.024
Grenoble|France|45.188|5.724
Clermont-Ferrand|France|45.778|3.087
Limoges|France|45.833|1.261
Tours|France|47.394|0.685
Orléans|France|47.903|1.909
Metz|France|49.119|6.176
Nancy|France|48.692|6.184
Mulhouse|France|47.750|7.336
Brest|France|48.390|-4.486
Caen|France|49.183|-0.370
Rouen|France|49.443|1.100
Amiens|France|49.894|2.296
Perpignan|France|42.699|2.895
Ajaccio|France|41.919|8.739
Bastia|France|42.697|9.450
Pau|France|43.296|-0.370
Biarritz|France|43.483|-1.559
Avignon|France|43.949|4.806
Saint-Étienne|France|45.440|4.387
Troyes|France|48.297|4.074
Auxerre|France|47.799|3.567
Nevers|France|46.990|3.159
Chalon-sur-Saône|France|46.781|4.854
Mâcon|France|46.307|4.828
Beaune|France|47.025|4.840
Autun|France|46.951|4.299
Montceau-les-Mines|France|46.667|4.369
Sens|France|48.197|3.283
Poitiers|France|46.580|0.340
La Rochelle|France|46.160|-1.151
Annecy|France|45.899|6.129
Chambéry|France|45.564|5.917
Valence|France|44.933|4.892
Nîmes|France|43.837|4.360
Angers|France|47.478|-0.563
Le Mans|France|48.006|0.199
Bruxelles|Belgique|50.850|4.352
Anvers|Belgique|51.219|4.402
Liège|Belgique|50.633|5.567
Luxembourg|Luxembourg|49.611|6.130
Amsterdam|Pays-Bas|52.370|4.895
Rotterdam|Pays-Bas|51.924|4.478
Londres|Royaume-Uni|51.507|-0.128
Manchester|Royaume-Uni|53.481|-2.243
Birmingham|Royaume-Uni|52.486|-1.890
Bristol|Royaume-Uni|51.454|-2.588
Édimbourg|Royaume-Uni|55.953|-3.189
Glasgow|Royaume-Uni|55.864|-4.252
Belfast|Royaume-Uni|54.597|-5.930
Dublin|Irlande|53.350|-6.260
Berlin|Allemagne|52.520|13.405
Hambourg|Allemagne|53.551|9.994
Munich|Allemagne|48.137|11.576
Francfort|Allemagne|50.110|8.682
Cologne|Allemagne|50.938|6.960
Stuttgart|Allemagne|48.776|9.183
Düsseldorf|Allemagne|51.228|6.773
Leipzig|Allemagne|51.340|12.375
Dresde|Allemagne|51.050|13.738
Nuremberg|Allemagne|49.452|11.077
Hanovre|Allemagne|52.376|9.732
Brême|Allemagne|53.079|8.802
Fribourg-en-Brisgau|Allemagne|47.999|7.842
Sarrebruck|Allemagne|49.240|6.997
Genève|Suisse|46.204|6.143
Zurich|Suisse|47.377|8.540
Berne|Suisse|46.948|7.447
Bâle|Suisse|47.560|7.589
Lausanne|Suisse|46.520|6.633
Lugano|Suisse|46.004|8.951
Vienne|Autriche|48.208|16.373
Salzbourg|Autriche|47.810|13.055
Innsbruck|Autriche|47.269|11.404
Graz|Autriche|47.071|15.439
Rome|Italie|41.903|12.496
Milan|Italie|45.464|9.190
Turin|Italie|45.070|7.687
Gênes|Italie|44.405|8.946
Venise|Italie|45.441|12.316
Vérone|Italie|45.438|10.992
Trieste|Italie|45.650|13.777
Bologne|Italie|44.494|11.343
Florence|Italie|43.770|11.256
Ancône|Italie|43.617|13.519
Pescara|Italie|42.461|14.216
Naples|Italie|40.852|14.268
Bari|Italie|41.117|16.872
Brindisi|Italie|40.632|17.936
Reggio de Calabre|Italie|38.111|15.647
Palerme|Italie|38.116|13.361
Catane|Italie|37.502|15.087
Cagliari|Italie|39.224|9.122
Madrid|Espagne|40.417|-3.704
Barcelone|Espagne|41.385|2.173
Valence|Espagne|39.470|-0.376
Séville|Espagne|37.389|-5.984
Malaga|Espagne|36.721|-4.421
Bilbao|Espagne|43.263|-2.935
Saragosse|Espagne|41.649|-0.889
Palma de Majorque|Espagne|39.570|2.650
Ibiza|Espagne|38.907|1.421
Alicante|Espagne|38.345|-0.481
Grenade|Espagne|37.177|-3.599
Las Palmas|Espagne|28.124|-15.430
Santa Cruz de Tenerife|Espagne|28.464|-16.252
Lisbonne|Portugal|38.722|-9.139
Porto|Portugal|41.150|-8.611
Faro|Portugal|37.019|-7.930
Funchal|Portugal|32.650|-16.908
Copenhague|Danemark|55.676|12.568
Oslo|Norvège|59.914|10.752
Stockholm|Suède|59.329|18.069
Göteborg|Suède|57.709|11.975
Helsinki|Finlande|60.170|24.938
Reykjavik|Islande|64.147|-21.942
Prague|Tchéquie|50.076|14.438
Varsovie|Pologne|52.230|21.012
Cracovie|Pologne|50.065|19.945
Budapest|Hongrie|47.498|19.040
Bratislava|Slovaquie|48.149|17.107
Ljubljana|Slovénie|46.057|14.506
Zagreb|Croatie|45.815|15.982
Split|Croatie|43.508|16.440
Dubrovnik|Croatie|42.651|18.094
Belgrade|Serbie|44.787|20.457
Sarajevo|Bosnie-Herzégovine|43.856|18.413
Podgorica|Monténégro|42.441|19.263
Tirana|Albanie|41.328|19.819
Skopje|Macédoine du Nord|41.998|21.425
Sofia|Bulgarie|42.698|23.322
Varna|Bulgarie|43.214|27.915
Bucarest|Roumanie|44.426|26.103
Constanța|Roumanie|44.160|28.635
Cluj-Napoca|Roumanie|46.771|23.624
Timișoara|Roumanie|45.749|21.209
Chișinău|Moldavie|47.011|28.864
Thessalonique|Grèce|40.640|22.944
Athènes|Grèce|37.984|23.728
Corfou|Grèce|39.625|19.922
Héraklion|Grèce|35.339|25.144
Rhodes|Grèce|36.434|28.217
La Valette|Malte|35.899|14.514
Kiev|Ukraine|50.450|30.523
Lviv|Ukraine|49.840|24.030
Odessa|Ukraine|46.482|30.723
Minsk|Biélorussie|53.904|27.562
Vilnius|Lituanie|54.687|25.280
Riga|Lettonie|56.950|24.105
Tallinn|Estonie|59.437|24.754
Moscou|Russie|55.756|37.617
Saint-Pétersbourg|Russie|59.934|30.336
Istanbul|Turquie|41.008|28.978
Ankara|Turquie|39.934|32.860
Izmir|Turquie|38.423|27.143
Antalya|Turquie|36.897|30.713
Bursa|Turquie|40.188|29.061
Eskişehir|Turquie|39.777|30.520
Denizli|Turquie|37.783|29.094
Konya|Turquie|37.874|32.493
Adana|Turquie|37.000|35.321
Kayseri|Turquie|38.734|35.467
Gaziantep|Turquie|37.066|37.383
Samsun|Turquie|41.286|36.330
Trabzon|Turquie|41.003|39.717
Diyarbakır|Turquie|37.914|40.230
Nicosie|Chypre|35.185|33.382
Larnaca|Chypre|34.917|33.636
Beyrouth|Liban|33.894|35.502
Damas|Syrie|33.513|36.276
Alep|Syrie|36.202|37.134
Amman|Jordanie|31.954|35.910
Jérusalem|Israël|31.769|35.216
Tel Aviv|Israël|32.085|34.781
Bagdad|Irak|33.315|44.366
Mossoul|Irak|36.340|43.130
Erbil|Irak|36.191|44.009
Bassora|Irak|30.508|47.783
Koweït|Koweït|29.376|47.977
Riyad|Arabie saoudite|24.713|46.675
Djeddah|Arabie saoudite|21.543|39.173
La Mecque|Arabie saoudite|21.389|39.858
Médine|Arabie saoudite|24.524|39.569
Dammam|Arabie saoudite|26.392|49.978
Tabouk|Arabie saoudite|28.383|36.567
Sakaka|Arabie saoudite|29.970|40.206
Arar|Arabie saoudite|30.975|41.038
Haïl|Arabie saoudite|27.512|41.690
Buraydah|Arabie saoudite|26.326|43.975
Hafar al-Batin|Arabie saoudite|28.433|45.964
Manama|Bahreïn|26.228|50.586
Doha|Qatar|25.286|51.533
Abou Dabi|Émirats arabes unis|24.454|54.377
Dubaï|Émirats arabes unis|25.205|55.271
Charjah|Émirats arabes unis|25.346|55.421
Mascate|Oman|23.588|58.383
Téhéran|Iran|35.689|51.389
Tabriz|Iran|38.080|46.292
Ispahan|Iran|32.654|51.668
Chiraz|Iran|29.591|52.584
Ahvaz|Iran|31.318|48.671
Bandar Abbas|Iran|27.183|56.267
Bakou|Azerbaïdjan|40.409|49.867
Tbilissi|Géorgie|41.716|44.783
Erevan|Arménie|40.179|44.499
Sanaa|Yémen|15.369|44.191
Le Caire|Égypte|30.044|31.236
Alexandrie|Égypte|31.200|29.918
Louxor|Égypte|25.687|32.639
Assouan|Égypte|24.089|32.899
Hurghada|Égypte|27.258|33.812
Charm el-Cheikh|Égypte|27.916|34.330
Tunis|Tunisie|36.806|10.181
Sfax|Tunisie|34.740|10.760
Djerba|Tunisie|33.875|10.857
Alger|Algérie|36.754|3.059
Oran|Algérie|35.697|-0.633
Constantine|Algérie|36.365|6.615
Casablanca|Maroc|33.573|-7.590
Rabat|Maroc|34.020|-6.842
Marrakech|Maroc|31.630|-7.999
Fès|Maroc|34.033|-5.000
Tanger|Maroc|35.759|-5.834
Agadir|Maroc|30.427|-9.598
Tripoli|Libye|32.887|13.191
Benghazi|Libye|32.116|20.067
Dakar|Sénégal|14.716|-17.467
Nairobi|Kenya|-1.286|36.817
Johannesburg|Afrique du Sud|-26.204|28.047
Saint-Denis|La Réunion|-20.882|55.450
Pointe-à-Pitre|Guadeloupe|16.241|-61.533
Fort-de-France|Martinique|14.616|-61.059
Cayenne|Guyane|4.922|-52.313
New York|États-Unis|40.713|-74.006
Miami|États-Unis|25.762|-80.192
Los Angeles|États-Unis|34.052|-118.244
Montréal|Canada|45.502|-73.567
Karachi|Pakistan|24.861|67.010
Islamabad|Pakistan|33.684|73.048
Lahore|Pakistan|31.520|74.359
Kaboul|Afghanistan|34.555|69.207
Tachkent|Ouzbékistan|41.299|69.240
Almaty|Kazakhstan|43.222|76.851
Delhi|Inde|28.614|77.209
Mumbai|Inde|19.076|72.878
Bangkok|Thaïlande|13.756|100.502
Singapour|Singapour|1.352|103.820
Hong Kong|Chine|22.320|114.169
Shanghai|Chine|31.230|121.474
Pékin|Chine|39.904|116.407
Tokyo|Japon|35.676|139.650`.split('\n').map(l => { const [n, c, la, lo] = l.split('|'); return {n, c, lat: +la, lon: +lo}; });

/* Fuseau horaire d'après le préfixe OACI de l'aéroport (le plus long préfixe connu l'emporte). */
window.AB_TZ = {
  LF: 'Europe/Paris', LS: 'Europe/Zurich', EB: 'Europe/Brussels', EL: 'Europe/Luxembourg', EH: 'Europe/Amsterdam',
  ED: 'Europe/Berlin', ET: 'Europe/Berlin', LO: 'Europe/Vienna', LK: 'Europe/Prague', EP: 'Europe/Warsaw',
  LH: 'Europe/Budapest', LZ: 'Europe/Bratislava', LJ: 'Europe/Ljubljana', LD: 'Europe/Zagreb', LY: 'Europe/Belgrade',
  LQ: 'Europe/Sarajevo', LW: 'Europe/Skopje', LA: 'Europe/Tirane', LB: 'Europe/Sofia', LR: 'Europe/Bucharest',
  LU: 'Europe/Chisinau', LG: 'Europe/Athens', LT: 'Europe/Istanbul', LC: 'Asia/Nicosia', LM: 'Europe/Malta',
  LI: 'Europe/Rome', LE: 'Europe/Madrid', GC: 'Atlantic/Canary', LP: 'Europe/Lisbon', LPPD: 'Atlantic/Azores',
  LPLA: 'Atlantic/Azores', LPMA: 'Atlantic/Madeira', EG: 'Europe/London', EI: 'Europe/Dublin', EK: 'Europe/Copenhagen',
  EN: 'Europe/Oslo', ES: 'Europe/Stockholm', EF: 'Europe/Helsinki', EE: 'Europe/Tallinn', EV: 'Europe/Riga',
  EY: 'Europe/Vilnius', BI: 'Atlantic/Reykjavik', UU: 'Europe/Moscow', UL: 'Europe/Moscow', UK: 'Europe/Kyiv',
  UM: 'Europe/Minsk', UB: 'Asia/Baku', UG: 'Asia/Tbilisi', UD: 'Asia/Yerevan',
  OM: 'Asia/Dubai', OT: 'Asia/Qatar', OB: 'Asia/Bahrain', OK: 'Asia/Kuwait', OE: 'Asia/Riyadh', OO: 'Asia/Muscat',
  OJ: 'Asia/Amman', OL: 'Asia/Beirut', OS: 'Asia/Damascus', OR: 'Asia/Baghdad', OI: 'Asia/Tehran', LL: 'Asia/Jerusalem',
  OY: 'Asia/Aden', HE: 'Africa/Cairo', DT: 'Africa/Tunis', DA: 'Africa/Algiers', GM: 'Africa/Casablanca',
  HL: 'Africa/Tripoli', GO: 'Africa/Dakar', HK: 'Africa/Nairobi', FA: 'Africa/Johannesburg', FMEE: 'Indian/Reunion',
  TFFR: 'America/Guadeloupe', TFFF: 'America/Martinique', SOCA: 'America/Cayenne',
  OP: 'Asia/Karachi', OA: 'Asia/Kabul', UT: 'Asia/Tashkent', VI: 'Asia/Kolkata', VA: 'Asia/Kolkata', VO: 'Asia/Kolkata',
  VE: 'Asia/Kolkata', VT: 'Asia/Bangkok', WS: 'Asia/Singapore', VH: 'Asia/Hong_Kong', ZS: 'Asia/Shanghai', ZB: 'Asia/Shanghai',
  RJ: 'Asia/Tokyo', KJFK: 'America/New_York', KEWR: 'America/New_York', KBOS: 'America/New_York', KMIA: 'America/New_York',
  KLAX: 'America/Los_Angeles', KSFO: 'America/Los_Angeles', CYUL: 'America/Toronto', CYYZ: 'America/Toronto'
};

/* AIR BURGUNDY : textes de présentation de la flotte (site /flotte/ et IFE « À bord »).
   Les données vivantes (heures, vols, position) viennent de api_fleet ; ici seulement le texte éditorial.
   Même fichier dans les deux dépôts : le modifier aux deux endroits. */
window.AB_TYPES = {
  'A340-600': {
    order: 1, title: 'Airbus A340-600', role: 'Long-courrier',
    intro: "Le vaisseau amiral. Quatre réacteurs, plus de 75 mètres de long : l'un des plus longs avions de ligne jamais construits, pour relier la Bourgogne au reste du monde.",
    specs: [['Longueur', '75,4 m'], ['Envergure', '63,5 m'], ['Autonomie', '≈ 14 400 km'], ['Moteurs', '4 × Rolls-Royce Trent 556']]
  },
  'A330-900neo': {
    order: 2, title: 'Airbus A330-900neo', role: 'Long-courrier',
    intro: "La nouvelle génération du gros-porteur d'Airbus : une aile plus longue terminée par des sharklets, des moteurs Trent 7000 sobres et silencieux. Le long-courrier de la compagnie pour ouvrir de nouvelles lignes au départ de la Bourgogne.",
    specs: [['Longueur', '63,7 m'], ['Envergure', '64 m'], ['Autonomie', '≈ 13 300 km'], ['Moteurs', '2 × Rolls-Royce Trent 7000']]
  },
  'A321neo XLR': {
    order: 3, title: 'Airbus A321neo XLR', role: 'Moyen-courrier étendu',
    intro: "Un monocouloir qui vole comme un long-courrier : le réservoir central arrière de l'XLR lui ouvre l'Atlantique et le Moyen-Orient, avec la sobriété des moteurs de nouvelle génération.",
    specs: [['Longueur', '44,5 m'], ['Envergure', '35,8 m'], ['Autonomie', '≈ 8 700 km'], ['Moteurs', '2 × Pratt & Whitney PW1130G']]
  },
  'A319': {
    order: 4, title: 'Airbus A319', role: 'Court et moyen-courrier',
    intro: "Le plus agile de la famille. Compact, à l'aise sur les pistes courtes et les aéroports régionaux, il dessert l'Europe au départ de Dijon.",
    specs: [['Longueur', '33,8 m'], ['Envergure', '34,1 m'], ['Autonomie', '≈ 6 900 km'], ['Moteurs', '2 × CFM International CFM56-5B']]
  }
};

/* une anecdote par ville de baptême (clé : nom de ville sans « Ville de ») */
window.AB_CITY = {
  'Dijon': {
    t: 'La chouette de Notre-Dame',
    x: "Sur un contrefort de l'église Notre-Dame, une petite chouette sculptée a été polie par des siècles de mains. La tradition veut qu'on la caresse de la main gauche en faisant un vœu. Elle a donné son nom au parcours qui fait le tour de la vieille ville."
  },
  'Montceau': {
    t: 'La ville née du charbon',
    x: "Montceau-les-Mines n'existait pas avant le XIXe siècle : la ville a poussé autour des puits du bassin de Blanzy, avec ses cités ouvrières et ses chevalements. L'extraction s'est arrêtée au tournant des années 2000, mais la mémoire minière reste partout."
  },
  'Autun': {
    t: 'La signature de Gislebertus',
    x: "Fondée sous Auguste, Augustodunum fut l'une des grandes villes de la Gaule romaine. Au XIIe siècle, sur le tympan du Jugement dernier de la cathédrale Saint-Lazare, un sculpteur a gravé son nom, chose rare à l'époque : « Gislebertus hoc fecit »."
  },
  'Beaune': {
    t: 'Les Hospices et leur vente',
    x: "En 1443, le chancelier Nicolas Rolin et son épouse Guigone de Salins fondent un hôpital pour les pauvres, coiffé de ses célèbres tuiles vernissées. Depuis 1859, ses vins sont vendus aux enchères chaque troisième week-end de novembre."
  },
  'Mâcon': {
    t: 'La ville de Lamartine',
    x: "Alphonse de Lamartine naît à Mâcon en 1790. Le poète, qui fut aussi ministre des Affaires étrangères du gouvernement provisoire en 1848, a chanté les paysages du Mâconnais, ceux que l'on voit depuis la roche de Solutré au-dessus des vignes du Pouilly-Fuissé."
  },
  'Meursault': {
    t: 'La Paulée',
    x: "À Meursault, la fin des vendanges se fête autour de la Paulée : un grand banquet où chaque vigneron apporte ses meilleures bouteilles à partager. La tradition a été relancée en 1923 par le comte Jules Lafon et se tient chaque mois de novembre."
  },
  'Luzy': {
    t: 'Les tapisseries de la mairie',
    x: "Dans la salle d'honneur de l'hôtel de ville de Luzy, une suite de tapisseries d'Aubusson du XVIIIe siècle raconte l'histoire de la reine Esther. Au-dessus des toits, la tour des Barons rappelle que la petite ville, porte sud du Morvan, fut le siège d'une baronnie au Moyen Âge."
  },
  'Couches': {
    t: 'Le château de Marguerite',
    x: "Sur la côte du Couchois, entre Autun et Chalon-sur-Saône, le château de Couches est dit « de Marguerite de Bourgogne ». La tradition y rattache le souvenir de la reine, épouse de Louis X, au cœur d'un petit vignoble longtemps méconnu."
  }
};
window.AB_CITY_OF = name => String(name || '').replace(/^Ville d['’e]\s*/i, '').trim();

/* pages dédiées à un avion (lien depuis la flotte) */
window.AB_PAGES = {
  'F-JERO': {url: 'https://airburgundyva.online/flotte/f-jero/', label: "F-JERO, l'hommage à un chef étoilé"}
};

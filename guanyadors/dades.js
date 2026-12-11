// ANYS I GUANYADORS · dades del joc.
// Si canvies aquest fitxer, puja el ?v= de l'index.html.

// Les dues fases. Fase 1 · `anys`: [any, guanyador, fitxer d'escuts/].  `trampes`: jugadors que NO han guanyat el títol
// en aquests anys i surten a la ruleta per enganyar (cal passar-los).
window.FASES = [
  {
    id: "cl", titol: "Champions League", curt: "Champions", segons: 120,
    anys: [
      [2005, "Liverpool", "liverpool"], [2006, "Barça", "barcelona"], [2007, "Milan", "milan"], [2008, "Manchester United", "manchester-united"],
      [2009, "Barça", "barcelona"], [2010, "Inter", "inter"], [2011, "Barça", "barcelona"], [2012, "Chelsea", "chelsea"],
      [2013, "Bayern", "bayern"], [2014, "Reial Madrid", "real-madrid"], [2015, "Barça", "barcelona"], [2016, "Reial Madrid", "real-madrid"],
      [2017, "Reial Madrid", "real-madrid"], [2018, "Reial Madrid", "real-madrid"], [2019, "Liverpool", "liverpool"], [2020, "Bayern", "bayern"],
      [2021, "Chelsea", "chelsea"], [2022, "Reial Madrid", "real-madrid"], [2023, "Manchester City", "manchester-city"], [2024, "Reial Madrid", "real-madrid"],
      [2025, "PSG", "psg"], [2026, "PSG", "psg"]
    ],
    trampes: ["kylian-mbappe", "harry-kane", "zlatan-ibrahimovic", "gianluigi-buffon", "francesco-totti", "antoine-griezmann", "pierre-emerick-aubameyang", "lamine-yamal"]
  },
  {
    // Fase 2: de cada jugador cal dir què ha guanyat amb la selecció.
    id: "seleccions", titol: "Mundial o Euro?", curt: "Mundial / Euro", segons: 120, quiz: true,
    perOpcio: 5,   // jugadors de cada resposta a cada partida (4 × 5 = 20)
    opcions: [["mundial", "Mundial"], ["euro", "Eurocopa"], ["dos", "Els dos"], ["cap", "Cap"]]
  }
];

// Jugadors: fitxer de stickers/ → [nom, { cl: [...], mundial: [...], euro: [...] }]
// Només hi ha els anys que cobreix el joc. El primer jugador de cada any és el que surt com a solució.
window.JUGADORS = {
  "steven-gerrard": ["Gerrard", { cl: [2005] }],
  "xabi-alonso": ["Xabi Alonso", { cl: [2005, 2014], mundial: [2010], euro: [2008, 2012] }],
  "ronaldinho": ["Ronaldinho", { cl: [2006], mundial: [2002] }],
  "samuel-etoo": ["Eto'o", { cl: [2006, 2009, 2010] }],
  "kaka": ["Kaká", { cl: [2007], mundial: [2002] }],
  "paolo-maldini": ["Maldini", { cl: [2007] }],
  "andrea-pirlo": ["Pirlo", { cl: [2007], mundial: [2006] }],
  "wayne-rooney": ["Rooney", { cl: [2008] }],
  "lionel-messi": ["Messi", { cl: [2009, 2006, 2011, 2015], mundial: [2022] }],
  "andres-iniesta": ["Iniesta", { cl: [2009, 2006, 2011, 2015], mundial: [2010], euro: [2008, 2012] }],
  "xavi-hernandez": ["Xavi", { cl: [2009, 2006, 2011, 2015], mundial: [2010], euro: [2008, 2012] }],
  "carles-puyol": ["Puyol", { cl: [2006, 2009, 2011], mundial: [2010], euro: [2008] }],
  "gerard-pique": ["Piqué", { cl: [2011, 2008, 2009, 2015], mundial: [2010], euro: [2012] }],
  "sergio-busquets": ["Busquets", { cl: [2011, 2009, 2015], mundial: [2010], euro: [2012] }],
  "wesley-sneijder": ["Sneijder", { cl: [2010] }],
  "javier-zanetti": ["Zanetti", { cl: [2010] }],
  "didier-drogba": ["Drogba", { cl: [2012] }],
  "frank-lampard": ["Lampard", { cl: [2012] }],
  "fernando-torres": ["Fernando Torres", { cl: [2012], mundial: [2010], euro: [2008, 2012] }],
  "arjen-robben": ["Robben", { cl: [2013] }],
  "thomas-muller": ["Müller", { cl: [2013, 2020], mundial: [2014] }],
  "manuel-neuer": ["Neuer", { cl: [2020, 2013], mundial: [2014] }],
  "toni-kroos": ["Kroos", { cl: [2016, 2013, 2017, 2018, 2022, 2024], mundial: [2014] }],
  "cristiano-ronaldo": ["Cristiano", { cl: [2017, 2008, 2014, 2016, 2018], euro: [2016] }],
  "sergio-ramos": ["Sergio Ramos", { cl: [2014, 2016, 2017, 2018], mundial: [2010], euro: [2008, 2012] }],
  "karim-benzema": ["Benzema", { cl: [2018, 2014, 2016, 2017, 2022] }],
  "luka-modric": ["Modric", { cl: [2018, 2014, 2016, 2017, 2022, 2024] }],
  "isco": ["Isco", { cl: [2017, 2014, 2016, 2018, 2022] }],
  "nacho-fernandez": ["Nacho", { cl: [2024, 2014, 2016, 2017, 2018, 2022], euro: [2024] }],
  "pepe": ["Pepe", { cl: [2016, 2014, 2017], euro: [2016] }],
  "iker-casillas": ["Casillas", { cl: [2014], mundial: [2010], euro: [2008, 2012] }],
  "neymar": ["Neymar", { cl: [2015] }],
  "jordi-alba": ["Jordi Alba", { cl: [2015], euro: [2012] }],
  "mohamed-salah": ["Salah", { cl: [2019] }],
  "virgil-van-dijk": ["Van Dijk", { cl: [2019] }],
  "robert-lewandowski": ["Lewandowski", { cl: [2020] }],
  "alphonso-davies": ["Davies", { cl: [2020] }],
  "kai-havertz": ["Havertz", { cl: [2021] }],
  "mason-mount": ["Mount", { cl: [2021] }],
  "ngolo-kante": ["Kanté", { cl: [2021], mundial: [2018] }],
  "vinicius-junior": ["Vinícius", { cl: [2022, 2024] }],
  "thibaut-courtois": ["Courtois", { cl: [2022, 2024] }],
  "jude-bellingham": ["Bellingham", { cl: [2024] }],
  "erling-haaland": ["Haaland", { cl: [2023] }],
  "kevin-de-bruyne": ["De Bruyne", { cl: [2023] }],
  "rodri": ["Rodri", { cl: [2023], mundial: [2026], euro: [2024] }],
  "julian-alvarez": ["Julián Álvarez", { cl: [2023], mundial: [2022] }],
  "ousmane-dembele": ["Dembélé", { cl: [2025, 2026], mundial: [2018] }],
  "vitinha": ["Vitinha", { cl: [2026, 2025] }],
  "khvicha-kvaratskhelia": ["Kvaratskhelia", { cl: [2025, 2026] }],
  "fabian-ruiz": ["Fabián Ruiz", { cl: [2025, 2026], mundial: [2026], euro: [2024] }],
  "gianluigi-donnarumma": ["Donnarumma", { cl: [2025], euro: [2020] }],

  "ronaldo-nazario": ["Ronaldo Nazário", { mundial: [2002] }],
  "roberto-carlos": ["Roberto Carlos", { mundial: [2002] }],
  "rivaldo": ["Rivaldo", { mundial: [2002] }],
  "cafu": ["Cafu", { cl: [2007], mundial: [2002] }],
  "gianluigi-buffon": ["Buffon", { mundial: [2006] }],
  "fabio-cannavaro": ["Cannavaro", { mundial: [2006] }],
  "francesco-totti": ["Totti", { mundial: [2006] }],
  "david-villa": ["Villa", { cl: [2011], mundial: [2010], euro: [2008] }],
  "mario-gotze": ["Götze", { mundial: [2014] }],
  "kylian-mbappe": ["Mbappé", { mundial: [2018] }],
  "antoine-griezmann": ["Griezmann", { mundial: [2018] }],
  "paul-pogba": ["Pogba", { mundial: [2018] }],
  "angel-di-maria": ["Di María", { cl: [2014], mundial: [2022] }],
  "emiliano-martinez": ["Dibu Martínez", { mundial: [2022] }],
  "lamine-yamal": ["Lamine Yamal", { mundial: [2026], euro: [2024] }],
  "pedri": ["Pedri", { mundial: [2026], euro: [2024] }],
  "ferran-torres": ["Ferran Torres", { mundial: [2026], euro: [2024] }],
  "pau-cubarsi": ["Cubarsí", { mundial: [2026] }],
  "nico-williams": ["Nico Williams", { mundial: [2026], euro: [2024] }],
  "dani-olmo": ["Dani Olmo", { mundial: [2026], euro: [2024] }],

  "zinedine-zidane": ["Zidane", { euro: [2000] }],
  "thierry-henry": ["Henry", { cl: [2009], euro: [2000] }],
  "david-trezeguet": ["Trezeguet", { euro: [2000] }],
  "angelos-charisteas": ["Charisteas", { euro: [2004] }],
  "theodoros-zagorakis": ["Zagorakis", { euro: [2004] }],
  "nani": ["Nani", { cl: [2008], euro: [2016] }],
  "giorgio-chiellini": ["Chiellini", { euro: [2020] }],
  "leonardo-bonucci": ["Bonucci", { euro: [2020] }],

  // Només trampes
  "harry-kane": ["Kane", {}],
  "zlatan-ibrahimovic": ["Ibrahimovic", {}],
  "pierre-emerick-aubameyang": ["Aubameyang", {}]
};

// Fase 2 · què ha guanyat cada jugador amb la selecció EN TOTA LA CARRERA (també abans del 2000: Zidane i Henry, 1998).
window.SELECCIONS = {
  mundial: ["lionel-messi", "ronaldinho", "ronaldo-nazario", "kaka", "roberto-carlos", "gianluigi-buffon", "francesco-totti", "andrea-pirlo",
            "thomas-muller", "manuel-neuer", "toni-kroos", "kylian-mbappe", "antoine-griezmann", "paul-pogba", "ngolo-kante", "ousmane-dembele",
            "angel-di-maria", "julian-alvarez", "pau-cubarsi"],
  euro: ["cristiano-ronaldo", "pepe", "nani", "gianluigi-donnarumma", "giorgio-chiellini", "leonardo-bonucci", "jordi-alba", "nacho-fernandez",
         "angelos-charisteas"],
  dos: ["andres-iniesta", "xavi-hernandez", "iker-casillas", "sergio-ramos", "xabi-alonso", "fernando-torres", "david-villa", "carles-puyol",
        "gerard-pique", "sergio-busquets", "zinedine-zidane", "thierry-henry", "lamine-yamal", "pedri", "rodri", "ferran-torres", "nico-williams", "dani-olmo"],
  cap: ["luka-modric", "erling-haaland", "mohamed-salah", "robert-lewandowski", "neymar", "harry-kane", "kevin-de-bruyne", "zlatan-ibrahimovic",
        "thibaut-courtois", "jude-bellingham", "virgil-van-dijk", "samuel-etoo", "didier-drogba", "paolo-maldini", "steven-gerrard", "wayne-rooney",
        "arjen-robben", "vinicius-junior"]
};

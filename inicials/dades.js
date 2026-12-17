// "Amb aquesta inicial": una ronda per casella; a cada ronda surt al cap una lletra diferent i cal escriure un jugador.
// CONDICIONS: les caselles, en ordre. Les lletres surten a l'atzar, menys les que porten "l": en aquella casella
//   surt sempre aquella (trucat). "k" és la clau de la llista de respostes vàlides (respostes.js). "resposta" és només una nota per a qui condueix (no surt a pantalla).
// LLETRES: les lletres que poden sortir (sense les que no tenen gairebé jugadors).
window.LLETRES = "ABCDEFGHIJKLMNOPRSTVZ".split("");
window.CONDICIONS = [
  { t: "Guanyador de la Premier League", k: "premier" },
  { t: "Jugador de +35 anys", k: "mes35" },
  { t: "Guanyador de LaLiga", k: "laliga" },
  { t: "Premi Zamora", k: "zamora", l: "J" },
  { t: "Guanyador de la Serie A", k: "seriea" },
  { t: "Davanter d'un equip Champions", k: "davanter" },
  { t: "Guanyador de la Bundesliga", k: "bundesliga" },
  { t: "Pilota d'Or", k: "pilota" },
  { t: "Guanyador de la Ligue 1", k: "ligue1" },
  { t: "Guanyador de la Champions", k: "champions" },
  { t: "Bota d'Or de LaLiga", k: "bota" },
  { t: "Golden Boy", k: "golden", l: "C", resposta: "Cubarsí" },
  { t: "Jugador de +1,90 m", k: "mes190" }
];

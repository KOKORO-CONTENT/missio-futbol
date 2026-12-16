// "Amb aquesta inicial": una ronda per casella; a cada ronda surt al cap una lletra diferent i cal escriure un jugador.
// CONDICIONS: les caselles, en ordre. Les lletres surten a l'atzar, menys les que porten "l": en aquella casella
//   surt sempre aquella (trucat). "resposta" és només una nota per a qui condueix (no surt a pantalla).
// LLETRES: les lletres que poden sortir (sense les que no tenen gairebé jugadors).
window.LLETRES = "ABCDEFGHIJKLMNOPRSTVZ".split("");
window.CONDICIONS = [
  { t: "Guanyador de la Premier League" },
  { t: "Jugador de +35 anys" },
  { t: "Guanyador de LaLiga" },
  { t: "Premi Zamora", l: "J" },
  { t: "Guanyador de la Serie A" },
  { t: "Davanter d'un equip Champions" },
  { t: "Guanyador de la Bundesliga" },
  { t: "Pilota d'Or" },
  { t: "Guanyador de la Ligue 1" },
  { t: "Guanyador de la Champions" },
  { t: "Bota d'Or de LaLiga" },
  { t: "Golden Boy", l: "C", resposta: "Cubarsí" },
  { t: "Jugador de +1,90 m" }
];

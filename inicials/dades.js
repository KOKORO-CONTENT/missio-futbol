// "Amb aquesta inicial": a cada ronda surt una lletra al cap i cal escriure un jugador per a cada condició.
// CONDICIONS: les caselles de la llista, en ordre (les semblants van separades). Si porten "l", la inicial és sempre aquesta;
//   si no, és la lletra de la ronda. "resposta" és només una nota per a qui condueix (no surt a pantalla).
// LLETRES: les lletres que poden sortir (sense les que no tenen gairebé jugadors). Cada ronda en surt una de diferent.
// TEMPS: segons per ronda.
window.TEMPS = 90;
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

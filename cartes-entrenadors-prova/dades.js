// VERSIÓ DE PROVA de "Cartes entrenadors" per ensenyar el joc: 2 rondes (Zidane i Klopp), Ubieto contra Bonsi.
// La versió oficial és a ../cartes-entrenadors i no es toca.
window.TITOL = ["Entrenadors", "Quin entrenador?"];
window.NOMS = ["Ubieto", "Bonsi"];
window.MIN = 3;
window.MAX = 5;
window.PLE_EXTRA = 0;
window.TACTIL = false;
window.RONDES = 2;
window.ERRORS_MAX = 6;
window.SVG = [];
// taules fixes, una per ronda (les cartes surten barrejades): 1a Zidane, 2a Klopp
window.TAULES = [
  ["madrid", "castilla", "sel-franca", "arsenal", "chelsea"],
  ["mainz", "dortmund", "liverpool", "sel-alemanya", "barcelona"]
];
window.EQUIPS = [
  ["madrid", "Reial Madrid"],
  ["castilla", "Castilla"],
  ["sel-franca", "França"],
  ["arsenal", "Arsenal"],
  ["chelsea", "Chelsea"],
  ["mainz", "Mainz"],
  ["dortmund", "Dortmund"],
  ["liverpool", "Liverpool"],
  ["sel-alemanya", "Alemanya"],
  ["barcelona", "Barça"]
];
window.PAISOS = { "fr": "França", "de": "Alemanya" };
// [nom, equips, paraules que es donen per bones, foto, trajectòria, nacionalitat]
window.ENTRENADORS = [
  ["Zinedine Zidane", ["madrid", "castilla", "sel-franca"], ["zidane", "zizou"], "zinedine-zidane", [["2014–16", "Castilla", "castilla"], ["2016–18", "Reial Madrid", "madrid"], ["2019–21", "Reial Madrid", "madrid"], ["2026–", "França", "sel-franca"]], "fr"],
  ["Jürgen Klopp", ["dortmund", "liverpool", "mainz", "sel-alemanya"], ["klopp", "jurgen"], "jurgen-klopp", [["2001–08", "Mainz", "mainz"], ["2008–15", "Dortmund", "dortmund"], ["2015–24", "Liverpool", "liverpool"], ["2026–", "Alemanya", "sel-alemanya"]], "de"]
];

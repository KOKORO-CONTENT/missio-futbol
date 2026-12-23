// CONNEXIONS: 20 jugadors, 5 grups de 4. Solució única (les "trampes" només poden anar a un lloc):
//   Benzema va ser capità però és francès; Koke completa els capitans.
// Cada jugador: [nom a la targeta, fitxer de stickers/]
window.GRUPS = [
  { titol: "Es diuen David", jug: [["Beckham", "david-beckham"], ["Villa", "david-villa"], ["Silva", "david-silva"], ["De Gea", "david-de-gea"]] },
  { titol: "Francesos", jug: [["Mbappé", "kylian-mbappe"], ["Benzema", "karim-benzema"], ["Griezmann", "antoine-griezmann"], ["Koundé", "jules-kounde"]] },
  { titol: "Han jugat al Chelsea i al Madrid", jug: [["Courtois", "thibaut-courtois"], ["Hazard", "eden-hazard"], ["Rüdiger", "antonio-rudiger"], ["Eto'o", "samuel-etoo"]] },
  { titol: "Capitans a la Lliga", jug: [["Ramos", "sergio-ramos"], ["Piqué", "gerard-pique"], ["Koke", "koke"], ["Casillas", "iker-casillas"]] },
  { titol: "Sud-americans a la Premier", jug: [["L. Suárez", "luis-suarez"], ["Agüero", "sergio-aguero"], ["Di María", "angel-di-maria"], ["Alexis", "alexis-sanchez"]] }
];
// Ordre inicial a la graella (4 columnes × 5 files). Cada número és grup*4 + posició.
window.ORDRE = [0, 5, 14, 16, 9, 12, 1, 7, 18, 3, 4, 10, 13, 17, 8, 2, 6, 19, 15, 11];
window.VIDES = 3;   // per grup: en gastar-les surt una pista i se'n donen 3 més
// Ordre en què es donen les pistes (índex de GRUPS): del més fàcil al més difícil.
window.PISTES = [1, 0, 2, 4, 3];

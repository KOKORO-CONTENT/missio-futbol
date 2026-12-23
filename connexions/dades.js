// CONNEXIONS: 20 jugadors, 5 grups de 4. Solució única (les "trampes" només poden anar a un lloc):
//   Koke és un Jorge (Jorge Resurrección) i sembla capità; Alba sembla capità; Benzema va ser capità
//   (i és francès); Eto'o va jugar al Chelsea i al Madrid.
// Cada jugador: [nom a la targeta, fitxer de stickers/]
window.GRUPS = [
  { titol: "Es diuen Jordi, Jorge o George", jug: [["Alba", "jordi-alba"], ["Cruyff", "jordi-cruyff"], ["Weah", "george-weah"], ["Koke", "koke"]] },
  { titol: "Francesos", jug: [["Mbappé", "kylian-mbappe"], ["Benzema", "karim-benzema"], ["Griezmann", "antoine-griezmann"], ["Koundé", "jules-kounde"]] },
  { titol: "Han jugat al Chelsea i al Madrid", jug: [["Courtois", "thibaut-courtois"], ["Hazard", "eden-hazard"], ["Rüdiger", "antonio-rudiger"], ["Eto'o", "samuel-etoo"]] },
  { titol: "Capitans a la Lliga", jug: [["Ramos", "sergio-ramos"], ["Piqué", "gerard-pique"], ["Iniesta", "andres-iniesta"], ["Casillas", "iker-casillas"]] },
  { titol: "Sud-americans a la Premier", jug: [["L. Suárez", "luis-suarez"], ["Agüero", "sergio-aguero"], ["Di María", "angel-di-maria"], ["Alexis", "alexis-sanchez"]] }
];
// Ordre inicial a la graella (4 columnes × 5 files). Cada número és grup*4 + posició.
window.ORDRE = [0, 5, 14, 16, 9, 12, 1, 7, 18, 3, 4, 10, 13, 17, 8, 2, 6, 19, 15, 11];
window.VIDES = 4;

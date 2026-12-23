// CONNEXIONS: 20 jugadors, 5 grups de 4. Solució única (les "trampes" només poden anar a un lloc):
//   Alba sembla capità; Benzema sembla capità (i és francès); Rüdiger té Champions amb 2 equips
//   però és l'únic que completa Chelsea + Madrid; Piqué té 2 equips però és capità.
// Cada jugador: [nom a la targeta, fitxer de stickers/]
window.GRUPS = [
  { titol: "Es diuen Jordi", jug: [["Alba", "jordi-alba"], ["Cruyff", "jordi-cruyff"], ["Masip", "jordi-masip"], ["Amat", "jordi-amat"]] },
  { titol: "Francesos", jug: [["Mbappé", "kylian-mbappe"], ["Benzema", "karim-benzema"], ["Zidane", "zinedine-zidane"], ["Henry", "thierry-henry"]] },
  { titol: "Han jugat al Chelsea i al Madrid", jug: [["Courtois", "thibaut-courtois"], ["Hazard", "eden-hazard"], ["Rüdiger", "antonio-rudiger"], ["Morata", "alvaro-morata"]] },
  { titol: "Capitans a la Lliga", jug: [["Ramos", "sergio-ramos"], ["Piqué", "gerard-pique"], ["Koke", "koke"], ["Casillas", "iker-casillas"]] },
  { titol: "Champions amb 2 equips diferents", jug: [["Eto'o", "samuel-etoo"], ["Seedorf", "clarence-seedorf"], ["Kroos", "toni-kroos"], ["Deco", "deco"]] }
];
// Ordre inicial a la graella (4 columnes × 5 files). Cada número és grup*4 + posició.
window.ORDRE = [0, 5, 14, 16, 9, 12, 1, 7, 18, 3, 4, 10, 13, 17, 8, 2, 6, 19, 15, 11];
window.VIDES = 4;

// Cop de cap. Cada ronda té dues porteries: [pregunta, porteria esquerra, porteria dreta, [[sticker, 0 = esquerra | 1 = dreta]]].
// Dades revisades el desembre del 2026 (Mundial 2026: Espanya).
window.NOMS = {
  "lionel-messi": "Messi", "andres-iniesta": "Iniesta", "ronaldinho": "Ronaldinho", "xavi-hernandez": "Xavi", "gerard-pique": "Piqué",
  "sergio-busquets": "Busquets", "lamine-yamal": "Lamine", "neymar": "Neymar", "cristiano-ronaldo": "Cristiano", "karim-benzema": "Benzema",
  "sergio-ramos": "Sergio Ramos", "jude-bellingham": "Bellingham", "vinicius-junior": "Vinícius", "thibaut-courtois": "Courtois", "kylian-mbappe": "Mbappé",
  "isco": "Isco", "erling-haaland": "Haaland", "mohamed-salah": "Salah", "rodri": "Rodri", "zlatan-ibrahimovic": "Ibrahimović",
  "philippe-coutinho": "Coutinho", "harry-kane": "Kane", "pierre-emerick-aubameyang": "Aubameyang", "francesco-totti": "Totti",
  "gianluigi-buffon": "Buffon", "robert-lewandowski": "Lewandowski", "ronaldo-nazario": "Ronaldo", "pau-cubarsi": "Cubarsí",
  "ferran-torres": "Ferran", "antoine-griezmann": "Griezmann", "ousmane-dembele": "Dembélé"
};
window.RONDES = [
  { q: "On ha jugat?", esq: "Barça", dre: "Reial Madrid", dur: 3400,
    llista: [["lionel-messi", 0], ["andres-iniesta", 0], ["ronaldinho", 0], ["xavi-hernandez", 0], ["gerard-pique", 0], ["sergio-busquets", 0], ["lamine-yamal", 0], ["neymar", 0],
      ["cristiano-ronaldo", 1], ["karim-benzema", 1], ["sergio-ramos", 1], ["jude-bellingham", 1], ["vinicius-junior", 1], ["thibaut-courtois", 1], ["kylian-mbappe", 1], ["isco", 1]] },
  { q: "Ha jugat a la Premier?", esq: "Sí", dre: "Mai", dur: 3000,
    llista: [["cristiano-ronaldo", 0], ["erling-haaland", 0], ["mohamed-salah", 0], ["rodri", 0], ["zlatan-ibrahimovic", 0], ["philippe-coutinho", 0], ["harry-kane", 0], ["pierre-emerick-aubameyang", 0],
      ["lionel-messi", 1], ["ronaldinho", 1], ["andres-iniesta", 1], ["neymar", 1], ["gianluigi-buffon", 1], ["francesco-totti", 1], ["robert-lewandowski", 1], ["ronaldo-nazario", 1]] },
  { q: "Campió del món?", esq: "Sí", dre: "No", dur: 2600,
    llista: [["lionel-messi", 0], ["andres-iniesta", 0], ["ronaldinho", 0], ["kylian-mbappe", 0], ["lamine-yamal", 0], ["pau-cubarsi", 0], ["ferran-torres", 0], ["gianluigi-buffon", 0], ["antoine-griezmann", 0], ["ousmane-dembele", 0],
      ["cristiano-ronaldo", 1], ["neymar", 1], ["erling-haaland", 1], ["harry-kane", 1], ["robert-lewandowski", 1], ["mohamed-salah", 1], ["zlatan-ibrahimovic", 1], ["jude-bellingham", 1], ["thibaut-courtois", 1]] }
];

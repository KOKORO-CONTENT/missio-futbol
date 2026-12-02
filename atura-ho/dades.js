// Atura-ho! Cada ronda: una condició. S'han d'aturar els "si" i deixar passar els "no".
// Els noms han de ser fitxers de stickers/ (sense .png). Dades revisades el desembre del 2026.
window.NOMS = {
  "lionel-messi": "Messi", "ronaldinho": "Ronaldinho", "ronaldo-nazario": "Ronaldo", "andres-iniesta": "Iniesta", "neymar": "Neymar",
  "zlatan-ibrahimovic": "Ibrahimović", "philippe-coutinho": "Coutinho", "antoine-griezmann": "Griezmann", "pierre-emerick-aubameyang": "Aubameyang",
  "cristiano-ronaldo": "Cristiano", "erling-haaland": "Haaland", "jude-bellingham": "Bellingham", "harry-kane": "Kane", "mohamed-salah": "Salah",
  "francesco-totti": "Totti", "gianluigi-buffon": "Buffon", "kylian-mbappe": "Mbappé", "karim-benzema": "Benzema", "rodri": "Rodri",
  "ousmane-dembele": "Dembélé", "xavi-hernandez": "Xavi", "robert-lewandowski": "Lewandowski", "vinicius-junior": "Vinícius", "lamine-yamal": "Lamine",
  "isco": "Isco", "nacho-fernandez": "Nacho", "sergio-ramos": "Sergio Ramos", "thibaut-courtois": "Courtois", "gerard-pique": "Piqué"
};
window.RONDES = [
  { q: "Han jugat al Barça", dur: 3200, cada: 1700,
    si: ["lionel-messi", "ronaldinho", "ronaldo-nazario", "andres-iniesta", "neymar", "zlatan-ibrahimovic", "philippe-coutinho", "antoine-griezmann", "pierre-emerick-aubameyang"],
    no: ["cristiano-ronaldo", "erling-haaland", "jude-bellingham", "harry-kane", "mohamed-salah", "francesco-totti", "gianluigi-buffon", "kylian-mbappe"] },
  { q: "Han jugat al Reial Madrid", dur: 2800, cada: 1400,
    si: ["cristiano-ronaldo", "ronaldo-nazario", "karim-benzema", "isco", "nacho-fernandez", "sergio-ramos", "jude-bellingham", "kylian-mbappe", "vinicius-junior", "thibaut-courtois"],
    no: ["lionel-messi", "andres-iniesta", "gerard-pique", "antoine-griezmann", "mohamed-salah", "erling-haaland", "harry-kane", "francesco-totti", "gianluigi-buffon", "xavi-hernandez"] },
  { q: "Tenen la Pilota d'Or", dur: 2400, cada: 1150,
    si: ["lionel-messi", "cristiano-ronaldo", "ronaldinho", "ronaldo-nazario", "karim-benzema", "rodri", "ousmane-dembele", "harry-kane"],
    no: ["andres-iniesta", "xavi-hernandez", "kylian-mbappe", "lamine-yamal", "neymar", "erling-haaland", "robert-lewandowski", "mohamed-salah", "vinicius-junior", "gianluigi-buffon"] }
];

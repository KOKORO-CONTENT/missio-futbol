// "Digues el nom": les cares avancen per la cinta i cal dir qui són.
// nom: el que surt a pantalla quan s'encerta o es passa. foto: fitxer d'img/ (retrats de Transfermarkt).
// noms: el que es dona per bo quan ho sent el micròfon (sense accents; una falta petita també val).
// ORDRE: null -> cada partida es barreja. Per fixar-lo, posa-hi els noms de fitxer en l'ordre que vulguis.
window.TEMPS = 60;
window.ORDRE = null;
window.JUGADORS = [
  { nom: "Lionel Messi", foto: "lionel-messi", noms: ["messi", "leo messi"] },
  { nom: "Cristiano Ronaldo", foto: "cristiano-ronaldo", noms: ["cristiano", "ronaldo", "cristiano ronaldo", "cr7"] },
  { nom: "Lamine Yamal", foto: "lamine-yamal", noms: ["lamine", "yamal", "lamine yamal", "la mina"] },
  { nom: "Kylian Mbappé", foto: "kylian-mbappe", noms: ["mbappe", "kylian", "embape"] },
  { nom: "Erling Haaland", foto: "erling-haaland", noms: ["haaland", "erling", "halan", "jalan"] },
  { nom: "Vinícius Júnior", foto: "vinicius-junior", noms: ["vinicius", "vini", "vinicius junior"] },
  { nom: "Jude Bellingham", foto: "jude-bellingham", noms: ["bellingham", "belingam"] },
  { nom: "Harry Kane", foto: "harry-kane", noms: ["kane", "harry kane", "kein"] },
  { nom: "Mohamed Salah", foto: "mohamed-salah", noms: ["salah", "mo salah"] },
  { nom: "Neymar", foto: "neymar", noms: ["neymar", "neimar"] },
  { nom: "Robert Lewandowski", foto: "robert-lewandowski", noms: ["lewandowski", "lewan", "levandoski"] },
  { nom: "Ousmane Dembélé", foto: "ousmane-dembele", noms: ["dembele", "ousmane"] },
  { nom: "Karim Benzema", foto: "karim-benzema", noms: ["benzema", "karim"] },
  { nom: "Thibaut Courtois", foto: "thibaut-courtois", noms: ["courtois", "curtua", "courtua"] },
  { nom: "Rodri", foto: "rodri", noms: ["rodri", "rodrigo hernandez"] },
  { nom: "Pau Cubarsí", foto: "pau-cubarsi", noms: ["cubarsi", "pau cubarsi", "cubarci"] },
  { nom: "Ferran Torres", foto: "ferran-torres", noms: ["ferran", "ferran torres"] },
  { nom: "Gerard Piqué", foto: "gerard-pique", noms: ["pique", "gerard pique"] },
  { nom: "Andrés Iniesta", foto: "andres-iniesta", noms: ["iniesta"] },
  { nom: "Ronaldinho", foto: "ronaldinho", noms: ["ronaldinho"] },
  { nom: "Ronaldo Nazário", foto: "ronaldo-nazario", noms: ["ronaldo", "ronaldo nazario", "nazario"] },
  { nom: "Philippe Coutinho", foto: "philippe-coutinho", noms: ["coutinho", "cutiño"] },
  { nom: "Isco", foto: "isco", noms: ["isco"] },
  { nom: "Fabián Ruiz", foto: "fabian-ruiz", noms: ["fabian", "fabian ruiz"] },
  { nom: "Vitinha", foto: "vitinha", noms: ["vitinha", "vitiña"] },
  { nom: "Kvaratskhelia", foto: "khvicha-kvaratskhelia", noms: ["kvaratskhelia", "kvara", "cuara"] },
  { nom: "Aubameyang", foto: "pierre-emerick-aubameyang", noms: ["aubameyang", "auba", "obameyang"] },
  { nom: "Aitana Bonmatí", foto: "aitana-bonmati", noms: ["aitana", "bonmati", "aitana bonmati"] },
  { nom: "Clàudia Pina", foto: "claudia-pina", noms: ["pina", "claudia pina"] },
  { nom: "Cata Coll", foto: "cata-coll", noms: ["cata", "cata coll"] },
  // noms complicats de pronunciar (dificil: true -> en surt un de cada tres cartes)
  { nom: "Heung-min Son", foto: "son-heung-min", noms: ["son", "sonny", "heung min son", "son heung min", "heu ming soon"], dificil: true },
  { nom: "Wojciech Szczęsny", foto: "wojciech-szczesny", noms: ["szczesny", "chesny", "chezny", "stesny", "wojciech"], dificil: true },
  { nom: "Emmanuel Adebayor", foto: "emmanuel-adebayor", noms: ["adebayor"], dificil: true },
  { nom: "Johan Cruyff", foto: "johan-cruyff", noms: ["cruyff", "cruif", "cruiff", "johan"], dificil: true },
  { nom: "Ronald Koeman", foto: "ronald-koeman", noms: ["koeman", "cuman", "kuman", "coeman"], dificil: true },
  { nom: "Mario Götze", foto: "mario-gotze", noms: ["gotze", "goetze", "gotse", "gutse"], dificil: true },
  { nom: "Bastian Schweinsteiger", foto: "bastian-schweinsteiger", noms: ["schweinsteiger", "suainstaiger", "chuainstaiger", "bastian"], dificil: true },
  { nom: "Manuel Neuer", foto: "manuel-neuer", noms: ["neuer", "noier"], dificil: true },
  { nom: "Dominik Szoboszlai", foto: "dominik-szoboszlai", noms: ["szoboszlai", "soboslai", "soboslay", "choboslai"], dificil: true },
  { nom: "Marco Reus", foto: "marco-reus", noms: ["reus", "rois"], dificil: true },
  { nom: "İlkay Gündoğan", foto: "ilkay-gundogan", noms: ["gundogan", "ilkay"], dificil: true },
  { nom: "Zlatan Ibrahimović", foto: "zlatan-ibrahimovic", noms: ["ibrahimovic", "zlatan", "ibra"], dificil: true },
  { nom: "Henrikh Mkhitaryan", foto: "henrikh-mkhitaryan", noms: ["mkhitaryan", "mikitarian", "miquitarian", "mekhitaryan"], dificil: true }
];

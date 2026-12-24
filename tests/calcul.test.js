// Tests des calculs. Lancer : node --test
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const C = require("../js/calcul.js");

const racine = path.join(__dirname, "..");
const { categories } = JSON.parse(fs.readFileSync(path.join(racine, "units.json"), "utf8"));

// Raccourci : convertir(100, "vitesse", "kmh", "mph")
function convertir(valeur, idCategorie, de, vers) {
  const categorie = categories.find((c) => c.id === idCategorie);
  const unite = (id) => categorie.unites.find((u) => u.id === id);
  return C.convertirValeur(valeur, unite(de), unite(vers), categorie);
}

function presque(recu, attendu) {
  assert.ok(Math.abs(recu - attendu) <= Math.abs(attendu) * 1e-6 + 1e-9, `${recu} au lieu de ${attendu}`);
}

test("des conversions connues", () => {
  presque(convertir(1, "longueur", "mi", "km"), 1.609344);
  presque(convertir(100, "vitesse", "kmh", "mph"), 62.1371192);
  presque(convertir(1, "masse", "lb", "g"), 453.59237);
  presque(convertir(1, "donnees", "Gio", "Mio"), 1024);
});

test("les températures", () => {
  presque(convertir(100, "temperature", "C", "F"), 212);
  presque(convertir(-40, "temperature", "F", "C"), -40);
  presque(convertir(0, "temperature", "K", "C"), -273.15);
});

test("aller puis retour redonne la même valeur, pour toutes les unités", () => {
  for (const categorie of categories) {
    for (const a of categorie.unites) {
      for (const b of categorie.unites) {
        const aller = C.convertirValeur(12.5, a, b, categorie);
        presque(C.convertirValeur(aller, b, a, categorie), 12.5);
      }
    }
  }
});

test("chaque unité est complète et unique", () => {
  for (const categorie of categories) {
    const ids = categorie.unites.map((u) => u.id);
    assert.strictEqual(new Set(ids).size, ids.length, categorie.id);
    for (const u of categorie.unites) assert.ok(u.nom.fr && u.nom.en && u.symbole, u.id);
  }
});

test("la copie des unités est à jour", () => {
  const copie = fs.readFileSync(path.join(racine, "js", "unites.js"), "utf8");
  const texte = copie.slice(copie.indexOf("{"), copie.lastIndexOf("}") + 1);
  assert.deepStrictEqual(JSON.parse(texte).categories, categories);
});

test("lire et écrire les nombres", () => {
  assert.strictEqual(C.lireNombre("1 000,5"), 1000.5);
  assert.strictEqual(C.lireNombre("-3.2e6"), -3200000);
  for (const faux of ["", "abc", "1,2,3", "12abc"]) assert.ok(Number.isNaN(C.lireNombre(faux)), faux);
  assert.strictEqual(C.formaterNombre(1.5e15, "fr"), "1,5 × 10¹⁵");
  assert.strictEqual(C.formaterNombre(0.00000025, "en"), "2.5 × 10⁻⁷");
  assert.strictEqual(C.formaterNombre(0, "fr"), "0");
});

test("les calculs dans le champ", () => {
  assert.strictEqual(C.calculer("3*12+5"), 41);
  assert.strictEqual(C.calculer("(2 + 3) x 4 / 8"), 2.5);
  assert.strictEqual(C.calculer("-2^2"), -4);
  assert.strictEqual(C.calculer("2^3^2"), 512);
  assert.strictEqual(C.calculer("1,5 + 1,5"), 3);
  for (const faux of ["3+", "(1+2", "alert(1)", "2 3 +", "1/0", "()"]) assert.ok(Number.isNaN(C.calculer(faux)), faux);
});

test("la consommation marche à l'envers", () => {
  presque(convertir(5, "consommation", "L100", "kmL"), 20);
  presque(convertir(47.0429166, "consommation", "mpg", "L100"), 5);
});

test("la phrase magique", () => {
  const lire = (p) => {
    const r = C.comprendrePhrase(p, categories);
    return r && [r.valeur, r.categorie.id, r.de.id, r.vers && r.vers.id];
  };
  assert.deepStrictEqual(lire("180 cm en pieds"), [180, "longueur", "cm", "ft"]);
  assert.deepStrictEqual(lire("5 miles to km"), [5, "longueur", "mi", "km"]);
  assert.deepStrictEqual(lire("Convertis 100 km/h en mph ?"), [100, "vitesse", "kmh", "mph"]);
  assert.deepStrictEqual(lire("20 °C en fahrenheit"), [20, "temperature", "C", "F"]);
  assert.deepStrictEqual(lire("1,5 année-lumière en km"), [1.5, "longueur", "al", "km"]);
  assert.deepStrictEqual(lire("3*2 kg en livres"), [6, "masse", "kg", "lb"]);
  assert.deepStrictEqual(lire("10 kWh"), [10, "energie", "kWh", null]);
  assert.strictEqual(lire("5 km en kg"), null);
  assert.strictEqual(lire("bonjour"), null);
});

test("tous les exemples proposés sont compris", () => {
  const code = fs.readFileSync(path.join(racine, "js", "exemples.js"), "utf8");
  const exemples = new Function(code.split("ajouterModule")[0] + "return EXEMPLES;")().flat();
  for (const phrase of exemples) assert.ok(C.comprendrePhrase(phrase, categories)?.vers, phrase);
});

test("les questions du quiz ont une seule bonne réponse", () => {
  global.convertirValeur = C.convertirValeur;
  const { fabriquerQuestion } = require("../js/quiz.js");
  for (let i = 0; i < 500; i++) {
    const q = fabriquerQuestion(categories);
    assert.strictEqual(q.choix.length, 4);
    assert.strictEqual(new Set(q.choix).size, 4);
    assert.ok(q.choix.includes(q.bonne));
  }
});

test("tous les fichiers du site existent et sont dans le cache", () => {
  const page = fs.readFileSync(path.join(racine, "index.html"), "utf8");
  const sw = fs.readFileSync(path.join(racine, "sw.js"), "utf8");
  for (const [, fichier] of page.matchAll(/src="([^"]+)"/g)) {
    assert.ok(fs.existsSync(path.join(racine, fichier)), fichier);
    assert.ok(sw.includes(`"${fichier}"`), fichier + " manque dans sw.js");
  }
});

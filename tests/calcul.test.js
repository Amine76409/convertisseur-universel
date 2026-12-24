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

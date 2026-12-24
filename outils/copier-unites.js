// Copie units.json dans js/unites.js. Lancer : node outils/copier-unites.js
const fs = require("fs");
const path = require("path");

const racine = path.join(__dirname, "..");
const json = fs.readFileSync(path.join(racine, "units.json"), "utf8").trim();
const debut =
  "// Copie de units.json, pour que la page marche aussi en double-cliquant sur index.html.\n" +
  "// Après avoir changé units.json, lance : node outils/copier-unites.js\n";
const propre = JSON.stringify(JSON.parse(json), null, 2);
fs.writeFileSync(path.join(racine, "js", "unites.js"), debut + "var UNITES_SECOURS = " + propre + ";\n");
console.log("js/unites.js est à jour");

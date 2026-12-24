// Tous les calculs. Aucun lien avec la page : on peut donc les tester avec Node.

// On passe par l'unité de base de la catégorie
function convertirValeur(valeur, de, vers, categorie) {
  if (categorie.type === "temperature") {
    return convertirTemperature(valeur, de.id, vers.id);
  }
  return (valeur * de.facteur) / vers.facteur;
}

// Les températures n'ont pas de facteur : on passe par les degrés Celsius
function convertirTemperature(valeur, de, vers) {
  let celsius;
  if (de === "C") {
    celsius = valeur;
  } else if (de === "F") {
    celsius = ((valeur - 32) * 5) / 9;
  } else {
    celsius = valeur - 273.15;
  }

  if (vers === "C") return celsius;
  if (vers === "F") return (celsius * 9) / 5 + 32;
  return celsius + 273.15;
}

// Node a besoin de cette ligne pour les tests. Le navigateur l'ignore.
if (typeof module !== "undefined") module.exports = { convertirValeur };

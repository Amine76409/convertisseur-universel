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

// Lit un nombre écrit à la française ou à l'anglaise : "1 000,5", "3.2e6"
function lireNombre(texte) {
  const propre = String(texte).replace(/[\s\u00a0\u202f']/g, "").replace(",", ".");
  if (!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(propre)) return NaN;
  return Number(propre);
}

// Les petits chiffres en l'air, pour écrire 10⁻⁹
function exposant(n) {
  return String(n).replace(/./g, (c) => (c === "-" ? "⁻" : "⁰¹²³⁴⁵⁶⁷⁸⁹"[c]));
}

// Affiche un nombre proprement
function formaterNombre(nombre, langue) {
  if (!Number.isFinite(nombre)) return "∞";
  const locale = langue === "en" ? "en-US" : "fr-FR";
  const taille = Math.abs(nombre);
  if (taille >= 1e12 || (taille !== 0 && taille < 1e-4)) {
    // Très grand ou très petit : on écrit 1,5 × 10⁹
    const [m, e] = nombre.toExponential(4).split("e");
    return Number(m).toLocaleString(locale, { maximumFractionDigits: 4 }) + " × 10" + exposant(Number(e));
  }
  return nombre.toLocaleString(locale, taille < 1 ? { maximumSignificantDigits: 6 } : { maximumFractionDigits: 6 });
}

// Node a besoin de cette ligne pour les tests. Le navigateur l'ignore.
if (typeof module !== "undefined") module.exports = { convertirValeur, lireNombre, formaterNombre };

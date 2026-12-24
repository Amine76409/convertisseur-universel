// Tous les calculs. Aucun lien avec la page : on peut donc les tester avec Node.

// On passe par l'unité de base de la catégorie
function convertirValeur(valeur, de, vers, categorie) {
  if (categorie.type === "temperature") {
    return convertirTemperature(valeur, de.id, vers.id);
  }
  if (categorie.type === "inverse") {
    // Consommation : plus on fait de km par litre, moins on consomme. L/100 km est l'unité de base.
    const base = de.id === categorie.base ? valeur : de.facteur / valeur;
    return vers.id === categorie.base ? base : vers.facteur / base;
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

// Calcule "3*12+5" ou "(2+3)/4", sans jamais exécuter le texte.
// calcul = terme + terme, terme = facteur * facteur, facteur = nombre ou (calcul)
function calculer(texte) {
  const direct = lireNombre(texte);
  if (!Number.isNaN(direct)) return direct;
  const propre = String(texte)
    .replace(/[\s\u00a0\u202f]/g, "").replace(/,/g, ".").replace(/[×x]/g, "*").replace(/÷/g, "/").replace(/\*\*/g, "^");
  const morceaux = propre.match(/\d+\.?\d*(?:e[+-]?\d+)?|\.\d+|[-+*/^()]|./gi) || [];
  let i = 0;

  function somme() {
    let total = produit();
    while (morceaux[i] === "+" || morceaux[i] === "-") total += morceaux[i++] === "+" ? produit() : -produit();
    return total;
  }
  function produit() {
    let total = signe();
    while (morceaux[i] === "*" || morceaux[i] === "/") total = morceaux[i++] === "*" ? total * signe() : total / signe();
    return total;
  }
  function signe() {
    if (morceaux[i] === "-") { i++; return -signe(); }
    if (morceaux[i] === "+") { i++; return signe(); }
    return puissance();
  }
  function puissance() {
    const base = facteur();
    if (morceaux[i] !== "^") return base;
    i++;
    return base ** signe();
  }
  function facteur() {
    const morceau = morceaux[i++];
    if (morceau === "(") {
      const dedans = somme();
      return morceaux[i++] === ")" ? dedans : NaN;
    }
    return /^[\d.]/.test(morceau || "") ? Number(morceau) : NaN;
  }

  const resultat = somme();
  return i === morceaux.length && Number.isFinite(resultat) ? resultat : NaN;
}

// Enlève les accents, les majuscules et les espaces en trop
function simplifier(texte) {
  return texte.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/’/g, "'").toLowerCase().trim().replace(/\s+/g, " ");
}

// D'autres façons d'appeler une unité
const SURNOMS = {
  "pouces": "in", "inches": "in", "pieds": "ft", "feet": "ft", "miles": "mi", "metres": "m", "kilo": "kg", "kilos": "kg",
  "livre": "lb", "livres": "lb", "pound": "lb", "lbs": "lb", "tonne": "t", "tonnes": "t", "celsius": "C", "fahrenheit": "F",
  "kelvin": "K", "c": "C", "f": "F", "k": "K", "degres": "C", "km/heure": "kmh", "kilometres par heure": "kmh", "noeud": "kn",
  "noeuds": "kn", "minutes": "min", "heure": "h", "heures": "h", "hours": "h", "jour": "j", "jours": "j", "days": "j",
  "semaines": "sem", "ans": "an", "annees": "an", "annee": "an", "year": "an", "years": "an", "seconds": "s", "secondes": "s", "chevaux": "ch", "calories": "cal", "gb": "Go", "mb": "Mo",
  "annees-lumiere": "al", "annees lumiere": "al", "light-years": "al", "l": "L", "litres": "L", "liters": "L", "hectares": "ha",
};

// Retrouve une unité à partir d'un mot. Renvoie toutes les réponses possibles.
function chercherUnites(mot, categories) {
  const exact = mot.trim();
  const simple = simplifier(mot);
  const niveaux = [[], [], []];                    // du plus sûr au moins sûr
  for (const categorie of categories) {
    for (const unite of categorie.unites) {
      const noms = [unite.nom.fr, unite.nom.en].map(simplifier);
      if (exact === unite.symbole || exact === unite.id) niveaux[0].push({ categorie, unite });
      else if (noms.some((n) => n === simple || n + "s" === simple) || SURNOMS[simple] === unite.id) niveaux[1].push({ categorie, unite });
      else if (simplifier(unite.symbole) === simple) niveaux[2].push({ categorie, unite });
    }
  }
  return niveaux.flat();
}

// Comprend "180 cm en pieds" ou "3*2 km to miles". Renvoie null si ce n'est pas clair.
function comprendrePhrase(phrase, categories) {
  const texte = phrase.replace(/^\s*(convertis|convertir|combien font|combien fait|convert|how much is)\s+/i, "").replace(/\?\s*$/, "");
  const m = texte.match(/^([-+\d\s.,*/^()×÷]*\d[\d\s.,*/^()×÷+-]*?)\s*([^\d\s].*?)(?:\s+(?:en|vers|to|in|into|=|->|→)\s+(.+))?$/i);
  if (!m) return null;
  const valeur = calculer(m[1]);
  if (Number.isNaN(valeur)) return null;
  const departs = chercherUnites(m[2], categories);
  if (!m[3]) {
    if (!departs.length) return null;
    const { categorie, unite } = departs[0];
    return { valeur, categorie, de: unite, vers: null };
  }
  const arrivees = chercherUnites(m[3], categories);
  // Les deux unités doivent être de la même catégorie
  for (const a of departs) {
    const b = arrivees.find((x) => x.categorie === a.categorie);
    if (b) return { valeur, categorie: a.categorie, de: a.unite, vers: b.unite };
  }
  return null;
}

// Node a besoin de cette ligne pour les tests. Le navigateur l'ignore.
if (typeof module !== "undefined") module.exports = { convertirValeur, lireNombre, formaterNombre, calculer, chercherUnites, comprendrePhrase };

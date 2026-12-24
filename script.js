// Convertisseur universel d'unités
// Tout se passe dans le navigateur : pas de serveur, pas de compte.

// ----- Éléments de la page -----
const formulaire = document.getElementById("form-conversion");
const champValeur = document.getElementById("valeur");
const listeCategorie = document.getElementById("categorie");
const listeDe = document.getElementById("unite-de");
const listeVers = document.getElementById("unite-vers");
const zoneResultat = document.getElementById("resultat");
const btnInverser = document.getElementById("btn-inverser");
const btnLangue = document.getElementById("btn-langue");
const btnTheme = document.getElementById("btn-theme");
const listeHistorique = document.getElementById("historique");
const btnCopier = document.getElementById("btn-copier");

// ----- Données -----
let categories = []; // rempli avec le fichier units.json
let langue = "fr"; // "fr" ou "en"
let theme = "sombre"; // "sombre" ou "clair"
let historique = []; // les dernières conversions

// Textes de l'interface dans les deux langues
const TEXTES = {
  fr: {
    titre: "Convertisseur universel",
    sousTitre: "Convertis des unités de mesure en un clic.",
    labelValeur: "Valeur",
    labelCategorie: "Catégorie",
    labelDe: "De",
    labelVers: "Vers",
    titreResultat: "Résultat",
    placeholder: "Ex : 12,5",
    invalide: "Nombre invalide",
    erreurChargement: "Impossible de charger les unités.",
    modeClair: "Mode clair",
    modeSombre: "Mode sombre",
    titreHistorique: "Historique",
    historiqueVide: "Aucune conversion pour l'instant.",
    copier: "Copier",
    copie: "Copié !",
  },
  en: {
    titre: "Universal converter",
    sousTitre: "Convert units of measurement in one click.",
    labelValeur: "Value",
    labelCategorie: "Category",
    labelDe: "From",
    labelVers: "To",
    titreResultat: "Result",
    placeholder: "E.g. 12.5",
    invalide: "Invalid number",
    erreurChargement: "Unable to load the units.",
    modeClair: "Light mode",
    modeSombre: "Dark mode",
    titreHistorique: "History",
    historiqueVide: "No conversion yet.",
    copier: "Copy",
    copie: "Copied!",
  },
};

// Renvoie le texte qui correspond à la clé, dans la langue choisie
function t(cle) {
  return TEXTES[langue][cle];
}

// Renvoie le nom d'une catégorie ou d'une unité
function nomDe(objet) {
  // si le nom anglais manque, on garde le français
  return objet.nom[langue] || objet.nom.fr;
}

// ----- Chargement des unités -----
async function chargerUnites() {
  try {
    const reponse = await fetch("units.json");
    const donnees = await reponse.json();
    categories = donnees.categories;
    remplirCategories();
  } catch (erreur) {
    // fetch ne marche pas si on ouvre le fichier sans serveur
    zoneResultat.textContent = t("erreurChargement");
    console.error(erreur);
  }
}

// ----- Remplissage des listes -----
function remplirCategories() {
  listeCategorie.innerHTML = "";
  for (const categorie of categories) {
    listeCategorie.add(new Option(nomDe(categorie), categorie.id));
  }
  remplirUnites();
}

// Renvoie la catégorie choisie dans la liste
function categorieChoisie() {
  return categories.find((c) => c.id === listeCategorie.value);
}

function remplirUnites() {
  const categorie = categorieChoisie();
  listeDe.innerHTML = "";
  listeVers.innerHTML = "";
  for (const unite of categorie.unites) {
    const texte = nomDe(unite) + " (" + unite.symbole + ")";
    listeDe.add(new Option(texte, unite.id));
    listeVers.add(new Option(texte, unite.id));
  }
  // par défaut, on met la deuxième unité dans "Vers"
  if (categorie.unites.length > 1) {
    listeVers.selectedIndex = 1;
  }
  convertir();
}

// ----- Conversion -----
function trouverUnite(categorie, id) {
  return categorie.unites.find((u) => u.id === id);
}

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

// Affiche un nombre proprement (6 décimales maximum)
function formater(nombre) {
  const locale = langue === "en" ? "en-US" : "fr-FR";
  const taille = Math.abs(nombre);
  // pour les nombres très grands ou très petits, on utilise la notation scientifique
  if (taille >= 1e12 || (taille !== 0 && taille < 1e-6)) {
    return nombre.toExponential(4);
  }
  return nombre.toLocaleString(locale, { maximumFractionDigits: 6 });
}

function convertir() {
  const categorie = categorieChoisie();
  if (!categorie) return;

  // on accepte la virgule comme en français
  const texte = champValeur.value.trim().replace(",", ".");
  if (texte === "") {
    zoneResultat.textContent = "—";
    return;
  }
  const valeur = Number(texte);
  if (Number.isNaN(valeur)) {
    zoneResultat.textContent = t("invalide");
    return;
  }

  const de = trouverUnite(categorie, listeDe.value);
  const vers = trouverUnite(categorie, listeVers.value);
  const resultat = convertirValeur(valeur, de, vers, categorie);
  zoneResultat.textContent =
    formater(valeur) + " " + de.symbole + " = " + formater(resultat) + " " + vers.symbole;
}

// Échange les unités "De" et "Vers"
function inverserUnites() {
  const ancienDe = listeDe.value;
  listeDe.value = listeVers.value;
  listeVers.value = ancienDe;
  convertir();
  ajouterHistorique();
}

// ----- Langue -----
// Met tous les textes de la page dans la langue choisie
function appliquerTextes() {
  document.documentElement.lang = langue;
  for (const element of document.querySelectorAll("[data-i18n]")) {
    element.textContent = t(element.dataset.i18n);
  }
  champValeur.placeholder = t("placeholder");
  btnLangue.textContent = langue === "fr" ? "EN" : "FR";
  btnTheme.textContent = theme === "clair" ? t("modeSombre") : t("modeClair");
  afficherHistorique();
}

function changerLangue() {
  langue = langue === "fr" ? "en" : "fr";
  localStorage.setItem("langue", langue);
  appliquerTextes();

  // on remplit à nouveau les listes sans perdre le choix de l'utilisateur
  const categorie = listeCategorie.value;
  const de = listeDe.value;
  const vers = listeVers.value;
  remplirCategories();
  listeCategorie.value = categorie;
  remplirUnites();
  listeDe.value = de;
  listeVers.value = vers;
  convertir();
}

// ----- Thème -----
// Le style du mode clair viendra avec la classe "clair" sur le body
function appliquerTheme() {
  document.body.classList.toggle("clair", theme === "clair");
  btnTheme.textContent = theme === "clair" ? t("modeSombre") : t("modeClair");
}

function changerTheme() {
  theme = theme === "sombre" ? "clair" : "sombre";
  localStorage.setItem("theme", theme);
  appliquerTheme();
}

// On reprend les choix de la dernière visite
function lireReglages() {
  langue = localStorage.getItem("langue") || "fr";
  theme = localStorage.getItem("theme") || "sombre";
}

// ----- Historique -----
function ajouterHistorique() {
  const phrase = zoneResultat.textContent;
  // on garde seulement les vraies conversions, sans doublon à la suite
  if (!phrase.includes("=") || historique[0] === phrase) return;
  historique.unshift(phrase);
  historique = historique.slice(0, 5);
  afficherHistorique();
}

function afficherHistorique() {
  listeHistorique.innerHTML = "";
  if (historique.length === 0) {
    const vide = document.createElement("li");
    vide.textContent = t("historiqueVide");
    listeHistorique.appendChild(vide);
    return;
  }
  for (const phrase of historique) {
    const ligne = document.createElement("li");
    ligne.textContent = phrase;
    listeHistorique.appendChild(ligne);
  }
}

// ----- Copier -----
async function copierResultat() {
  const texte = zoneResultat.textContent;
  if (!texte.includes("=")) return;
  try {
    await navigator.clipboard.writeText(texte);
    btnCopier.textContent = t("copie");
    setTimeout(() => {
      btnCopier.textContent = t("copier");
    }, 1500);
  } catch (erreur) {
    console.error(erreur);
  }
}

// ----- Événements -----
listeCategorie.addEventListener("change", remplirUnites);
formulaire.addEventListener("submit", (evenement) => {
  evenement.preventDefault(); // la page ne se recharge pas
  convertir();
  ajouterHistorique();
});
champValeur.addEventListener("input", convertir);
listeDe.addEventListener("change", convertir);
listeVers.addEventListener("change", convertir);
btnInverser.addEventListener("click", inverserUnites);
btnLangue.addEventListener("click", changerLangue);
btnTheme.addEventListener("click", changerTheme);
champValeur.addEventListener("change", ajouterHistorique);
listeDe.addEventListener("change", ajouterHistorique);
listeVers.addEventListener("change", ajouterHistorique);
btnCopier.addEventListener("click", copierResultat);

// ----- Démarrage -----
lireReglages();
appliquerTextes();
appliquerTheme();
chargerUnites();

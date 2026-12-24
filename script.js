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
    placeholder: "Ex : 12,5 ou 3*12+5",
    invalide: "Nombre invalide",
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
    placeholder: "E.g. 12.5 or 3*12+5",
    invalide: "Invalid number",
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
    if (!reponse.ok) throw new Error("units.json introuvable");
    categories = (await reponse.json()).categories;
  } catch (erreur) {
    // fetch ne marche pas si on ouvre le fichier sans serveur : on prend la copie
    categories = UNITES_SECOURS.categories;
  }
  remplirCategories();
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

function formater(nombre) {
  return formaterNombre(nombre, langue);
}

function convertir() {
  const categorie = categorieChoisie();
  if (!categorie) return;

  const texte = champValeur.value.trim();
  if (texte === "") {
    zoneResultat.textContent = "—";
    annoncer(null);
    return;
  }
  const valeur = calculer(texte);
  if (Number.isNaN(valeur)) {
    zoneResultat.textContent = t("invalide");
    annoncer(null);
    return;
  }

  const de = trouverUnite(categorie, listeDe.value);
  const vers = trouverUnite(categorie, listeVers.value);
  const resultat = convertirValeur(valeur, de, vers, categorie);
  zoneResultat.textContent =
    formater(valeur) + " " + de.symbole + " = " + formater(resultat) + " " + vers.symbole;

  const base = trouverUnite(categorie, categorie.base) || categorie.unites.find((u) => u.facteur === 1);
  annoncer({ categorie, de, vers, valeur, resultat, base: convertirValeur(valeur, de, base, categorie) });
}

// Le dernier résultat, gardé pour les modules
let etat = null;

function annoncer(nouveau) {
  etat = nouveau;
  prevenir("conversion", etat);
}

// Change tout d'un coup : utilisé par l'historique, les favoris, la phrase magique...
function choisir(idCategorie, idDe, idVers, valeur) {
  const categorie = categories.find((c) => c.id === idCategorie);
  if (!categorie || !trouverUnite(categorie, idDe) || !trouverUnite(categorie, idVers)) return false;
  listeCategorie.value = idCategorie;
  remplirUnites();
  listeDe.value = idDe;
  listeVers.value = idVers;
  if (valeur !== undefined) champValeur.value = String(valeur).replace(".", langue === "fr" ? "," : ".");
  convertir();
  return true;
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
  garder("langue", langue);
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
  prevenir("langue");
}

// ----- Thème -----
// Le style du mode clair viendra avec la classe "clair" sur le body
function appliquerTheme() {
  document.body.classList.toggle("clair", theme === "clair");
  btnTheme.textContent = theme === "clair" ? t("modeSombre") : t("modeClair");
}

function changerTheme() {
  theme = theme === "sombre" ? "clair" : "sombre";
  garder("theme", theme);
  appliquerTheme();
}

// On reprend les choix de la dernière visite
function lireReglages() {
  langue = relire("langue", "fr") === "en" ? "en" : "fr";
  theme = relire("theme", "sombre") === "clair" ? "clair" : "sombre";
  const ancien = relire("historique", []);
  historique = Array.isArray(ancien) ? ancien.filter((l) => Array.isArray(l) && l.length === 4) : [];
}

// ----- Historique -----
// Une ligne d'historique garde les choix, pour pouvoir y revenir d'un clic
function ajouterHistorique() {
  if (!etat) return;
  const ligne = [etat.categorie.id, etat.de.id, etat.vers.id, etat.valeur];
  if (String(historique[0]) === String(ligne)) return; // pas de doublon à la suite
  historique.unshift(ligne);
  historique = historique.slice(0, 8);
  garder("historique", historique);
  afficherHistorique();
}

function afficherHistorique() {
  listeHistorique.innerHTML = "";
  for (const ligne of historique) {
    const phrase = ecrireConversion(ligne);
    if (!phrase) continue;
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.textContent = phrase;
    bouton.addEventListener("click", () => choisir(...ligne));
    const li = document.createElement("li");
    li.appendChild(bouton);
    listeHistorique.appendChild(li);
  }
  if (!listeHistorique.children.length) {
    const vide = document.createElement("li");
    vide.textContent = t("historiqueVide");
    listeHistorique.appendChild(vide);
  }
}

// Transforme [catégorie, de, vers, valeur] en "5 km = 3,1 mi"
function ecrireConversion([idCategorie, idDe, idVers, valeur]) {
  const categorie = categories.find((c) => c.id === idCategorie);
  const de = categorie && trouverUnite(categorie, idDe);
  const vers = categorie && trouverUnite(categorie, idVers);
  if (!de || !vers) return "";
  const resultat = convertirValeur(valeur, de, vers, categorie);
  return formater(valeur) + " " + de.symbole + " = " + formater(resultat) + " " + vers.symbole;
}

// ----- Mémoire du navigateur -----
// Tout est protégé : certains navigateurs refusent, et le contenu peut être abîmé
function garder(cle, valeur) {
  try {
    localStorage.setItem(cle, JSON.stringify(valeur));
  } catch (erreur) {
    // tant pis : ça marche quand même, sans mémoire
  }
}

function relire(cle, secours) {
  try {
    return JSON.parse(localStorage.getItem(cle)) ?? secours;
  } catch (erreur) {
    return secours;
  }
}

// ----- Copier -----
async function copierResultat() {
  if (!etat) return;
  const texte = ecrireConversion([etat.categorie.id, etat.de.id, etat.vers.id, etat.valeur]);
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
chargerUnites().then(() => {
  afficherHistorique();
  prevenir("demarrer");
  convertir();
});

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

// ----- Données -----
let categories = []; // rempli avec le fichier units.json

// Renvoie le nom d'une catégorie ou d'une unité
function nomDe(objet) {
  return objet.nom.fr;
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
    zoneResultat.textContent = "Impossible de charger les unités.";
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
  const locale = "fr-FR";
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
    zoneResultat.textContent = "Nombre invalide";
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
}

// ----- Événements -----
listeCategorie.addEventListener("change", remplirUnites);
formulaire.addEventListener("submit", (evenement) => {
  evenement.preventDefault(); // la page ne se recharge pas
  convertir();
});
champValeur.addEventListener("input", convertir);
listeDe.addEventListener("change", convertir);
listeVers.addEventListener("change", convertir);
btnInverser.addEventListener("click", inverserUnites);

// ----- Démarrage -----
chargerUnites();

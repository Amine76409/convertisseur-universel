// Convertisseur universel d'unités
// Tout se passe dans le navigateur : pas de serveur, pas de compte.

// ----- Éléments de la page -----
const formulaire = document.getElementById("form-conversion");
const champValeur = document.getElementById("valeur");
const listeCategorie = document.getElementById("categorie");
const listeDe = document.getElementById("unite-de");
const listeVers = document.getElementById("unite-vers");
const zoneResultat = document.getElementById("resultat");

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
}

// ----- Démarrage -----
chargerUnites();

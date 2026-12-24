// Les modules : chaque fonctionnalité a son fichier et s'inscrit ici.
//   demarrer()        une fois, quand la page est prête
//   conversion(etat)  à chaque nouveau résultat (etat = null si le champ est vide)
//   langue()          quand on change de langue
const MODULES = [];

function ajouterModule(module) {
  MODULES.push(module);
}

let modulesPrets = false;

function prevenir(action, donnee) {
  // Avant "demarrer", les modules ne sont pas prêts : on ne leur dit rien
  if (action !== "demarrer" && !modulesPrets) return;
  for (const module of MODULES) {
    if (module[action]) module[action](donnee);
  }
  modulesPrets = true;
}

// Choisit le texte dans la bonne langue
function tr(fr, en) {
  return document.documentElement.lang === "en" ? en : fr;
}

// Fabrique un élément de page en une ligne
function creer(balise, options = {}, ...enfants) {
  const element = document.createElement(balise);
  Object.assign(element, options);
  element.append(...enfants);
  return element;
}

const MOINS_ANIMATIONS = matchMedia("(prefers-reduced-motion: reduce)").matches;

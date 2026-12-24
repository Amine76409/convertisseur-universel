# Convertisseur universel 🔁

Écris **« 180 cm en pieds »** et regarde le résultat s'animer. 15 catégories, plus de 90 unités, et un **voyage du proton à l'univers**. HTML, CSS et JavaScript, sans framework.

## Lancer

Double-clique sur **`index.html`**. C'est tout : plus besoin de serveur.

## Ce qu'on peut faire

- **Phrase magique** : `5 miles en km`, `3*250 mL en cup`, `350 °F en °C`. Au clavier ou à la voix.
- **Voyage à travers les échelles** : un seul zoom, de 10⁻¹⁵ à 10²⁷ mètres (molette, doigt ou pilote automatique).
- **Une scène animée par catégorie** : balance, thermomètre, course, sablier, récipient qui se remplit...
- **Comparaisons concrètes** : en girafes, en tours Eiffel, en piscines olympiques.
- **Calculs dans le champ** : `(2+3)*4`, avec l'explication de la conversion.
- **Toutes les unités d'un coup**, favoris, historique gardé, lien à partager.
- **Quiz** : devine la conversion et bats ton record.
- Français et anglais, mode clair et sombre, téléphone et ordinateur.

| Touche | Effet |
|---|---|
| `Ctrl + K` ou `/` | écrire une phrase |
| `I` | inverser les unités |

## Vie privée

Tout se passe dans le navigateur : aucun compte, aucune donnée envoyée. Une seule exception, **si tu cliques sur 🎤** : Chrome et Edge envoient ta voix à leur service pour la transformer en texte.

## Les fichiers

| Fichier | Rôle |
|---|---|
| `units.json` | toutes les catégories et les unités |
| `script.js` | le formulaire, la langue, le thème, l'historique |
| `js/calcul.js` | les calculs et la compréhension des phrases (testés) |
| `js/modules.js` | le système de modules |
| `js/scene.js`, `js/scenes/` | les scènes animées |
| `js/voyage.js` | le voyage du proton à l'univers |
| `js/unites.js` | copie de `units.json`, pour marcher sans serveur |
| `sw.js`, `site.webmanifest` | le site installable, sans Internet |

## Ajouter une unité

1. Ajoute une ligne dans la bonne catégorie de `units.json` :

```json
{ "id": "km", "nom": { "fr": "Kilomètre", "en": "Kilometre" }, "symbole": "km", "facteur": 1000 }
```

2. Mets la copie à jour : `node outils/copier-unites.js`

Pour convertir, on passe par l'unité de base : `résultat = valeur × facteur(de) ÷ facteur(vers)`.
Deux exceptions : les températures (des formules) et la consommation de carburant (une division).

## Tests

```bash
node --test
```

## Auteur

Amine Kouaidi, Bachelor Informatique (IA DATA), Ynov Campus Aix

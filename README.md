# Convertisseur universel

Convertisseur d'unités de mesure en HTML, JavaScript et JSON, qui fonctionne entièrement dans le navigateur.

## Fonctionnalités

- 8 catégories : longueur, masse, température, volume, surface, vitesse, temps et données numériques
- Conversion en direct pendant la saisie (la virgule est acceptée)
- Bouton pour inverser les unités
- Interface en français et en anglais
- Mode clair et mode sombre
- Historique des 5 dernières conversions
- Bouton pour copier le résultat
- La langue et le thème sont gardés pour la prochaine visite (localStorage)
- Aucun serveur, aucun compte, aucune donnée envoyée

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Structure de la page |
| `style.css` | Apparence de la page (à venir) |
| `script.js` | Chargement des unités, conversion, langue, thème, historique |
| `units.json` | Liste des catégories et des unités |

## Lancer le projet

Le fichier `units.json` est chargé avec `fetch`, donc la page doit être ouverte avec un petit serveur local (sinon le navigateur bloque la lecture du fichier).

**Avec VS Code :** installer l'extension *Live Server*, faire un clic droit sur `index.html` puis *Open with Live Server*.

**Avec Python :**

```bash
python -m http.server 8000
```

Puis ouvrir <http://localhost:8000> dans le navigateur.

## Structure de `units.json`

Chaque catégorie a une unité de base. Chaque unité a un `facteur` : c'est la valeur de cette unité dans l'unité de base.

```json
{
  "categories": [
    {
      "id": "longueur",
      "nom": { "fr": "Longueur", "en": "Length" },
      "base": "m",
      "unites": [
        { "id": "km", "nom": { "fr": "Kilomètre", "en": "Kilometre" }, "symbole": "km", "facteur": 1000 }
      ]
    }
  ]
}
```

Pour convertir, on passe par l'unité de base :

```text
résultat = valeur × facteur(de) ÷ facteur(vers)
```

Les températures n'ont pas de facteur (elles ont `"type": "temperature"`) : elles sont converties avec des formules qui passent par les degrés Celsius.

Pour ajouter une unité, il suffit d'ajouter une ligne dans la bonne catégorie de `units.json`.

## Auteur

Amine Kouaidi, Bachelor Informatique (IA DATA), Ynov Campus Aix

# 🌿 FloraDesk — Gestion de Pépinière & Météo Agricole

## Description

FloraDesk est une application web Front-End responsive, développée en **JavaScript Vanilla**, qui permet à une pépinière de digitaliser la gestion de son inventaire quotidien.

Elle remplace le suivi papier (erreurs de comptage, ruptures de stock imprévues) par :

- un **tableau de bord** avec les indicateurs clés du stock,
- un **inventaire complet** (ajout, modification, suppression) avec alerte de stock critique,
- un **widget météo** par ville (API Open-Meteo) pour adapter l'arrosage.

Les plantes sont chargées depuis un fichier local `plants.json`, puis manipulées en mémoire.

## Fonctionnalités

### 1. Tableau de bord (`index.html`)
- KPIs calculés dynamiquement avec `reduce` : nombre de références, quantité totale, valeur financière du stock (DH)
- Aperçu des 6 premières plantes
- Loader et message d'erreur si le chargement échoue
- Empty state si l'inventaire est vide

### 2. Météo de la pépinière (`Meteo.html`)
- Sélection d'une ville : Safi, Rabat, Youssoufia, Nador, Casablanca, Agadir, Marrakech, Meknès
- Affichage de la température, de l'indice UV, du vent, des précipitations et de l'humidité
- Données récupérées via l'API **Open-Meteo** (sans clé API) avec `fetch` et `async / await`

### 3. Gestion du stock (`Stock.html`)
- Grille responsive de cartes sans rechargement de page
- Badge **« Stock critique »** dès que `quantité <= 5`
- **Ajout** d'une plante via un formulaire validé par Regex (nom, nom scientifique, catégorie, exposition, quantité, prix, URL image)
- **Modification** : formulaire pré-rempli, mise à jour immédiate du state et du DOM
- **Suppression** avec confirmation préalable
- **Recherche** dynamique par nom commun ou scientifique
- **Filtre** par catégorie (Plante d'intérieur, Aromatique, Arbre fruitier, Succulente)
- **Tri** par nom (A-Z / Z-A), prix et quantité (croissant / décroissant)
- **Pagination** (12 plantes par page)
- Empty state lorsqu'aucun résultat ne correspond
- **Persistance** de l'inventaire dans `localStorage`

## Technologies utilisées

| Technologie | Usage |
|---|---|
| HTML5 | Structure sémantique (`header`, `nav`, `main`, `section`, `article`, `footer`) |
| Tailwind CSS | Mise en page et responsive (mobile, tablette, desktop) |
| JavaScript ES6+ (modules) | Logique applicative, DOM, CRUD, validation Regex |
| Fetch API (`async / await`) | Chargement de `plants.json` et appel de l'API météo |
| Open-Meteo API | Météo en temps réel par coordonnées |
| localStorage | Sauvegarde de l'inventaire |
| Git / GitHub | Versioning (commits conventionnels) |
| Jira | Suivi Agile (user stories) |

## Captures d'écran

### Accueil — Tableau de bord
![Accueil](./Img/screenshots/accueil.png)

### Météo
![Météo](./Img/screenshots/meteo.png)

### Stock — Inventaire
![Stock](./Img/screenshots/stock.png)

### Stock — Formulaire d'ajout / modification
![Formulaire](./Img/screenshots/formulaire.png)

## Instructions de lancement

### Prérequis
- Un navigateur moderne (Chrome, Firefox, Edge)
- Un serveur local : le projet utilise des modules ES6 et `fetch`, il ne fonctionne donc **pas** en ouvrant simplement le fichier

### Installation

```
# 1. Cloner le dépôt
git clone https://github.com/KHALIDbouanani/FloraDesk.git
cd FloraDesk

# 2. Lancer un serveur local (au choix)
# Extension VS Code « Live Server »

Ouvrir ensuite `http://localhost:5500` dans le navigateur.

### Modifier le style (optionnel)

Le CSS compilé est déjà fourni dans `src/output.css`. Si vous modifiez les classes Tailwind, recompilez-le avec la CLI Tailwind :

```bash
npx tailwindcss -i ./src/input.css -o ./src/output.css --watch
```

## Structure du projet

```
FloraDesk/
├── index.html            # Accueil + tableau de bord
├── Meteo.html            # Widget météo
├── Stock.html            # Inventaire + formulaire CRUD
├── Data/
│   └── plants.json       # Données initiales
├── JS/
│   ├── main.js           # Accueil : KPIs et aperçu
│   ├── Stock.js          # Stock : CRUD, validation, événements
│   ├── Meteo.js          # Météo : appel API et affichage
│   ├── api.js            # Chargement des données (fetch)
│   ├── affichage.js      # Rendu HTML des cartes
│   ├── filtrage.js       # Recherche, filtre et tri
│   ├── pagination.js     # Pagination
│   └── localstorage.js   # Sauvegarde / chargement
├── src/
│   └── output.css        # CSS Tailwind compilé
├── Img/                  # Logo, icônes, captures d'écran
└── README.md
```


## Liens
 
- **Jira** : [Tableau FLORA](https://bouananikhalid83.atlassian.net/jira/software/projects/FLORA/boards/38)
- **Application déployée (Vercel)** : [https://floradesk-snowy.vercel.app](https://floradesk-snowy.vercel.app/)

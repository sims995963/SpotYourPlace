Voici la commande pour compiler les fichiers TypeScript en JS:

Commande pour compiler:
tsc

Cela va générer tous les fichiers JavaScript compilés dans le dossier public/js.

Puis sur navigateur lancer :
1. Lancer un serveur local depuis le dossier public :
   python -m http.server 8000
2. Ouvrir le navigateur et aller sur :
   http://localhost:8000/vue/accueil.html
3. L'application devrait se charger et la carte avec les parkings s'afficher.

___________________________________________________________________________________________

Concernant l'orgagnistaion des fichier:
C:.
│   README.txt
│   tsconfig.json
│
├───public
│   │   indexe.php          
│   │
│   ├───data
│   │       parking.json   
│   │
│   ├───js
│   │   │   main.js
│   │   │
│   │   ├───controleur
│   │   │       mapControleur.js
│   │   │       parkingControleur.js
│   │   │       userControleur.js
│   │   │
│   │   └───modele
│   │           distance.js
│   │           parking.js
│   │           user.js
│   │
│   └───vue
│       │   accueil.html
│       │   map.html
│       │
│       └───style
│               accueil.css
│               style.css
│
└───src
    │   main.ts
    │
    ├───controleur
    │       mapControleur.ts
    │       parkingControleur.ts
    │       userControleur.ts
    │
    └───modele
            distance.ts
            parking.ts
            user.ts


Explications :

src/ : contient tous les fichiers TypeScript (.ts) et la logique métier.

public/js/ : contient les fichiers JavaScript compilés depuis TypeScript.

public/data/ : la base de donnée des parkings.

public/vue/ : contient les pages HTML.

public/vue/style/ : contient les fichiers CSS pour le style.
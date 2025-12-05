Spot U Place - README

Description du projet:
Spot U Place est une application web et mobile pour localiser les parkings disponibles à Metz.
-La version PC s’utilise depuis un navigateur.
-Version mobile : PWA et possibilité de générer un APK via Capacitor.


Lancer l’application sur PC:

-Etape 1: Compiler les fichiers TypeScript en JavaScript
Depuis la racine du projet :
tsc
Cela va générer tous les fichiers JavaScript compilés dans le dossier public/js.


-Etape 2: Lancer un serveur local
Depuis le dossier public :

php -S localhost:8000

Ouvrir le navigateur
Aller sur :

http://localhost:8000/vue/accueil.html


L’application devrait se charger et afficher la carte avec les parkings(si on va sur map.html)

(Petite précision : la géolocalisation fonctionne correctement uniquement lorsqu’on utilise un 
serveur HTTPS. En HTTP, la position renvoyée dépend uniquement du réseau auquel l’appareil est connecté 
(Wi-Fi, 4G/5G, etc.) et peut être très approximative.)


Lancer l’application sur Mobile via Android Studio:

Prérequis:

*Avoir installé Node.js (pour Capacitor et compilation TS)
*Avoir installé Android Studio avec le SDK Android.
*Avoir cloné ou reçu le dossier du projet.

-Etape 1: Installer les dépendances du projet

Ouvrir un terminal dans le dossier du projet (contenant package.json) et taper :
npm install
(Cette commande installe toutes les dépendances Node nécessaires.)


-Etape 2: Compiler le TypeScript en JavaScript

Toujours dans le terminal :
tsc
(Cette commande génère les fichiers .js dans le dossier public/js.)



-Etape 3: Installer Capacitor et Android platform

Si ce n’est pas déjà fait :
npm install @capacitor/core @capacitor/cli @capacitor/android


Puis ajouter la plateforme Android :
npx cap add android
(Cette commande crée un dossier android/ pour Android Studio.)


-Etape 4: Avant de lancer Android Studio :
npx cap copy android

(Cette commande copie les fichiers web (HTML, CSS, JS, assets) dans le projet Android.
À refaire à chaque modification du front-end.)
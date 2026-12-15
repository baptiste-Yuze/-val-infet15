# Épreuve INFET15 : Studio Vinyle

Animation du site web en 2D/3D. Durée : 2 heures. Note sur 20.

## Les règles

- Le travail est individuel.
- La documentation est autorisée : MDN, la documentation de Three.js et le site du cours.
- Les assistants IA sont interdits.
- À la fin des deux heures, tu rends ton dossier complet, **sans** `node_modules` ni `dist`, même s'il est incomplet. Chaque exercice compte séparément.

## Démarrer

Dans un terminal, dans le dossier du sujet :

```bash
npm install
npm run dev
```

Ouvre l'adresse affichée, en général `http://localhost:5173`. Tu écris :

- les parties A dans `style.css`, dans les zones « À toi » en bas du fichier ;
- la partie B dans `main.js` ;
- la partie C dans `REPONSES.md`.

Ne modifie pas le HTML, sauf si l'énoncé te le demande.

## Barème

| Partie | Contenu | Points |
| --- | --- | --- |
| A. CSS | Transition, keyframes, carte en 3D, adaptation | 8 |
| B. Three.js | Scène, platine éclairée, animation, clavier | 8 |
| C. Questions courtes | Quatre explications | 4 |
| Total | | 20 |

Chaque exercice vaut 2 points. Un point récompense l'effet obtenu, l'autre la manière de l'obtenir : le bon outil, le bon réglage.

## Partie A. CSS (8 points)

### A1. Le bouton (2 points)

Au survol, le bouton `.pad` grossit de 10 % et s'incline de 3 degrés vers la gauche. Le mouvement dure 250 ms et ralentit en arrivant, aussi bien à l'aller qu'au retour de la souris.

### A2. La platine (2 points)

Le disque `.vinyle` tourne sur lui-même sans fin, à vitesse constante : un tour en 6 secondes. Quand la souris survole la platine `.platine`, la rotation se met en pause, sans revenir à sa position de départ.

### A3. La fiche (2 points)

La fiche `.fiche` se retourne de haut en bas, autour de son axe horizontal, en 500 ms, pour montrer son dos. Elle le fait au survol de la souris et quand elle reçoit le focus au clavier. Le dos doit être lisible, et jamais visible en miroir.

### A4. Le bac et les réglages (2 points)

1. Le bac `.bac` déborde sur un téléphone. Fais en sorte qu'il compte autant de colonnes que possible, chacune d'au moins 180 px, et qu'elles se partagent la place disponible.
2. Pour qui demande moins de mouvement, le disque ne tourne plus.

## Partie B. Three.js (8 points)

Tout se passe dans `main.js`. Le canvas est déjà dans la page.

### B1. Scène, caméra, rendu (2 points)

Crée la scène, une caméra en perspective et le moteur de rendu lié au canvas. Place un premier objet visible, par exemple un cube, et affiche-le.

### B2. La platine (2 points)

Remplace ton premier objet par une platine : un groupe de deux cylindres.

- Le disque : rayon 2, hauteur 0,1, couleur `#1a1a24`.
- L'étiquette, posée sur le disque : rayon 0,6, hauteur 0,12, couleur `#4fd1c5`, décalée de 0,9 unité vers la droite par rapport au centre du disque.

La caméra la regarde d'en haut et un peu de devant : place-la en `(0, 4, 5)`, tournée vers le centre de la scène. Le tout est éclairé par une lumière d'ambiance et une lumière directionnelle : on doit voir du relief.

### B3. La platine tourne (2 points)

Dans une boucle d'animation, la platine tourne sur elle-même autour de l'axe vertical, à 2 radians par seconde, quelle que soit la machine.

### B4. Les touches (2 points)

- La barre d'espace met la rotation en pause, puis la relance à la pression suivante.
- La flèche du haut ajoute 1 radian par seconde à la vitesse, la flèche du bas en retire 1.
- La vitesse reste toujours comprise entre 1 et 6 radians par seconde.

## Partie C. Questions courtes (4 points)

Réponds dans `REPONSES.md`, en deux ou trois phrases par question.

1. Quelle est la différence entre `transition` et `@keyframes` ? Quand préférer l'une ou l'autre ?
2. Pourquoi `backface-visibility: hidden` est-il nécessaire sur une carte qui se retourne ?
3. Un développeur écrit `disque.rotation.y += 0.02` dans la boucle d'animation. Pourquoi la vitesse change-t-elle d'un écran à l'autre ? Comment corriger ?
4. Pourquoi publie-t-on le dossier `dist` et non le dossier du projet ?

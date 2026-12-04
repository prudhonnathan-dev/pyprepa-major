# 🐍 PyPrépa Major — Plateforme Python CPGE (Niveau 0 → X-ENS)

🌐 **Site en ligne (GitHub Pages)** : **https://prudhonnathan-dev.github.io/pyprepa-major/**

Plateforme web interactive, colorée et **100 % autonome** conçue pour majorer en informatique / Python en classe préparatoire (**MPSI/MP, PCSI/PC, PSI, PT, MP2I, BCPST, ECG**).

Aucun serveur backend n'est requis : l'interpréteur **Python 3** et le **correcteur pédagogique en français** tournent directement dans le navigateur.

---

## ✨ Contenu de la plateforme (**308 activités vérifiées**)

### 1. 📘 Cours Complet — 12 chapitres du Niveau 0 au Niveau Expert + 36 exercices d'application
- **Niveau 0 · Débutant** : Variables, Types & Flottants IEEE 754 ; Conditions & Boucles (`if`, `for`, `while`).
- **Niveau 1 · Fondamentaux** : Fonctions, Portée & Modularité ; Listes, Tuples, Chaînes, Slicing & Aliasing (`[[0]*n]*n`).
- **Niveau 2 · Intermédiaire** : Dictionnaires, Ensembles & Hachage ; Preuves (Variants, Invariants, Complexité, Dichotomie) ; Récursivité & Diviser pour Régner.
- **Niveau 3 · Avancé** : Piles, Files (`deque`), Tas (`heapq`) & POO ; Arbres Binaires & ABR.
- **Niveau 4 · Expert Concours** : Graphes (BFS, DFS 3 couleurs, Dijkstra) ; Programmation Dynamique, Gloutons & Backtracking ; Calcul Numérique (Newton, Simpson, Euler, RK4, Pivot de Gauss) & Bases de données.

### 2. 🏆 Banque Concours — 206 exercices CPGE
Exercices filtrables par **concours** (*X-ENS, Mines-Ponts, Centrale-Supélec, CCINP, e3a-Polytech, Banque PT, Agro-Véto, BCE/ECRICOME*), par **thème** (16 thèmes), par **difficulté** (★ à ★★★★), par **statut**, par **recherche instantanée** ou en mode **aléatoire**.

### 3. 🎮 Labo & Jeux — 66 activités ludiques
- **12 Mini-Jeux Jouables propulsés par votre code Python** : Morpion (IA), Jeu de Nim (XOR), Jeu de la Vie de Conway, Labyrinthe BFS, Démineur, 2048, Puissance 4, Snake, Pendu, Mastermind, Bataille Navale et Solveur de Sudoku 4×4.
- **30 Chasse aux Bugs** : traquez et corrigez les bugs classiques de prépa (aliasing, boucle infinie en dichotomie, argument mutable `L=[]`, modification pendant itération, `print` vs `return`, sac à dos 0/1, Floyd-Warshall, ABR, flottants…).
- **24 Défis Flash** (*Sortie Python* & *Complexité*) avec vérification en direct.

### 4. ⚡ Bac à sable Python & Correcteur pédagogique intelligent
- Éditeur avec coloration syntaxique, numéros de lignes, surlignage de la ligne en erreur, auto-indentation (`Tab`, `Ctrl+Entrée`) et 6 modèles CPGE.
- **Explication claire des erreurs en français** : `SyntaxError`, `IndentationError`, `NameError` avec suggestion orthographique, `IndexError`, `KeyError`, `RecursionError`, détection de boucle infinie avec compteur d'opérations, détection de `print` au lieu de `return`, erreurs *off-by-one* et mutations inattendues.

---

## 🚀 Utilisation rapide

### Ouvrir directement le site
Ouvrez simplement [`index.html`](./index.html) ou la version mono-fichier autonome [`dist/pyprepa_major.html`](./dist/pyprepa_major.html) dans votre navigateur, ou activez **GitHub Pages** sur la branche `main` (dossier racine `/`).

### Lancer les tests automatisés & reconstruire le bundle
```bash
# Vérifier automatiquement les 284 exercices de code et les 19 exemples de cours
npm test
# ou : node test/verify_all.js

# Reconstruire le fichier autonome dist/pyprepa_major.html
npm run build
# ou : node build.js
```

---

## 📁 Architecture du projet

```text
├── index.html                  # Point d'entrée modulaire (prêt pour GitHub Pages)
├── dist/pyprepa_major.html     # Version autonome mono-fichier
├── build.js                    # Script d'assemblage et vérification syntaxique
├── test/verify_all.js          # Suite de tests automatisés (284/284 exos + 19 exemples)
└── src/
    ├── engine/python_engine.js # Interpréteur Python 3 embarqué + correcteur pédagogique
    ├── data/
    │   ├── course.js           # 12 chapitres complets + 36 exos d'application
    │   ├── concours_part1.js   # Banque Concours (exos 1–67)
    │   ├── concours_part2.js   # Banque Concours (exos 68–134)
    │   ├── concours_part3.js   # Banque Concours (exos 135–206)
    │   └── activities.js       # 12 Mini-Jeux + 30 Chasse aux Bugs + 24 Défis Flash
    ├── ui/
    │   ├── games_ui.js         # Plateaux interactifs des 12 mini-jeux
    │   └── app.js              # Interface principale, éditeur Python & progression
    └── styles.css              # Design system coloré, responsive & clair/sombre
```

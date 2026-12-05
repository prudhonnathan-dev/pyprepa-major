# 🦉 PyPrépa Major — Plateforme Python CPGE Style Duolingo Bleu (Niveau 0 → Major X-ENS)

🌐 **Site en ligne (GitHub Pages)** : **https://prudhonnathan-dev.github.io/pyprepa-major/**

Plateforme web interactive **style Duolingo en bleu électrique (`#1CB0F6`)**, **100 % autonome** et optimisée ordinateur + smartphone, conçue pour majorer en informatique / Python en classe préparatoire (**MPSI/MP, PCSI/PC, PSI, PT, MP2I, BCPST, ECG**).

Aucun serveur backend n'est requis : l'interpréteur **Python 3**, le **lecteur de leçons interactif** et le **correcteur pédagogique en français** tournent directement dans le navigateur.

---

## ✨ Contenu de la plateforme (**440 activités vérifiées · 378/378 exercices de code testés**)

### 1. 🗺️ Parcours Progressif Style Duolingo — 24 Unités · 132 Leçons · 24 Coffres · 275 Questions variées
- **6 Sections complètes du Niveau 0 au Major X-ENS** : Fondations Python, Structures & Complexité, Algorithmique Spé (Gloutons, DP, Arbres/Tas), Graphes/Numérique/SQL, Maths Appliquées & Compétitif (Arithmétique/RSA, Algèbre linéaire, KMP/Fenêtre glissante, Géométrie/Enveloppe convexe, Union-Find/Piles monotones, Markov/Probas) et Spécialité Major X-ENS (Théorie des jeux/Grundy, Graphes experts, DP expert, Automates/NPI, Convolution/RK4, Marathon Final X-ENS).
- **29 Ateliers « 100 % Programme Complet »** (1 atelier dédié dans chaque Unité 1–23 + l'intégralité de l'Unité 24) : niveaux composés exclusivement de programmes Python complets à écrire, pré-tester (`▶ Tester`), déboguer avec indice (`💡 Indice`) et valider, accessibles aussi en 1 clic via la vue dédiée `💻 100% Code (29)`.
- **Courbe sinueuse interactive en S** avec boutons 3D tactiles, mascotte **Pyto**, bulle rebondissante `COMMENCER`, coffres bonus 🎁, épreuves Boss 👑 et tests de saut d'unité (`🔓 SAUTER ICI`).
- **6 types de questions Python** : Choix multiple, Construction de code par blocs tactiles (*word bank*), Code à trous interactif, Association de paires (*Match Madness*), Détection de la ligne boguée, et Programmes Python complets exécutés en direct.
- **Système de Vies ❤️ (5/5)** : perte d'un cœur sur erreur, régénération automatique (15 min), **Entraînement Cœur gratuit** (+1/+2 ❤️), recharge via **Gemmes 💎** et mode optionnel **Vies Infinies** (veille de DS/concours).
- **Système de Flamme 🔥 (Série quotidienne)** : calendrier 7 jours, record personnel, **Gels de Série 🧊**, **Boost XP ×2**, **Quêtes du jour**, **Salle de révision des erreurs** et **6 Ligues Prépa**.

### 2. 📖 Cours Complet & Fiches Major CPGE
- **12 Chapitres complets (Niveau 0 → Expert)** + 19 exemples exécutables + 36 exercices d'application corrigés.
- **⚡ Fiche Complexités & Structures**, **🧠 Preuves d'Algorithmes (Terminaison, Invariants, Théorème Maître, Gloutons)**, **🗄️ Mémo SQL CPGE** et **🚨 Top 15 Pièges Mortels aux Concours**.

### 3. 🏆 Banque Concours (206 exercices) & Simulateur d'Épreuve Chronométrée
- **206 exercices** issus des annales *X-ENS, Mines-Ponts, Centrale-Supélec, CCINP, e3a-Polytech, Banque PT, Agro-Véto, BCE/ECRICOME* + **⏱️ Mode Épreuve 30 min** (3 sujets chronométrés sans indices, note sur 20).

### 4. 🎮 Labo & Jeux (66 activités) + ⚡ Bac à sable Python
- **12 Mini-Jeux Jouables** propulsés par votre code Python + **30 Chasse aux Bugs** + **24 Défis Flash** + **Bac à sable Python CPGE** avec clavier rapide tactile sur mobile.

---

## 🚀 Lancer les tests & reconstruire le bundle

```bash
# Vérifier automatiquement les 378 exercices de code, 19 exemples et 132 leçons du Parcours
npm test
# ou : node test/verify_all.js

# Reconstruire le fichier autonome dist/pyprepa_major.html
npm run build
# ou : node build.js
```

---

## 📁 Architecture du projet

```text
├── index.html                  # Point d'entrée modulaire (GitHub Pages)
├── dist/pyprepa_major.html     # Version autonome mono-fichier
├── build.js                    # Script d'assemblage et vérification syntaxique (15 modules)
├── test/verify_all.js          # Suite de tests automatisés (378/378 exos + 132 leçons)
└── src/
    ├── engine/python_engine.js # Interpréteur Python 3 embarqué + correcteur pédagogique
    ├── data/
    │   ├── parcours_part1-4.js # Parcours Duolingo : 24 Unités (Sections 1 à 6)
    │   ├── parcours_workshops.js # 12 Ateliers 100% Programme Complet (Unités 1 à 12)
    │   ├── major_fiches.js     # Fiches Complexités, Preuves, SQL, 15 Pièges & Ligues
    │   ├── course.js           # 12 chapitres complets + 36 exos d'application
    │   ├── concours_part1-3.js # Banque Concours (206 exercices)
    │   └── activities.js       # 12 Mini-Jeux + 30 Chasse aux Bugs + 24 Défis Flash
    ├── ui/
    │   ├── lesson_player.js    # Lecteur plein écran style Duolingo (6 types + Programme Complet)
    │   ├── games_ui.js         # Plateaux interactifs des 12 mini-jeux
    │   └── app.js              # Shell 3 colonnes Duolingo Bleu, Vies, Flamme & Navigation
    └── styles.css              # Design system Duolingo Bleu 3D, responsive & clair/sombre
```

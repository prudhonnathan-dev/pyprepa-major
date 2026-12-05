# 🦉 PyPrépa Major — Plateforme Python CPGE Style Duolingo Bleu (Niveau 0 → Major X-ENS)

🌐 **Site en ligne (GitHub Pages)** : **https://prudhonnathan-dev.github.io/pyprepa-major/**

Plateforme web interactive **style Duolingo en bleu électrique (`#1CB0F6`)**, **100 % autonome** et optimisée ordinateur + smartphone, conçue pour majorer en informatique / Python en classe préparatoire (**MPSI/MP, PCSI/PC, PSI, PT, MP2I, BCPST, ECG**).

Aucun serveur backend n'est requis : l'interpréteur **Python 3**, le **lecteur de leçons interactif** et le **correcteur pédagogique en français** tournent directement dans le navigateur.

---

## ✨ Contenu de la plateforme (**368 activités vérifiées · 314/314 exercices de code testés**)

### 1. 🗺️ Parcours Progressif Style Duolingo — 12 Unités · 60 Leçons · 12 Coffres · 158 Questions variées
- **Courbe sinueuse interactive en S** avec boutons 3D tactiles, mascotte **Pyto**, bulle rebondissante `COMMENCER`, coffres bonus 🎁, épreuves Boss 👑 et tests de saut d'unité (`🔓 SAUTER ICI`) pour les étudiants déjà avancés.
- **6 types de questions Python** : Choix multiple (sortie & pièges), Construction de code par blocs tactiles (*word bank*), Code à trous interactif, Association de paires (*Match Madness*), Détection de la ligne boguée, et Mini-défis Python exécutés en direct.
- **Système de Vies ❤️ (5/5)** : perte d'un cœur sur erreur, régénération automatique (15 min), **Entraînement Cœur gratuit** (+1/+2 ❤️), recharge via **Gemmes 💎** et mode optionnel **Vies Infinies** (veille de DS/concours).
- **Système de Flamme 🔥 (Série quotidienne)** : calendrier 7 jours, record personnel, **Gels de Série 🧊**, **Boost XP ×2**, **Quêtes du jour**, **Salle de révision des erreurs** et **6 Ligues Prépa** (de *Ligue Sup · Bizuth* à *Ligue Diamant · Major X-ENS*).

### 2. 📖 Cours Complet & Fiches Major CPGE
- **12 Chapitres complets (Niveau 0 → Expert)** + 19 exemples exécutables + 36 exercices d'application corrigés.
- **⚡ Fiche Complexités & Structures** : tableaux complets ($O(1)$ à $O(n^3)$, structures Python, tris, graphes, calcul numérique).
- **🧠 Preuves d'Algorithmes** : méthodologie rigoureuse (Variants/Terminaison, Invariants/Correction, Théorème Maître, Argument d'échange glouton).
- **🗄️ Mémo SQL CPGE** : ordre d'exécution réel, `WHERE` vs `HAVING`, jointures, anti-jointures et pièges `NULL`.
- **🚨 Top 15 Pièges Mortels aux Concours** : comparatif direct `❌ Piège classique` vs `✅ Réflexe Major`.

### 3. 🏆 Banque Concours (206 exercices) & Simulateur d'Épreuve Chronométrée
- **206 exercices** issus des annales *X-ENS, Mines-Ponts, Centrale-Supélec, CCINP, e3a-Polytech, Banque PT, Agro-Véto, BCE/ECRICOME* (filtrables par concours, thème, difficulté, statut, recherche instantanée).
- **⏱️ Mode Épreuve 30 min** : simulation chronométrée de 3 sujets sans indices, avec note sur 20 et bilan détaillé.

### 4. 🎮 Labo & Jeux (66 activités) + ⚡ Bac à sable Python
- **12 Mini-Jeux Jouables** propulsés par votre code Python (Morpion IA, Nim XOR, Conway, Labyrinthe BFS, Démineur, 2048, Puissance 4, Snake, Pendu, Mastermind, Bataille Navale, Sudoku 4×4).
- **30 Chasse aux Bugs** + **24 Défis Flash** (*Sortie Python* & *Complexité*) + **Bac à sable Python CPGE** avec clavier rapide tactile sur mobile.

---

## 🚀 Lancer les tests & reconstruire le bundle

```bash
# Vérifier automatiquement les 314 exercices de code, 19 exemples et 60 leçons du Parcours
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
├── build.js                    # Script d'assemblage et vérification syntaxique
├── test/verify_all.js          # Suite de tests automatisés (314/314 exos + 60 leçons)
└── src/
    ├── engine/python_engine.js # Interpréteur Python 3 embarqué + correcteur pédagogique
    ├── data/
    │   ├── parcours_part1.js   # Parcours Duolingo : Unités 1 à 6
    │   ├── parcours_part2.js   # Parcours Duolingo : Unités 7 à 12
    │   ├── major_fiches.js     # Fiches Complexités, Preuves, SQL, 15 Pièges & Ligues
    │   ├── course.js           # 12 chapitres complets + 36 exos d'application
    │   ├── concours_part1-3.js # Banque Concours (206 exercices)
    │   └── activities.js       # 12 Mini-Jeux + 30 Chasse aux Bugs + 24 Défis Flash
    ├── ui/
    │   ├── lesson_player.js    # Lecteur plein écran style Duolingo (6 types de questions)
    │   ├── games_ui.js         # Plateaux interactifs des 12 mini-jeux
    │   └── app.js              # Shell 3 colonnes Duolingo Bleu, Vies, Flamme & Navigation
    └── styles.css              # Design system Duolingo Bleu 3D, responsive & clair/sombre
```

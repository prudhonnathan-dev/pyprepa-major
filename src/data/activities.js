// PyPrépa Major — Labo Ludique : 12 Mini-Jeux Jouables + 30 Chasse aux Bugs + 24 Défis Flash

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.ACTIVITIES_DATA = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  // =========================================================================
  // 1. ATELIER MINI-JEUX (12 JEUX INTERACTIFS PROPULSÉS PAR LE CODE PYTHON)
  // =========================================================================
  const GAMES = [
    {
      id: 'game_morpion',
      gameType: 'morpion',
      title: 'Morpion (Tic-Tac-Toe) & IA Stratégique',
      badge: 'IA & Jeux',
      color: '#2563eb',
      difficulty: 2,
      fn: 'coup_ia_morpion',
      tagline: 'Codez le cerveau de l\'IA (`"O"`) puis affrontez-la en direct sur le plateau !',
      statement: 'La grille est une liste de 9 cases (`"X"` = joueur, `"O"` = IA, `""` = vide). Écrire `coup_ia_morpion(grille)` renvoyant l\'indice `0..8` où `"O"` doit jouer selon la priorité stratégique :\n1. Jouer un coup qui fait immédiatement gagner `"O"` ;\n2. Sinon, bloquer un coup qui ferait gagner `"X"` au tour suivant ;\n3. Sinon, prendre le centre (`4`) s\'il est libre ;\n4. Sinon, prendre le premier coin libre (`0, 2, 6, 8`), puis la première case libre.',
      starter: 'LIGNES = [(0,1,2),(3,4,5),(6,7,8),(0,3,6),(1,4,7),(2,5,8),(0,4,8),(2,4,6)]\n\ndef coup_ia_morpion(grille):\n    # 1. Gagner si possible\n    # 2. Bloquer X si dangereux\n    # 3. Centre -> Coins -> Reste\n    pass\n',
      hint: 'Écrivez une aide `gagne(g, j)` vérifiant les 8 alignements de `LIGNES`, testez chaque case vide pour `"O"`, puis pour `"X"`, puis parcourez `[4, 0, 2, 6, 8, 1, 3, 5, 7]`.',
      solution: 'LIGNES = [(0,1,2),(3,4,5),(6,7,8),(0,3,6),(1,4,7),(2,5,8),(0,4,8),(2,4,6)]\n\ndef coup_ia_morpion(grille):\n    def gagne(g, j):\n        return any(g[a] == g[b] == g[c] == j for a, b, c in LIGNES)\n    for j in ("O", "X"):\n        for i in range(9):\n            if grille[i] == "":\n                copie = grille[:]\n                copie[i] = j\n                if gagne(copie, j):\n                    return i\n    for i in [4, 0, 2, 6, 8, 1, 3, 5, 7]:\n        if grille[i] == "":\n            return i\n    return -1\n',
      tests: [
        { args: [['O', 'O', '', 'X', 'X', '', '', '', '']], expected: 2 },
        { args: [['X', 'X', '', '', 'O', '', '', '', '']], expected: 2 },
        { args: [['X', '', '', '', '', '', '', '', '']], expected: 4 },
        { args: [['', '', '', '', 'X', '', '', '', '']], expected: 0, hidden: true }
      ]
    },
    {
      id: 'game_nim',
      gameType: 'nim',
      title: 'Jeu de Nim / Marienbad (Théorème de Bouton)',
      badge: 'Théorie des jeux',
      color: '#d97706',
      difficulty: 2,
      fn: 'coup_nim',
      tagline: 'Programmez la stratégie gagnante par XOR (ou-exclusif) et défiez l\'ordinateur aux allumettes !',
      statement: 'Dans le jeu de Nim, `tas` est une liste d\'entiers donnant le nombre d\'allumettes par rangée. Un coup consiste à retirer $k \\ge 1$ allumettes d\'un tas `i`. Par le théorème de Bouton, la position est gagnante ssi la **somme de Nim** (XOR `^` de tous les tas) est non nulle `S != 0` : il existe alors un tas `i` tel que `(tas[i] ^ S) < tas[i]` et on retire `tas[i] - (tas[i] ^ S)` allumettes ! Écrire `coup_nim(tas)` renvoyant `(indice_tas, nb_a_retirer)` (en prenant le premier tas gagnant, ou si `S == 0`, retirez `1` allumette du premier tas non vide).',
      starter: 'def coup_nim(tas):\n    # Calculez le XOR global S, puis trouvez un tas gagnant\n    pass\n',
      hint: 'Calculez `S = 0; for x in tas: S ^= x`. Si `S != 0`, cherchez le premier `i` tel que `(tas[i] ^ S) < tas[i]` et renvoyez `(i, tas[i] - (tas[i] ^ S))`.',
      solution: 'def coup_nim(tas):\n    s = 0\n    for x in tas:\n        s ^= x\n    if s != 0:\n        for i, x in enumerate(tas):\n            cible = x ^ s\n            if cible < x:\n                return (i, x - cible)\n    for i, x in enumerate(tas):\n        if x > 0:\n            return (i, 1)\n    return (0, 0)\n',
      tests: [
        { args: [[1, 3, 5, 7]], expected: { __tuple: [0, 1] } },
        { args: [[3, 4, 5]], expected: { __tuple: [0, 2] } },
        { args: [[0, 5, 2]], expected: { __tuple: [1, 3] } },
        { args: [[1, 4, 7]], expected: { __tuple: [2, 2] }, hidden: true }
      ]
    },
    {
      id: 'game_conway',
      gameType: 'conway',
      title: 'Jeu de la Vie de Conway (Automate cellulaire)',
      badge: 'Simulation',
      color: '#059669',
      difficulty: 2,
      fn: 'etape_conway',
      tagline: 'Codez les règles de survie/naissance et observez planeurs & oscillateurs prendre vie !',
      statement: 'Une grille `G` ($H \\times W$) contient `1` (cellule vivante) et `0` (morte). Chaque cellule a jusqu\'à 8 voisins (bords morts hors grille). À la génération suivante :\n- Une cellule vivante survit ssi elle a **2 ou 3** voisins vivants ;\n- Une cellule morte naît ssi elle a **exactement 3** voisins vivants.\nÉcrire `etape_conway(G)` renvoyant la nouvelle grille (sans modifier `G`).',
      starter: 'def etape_conway(G):\n    pass\n',
      hint: 'Créez une nouvelle grille `res = [[0]*W for _ in range(H)]` et comptez les 8 voisins `(r+dr, c+dc)` dans les bornes.',
      solution: 'def etape_conway(G):\n    H, W = len(G), len(G[0])\n    res = [[0] * W for _ in range(H)]\n    for r in range(H):\n        for c in range(W):\n            vois = 0\n            for dr in (-1, 0, 1):\n                for dc in (-1, 0, 1):\n                    if (dr != 0 or dc != 0) and 0 <= r + dr < H and 0 <= c + dc < W:\n                        vois += G[r + dr][c + dc]\n            if G[r][c] == 1:\n                res[r][c] = 1 if vois in (2, 3) else 0\n            else:\n                res[r][c] = 1 if vois == 3 else 0\n    return res\n',
      tests: [
        { args: [[[0, 1, 0], [0, 1, 0], [0, 1, 0]]], expected: [[0, 0, 0], [1, 1, 1], [0, 0, 0]] },
        { args: [[[1, 1], [1, 1]]], expected: [[1, 1], [1, 1]] },
        { args: [[[0, 0, 0], [0, 1, 0], [0, 0, 0]]], expected: [[0, 0, 0], [0, 0, 0], [0, 0, 0]], hidden: true }
      ]
    },
    {
      id: 'game_labyrinthe',
      gameType: 'labyrinthe',
      title: 'Explorateur de Labyrinthe (Plus court chemin BFS)',
      badge: 'Graphes Visuels',
      color: '#0891b2',
      difficulty: 2,
      fn: 'resoudre_labyrinthe',
      tagline: 'Dessinez vos murs et regardez votre BFS trouver le chemin optimal instantanément !',
      statement: 'Dans une grille `G` (`0` = libre, `1` = mur), écrire `resoudre_labyrinthe(G, dep, arr)` qui renvoie la liste des coordonnées `[r, c]` formant un plus court chemin de `dep` à `arr` (inclus), ou `[]` s\'il n\'existe aucun chemin.',
      starter: 'from collections import deque\n\ndef resoudre_labyrinthe(G, dep, arr):\n    pass\n',
      hint: 'Utilisez une `deque` et un dictionnaire `parent` sur les tuples `(r, c)`, puis reconstruisez la liste de `[r, c]` de `arr` vers `dep` et inversez-la.',
      solution: 'from collections import deque\ndef resoudre_labyrinthe(G, dep, arr):\n    H, W = len(G), len(G[0])\n    dep, arr = (dep[0], dep[1]), (arr[0], arr[1])\n    if G[dep[0]][dep[1]] == 1 or G[arr[0]][arr[1]] == 1:\n        return []\n    parent = {dep: None}\n    q = deque([dep])\n    while q:\n        r, c = q.popleft()\n        if (r, c) == arr:\n            chemin = []\n            cur = arr\n            while cur is not None:\n                chemin.append([cur[0], cur[1]])\n                cur = parent[cur]\n            chemin.reverse()\n            return chemin\n        for dr, dc in ((-1,0),(1,0),(0,-1),(0,1)):\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < H and 0 <= nc < W and G[nr][nc] == 0 and (nr, nc) not in parent:\n                parent[(nr, nc)] = (r, c)\n                q.append((nr, nc))\n    return []\n',
      tests: [
        { args: [[[0, 0, 0], [1, 1, 0], [0, 0, 0]], [0, 0], [2, 2]], expected: [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2]] },
        { args: [[[0, 1], [1, 0]], [0, 0], [1, 1]], expected: [] },
        { args: [[[0, 0], [0, 0]], [0, 0], [0, 1]], expected: [[0, 0], [0, 1]], hidden: true }
      ]
    },
    {
      id: 'game_demineur',
      gameType: 'demineur',
      title: 'Démineur (Minesweeper)',
      badge: 'Matrices 2D',
      color: '#e11d48',
      difficulty: 1,
      fn: 'compter_mines',
      tagline: 'Calculez les indices du Démineur puis jouez une vraie partie générée par votre code !',
      statement: 'Une grille `G` ($H \\times W$) contient `-1` pour une mine et `0` pour une case sûre. Écrire `compter_mines(G)` renvoyant une nouvelle grille où chaque mine reste `-1` et chaque case sûre contient le nombre de mines parmi ses 8 voisines.',
      starter: 'def compter_mines(G):\n    pass\n',
      hint: 'Pour chaque `(r, c)`, si `G[r][c] == -1` laissez `-1`, sinon comptez combien de voisins `(r+dr, c+dc)` valent `-1`.',
      solution: 'def compter_mines(G):\n    H, W = len(G), len(G[0])\n    res = [[-1 if G[r][c] == -1 else 0 for c in range(W)] for r in range(H)]\n    for r in range(H):\n        for c in range(W):\n            if G[r][c] == -1:\n                continue\n            cpt = 0\n            for dr in (-1, 0, 1):\n                for dc in (-1, 0, 1):\n                    nr, nc = r + dr, c + dc\n                    if 0 <= nr < H and 0 <= nc < W and G[nr][nc] == -1:\n                        cpt += 1\n            res[r][c] = cpt\n    return res\n',
      tests: [
        { args: [[[-1, 0, 0], [0, 0, -1], [0, 0, 0]]], expected: [[-1, 2, 1], [1, 2, -1], [0, 1, 1]] },
        { args: [[[0, 0], [0, 0]]], expected: [[0, 0], [0, 0]], hidden: true }
      ]
    },
    {
      id: 'game_2048',
      gameType: 'game2048',
      title: 'Jeu 2048 (Moteur de glissement & fusion)',
      badge: 'Logique & Tableaux',
      color: '#ea580c',
      difficulty: 2,
      fn: 'glisser_ligne_gauche',
      tagline: 'Programmez la fusion des tuiles puis jouez au vrai 2048 propulsé par votre fonction !',
      statement: 'Dans le jeu 2048, une ligne (ex. `[2, 0, 2, 4]`) glissée vers la gauche tasse d\'abord les tuiles non nulles, fusionne une seule fois chaque paire adjacente égale de gauche à droite (`[2, 2, 4] -> [4, 4]`), puis complète par des `0` à droite (`[4, 4, 0, 0]`). Attention : `[2, 2, 2, 2]` donne `[4, 4, 0, 0]` (pas `[8, 0, 0, 0]` !). Écrire `glisser_ligne_gauche(ligne)`.',
      starter: 'def glisser_ligne_gauche(ligne):\n    pass\n',
      hint: 'Filtrez d\'abord `vals = [x for x in ligne if x != 0]`, parcourez avec un indice `i`: si `i+1 < len(vals) and vals[i] == vals[i+1]`, ajoutez `2 * vals[i]` et sautez `i += 2`, sinon `i += 1`. Complétez avec `[0] * (len(ligne) - len(res))`.',
      solution: 'def glisser_ligne_gauche(ligne):\n    vals = [x for x in ligne if x != 0]\n    res = []\n    i = 0\n    while i < len(vals):\n        if i + 1 < len(vals) and vals[i] == vals[i + 1]:\n            res.append(vals[i] * 2)\n            i += 2\n        else:\n            res.append(vals[i])\n            i += 1\n    res.extend([0] * (len(ligne) - len(res)))\n    return res\n',
      tests: [
        { args: [[2, 0, 2, 4]], expected: [4, 4, 0, 0] },
        { args: [[2, 2, 2, 2]], expected: [4, 4, 0, 0] },
        { args: [[4, 2, 2, 0]], expected: [4, 4, 0, 0] },
        { args: [[0, 0, 0, 8]], expected: [8, 0, 0, 0], hidden: true }
      ]
    },
    {
      id: 'game_puissance4',
      gameType: 'puissance4',
      title: 'Puissance 4 (Détecteur de victoire 4 directions)',
      badge: 'Jeu de plateau',
      color: '#0284c7',
      difficulty: 2,
      fn: 'verifier_victoire_p4',
      tagline: 'Implémentez la détection d\'alignement de 4 jetons et jouez sur un plateau 6 × 7 !',
      statement: 'Une grille `G` ($H \\times W$) contient `0` (vide), `1` (Rouge) ou `2` (Jaune). Écrire `verifier_victoire_p4(G, joueur)` renvoyant `True` si `joueur` aligne au moins 4 jetons consécutifs (horizontalement, verticalement ou sur l\'une des deux diagonales).',
      starter: 'def verifier_victoire_p4(G, joueur):\n    pass\n',
      hint: 'Testez les 4 directions `(0, 1), (1, 0), (1, 1), (1, -1)` depuis chaque case `(r, c)` en vérifiant `all(0 <= r + k*dr < H and 0 <= c + k*dc < W and G[r + k*dr][c + k*dc] == joueur for k in range(4))`.',
      solution: 'def verifier_victoire_p4(G, joueur):\n    H, W = len(G), len(G[0])\n    for r in range(H):\n        for c in range(W):\n            if G[r][c] != joueur:\n                continue\n            for dr, dc in ((0, 1), (1, 0), (1, 1), (1, -1)):\n                if all(0 <= r + k * dr < H and 0 <= c + k * dc < W and G[r + k * dr][c + k * dc] == joueur for k in range(4)):\n                    return True\n    return False\n',
      tests: [
        { args: [[[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,1,1,1]], 1], expected: true },
        { args: [[[2,0,0,0],[0,2,0,0],[0,0,2,0],[0,0,0,2]], 2], expected: true },
        { args: [[[1,1,1,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]], 1], expected: false, hidden: true }
      ]
    },
    {
      id: 'game_snake',
      gameType: 'snake',
      title: 'Snake (Moteur de déplacement & collisions)',
      badge: 'Arcade Temps Réel',
      color: '#10b981',
      difficulty: 2,
      fn: 'avancer_snake',
      tagline: 'Codez un pas du serpent et pilotez votre Snake en temps réel !',
      statement: 'Le serpent est une liste de coordonnées `[r, c]` (tête en `serpent[0]`, queue en `serpent[-1]`). `direction` vaut `"H"`, `"B"`, `"G"` ou `"D"`, `pomme` vaut `[pr, pc]`, et la grille est carrée de taille `taille × taille`. Écrire `avancer_snake(serpent, direction, pomme, taille)` renvoyant `(statut, nouveau_serpent)` où :\n- Si la nouvelle tête sort de la grille ou touche le corps (note : la queue libérée si pas de pomme n\'est pas un obstacle !), renvoyer `("PERDU", serpent)` ;\n- Si elle mange la pomme, le serpent grandit (on garde la queue) : renvoyer `("POMME", [tete] + serpent)` ;\n- Sinon il avance normalement : renvoyer `("OK", [tete] + serpent[:-1])`.',
      starter: 'def avancer_snake(serpent, direction, pomme, taille):\n    pass\n',
      hint: 'Calculez `nr, nc` avec `{"H":(-1,0), "B":(1,0), "G":(0,-1), "D":(0,1)}[direction]`. Vérifiez les bornes, puis si `[nr, nc] == pomme` (sinon vérifiez collision dans `serpent[:-1]`).',
      solution: 'def avancer_snake(serpent, direction, pomme, taille):\n    deltas = {"H": (-1, 0), "B": (1, 0), "G": (0, -1), "D": (0, 1)}\n    dr, dc = deltas[direction]\n    tete = [serpent[0][0] + dr, serpent[0][1] + dc]\n    if not (0 <= tete[0] < taille and 0 <= tete[1] < taille):\n        return ("PERDU", serpent[:])\n    if tete == pomme:\n        if tete in serpent:\n            return ("PERDU", serpent[:])\n        return ("POMME", [tete] + serpent[:])\n    corps = serpent[:-1]\n    if tete in corps:\n        return ("PERDU", serpent[:])\n    return ("OK", [tete] + corps)\n',
      tests: [
        { args: [[[2, 2], [2, 1]], 'D', [2, 3], 6], expected: { __tuple: ['POMME', [[2, 3], [2, 2], [2, 1]]] } },
        { args: [[[2, 2], [2, 1]], 'B', [0, 0], 6], expected: { __tuple: ['OK', [[3, 2], [2, 2]]] } },
        { args: [[[0, 0], [0, 1]], 'H', [3, 3], 6], expected: { __tuple: ['PERDU', [[0, 0], [0, 1]]] }, hidden: true }
      ]
    },
    {
      id: 'game_pendu',
      gameType: 'pendu',
      title: 'Jeu du Pendu (Masquage & Victoire)',
      badge: 'Chaînes',
      color: '#0f766e',
      difficulty: 1,
      fn: 'masquer_mot',
      tagline: 'Créez l\'affichage masqué du mot secret puis jouez au Pendu spécial vocabulaire Prépa !',
      statement: 'Écrire `masquer_mot(mot, lettres_proposees)` qui renvoie une chaîne où chaque lettre de `mot` (en majuscules) est affichée si elle appartient à `lettres_proposees`, et remplacée par `"_"` sinon (lettres séparées par un espace). Ex : `masquer_mot("PYTHON", ["P", "O"])` → `"P _ _ _ O _"`.',
      starter: 'def masquer_mot(mot, lettres_proposees):\n    pass\n',
      hint: 'Utilisez un `set` pour `lettres_proposees` et `" ".join(c if c in vus else "_" for c in mot)`.',
      solution: 'def masquer_mot(mot, lettres_proposees):\n    vus = set(lettres_proposees)\n    return " ".join(c if c in vus else "_" for c in mot)\n',
      tests: [
        { args: ['PYTHON', ['P', 'O']], expected: 'P _ _ _ O _' },
        { args: ['PREPA', ['P', 'R', 'E', 'A']], expected: 'P R E P A' },
        { args: ['CODE', []], expected: '_ _ _ _', hidden: true }
      ]
    },
    {
      id: 'game_mastermind',
      gameType: 'mastermind',
      title: 'Mastermind (Bien placés & Mal placés)',
      badge: 'Dictionnaires',
      color: '#be123c',
      difficulty: 2,
      fn: 'evaluer_mastermind',
      tagline: 'Attention aux doublons ! Codez l\'arbitre exact du Mastermind et jouez en couleurs.',
      statement: 'Écrire `evaluer_mastermind(secret, essai)` qui renvoie `(bien_places, mal_places)` :\n- `bien_places` : nombre d\'indices `i` où `secret[i] == essai[i]` ;\n- `mal_places` : nombre de pions de bonne couleur mais mal placés parmi les positions **restantes** (sans compter deux fois une couleur !). Ex : `secret = [1, 1, 2, 3]`, `essai = [1, 2, 2, 2]` → `(2, 0)`.',
      starter: 'def evaluer_mastermind(secret, essai):\n    pass\n',
      hint: 'Comptez d\'abord les `bien_places`. Pour les autres indices, comptez les fréquences restantes dans `secret` et `essai` et sommez `min(freq_s[c], freq_e[c])` !',
      solution: 'def evaluer_mastermind(secret, essai):\n    bien = 0\n    fs, fe = {}, {}\n    for s, e in zip(secret, essai):\n        if s == e:\n            bien += 1\n        else:\n            fs[s] = fs.get(s, 0) + 1\n            fe[e] = fe.get(e, 0) + 1\n    mal = sum(min(fs[c], fe.get(c, 0)) for c in fs)\n    return (bien, mal)\n',
      tests: [
        { args: [[1, 1, 2, 3], [1, 2, 2, 2]], expected: { __tuple: [2, 0] } },
        { args: [[1, 2, 3, 4], [4, 3, 2, 1]], expected: { __tuple: [0, 4] } },
        { args: [[1, 2, 1, 2], [2, 1, 2, 1]], expected: { __tuple: [0, 4] }, hidden: true }
      ]
    },
    {
      id: 'game_bataille',
      gameType: 'bataille',
      title: 'Bataille Navale (Arbitre de tir & Coulé)',
      badge: 'Grilles & État',
      color: '#1d4ed8',
      difficulty: 2,
      fn: 'resultat_tir',
      tagline: 'Détectez "EAU", "TOUCHE" ou "COULE" et coulez toute la flotte sur le radar interactif !',
      statement: 'Dans `grille`, `0` = eau, un entier positif `id_navire` (`1, 2, ...`) = case intacte du navire `id_navire`, `-1` = case déjà touchée. Écrire `resultat_tir(grille, r, c)` qui renvoie `"EAU"` si `grille[r][c] <= 0`, `"COULE"` si la case `(r, c)` était la **dernière** case intacte de son navire, et `"TOUCHE"` sinon (sans modifier `grille`).',
      starter: 'def resultat_tir(grille, r, c):\n    pass\n',
      hint: 'Si `grille[r][c] <= 0`, renvoyez `"EAU"`. Sinon comptez combien de cases dans toute la grille portent cet `id_navire` : si exactement `1`, c\'est `"COULE"`, sinon `"TOUCHE"` !',
      solution: 'def resultat_tir(grille, r, c):\n    nav = grille[r][c]\n    if nav <= 0:\n        return "EAU"\n    restant = sum(1 for ligne in grille for x in ligne if x == nav)\n    return "COULE" if restant == 1 else "TOUCHE"\n',
      tests: [
        { args: [[[1, 1, 0], [0, 2, 0]], 0, 0], expected: 'TOUCHE' },
        { args: [[[1, 1, 0], [0, 2, 0]], 1, 1], expected: 'COULE' },
        { args: [[[1, 1, 0], [0, 2, 0]], 0, 2], expected: 'EAU', hidden: true }
      ]
    },
    {
      id: 'game_sudoku',
      gameType: 'sudoku',
      title: 'Solveur de Sudoku 4×4 (Backtracking visuel)',
      badge: 'Backtracking',
      color: '#0d9488',
      difficulty: 3,
      fn: 'resoudre_sudoku_4',
      tagline: 'Modifiez la grille 4×4 et regardez votre algorithme de backtracking la résoudre en un éclair !',
      statement: 'Résoudre un Sudoku $4 \\times 4$ (chiffres `1..4`, `0` = case vide, blocs $2 \\times 2$) par backtracking. Écrire `resoudre_sudoku_4(grille)` renvoyant la grille résolue (sans modifier `grille`), ou `None` s\'il n\'existe pas de solution.',
      starter: 'def resoudre_sudoku_4(grille):\n    pass\n',
      hint: 'Copiez la grille, trouvez la première case `0`, essayez `1..4` en vérifiant ligne, colonne et bloc `2×2` (`(r//2)*2`, `(c//2)*2`).',
      solution: 'def resoudre_sudoku_4(grille):\n    g = [l[:] for l in grille]\n    def valide(r, c, v):\n        for k in range(4):\n            if g[r][k] == v or g[k][c] == v:\n                return False\n        br, bc = (r // 2) * 2, (c // 2) * 2\n        for i in range(br, br + 2):\n            for j in range(bc, bc + 2):\n                if g[i][j] == v:\n                    return False\n        return True\n    def bt():\n        for r in range(4):\n            for c in range(4):\n                if g[r][c] == 0:\n                    for v in range(1, 5):\n                        if valide(r, c, v):\n                            g[r][c] = v\n                            if bt():\n                                return True\n                            g[r][c] = 0\n                    return False\n        return True\n    return g if bt() else None\n',
      tests: [
        { args: [[[1, 0, 0, 4], [0, 0, 1, 0], [0, 1, 0, 0], [4, 0, 2, 0]]], expected: [[1, 2, 3, 4], [3, 4, 1, 2], [2, 1, 4, 3], [4, 3, 2, 1]] },
        { args: [[[1, 2, 3, 4], [3, 4, 1, 2], [2, 1, 4, 3], [4, 3, 2, 0]]], expected: [[1, 2, 3, 4], [3, 4, 1, 2], [2, 1, 4, 3], [4, 3, 2, 1]], hidden: true }
      ]
    }
  ];

  // =========================================================================
  // 2. CHASSE AUX BUGS (30 EXERCICES DE DÉBOGAGE CPGE)
  // =========================================================================
  const DEBUG_EXERCISES = [
    {
      id: 'dbg01', title: 'Le piège de la matrice [[0]*n]*n (Aliasing)', category: 'Mémoire & Aliasing', difficulty: 1, fn: 'diagonale',
      bugDesc: 'Cette fonction est censée créer une matrice n×n avec des 1 uniquement sur la diagonale principale, mais toutes les cases deviennent 1 ! Trouvez et corrigez le bug.',
      starter: 'def diagonale(n):\n    M = [[0] * n] * n\n    for i in range(n):\n        M[i][i] = 1\n    return M\n',
      hint: '`[[0] * n] * n` copie n fois la MÊME liste en mémoire ! Remplacez par `[[0] * n for _ in range(n)]`.',
      solution: 'def diagonale(n):\n    M = [[0] * n for _ in range(n)]\n    for i in range(n):\n        M[i][i] = 1\n    return M\n',
      tests: [{ args: [3], expected: [[1, 0, 0], [0, 1, 0], [0, 0, 1]] }, { args: [2], expected: [[1, 0], [0, 1]] }]
    },
    {
      id: 'dbg02', title: 'Le return caché dans la boucle for', category: 'Contrôle du flux', difficulty: 1, fn: 'contient_pair',
      bugDesc: 'La fonction doit renvoyer `True` si la liste `L` contient au moins un nombre pair, mais elle s\'arrête dès le premier élément !',
      starter: 'def contient_pair(L):\n    for x in L:\n        if x % 2 == 0:\n            return True\n        else:\n            return False\n    return False\n',
      hint: 'Ne faites `return False` qu\'APRÈS la fin complète de la boucle `for`, une fois tous les éléments testés !',
      solution: 'def contient_pair(L):\n    for x in L:\n        if x % 2 == 0:\n            return True\n    return False\n',
      tests: [{ args: [[1, 3, 4, 5]], expected: true }, { args: [[1, 3, 5]], expected: false }, { args: [[]], expected: false }]
    },
    {
      id: 'dbg03', title: 'Maximum d\'une liste de nombres négatifs', category: 'Initialisation', difficulty: 1, fn: 'maximum_liste',
      bugDesc: 'Cette fonction renvoie `0` au lieu de `-2` pour `[-5, -2, -9]`. Corrigez l\'initialisation.',
      starter: 'def maximum_liste(L):\n    maxi = 0\n    for x in L:\n        if x > maxi:\n            maxi = x\n    return maxi\n',
      hint: 'Initialisez `maxi = L[0]` (et non `0`) !',
      solution: 'def maximum_liste(L):\n    maxi = L[0]\n    for x in L[1:]:\n        if x > maxi:\n            maxi = x\n    return maxi\n',
      tests: [{ args: [[-5, -2, -9]], expected: -2 }, { args: [[3, 1, 7]], expected: 7 }, { args: [[-10]], expected: -10 }]
    },
    {
      id: 'dbg04', title: 'Boucle infinie en dichotomie (g = m)', category: 'Dichotomie', difficulty: 2, fn: 'dicho_bug',
      bugDesc: 'Cette recherche dichotomique tourne en boucle infinie lorsque `x` est absent ou en fin de tableau ! Trouvez les 2 erreurs.',
      starter: 'def dicho_bug(L, x):\n    g, d = 0, len(L) - 1\n    while g <= d:\n        m = (g + d) // 2\n        if L[m] == x:\n            return m\n        elif L[m] < x:\n            g = m\n        else:\n            d = m\n    return -1\n',
      hint: 'Si `L[m] != x`, on doit EXCLURE `m` : utilisez `g = m + 1` et `d = m - 1` pour que le variant `d - g + 1` décroisse strictement !',
      solution: 'def dicho_bug(L, x):\n    g, d = 0, len(L) - 1\n    while g <= d:\n        m = (g + d) // 2\n        if L[m] == x:\n            return m\n        elif L[m] < x:\n            g = m + 1\n        else:\n            d = m - 1\n    return -1\n',
      tests: [{ args: [[1, 3, 5, 7], 7], expected: 3 }, { args: [[1, 3, 5, 7], 4], expected: -1 }, { args: [[1, 3, 5, 7], 0], expected: -1 }]
    },
    {
      id: 'dbg05', title: 'Paramètre par défaut mutable L=[]', category: 'Fonctions', difficulty: 2, fn: 'ajouter_propre',
      bugDesc: 'Appelée plusieurs fois sans 2ème argument, cette fonction mélange les éléments des appels précédents ! Corrigez-la.',
      starter: 'def ajouter_propre(x, L=[]):\n    L.append(x)\n    return L\n',
      hint: 'Remplacez `L=[]` par `L=None` et ajoutez `if L is None: L = []` dans le corps.',
      solution: 'def ajouter_propre(x, L=None):\n    if L is None:\n        L = []\n    L.append(x)\n    return L\n',
      tests: [
        { code: 'ajouter_propre(1); ajouter_propre(2)', expected: [2] },
        { code: 'ajouter_propre(5, [1, 2])', expected: [1, 2, 5] }
      ]
    },
    {
      id: 'dbg06', title: 'Supprimer des éléments pendant qu\'on parcourt la liste', category: 'Listes', difficulty: 2, fn: 'supprimer_negatifs',
      bugDesc: 'Cette fonction saute un élément négatif sur deux quand deux négatifs se suivent ! Corrigez-la proprement.',
      starter: 'def supprimer_negatifs(L):\n    res = L[:]\n    for x in res:\n        if x < 0:\n            res.remove(x)\n    return res\n',
      hint: 'Ne modifiez JAMAIS une liste pendant qu\'on l\'itère avec `for` ! Construisez une nouvelle liste par compréhension `[x for x in L if x >= 0]`.',
      solution: 'def supprimer_negatifs(L):\n    return [x for x in L if x >= 0]\n',
      tests: [{ args: [[-1, -2, 3, -4, -5, 6]], expected: [3, 6] }, { args: [[-1, -1, -1]], expected: [] }]
    },
    {
      id: 'dbg07', title: 'print au lieu de return', category: 'Fonctions', difficulty: 1, fn: 'carre_plus_un',
      bugDesc: 'La fonction affiche le bon résultat mais renvoie `None` aux tests automatiques !',
      starter: 'def carre_plus_un(x):\n    print(x * x + 1)\n',
      hint: 'Remplacez `print(...)` par `return ...`.',
      solution: 'def carre_plus_un(x):\n    return x * x + 1\n',
      tests: [{ args: [3], expected: 10 }, { args: [0], expected: 1 }, { args: [-4], expected: 17 }]
    },
    {
      id: 'dbg08', title: 'Division flottante / au lieu de //', category: 'Arithmétique', difficulty: 1, fn: 'somme_chiffres_bug',
      bugDesc: 'La boucle ne s\'arrête presque jamais et donne un flottant bizarre au lieu de la somme des chiffres !',
      starter: 'def somme_chiffres_bug(n):\n    s = 0\n    while n > 0:\n        s += n % 10\n        n = n / 10\n    return s\n',
      hint: 'En Python 3, `n / 10` fait une division flottante ! Utilisez la division entière `n = n // 10`.',
      solution: 'def somme_chiffres_bug(n):\n    s = 0\n    while n > 0:\n        s += n % 10\n        n = n // 10\n    return s\n',
      tests: [{ args: [1234], expected: 10 }, { args: [905], expected: 14 }, { args: [0], expected: 0 }]
    },
    {
      id: 'dbg09', title: 'Erreur de borne range(n) -> IndexError', category: 'Indices', difficulty: 1, fn: 'est_croissante',
      bugDesc: 'Vérifier si `L` est croissante provoque `IndexError: list index out of range` !',
      starter: 'def est_croissante(L):\n    for i in range(len(L)):\n        if L[i] > L[i + 1]:\n            return False\n    return True\n',
      hint: 'Quand `i == len(L) - 1`, `L[i + 1]` déborde ! Utilisez `range(len(L) - 1)`.',
      solution: 'def est_croissante(L):\n    for i in range(len(L) - 1):\n        if L[i] > L[i + 1]:\n            return False\n    return True\n',
      tests: [{ args: [[1, 2, 2, 5]], expected: true }, { args: [[1, 4, 2]], expected: false }, { args: [[]], expected: true }]
    },
    {
      id: 'dbg10', title: 'Échange raté (a = b puis b = a)', category: 'Variables', difficulty: 1, fn: 'inverser_liste',
      bugDesc: 'L\'inversion en place d\'une liste écrase la première moitié au lieu d\'échanger les éléments !',
      starter: 'def inverser_liste(L):\n    A = L[:]\n    n = len(A)\n    for i in range(n // 2):\n        A[i] = A[n - 1 - i]\n        A[n - 1 - i] = A[i]\n    return A\n',
      hint: 'Utilisez l\'affectation simultanée Python : `A[i], A[n - 1 - i] = A[n - 1 - i], A[i]`.',
      solution: 'def inverser_liste(L):\n    A = L[:]\n    n = len(A)\n    for i in range(n // 2):\n        A[i], A[n - 1 - i] = A[n - 1 - i], A[i]\n    return A\n',
      tests: [{ args: [[1, 2, 3, 4, 5]], expected: [5, 4, 3, 2, 1] }, { args: [[10, 20]], expected: [20, 10] }]
    },
    {
      id: 'dbg11', title: 'Immuabilité des chaînes (str)', category: 'Chaînes', difficulty: 1, fn: 'remplacer_voyelles',
      bugDesc: 'Ce code tente de modifier directement `s[i] = "*"` ce qui déclenche un `TypeError` !',
      starter: 'def remplacer_voyelles(s):\n    for i in range(len(s)):\n        if s[i] in "aeiouyAEIOUY":\n            s[i] = "*"\n    return s\n',
      hint: 'Les `str` sont immuables : construisez une liste de caractères puis renvoyez `"".join(...)`.',
      solution: 'def remplacer_voyelles(s):\n    return "".join("*" if c in "aeiouyAEIOUY" else c for c in s)\n',
      tests: [{ args: ['Python'], expected: 'P*th*n' }, { args: ['Bonjour'], expected: 'B*nj**r' }]
    },
    {
      id: 'dbg12', title: 'Récursion sans cas de base (RecursionError)', category: 'Récursivité', difficulty: 1, fn: 'facto_bug',
      bugDesc: 'Cette fonction factorielle provoque une `RecursionError` ! Trouvez pourquoi.',
      starter: 'def facto_bug(n):\n    return n * facto_bug(n - 1)\n',
      hint: 'Ajoutez le cas de base `if n <= 1: return 1` avant l\'appel récursif !',
      solution: 'def facto_bug(n):\n    if n <= 1:\n        return 1\n    return n * facto_bug(n - 1)\n',
      tests: [{ args: [0], expected: 1 }, { args: [5], expected: 120 }, { args: [1], expected: 1 }]
    },
    {
      id: 'dbg13', title: 'Égalité exacte de flottants (0.1 + 0.2)', category: 'Flottants', difficulty: 1, fn: 'somme_egale_cible',
      bugDesc: 'Cette fonction échoue sur `somme_egale_cible([0.1, 0.2], 0.3)` à cause de la précision IEEE 754 !',
      starter: 'def somme_egale_cible(L, cible):\n    return sum(L) == cible\n',
      hint: 'Comparez avec une tolérance : `abs(sum(L) - cible) < 1e-9`.',
      solution: 'def somme_egale_cible(L, cible):\n    return abs(sum(L) - cible) < 1e-9\n',
      tests: [{ args: [[0.1, 0.2], 0.3], expected: true }, { args: [[0.1, 0.1, 0.1], 0.3], expected: true }, { args: [[0.1, 0.2], 0.4], expected: false }]
    },
    {
      id: 'dbg14', title: 'Copie superficielle d\'une matrice 2D', category: 'Aliasing', difficulty: 2, fn: 'ajouter_un_copie',
      bugDesc: '`M.copy()` ne copie que la liste externe : modifier `R[i][j]` modifie aussi la matrice d\'origine `M` !',
      starter: 'def ajouter_un_copie(M):\n    R = M.copy()\n    for i in range(len(R)):\n        for j in range(len(R[0])):\n            R[i][j] += 1\n    return R\n',
      hint: 'Copiez chaque ligne : `R = [ligne[:] for ligne in M]`.',
      solution: 'def ajouter_un_copie(M):\n    R = [ligne[:] for ligne in M]\n    for i in range(len(R)):\n        for j in range(len(R[0])):\n            R[i][j] += 1\n    return R\n',
      tests: [
        { code: 'A = [[1, 2], [3, 4]]; B = ajouter_un_copie(A); (A, B)', expected: { __tuple: [[[1, 2], [3, 4]], [[2, 3], [4, 5]]] } }
      ]
    },
    {
      id: 'dbg15', title: 'KeyError lors du comptage dans un dictionnaire', category: 'Dictionnaires', difficulty: 1, fn: 'compter_lettres',
      bugDesc: 'Le code incrémente `d[c] += 1` sans initialiser la clé, ce qui lève `KeyError` !',
      starter: 'def compter_lettres(s):\n    d = {}\n    for c in s:\n        d[c] += 1\n    return d\n',
      hint: 'Utilisez `d[c] = d.get(c, 0) + 1`.',
      solution: 'def compter_lettres(s):\n    d = {}\n    for c in s:\n        d[c] = d.get(c, 0) + 1\n    return d\n',
      tests: [{ args: ['aba'], expected: { a: 2, b: 1 } }, { args: [''], expected: {} }]
    },
    {
      id: 'dbg16', title: 'L.sort() renvoie None !', category: 'Listes', difficulty: 1, fn: 'trier_croissant',
      bugDesc: 'Piège classique : `.sort()` trie en place et renvoie `None` ! Corrigez pour renvoyer une nouvelle liste triée sans modifier `L`.',
      starter: 'def trier_croissant(L):\n    return L.sort()\n',
      hint: 'Utilisez `return sorted(L)` !',
      solution: 'def trier_croissant(L):\n    return sorted(L)\n',
      tests: [{ args: [[3, 1, 2]], expected: [1, 2, 3] }, { args: [[5, -1, 0]], expected: [-1, 0, 5] }]
    },
    {
      id: 'dbg17', title: 'Ordre des opérandes dans la soustraction NPI', category: 'Piles', difficulty: 2, fn: 'eval_sub_npi',
      bugDesc: 'Pour `["10", "3", "-"]`, le code calcule `3 - 10 = -7` au lieu de `10 - 3 = 7` !',
      starter: 'def eval_sub_npi(tokens):\n    pile = []\n    for t in tokens:\n        if t == "-":\n            a = pile.pop()\n            b = pile.pop()\n            pile.append(a - b)\n        elif t == "+":\n            pile.append(pile.pop() + pile.pop())\n        else:\n            pile.append(int(t))\n    return pile[0]\n',
      hint: 'Le premier élément dépilé est l\'opérande de DROITE `b`, le second est celui de GAUCHE `a` : empilez `b - a` (ou nommez-les `b` puis `a` -> `a - b`).',
      solution: 'def eval_sub_npi(tokens):\n    pile = []\n    for t in tokens:\n        if t == "-":\n            b = pile.pop()\n            a = pile.pop()\n            pile.append(a - b)\n        elif t == "+":\n            pile.append(pile.pop() + pile.pop())\n        else:\n            pile.append(int(t))\n    return pile[0]\n',
      tests: [{ args: [['10', '3', '-']], expected: 7 }, { args: [['10', '3', '-', '2', '-']], expected: 5 }]
    },
    {
      id: 'dbg18', title: 'Mauvais sens de boucle dans le Sac à Dos 0/1', category: 'Prog. Dynamique', difficulty: 3, fn: 'knapsack_bug',
      bugDesc: 'Ce sac à dos 0/1 réutilise le même objet plusieurs fois car la boucle sur la capacité est dans le mauvais sens !',
      starter: 'def knapsack_bug(poids, valeurs, cap):\n    dp = [0] * (cap + 1)\n    for p, v in zip(poids, valeurs):\n        for c in range(p, cap + 1):\n            dp[c] = max(dp[c], dp[c - p] + v)\n    return dp[cap]\n',
      hint: 'Pour un sac à dos **0/1** (chaque objet pris au plus UNE fois), parcourez `c` à l\'envers : `range(cap, p - 1, -1)` !',
      solution: 'def knapsack_bug(poids, valeurs, cap):\n    dp = [0] * (cap + 1)\n    for p, v in zip(poids, valeurs):\n        for c in range(cap, p - 1, -1):\n            dp[c] = max(dp[c], dp[c - p] + v)\n    return dp[cap]\n',
      tests: [{ args: [[2, 3], [4, 5], 6], expected: 9 }, { args: [[3], [10], 9], expected: 10 }]
    },
    {
      id: 'dbg19', title: 'Validation d\'ABR locale (le piège du petit-fils)', category: 'Arbres', difficulty: 3, fn: 'verifier_abr_bug',
      bugDesc: 'Ce code accepte à tort `(10, (5, None, (12, None, None)), (15, None, None))` car il ne vérifie que les fils directs !',
      starter: 'def verifier_abr_bug(a):\n    if a is None:\n        return True\n    v, g, d = a\n    if g is not None and g[0] >= v:\n        return False\n    if d is not None and d[0] <= v:\n        return False\n    return verifier_abr_bug(g) and verifier_abr_bug(d)\n',
      hint: 'Transmettez un intervalle `(lo, hi)` dans la récursion pour vérifier que tout le sous-arbre gauche reste `< v` et tout le droit `> v`.',
      solution: 'def verifier_abr_bug(a):\n    def aux(n, lo, hi):\n        if n is None: return True\n        v, g, d = n\n        return lo < v < hi and aux(g, lo, v) and aux(d, v, hi)\n    return aux(a, float("-inf"), float("inf"))\n',
      tests: [
        { args: [{ __tuple: [10, { __tuple: [5, null, { __tuple: [12, null, null] }] }, { __tuple: [15, null, null] }] }], expected: false },
        { args: [{ __tuple: [10, { __tuple: [5, null, { __tuple: [8, null, null] }] }, { __tuple: [15, null, null] }] }], expected: true }
      ]
    },
    {
      id: 'dbg20', title: 'BFS qui oublie de marquer les sommets visités', category: 'Graphes', difficulty: 2, fn: 'bfs_bug',
      bugDesc: 'Sur un graphe contenant un cycle, ce BFS boucle à l\'infini ! Corrigez le marquage des sommets visités.',
      starter: 'from collections import deque\n\ndef bfs_bug(adj, dep, cible):\n    q = deque([(dep, 0)])\n    while q:\n        u, d = q.popleft()\n        if u == cible:\n            return d\n        for v in adj[u]:\n            q.append((v, d + 1))\n    return -1\n',
      hint: 'Maintenez `vus = {dep}` et n\'enfilez un voisin `v` que si `v not in vus` (en l\'ajoutant immédiatement à `vus`) !',
      solution: 'from collections import deque\ndef bfs_bug(adj, dep, cible):\n    q = deque([(dep, 0)])\n    vus = {dep}\n    while q:\n        u, d = q.popleft()\n        if u == cible:\n            return d\n        for v in adj[u]:\n            if v not in vus:\n                vus.add(v)\n                q.append((v, d + 1))\n    return -1\n',
      tests: [{ args: [[[1], [0], []], 0, 2], expected: -1 }, { args: [[[1, 2], [0, 2], [0, 1, 3], [2]], 0, 3], expected: 2 }]
    },
    {
      id: 'dbg21', title: 'Clé de dictionnaire non hachable (liste au lieu de tuple)', category: 'Hachage', difficulty: 2, fn: 'memo_grille_bug',
      bugDesc: 'Ce code tente de stocker `[r, c]` dans un `set` ce qui déclenche `TypeError: unhashable type: list` !',
      starter: 'def memo_grille_bug(points):\n    vus = set()\n    for p in points:\n        vus.add(p)\n    return len(vus)\n',
      hint: 'Convertissez chaque coordonnée en `tuple(p)` avant de l\'ajouter au `set` !',
      solution: 'def memo_grille_bug(points):\n    vus = set()\n    for p in points:\n        vus.add(tuple(p))\n    return len(vus)\n',
      tests: [{ args: [[[0, 1], [1, 2], [0, 1]]], expected: 2 }, { args: [[[0, 0]]], expected: 1 }]
    },
    {
      id: 'dbg22', title: 'Mauvais ordre des boucles dans Floyd-Warshall', category: 'Graphes', difficulty: 3, fn: 'floyd_bug',
      bugDesc: 'Les boucles `i, j, k` sont dans le mauvais ordre : certains chemins intermédiaires ne sont jamais découverts !',
      starter: 'def floyd_bug(D):\n    n = len(D)\n    M = [l[:] for l in D]\n    for i in range(n):\n        for j in range(n):\n            for k in range(n):\n                if M[i][k] + M[k][j] < M[i][j]:\n                    M[i][j] = M[i][k] + M[k][j]\n    return M\n',
      hint: 'En Floyd-Warshall, le sommet intermédiaire `k` DOIT être la boucle la plus externe (`for k -> for i -> for j`) !',
      solution: 'def floyd_bug(D):\n    n = len(D)\n    M = [l[:] for l in D]\n    for k in range(n):\n        for i in range(n):\n            for j in range(n):\n                if M[i][k] + M[k][j] < M[i][j]:\n                    M[i][j] = M[i][k] + M[k][j]\n    return M\n',
      tests: [
        { args: [[[0, 100, 100, 1], [100, 0, 100, 100], [100, 1, 0, 100], [100, 100, 1, 0]]], expected: [[0, 3, 2, 1], [100, 0, 100, 100], [100, 1, 0, 100], [100, 2, 1, 0]] }
      ]
    },
    {
      id: 'dbg23', title: 'Confusion entre ^ (XOR) et ** (Puissance)', category: 'Opérateurs', difficulty: 1, fn: 'carre_cube',
      bugDesc: 'En mathématiques on écrit `x^2`, mais en Python `^` est le OU exclusif binaire ! Corrigez `x^2 + x^3`.',
      starter: 'def carre_cube(x):\n    return (x ^ 2) + (x ^ 3)\n',
      hint: 'Remplacez `^` par `**` !',
      solution: 'def carre_cube(x):\n    return (x ** 2) + (x ** 3)\n',
      tests: [{ args: [2], expected: 12 }, { args: [3], expected: 36 }, { args: [0], expected: 0 }]
    },
    {
      id: 'dbg24', title: 'Priorité de opérateur unaires : -x**2', category: 'Opérateurs', difficulty: 1, fn: 'carre_entier',
      bugDesc: 'On veut renvoyer le carré de `x`, mais pour `x = 3` l\'expression écrite renvoie `-9` !',
      starter: 'def carre_entier(x):\n    return -x ** 2 if x < 0 else x ** 2\n',
      hint: 'En Python `-x ** 2` signifie `-(x ** 2)` ! Utilisez `(-x) ** 2` ou tout simplement `x * x` (le carré d\'un négatif est déjà positif).',
      solution: 'def carre_entier(x):\n    return x * x\n',
      tests: [{ args: [-3], expected: 9 }, { args: [4], expected: 16 }, { args: [-5], expected: 25 }]
    },
    {
      id: 'dbg25', title: 'Piège du == vs or mal parenthésé', category: 'Booléens', difficulty: 1, fn: 'est_voyelle',
      bugDesc: '`c == "a" or "e"` vaut toujours vrai car une chaîne non vide `"e"` est truthy ! Corrigez la condition.',
      starter: 'def est_voyelle(c):\n    c = c.lower()\n    if c == "a" or "e" or "i" or "o" or "u" or "y":\n        return True\n    return False\n',
      hint: 'Écrivez simplement `return c.lower() in "aeiouy"` (et `len(c) == 1`) !',
      solution: 'def est_voyelle(c):\n    return len(c) == 1 and c.lower() in "aeiouy"\n',
      tests: [{ args: ['a'], expected: true }, { args: ['z'], expected: false }, { args: ['E'], expected: true }]
    },
    {
      id: 'dbg26', title: 'Modification de la grille en place dans le Jeu de la Vie', category: 'Matrices', difficulty: 2, fn: 'voisins_actifs_1d',
      bugDesc: 'Dans cet automate 1D (une cellule devient 1 ssi elle a exactement 1 voisin à 1), la mise à jour se fait en place et contamine la cellule suivante !',
      starter: 'def voisins_actifs_1d(L):\n    A = L[:]\n    n = len(A)\n    for i in range(n):\n        g = A[i - 1] if i > 0 else 0\n        d = A[i + 1] if i + 1 < n else 0\n        A[i] = 1 if g + d == 1 else 0\n    return A\n',
      hint: 'Lisez dans `L` (l\'ancien état) et écrivez dans un NOUVEAU tableau `res` (mise à jour synchrone) !',
      solution: 'def voisins_actifs_1d(L):\n    n = len(L)\n    res = [0] * n\n    for i in range(n):\n        g = L[i - 1] if i > 0 else 0\n        d = L[i + 1] if i + 1 < n else 0\n        res[i] = 1 if g + d == 1 else 0\n    return res\n',
      tests: [{ args: [[0, 1, 0, 0]], expected: [1, 0, 1, 0] }, { args: [[1, 1, 1]], expected: [1, 0, 1] }]
    },
    {
      id: 'dbg27', title: 'Division par zéro sur liste vide', category: 'Cas limites', difficulty: 1, fn: 'moyenne_sure',
      bugDesc: 'La fonction plante avec `ZeroDivisionError` quand la liste est vide (elle doit renvoyer `0.0`).',
      starter: 'def moyenne_sure(L):\n    return sum(L) / len(L)\n',
      hint: 'Testez `if not L: return 0.0` au début de la fonction.',
      solution: 'def moyenne_sure(L):\n    if not L:\n        return 0.0\n    return sum(L) / len(L)\n',
      tests: [{ args: [[]], expected: 0.0 }, { args: [[10, 20]], expected: 15.0 }]
    },
    {
      id: 'dbg28', title: 'Erreur de borne range(1, n) oubliant n', category: 'Boucles', difficulty: 1, fn: 'somme_1_a_n',
      bugDesc: '`somme_1_a_n(5)` renvoie `10` au lieu de `15` car `range(1, n)` exclut `n` !',
      starter: 'def somme_1_a_n(n):\n    s = 0\n    for k in range(1, n):\n        s += k\n    return s\n',
      hint: 'Remplacez `range(1, n)` par `range(1, n + 1)`.',
      solution: 'def somme_1_a_n(n):\n    s = 0\n    for k in range(1, n + 1):\n        s += k\n    return s\n',
      tests: [{ args: [5], expected: 15 }, { args: [1], expected: 1 }, { args: [0], expected: 0 }]
    },
    {
      id: 'dbg29', title: 'Pile vide oubliée dans le parenthésage', category: 'Piles', difficulty: 2, fn: 'parentheses_bug',
      bugDesc: 'Ce vérificateur plante avec `IndexError` sur `")("` et accepte à tort `"((("` ! Corrigez les 2 bugs.',
      starter: 'def parentheses_bug(s):\n    pile = []\n    for c in s:\n        if c == "(" :\n            pile.append(c)\n        elif c == ")":\n            pile.pop()\n    return True\n',
      hint: 'Vérifiez `if not pile: return False` avant `pile.pop()`, et renvoyez `len(pile) == 0` à la fin !',
      solution: 'def parentheses_bug(s):\n    pile = []\n    for c in s:\n        if c == "(":\n            pile.append(c)\n        elif c == ")":\n            if not pile:\n                return False\n            pile.pop()\n    return len(pile) == 0\n',
      tests: [{ args: ['(())'], expected: true }, { args: [')('], expected: false }, { args: ['((('], expected: false }]
    },
    {
      id: 'dbg30', title: 'Fibonacci exponentiel trop lent (Timeout)', category: 'Complexité', difficulty: 2, fn: 'fibo_rapide_bug',
      bugDesc: 'Ce Fibonacci récursif naïf dépasse la limite d\'opérations dès `n = 28` ! Optimisez-le en $O(n)$ (mémoïsation ou boucle).',
      starter: 'def fibo_rapide_bug(n):\n    if n <= 1:\n        return n\n    return fibo_rapide_bug(n - 1) + fibo_rapide_bug(n - 2)\n',
      hint: 'Ajoutez `@lru_cache` (depuis `functools`) ou utilisez une simple boucle `a, b = 0, 1` en $O(n)$ !',
      solution: 'def fibo_rapide_bug(n):\n    a, b = 0, 1\n    for _ in range(n):\n        a, b = b, a + b\n    return a\n',
      tests: [{ args: [0], expected: 0 }, { args: [10], expected: 55 }, { args: [35], expected: 9227465 }]
    }
  ];

  // =========================================================================
  // 3. DÉFIS FLASH : PRÉDIRE LA SORTIE & COMPLEXITÉ (24 DÉFIS)
  // =========================================================================
  const FLASH_QUIZZES = [
    {
      id: 'fq01', kind: 'Sortie Python', color: '#2563eb',
      code: 'a = [1, 2, 3]\nb = a\nb.append(4)\nprint(len(a))',
      question: 'Qu\'affiche ce programme ?',
      options: ['3', '4', '[1, 2, 3, 4]', 'TypeError'],
      answer: 1,
      explanation: '`b = a` ne crée PAS de copie : `a` et `b` référencent la même liste en mémoire (aliasing). Ajouter `4` à `b` fait donc passer `len(a)` à `4` !'
    },
    {
      id: 'fq02', kind: 'Sortie Python', color: '#2563eb',
      code: 'print(-7 // 2, -7 % 2)',
      question: 'Quelle est la sortie exacte en Python 3 ?',
      options: ['-3 -1', '-4 1', '-3 1', '-4 -1'],
      answer: 1,
      explanation: 'En Python, `//` arrondit vers $-\\infty$ (`floor(-3.5) = -4`), et `%` a le signe du diviseur : $(-4)\\times 2 + 1 = -7$.'
    },
    {
      id: 'fq03', kind: 'Sortie Python', color: '#2563eb',
      code: 'M = [[0] * 2] * 3\nM[0][1] = 5\nprint(M[2][1])',
      question: 'Quelle valeur est affichée ?',
      options: ['0', '5', 'IndexError', 'None'],
      answer: 1,
      explanation: '`[[0] * 2] * 3` duplique 3 fois la référence vers la MÊME sous-liste ! Modifier `M[0][1]` modifie aussi `M[1][1]` et `M[2][1]`.'
    },
    {
      id: 'fq04', kind: 'Complexité', color: '#e11d48',
      code: 's = 0\nfor i in range(n):\n    for j in range(i, n):\n        s += 1',
      question: 'Quelle est la complexité temporelle en fonction de n ?',
      options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(2^n)'],
      answer: 2,
      explanation: 'Le nombre total d\'itérations vaut $n + (n-1) + \\dots + 1 = \\frac{n(n+1)}{2} = \\Theta(n^2)$.'
    },
    {
      id: 'fq05', kind: 'Complexité', color: '#e11d48',
      code: 'i = 1\nwhile i < n:\n    i *= 2',
      question: 'Quelle est la complexité de cette boucle ?',
      options: ['O(1)', 'O(log n)', 'O(√n)', 'O(n)'],
      answer: 1,
      explanation: '`i` prend les valeurs $1, 2, 4, \\dots, 2^k$. La boucle s\'arrête dès que $2^k \\ge n$, soit $k = \\lceil \\log_2 n \\rceil = O(\\log n)$.'
    },
    {
      id: 'fq06', kind: 'Complexité', color: '#e11d48',
      code: 's = 0\nfor i in range(1, n + 1):\n    for j in range(i, n + 1, i):\n        s += 1',
      question: 'Classique X-ENS ! Quelle est la complexité de cette double boucle (série harmonique) ?',
      options: ['O(n)', 'O(n log n)', 'O(n√n)', 'O(n²)'],
      answer: 1,
      explanation: 'Pour chaque `i`, la boucle interne fait $\\lfloor n/i \\rfloor$ tours. Au total $\\sum_{i=1}^{n} \\frac{n}{i} = n H_n \\sim n \\ln n = O(n \\log n)$ !'
    },
    {
      id: 'fq07', kind: 'Sortie Python', color: '#2563eb',
      code: 'L = [1, 2, 3, 4]\nprint(L[1:3][::-1])',
      question: 'Qu\'affiche ce slicing chaîné ?',
      options: ['[3, 2]', '[4, 3, 2]', '[2, 3]', '[3, 2, 1]'],
      answer: 0,
      explanation: '`L[1:3]` vaut `[2, 3]` (borne droite 3 exclue), puis `[::-1]` l\'inverse en `[3, 2]`.'
    },
    {
      id: 'fq08', kind: 'Sortie Python', color: '#2563eb',
      code: 'print(0.1 + 0.2 == 0.3)',
      question: 'Que renvoie Python ?',
      options: ['True', 'False', '0.3', 'Error'],
      answer: 1,
      explanation: 'En IEEE 754 binaire, `0.1 + 0.2` donne `0.30000000000000004`, différent de `0.3`. Toujours utiliser `abs(a - b) < eps` !'
    },
    {
      id: 'fq09', kind: 'Complexité', color: '#e11d48',
      code: 'L = list(range(n))\nwhile L:\n    L.pop(0)',
      question: 'Quelle est la complexité totale de ce vidage de liste ?',
      options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(1)'],
      answer: 2,
      explanation: '`L.pop(0)` décale tous les éléments restants en $O(k)$ ! Sur $n$ appels : $\\sum k = O(n^2)$. Utilisez `collections.deque.popleft()` pour obtenir $O(n)$ !'
    },
    {
      id: 'fq10', kind: 'Sortie Python', color: '#2563eb',
      code: 'def f(x, acc=[]):\n    acc.append(x)\n    return acc\nprint(f(1), f(2))',
      question: 'Que se passe-t-il au second appel ?',
      options: ['[1] [2]', '[1, 2] [1, 2]', '[1] [1, 2]', 'TypeError'],
      answer: 1,
      explanation: 'Les deux appels renvoient la MÊME liste `acc` ! Quand `print` évalue les deux arguments avant d\'afficher, `acc` contient déjà `[1, 2]`, donc `print` affiche `[1, 2] [1, 2]` !'
    },
    {
      id: 'fq11', kind: 'Sortie Python', color: '#2563eb',
      code: 'print("" or "CPGE" and "Python")',
      question: 'Que renvoient les opérateurs paresseux `or` / `and` ?',
      options: ['True', '""', '"CPGE"', '"Python"'],
      answer: 3,
      explanation: '`and` est prioritaire sur `or`. `"CPGE" and "Python"` renvoie `"Python"` (les deux sont truthy), puis `"" or "Python"` renvoie `"Python"` !'
    },
    {
      id: 'fq12', kind: 'Complexité', color: '#e11d48',
      code: '# Recherche d\'un élément x dans un set S de taille n\nif x in S:\n    print("Trouvé")',
      question: 'Quelle est la complexité moyenne de `x in S` pour un `set` ?',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
      answer: 0,
      explanation: 'Un `set` (et un `dict`) repose sur une table de hachage : le test d\'appartenance est en $O(1)$ en moyenne (contre $O(n)$ pour une `list`).'
    },
    {
      id: 'fq13', kind: 'Sortie Python', color: '#2563eb',
      code: 'd = {1: "a", True: "b"}\nprint(len(d), d[1])',
      question: 'Piège subtil Python : qu\'affiche ce code ?',
      options: ['2 a', '1 b', '2 b', 'TypeError'],
      answer: 1,
      explanation: 'En Python, `True == 1` et `hash(True) == hash(1)` ! La clé `True` écrase donc la valeur associée à `1` dans le dictionnaire : `len(d) == 1` et `d[1] == "b"`.'
    },
    {
      id: 'fq14', kind: 'Complexité', color: '#e11d48',
      code: '# Algorithme de Dijkstra avec tas binaire (heapq)\n# sur un graphe de V sommets et E arêtes (poids >= 0)',
      question: 'Quelle est la complexité de Dijkstra avec un tas binaire ?',
      options: ['O(V + E)', 'O((V + E) log V)', 'O(V · E)', 'O(V³)'],
      answer: 1,
      explanation: 'Chaque sommet est extrait au plus une fois et chaque arête déclenche au plus une insertion dans le tas en $O(\\log V)$, soit $O((V + E)\\log V)$.'
    },
    {
      id: 'fq15', kind: 'Sortie Python', color: '#2563eb',
      code: 'print(-2 ** 2, (-2) ** 2)',
      question: 'Attention à la priorité de `**` face au signe `-` !',
      options: ['4 4', '-4 4', '-4 -4', '4 -4'],
      answer: 1,
      explanation: 'L\'opérateur `**` est prioritaire sur le `-` unaire : `-2 ** 2` est interprété comme `-(2 ** 2) = -4` !'
    },
    {
      id: 'fq16', kind: 'Complexité', color: '#e11d48',
      code: 's = ""\nfor i in range(n):\n    s = s + "a"',
      question: 'Quelle est la complexité de concaténer n fois une chaîne immuable en boucle ?',
      options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(1)'],
      answer: 2,
      explanation: 'Les `str` étant immuables, chaque `s + "a"` recopie toute la chaîne existante : $1 + 2 + \\dots + n = O(n^2)$ ! Utilisez toujours une liste + `"".join(L)` en $O(n)$.'
    },
    {
      id: 'fq17', kind: 'Sortie Python', color: '#2563eb',
      code: 'x = 10\ndef f():\n    x = 20\nf()\nprint(x)',
      question: 'Portée des variables : qu\'affiche `print(x)` ?',
      options: ['10', '20', 'None', 'NameError'],
      answer: 0,
      explanation: '`x = 20` crée une variable LOCALE à `f` qui n\'affecte pas la variable globale `x = 10`.'
    },
    {
      id: 'fq18', kind: 'Complexité', color: '#e11d48',
      code: '# Relation de récurrence du Tri Fusion :\n# T(n) = 2 * T(n / 2) + O(n)',
      question: 'Quelle est la complexité du Tri Fusion dans le PIRE des cas ?',
      options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
      answer: 1,
      explanation: 'Contrairement au Tri Rapide (pire cas $O(n^2)$), le Tri Fusion coupe toujours exactement en deux : sa complexité est garantie $O(n \\log n)$ même dans le pire cas !'
    },
    {
      id: 'fq19', kind: 'Sortie Python', color: '#2563eb',
      code: 'L = [10, 20, 30]\nprint(L.sort())',
      question: 'Qu\'affiche `print(L.sort())` ?',
      options: ['[10, 20, 30]', 'None', 'True', '[30, 20, 10]'],
      answer: 1,
      explanation: 'Les méthodes qui modifient en place (`.sort()`, `.reverse()`, `.append()`) renvoient toujours `None` en Python !'
    },
    {
      id: 'fq20', kind: 'Complexité', color: '#e11d48',
      code: '# Pivot de Gauss sur une matrice pleine n × n',
      question: 'Quelle est la complexité temporelle du Pivot de Gauss ?',
      options: ['O(n²)', 'O(n² log n)', 'O(n³)', 'O(2^n)'],
      answer: 2,
      explanation: 'La phase d\'élimination effectue $\\sim \\frac{2}{3} n^3$ opérations flottantes ($O(n^3)$), et la remontée triangulaire est en $O(n^2)$.'
    },
    {
      id: 'fq21', kind: 'Sortie Python', color: '#2563eb',
      code: 'a, b = 1, 2\na, b = b, a + b\nprint(a, b)',
      question: 'Affectation simultanée : que vaut `(a, b)` ?',
      options: ['2 3', '2 4', '1 3', '3 2'],
      answer: 0,
      explanation: 'Toute la partie droite `(b, a + b) = (2, 3)` est évaluée AVANT de modifier `a` et `b` !'
    },
    {
      id: 'fq22', kind: 'Complexité', color: '#e11d48',
      code: '# Recherche d\'une clé dans un ABR de taille n\n# dans le PIRE cas (arbre non équilibré)',
      question: 'Quelle est la complexité au pire cas dans un ABR quelconque ?',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
      answer: 2,
      explanation: 'Si l\'ABR est dégénéré en « peigne » (ex. clés insérées déjà triées), sa hauteur vaut $n - 1$ et la recherche est en $O(n)$ (d\'où l\'intérêt des arbres équilibrés AVL / Rouge-Noir en $O(\\log n)$) !'
    },
    {
      id: 'fq23', kind: 'Sortie Python', color: '#2563eb',
      code: 'print(sum(x > 3 for x in [1, 4, 2, 7, 5]))',
      question: 'Quelle valeur est affichée ?',
      options: ['16', '3', 'True', 'TypeError'],
      answer: 1,
      explanation: 'En Python, `bool` hérite de `int` (`True == 1`, `False == 0`) ! `sum(cond for x in L)` est l\'idiome le plus élégant pour compter combien d\'éléments vérifient une condition.'
    },
    {
      id: 'fq24', kind: 'Complexité', color: '#e11d48',
      code: '# Parcours en largeur (BFS) d\'un graphe en listes d\'adjacence\n# avec collections.deque',
      question: 'Quelle est la complexité d\'un BFS en listes d\'adjacence ?',
      options: ['O(V²)', 'O(V + E)', 'O(V · E)', 'O(E log V)'],
      answer: 1,
      explanation: 'Chaque sommet est enfilé/défilé au plus une fois ($O(V)$) et chaque arête est examinée au plus deux fois ($O(E)$), soit $O(V + E)$ (contre $O(V^2)$ avec une matrice d\'adjacence).'
    }
  ];

  return {
    games: GAMES,
    debugs: DEBUG_EXERCISES,
    quizzes: FLASH_QUIZZES
  };
});

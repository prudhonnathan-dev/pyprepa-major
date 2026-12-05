// PyPrépa Major — Parcours Progressif Style Duolingo (Partie 4 : Section 6 · Unités 19 à 24)
// Théorie des Jeux, Graphes Experts, DP Expert, Automates/NPI, Images/RK4 & Unité 24 (Marathon 100% Programmes Complets X-ENS!)

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.PARCOURS_PART4 = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  return [
    // =========================================================================
    // UNITÉ 19 — THÉORIE DES JEUX : NIM, SPRAGUE-GRUNDY & MINIMAX (SECTION 6)
    // =========================================================================
    {
      id: 'u19',
      num: 19,
      section: 6,
      sectionTitle: 'Section 6 · Spécialité Major X-ENS · Mines · Centrale',
      title: 'Théorie des Jeux : Nim, Grundy & Minimax',
      subtitle: 'Positions gagnantes/perdantes, théorème de Bouton (XOR) et élagage Alpha-Bêta.',
      color: '#FF4B4B',
      colorDark: '#D93636',
      chapterId: 'ch7',
      mascotPose: 'trophy',
      nodes: [
        {
          id: 'u19_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Positions N/P & Théorème de Nim', xp: 30,
          questions: [
            {
              type: 'mcq',
              prompt: 'Dans un jeu impartial fini sans nul (type Nim), une position est **gagnante** (position N) si et seulement si :',
              options: [
                'Tous ses coups mènent à une position gagnante',
                'Il existe **au moins un** coup menant à une position perdante pour l\'adversaire',
                'Il n\'y a aucun coup légal',
                'Le nombre total de pions est pair'
              ],
              answer: 1,
              explain: 'Définition récursive fondamentale : une position sans coup est perdante ; une position est gagnante ssi elle a un successeur perdant, et perdante ssi tous ses successeurs sont gagnants !'
            },
            {
              type: 'mcq',
              prompt: 'Par le théorème de Bouton, la position de Nim `[3, 5, 6]` est-elle gagnante ou perdante ? (Calculer $3 \\oplus 5 \\oplus 6$)',
              options: [
                'Perdante car $3 \\oplus 5 \\oplus 6 = 0$',
                'Gagnante car $3 \\oplus 5 \\oplus 6 = 4$',
                'Gagnante car $3 + 5 + 6 = 14$',
                'Perdante car tous les tas sont $> 2$'
              ],
              answer: 0,
              explain: 'En binaire : `011 ^ 101 = 110`, puis `110 ^ 110 = 000` (0) ! Une somme de Nim nulle est une position perdante.'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque concept de théorie des jeux à sa signification :',
              pairs: [
                ['Somme de Nim (XOR) = 0', 'Position perdante (P)'],
                ['Minimax', 'Maximise son score en supposant l\'adversaire optimal'],
                ['Élagage Alpha-Bêta', 'Coupe les branches inutiles sans changer le résultat Minimax'],
                ['mex(S)', 'Plus petit entier naturel >= 0 absent de S (Grundy)']
              ],
              explain: 'Alpha-Bêta donne **exactement** le même coup que Minimax tout en réduisant le nombre de nœuds explorés jusqu\'à $O(b^{d/2})$ !'
            }
          ]
        },
        {
          id: 'u19_n2', type: 'lesson', kind: 'build', icon: 'puzzle',
          title: 'Fonction mex() & Coup Gagnant au Nim', xp: 30,
          questions: [
            {
              type: 'tokens',
              prompt: 'Calcule le plus petit entier naturel absent d\'un ensemble `S` (`mex(S)`, cœur de Sprague-Grundy) :',
              answer: ['g = 0;', 'while g in S:', 'g += 1;', 'return g'],
              distractors: ['max(S) + 1', 'min(S)', 'if g not in S:'],
              explain: 'Si `S` est un `set`, cette boucle tourne en $O(|S|)$ car `g` ne dépasse jamais $|S|$ !'
            },
            {
              type: 'fill',
              prompt: 'Dans l\'élagage Alpha-Bêta, à quelle condition peut-on immédiatement couper (`break`) l\'exploration d\'un nœud ?',
              codeBefore: 'if ',
              codeAfter: ':\n    break  # Coupure Alpha-Bêta !',
              choices: ['alpha >= beta', 'alpha == 0', 'beta < 0', 'alpha < beta'],
              answer: 'alpha >= beta',
              explain: 'Dès que `alpha >= beta`, le joueur précédent dispose déjà d\'une meilleure alternative : la branche courante ne sera jamais choisie.'
            }
          ]
        },
        {
          id: 'u19_chest', type: 'chest', icon: 'chest',
          title: 'Coffre du Stratège Minimax', xp: 40, gems: 35
        },
        {
          id: 'u19_n3', type: 'lesson', kind: 'bugs', icon: 'bug',
          title: 'Pièges du Jeu de Nim', xp: 35,
          questions: [
            {
              type: 'bug_spot',
              prompt: 'Clique sur la ligne boguée qui vérifie mal si un tas `t` peut être réduit pour annuler le XOR global `s` :',
              lines: [
                'def coup_nim_bug(tas):',
                '    s = 0',
                '    for t in tas: s ^= t',
                '    for i, t in enumerate(tas):',
                '        if (t ^ s) > t:',
                '            return (i, t - (t ^ s))',
                '    return None'
              ],
              bugLine: 4,
              explain: 'Ligne 5 : on ne peut que **retirer** des allumettes ! Il faut donc que la nouvelle taille `t ^ s` soit **strictement inférieure** à `t` (`(t ^ s) < t`) !'
            }
          ]
        },
        {
          id: 'u19_prog', type: 'lesson', kind: 'code', icon: 'terminal', pureCode: true,
          title: '💻 Programme Complet : Nim & Jeu de Soustraction', xp: 60,
          questions: [
            {
              type: 'code_mini', fullProgram: true,
              prompt: '**Programme complet 1/2** — Écris `coup_gagnant_nim(tas)` qui renvoie le premier tuple `(indice_tas, nb_a_retirer)` ramenant la somme XOR à `0`, ou `None` si la position est perdante. Ex : `[1, 3, 5]` $\\to$ `(2, 3)` (car $5 \\to 2$ donne $1 \\oplus 3 \\oplus 2 = 0$).',
              hint: 'Calcule `s = 0` puis `s ^= t` pour tout `t`. Si `s == 0`, renvoie `None`. Sinon trouve le premier `i` tel que `(tas[i] ^ s) < tas[i]` et renvoie `(i, tas[i] - (tas[i] ^ s))`.',
              fn: 'coup_gagnant_nim',
              starter: 'def coup_gagnant_nim(tas):\n    # Théorème de Bouton (XOR)\n    pass\n',
              solution: 'def coup_gagnant_nim(tas):\n    s = 0\n    for t in tas:\n        s ^= t\n    if s == 0:\n        return None\n    for i, t in enumerate(tas):\n        cible = t ^ s\n        if cible < t:\n            return (i, t - cible)\n    return None\n',
              tests: [
                { code: 'coup_gagnant_nim([1, 3, 5])', expected: { __tuple: [2, 3] } },
                { code: 'coup_gagnant_nim([3, 5, 6])', expected: null },
                { code: 'coup_gagnant_nim([0, 4, 0])', expected: { __tuple: [1, 4] } }
              ],
              explain: 'Si `s != 0`, le bit de poids fort de `s` est présent dans au moins un tas `t`, garantissant `(t ^ s) < t` !'
            },
            {
              type: 'code_mini', fullProgram: true,
              prompt: '**Programme complet 2/2** — Jeu de soustraction : on part de `n` bâtons et à chaque tour on peut retirer un nombre de bâtons dans la liste `coups` (ex : `[1, 3, 4]`). Celui qui ne peut plus jouer perd. Écris `est_gagnant_jeu(n, coups)` par DP renvoyant `True` si le premier joueur gagne.',
              hint: '`win = [False] * (n + 1)` (`win[0] = False`). Pour `k` de `1` à `n` : `win[k] = any(k >= c and not win[k - c] for c in coups)`.',
              fn: 'est_gagnant_jeu',
              starter: 'def est_gagnant_jeu(n, coups):\n    # Programmation dynamique sur les positions gagnantes/perdantes\n    pass\n',
              solution: 'def est_gagnant_jeu(n, coups):\n    win = [False] * (n + 1)\n    for k in range(1, n + 1):\n        for c in coups:\n            if k >= c and not win[k - c]:\n                win[k] = True\n                break\n    return win[n]\n',
              tests: [
                { code: 'est_gagnant_jeu(0, [1, 2, 3])', expected: false },
                { code: 'est_gagnant_jeu(4, [1, 2, 3])', expected: false },
                { code: 'est_gagnant_jeu(5, [1, 2, 3])', expected: true },
                { code: 'est_gagnant_jeu(7, [1, 3, 4])', expected: false }
              ],
              explain: 'En $O(n \\cdot |coups|)$, cette DP détermine exactement toutes les positions gagnantes et perdantes !'
            }
          ]
        },
        {
          id: 'u19_boss', type: 'lesson', kind: 'boss', icon: 'trophy',
          title: 'Épreuve de l\'Unité 19', xp: 60,
          questions: [
            {
              type: 'code_mini', fullProgram: true,
              prompt: 'Écris `grundy_soustraction(n, coups)` qui calcule la valeur de Sprague-Grundy $g(n)$ du jeu de soustraction (`g(0) = 0`, `g(k) = mex({g(k - c) | c in coups, c <= k})`).',
              hint: 'Pour chaque `k` de `1` à `n`, construis le `set` des `g[k - c]` atteignables et trouve le plus petit entier `m >= 0` absent du `set`.',
              fn: 'grundy_soustraction',
              starter: 'def grundy_soustraction(n, coups):\n    pass\n',
              solution: 'def grundy_soustraction(n, coups):\n    g = [0] * (n + 1)\n    for k in range(1, n + 1):\n        vus = {g[k - c] for c in coups if c <= k}\n        m = 0\n        while m in vus:\n            m += 1\n        g[k] = m\n    return g[n]\n',
              tests: [
                { code: 'grundy_soustraction(0, [1, 2, 3])', expected: 0 },
                { code: 'grundy_soustraction(4, [1, 2, 3])', expected: 0 },
                { code: 'grundy_soustraction(6, [1, 2, 3])', expected: 2 },
                { code: 'grundy_soustraction(5, [1, 3, 4])', expected: 3 }
              ],
              explain: 'Le théorème de Sprague-Grundy ramène TOUT jeu impartial composé de plusieurs sous-jeux à un simple Nim via XOR des nombres de Grundy !'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 20 — GRAPHES EXPERTS : BIPARTISME, KRUSKAL, FLOYD-WARSHALL
    // =========================================================================
    {
      id: 'u20',
      num: 20,
      section: 6,
      sectionTitle: 'Section 6 · Spécialité Major X-ENS · Mines · Centrale',
      title: 'Graphes Experts : Biparti, Kruskal & Floyd',
      subtitle: '2-coloration, arbres couvrants minimaux, cycles orientés 3 couleurs et toutes paires.',
      color: '#1D4ED8',
      colorDark: '#1E40AF',
      chapterId: 'ch10',
      mascotPose: 'magnify',
      nodes: [
        {
          id: 'u20_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Bipartisme, Cycles & Arbres Couvrants', xp: 30,
          questions: [
            {
              type: 'mcq',
              prompt: 'Un graphe non orienté est **biparti** (2-colorable) si et seulement si :',
              options: [
                'Il est acyclique',
                'Il ne contient aucun **cycle de longueur impaire**',
                'Tous ses sommets sont de degré pair',
                'Il est connexe'
              ],
              answer: 1,
              explain: 'Théorème fondamental des graphes : biparti $\\iff$ 2-colorable $\\iff$ sans cycle impair (testé en $O(n + m)$ par BFS/DFS).'
            },
            {
              type: 'mcq',
              prompt: 'Dans l\'algorithme de **Floyd-Warshall** (`for k: for i: for j:`), quel indice **DOIT** être la boucle la plus externe ?',
              options: [
                'L\'indice `i` (départ)',
                'L\'indice `j` (arrivée)',
                'L\'indice `k` (sommet intermédiaire autorisé)',
                'L\'ordre des 3 boucles n\'a aucune importance'
              ],
              answer: 2,
              explain: 'Piège mortel en concours : `k` doit impérativement être en boucle externe car l\'invariant est « $D[i][j]$ est le plus court chemin de $i$ à $j$ n\'utilisant que des sommets intermédiaires dans $\\{0, \\dots, k\\}$ » !'
            }
          ]
        },
        {
          id: 'u20_n2', type: 'lesson', kind: 'build', icon: 'puzzle',
          title: 'Tri des Arêtes de Kruskal & 3 Couleurs', xp: 30,
          questions: [
            {
              type: 'pairs',
              prompt: 'Dans un DFS orienté en 3 couleurs pour détecter un cycle, associe chaque couleur à son état :',
              pairs: [
                ['0 (Blanc)', 'Sommet jamais visité'],
                ['1 (Gris)', 'Sommet en cours d\'exploration (dans la pile DFS)'],
                ['2 (Noir)', 'Sommet entièrement traité (plus dans la pile)'],
                ['Arc vers un sommet Gris (1)', 'PREUVE d\'un cycle orienté !']
              ],
              explain: 'Un arc vers un sommet Noir (2) est juste un arc croisé ou avant (pas un cycle !) : seul un arc vers un sommet **Gris** (ancêtre actif) prouve un cycle.'
            }
          ]
        },
        {
          id: 'u20_chest', type: 'chest', icon: 'chest',
          title: 'Coffre de Kruskal', xp: 40, gems: 40
        },
        {
          id: 'u20_n3', type: 'lesson', kind: 'bugs', icon: 'bug',
          title: 'Bug Classique de Floyd-Warshall', xp: 35,
          questions: [
            {
              type: 'bug_spot',
              prompt: 'Clique sur la ligne dont l\'ordre de boucles rend cet algorithme de Floyd-Warshall **INCORRECT** :',
              lines: [
                'def floyd_bug(D):',
                '    n = len(D)',
                '    for i in range(n):',
                '        for j in range(n):',
                '            for k in range(n):',
                '                if D[i][k] + D[k][j] < D[i][j]:',
                '                    D[i][j] = D[i][k] + D[k][j]',
                '    return D'
              ],
              bugLine: 2,
              explain: 'Lignes 3-5 : la boucle `for k in range(n):` doit être la **première** (externe), avant `i` et `j` !'
            }
          ]
        },
        {
          id: 'u20_prog', type: 'lesson', kind: 'code', icon: 'terminal', pureCode: true,
          title: '💻 Programme Complet : Biparti & Kruskal ACPM', xp: 65,
          questions: [
            {
              type: 'code_mini', fullProgram: true,
              prompt: '**Programme complet 1/2** — Écris `est_biparti(G)` qui teste en $O(n + m)$ par 2-coloration BFS/DFS si le graphe non orienté `G` (dict `sommet -> liste voisins`, possiblement **non connexe** !) est biparti.',
              hint: 'Parcours TOUS les sommets `s in G` (pour gérer plusieurs composantes connexes !). Si non coloré, colorie `s` à `0` et propage `1 - couleur[u]` aux voisins ; si conflit, `return False`.',
              fn: 'est_biparti',
              starter: 'from collections import deque\ndef est_biparti(G):\n    # 2-coloration sur toutes les composantes connexes\n    pass\n',
              solution: 'from collections import deque\ndef est_biparti(G):\n    col = {}\n    for s in G:\n        if s not in col:\n            col[s] = 0\n            q = deque([s])\n            while q:\n                u = q.popleft()\n                for v in G[u]:\n                    if v not in col:\n                        col[v] = 1 - col[u]\n                        q.append(v)\n                    elif col[v] == col[u]:\n                        return False\n    return True\n',
              tests: [
                { code: 'est_biparti({0:[1,3], 1:[0,2], 2:[1,3], 3:[0,2]})', expected: true },
                { code: 'est_biparti({0:[1,2], 1:[0,2], 2:[0,1]})', expected: false },
                { code: 'est_biparti({0:[1], 1:[0], 2:[3,4], 3:[2,4], 4:[2,3]})', expected: false },
                { code: 'est_biparti({})', expected: true }
              ],
              explain: 'Le 3e test piège vérifie bien que le programme parcourt **toutes** les composantes connexes (un triangle caché dans la 2e composante !).'
            },
            {
              type: 'code_mini', fullProgram: true,
              prompt: '**Programme complet 2/2** — Écris `kruskal_poids(n, aretes)` où `aretes` est une liste de `(u, v, poids)` sur les sommets `0..n-1`. Renvoie le poids total d\'un Arbre Couvrant de Poids Minimal (ACPM), ou `-1` si le graphe n\'est pas connexe.',
              hint: 'Trie `aretes` par `poids` croissant, utilise Union-Find (`find`), ajoute l\'arête si `find(u) != find(v)`, et vérifie à la fin qu\'on a bien ajouté exactement `n - 1` arêtes !',
              fn: 'kruskal_poids',
              starter: 'def kruskal_poids(n, aretes):\n    # Algorithme complet de Kruskal avec Union-Find\n    pass\n',
              solution: 'def kruskal_poids(n, aretes):\n    if n <= 1:\n        return 0\n    parent = list(range(n))\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]\n            x = parent[x]\n        return x\n    total, pris = 0, 0\n    for u, v, w in sorted(aretes, key=lambda e: e[2]):\n        ru, rv = find(u), find(v)\n        if ru != rv:\n            parent[ru] = rv\n            total += w\n            pris += 1\n            if pris == n - 1:\n                return total\n    return -1\n',
              tests: [
                { code: 'kruskal_poids(4, [(0,1,1), (1,2,2), (2,3,3), (0,3,10), (0,2,4)])', expected: 6 },
                { code: 'kruskal_poids(4, [(0,1,2), (2,3,5)])', expected: -1 },
                { code: 'kruskal_poids(1, [])', expected: 0 }
              ],
              explain: 'Complexité $O(m \\log m)$ : l\'arrêt anticipé dès `pris == n - 1` et la détection de non-connexité font toute la différence aux concours !'
            }
          ]
        },
        {
          id: 'u20_boss', type: 'lesson', kind: 'boss', icon: 'trophy',
          title: 'Épreuve de l\'Unité 20', xp: 65,
          questions: [
            {
              type: 'code_mini', fullProgram: true,
              prompt: 'Écris `floyd_warshall(mat)` prenant une matrice carrée de poids (où `float("inf")` désigne l\'absence d\'arc) et renvoyant la nouvelle matrice des plus courts chemins entre toutes les paires (sans modifier `mat` en place).',
              hint: 'Copie profonde `D = [ligne[:] for ligne in mat]`, puis triple boucle `for k`, `for i`, `for j` !',
              fn: 'floyd_warshall',
              starter: 'def floyd_warshall(mat):\n    pass\n',
              solution: 'def floyd_warshall(mat):\n    n = len(mat)\n    D = [ligne[:] for ligne in mat]\n    for k in range(n):\n        for i in range(n):\n            for j in range(n):\n                if D[i][k] + D[k][j] < D[i][j]:\n                    D[i][j] = D[i][k] + D[k][j]\n    return D\n',
              tests: [
                { code: 'floyd_warshall([[0, 3, 100], [100, 0, 1], [100, 100, 0]])', expected: [[0, 3, 4], [100, 0, 1], [100, 100, 0]] },
                { code: 'floyd_warshall([[0, 5, 2], [5, 0, 1], [2, 1, 0]])', expected: [[0, 3, 2], [3, 0, 1], [2, 1, 0]] }
              ],
              explain: 'Copie profonde `[ligne[:] for ligne in mat]` + boucle `k` externe : un $O(n^3)$ irréprochable !'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 21 — PROGRAMMATION DYNAMIQUE EXPERT : LEVENSHTEIN & RECONSTRUCTION
    // =========================================================================
    {
      id: 'u21',
      num: 21,
      section: 6,
      sectionTitle: 'Section 6 · Spécialité Major X-ENS · Mines · Centrale',
      title: 'DP Expert : Levenshtein, Découpe & Chemins',
      subtitle: 'Distance d\'édition complète, découpe de barre, chemins minimaux et reconstruction.',
      color: '#0891B2',
      colorDark: '#0E7490',
      chapterId: 'ch8',
      mascotPose: 'code',
      nodes: [
        {
          id: 'u21_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Modéliser un État DP Complexe', xp: 30,
          questions: [
            {
              type: 'mcq',
              prompt: 'Dans la distance de Levenshtein `dp[i][j]` entre les préfixes `u[:i]` et `v[:j]`, que vaut la première ligne `dp[0][j]` ?',
              options: ['`0`', '`j` (il faut `j` insertions pour passer de `""` à `v[:j]`)', '`i`', '`float("inf")`'],
              answer: 1,
              explain: 'Passer de la chaîne vide à un mot de longueur `j` coûte exactement `j` insertions (et inversement `dp[i][0] = i` suppressions).'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque problème DP avancé à la dimension de sa table :',
              pairs: [
                ['Découpe de barre (longueur L)', '1D : dp[0..L] en O(L²)'],
                ['Distance de Levenshtein (u, v)', '2D : dp[0..n][0..m] en O(n·m)'],
                ['Parenthésage optimal de n matrices', '2D intervalles : dp[i][j] en O(n³)'],
                ['Voyageur de commerce exact (Held-Karp)', 'Bitmask : dp[masque][u] en O(n² · 2^n)']
              ],
              explain: 'Savoir choisir immédiatement le bon espace d\'états (1D, 2D préfixes, 2D intervalles ou bitmask) débloque tous les problèmes DP des oraux X-ENS !'
            }
          ]
        },
        {
          id: 'u21_n2', type: 'lesson', kind: 'build', icon: 'puzzle',
          title: 'Transition de Levenshtein', xp: 30,
          questions: [
            {
              type: 'tokens',
              prompt: 'Assemble la transition de Levenshtein lorsque `u[i-1] != v[j-1]` :',
              answer: ['dp[i][j] = 1 +', 'min(', 'dp[i-1][j],', 'dp[i][j-1],', 'dp[i-1][j-1])'],
              distractors: ['max(', 'dp[i][j] = 0', 'dp[i+1][j]'],
              explain: 'Les 3 termes correspondent exactement à : suppression (`i-1, j`), insertion (`i, j-1`) et substitution (`i-1, j-1`) !'
            }
          ]
        },
        {
          id: 'u21_chest', type: 'chest', icon: 'chest',
          title: 'Coffre de Bellman', xp: 40, gems: 40
        },
        {
          id: 'u21_n3', type: 'lesson', kind: 'bugs', icon: 'bug',
          title: 'Piège d\'Initialisation de Levenshtein', xp: 35,
          questions: [
            {
              type: 'bug_spot',
              prompt: 'Clique sur la ligne qui laisse `dp[0][j] = 0` et `dp[i][0] = 0`, faussant toute la distance de Levenshtein :',
              lines: [
                'def lev_bug(u, v):',
                '    n, m = len(u), len(v)',
                '    dp = [[0] * (m + 1) for _ in range(n + 1)]',
                '    for i in range(1, n + 1):',
                '        for j in range(1, m + 1):',
                '            cout = 0 if u[i-1] == v[j-1] else 1',
                '            dp[i][j] = min(dp[i-1][j]+1, dp[i][j-1]+1, dp[i-1][j-1]+cout)',
                '    return dp[n][m]'
              ],
              bugLine: 2,
              explain: 'Ligne 3 : il faut impérativement initialiser les bords `dp[i][0] = i` et `dp[0][j] = j` avant les boucles !'
            }
          ]
        },
        {
          id: 'u21_prog', type: 'lesson', kind: 'code', icon: 'terminal', pureCode: true,
          title: '💻 Programme Complet : Levenshtein & Découpe de Barre', xp: 65,
          questions: [
            {
              type: 'code_mini', fullProgram: true,
              prompt: '**Programme complet 1/2** — Écris `levenshtein(u, v)` qui calcule la distance d\'édition complète entre deux chaînes `u` et `v` en $O(|u|\\cdot|v|)$. Ex : `("chien", "niche")` $\\to$ `4`, `("chat", "chats")` $\\to$ `1`.',
              hint: 'Initialise `dp[i][0] = i` et `dp[0][j] = j`, puis pour `i >= 1, j >= 1` : si `u[i-1] == v[j-1]` -> `dp[i-1][j-1]`, sinon `1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])`.',
              fn: 'levenshtein',
              starter: 'def levenshtein(u, v):\n    # Distance d\'édition complète en O(|u|*|v|)\n    pass\n',
              solution: 'def levenshtein(u, v):\n    n, m = len(u), len(v)\n    dp = [[0] * (m + 1) for _ in range(n + 1)]\n    for i in range(n + 1):\n        dp[i][0] = i\n    for j in range(m + 1):\n        dp[0][j] = j\n    for i in range(1, n + 1):\n        for j in range(1, m + 1):\n            if u[i - 1] == v[j - 1]:\n                dp[i][j] = dp[i - 1][j - 1]\n            else:\n                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])\n    return dp[n][m]\n',
              tests: [
                { code: 'levenshtein("chat", "chats")', expected: 1 },
                { code: 'levenshtein("kitten", "sitting")', expected: 3 },
                { code: 'levenshtein("chien", "niche")', expected: 4 },
                { code: 'levenshtein("", "abc")', expected: 3 }
              ],
              explain: 'L\'algorithme de référence en bio-informatique (alignement ADN) et correction orthographique !'
            },
            {
              type: 'code_mini', fullProgram: true,
              prompt: '**Programme complet 2/2** — Problème de la découpe de barre (*Rod Cutting*) : `prix[k]` (pour `k = 1..len(prix)`) donne le prix d\'un morceau de longueur `k` (indexé à 0 : `prix[0]` = longueur 1). Écris `decoupe_barre(prix, L)` renvoyant le revenu maximal pour une barre de longueur `L`.',
              hint: '`dp = [0] * (L + 1)`. Pour chaque longueur `l` de `1` à `L`, teste toute première coupe `k` de `1` à `min(l, len(prix))` : `dp[l] = max(dp[l], prix[k - 1] + dp[l - k])`.',
              fn: 'decoupe_barre',
              starter: 'def decoupe_barre(prix, L):\n    # prix[k-1] = prix d\'un morceau de longueur k\n    pass\n',
              solution: 'def decoupe_barre(prix, L):\n    dp = [0] * (L + 1)\n    m = len(prix)\n    for l in range(1, L + 1):\n        best = 0\n        for k in range(1, min(l, m) + 1):\n            val = prix[k - 1] + dp[l - k]\n            if val > best:\n                best = val\n        dp[l] = best\n    return dp[L]\n',
              tests: [
                { code: 'decoupe_barre([1, 5, 8, 9, 10, 17, 17, 20], 4)', expected: 10 },
                { code: 'decoupe_barre([1, 5, 8, 9, 10, 17, 17, 20], 8)', expected: 22 },
                { code: 'decoupe_barre([2, 5, 7], 0)', expected: 0 }
              ],
              explain: 'Pour `L = 4`, couper en `2 + 2` rapporte `5 + 5 = 10` (mieux que la barre entière `9` !).'
            }
          ]
        },
        {
          id: 'u21_boss', type: 'lesson', kind: 'boss', icon: 'trophy',
          title: 'Épreuve de l\'Unité 21', xp: 65,
          questions: [
            {
              type: 'code_mini', fullProgram: true,
              prompt: 'Écris `chemin_min_grille(G)` qui calcule le coût minimal d\'un chemin de `(0, 0)` à `(n-1, m-1)` dans une grille d\'entiers positifs `G` en se déplaçant uniquement vers la **droite** ou le **bas**.',
              hint: 'Initialise `dp[0][0] = G[0][0]`, la première ligne `dp[0][j] = dp[0][j-1] + G[0][j]`, la première colonne, puis `dp[i][j] = G[i][j] + min(dp[i-1][j], dp[i][j-1])`.',
              fn: 'chemin_min_grille',
              starter: 'def chemin_min_grille(G):\n    pass\n',
              solution: 'def chemin_min_grille(G):\n    n, m = len(G), len(G[0])\n    dp = [[0] * m for _ in range(n)]\n    dp[0][0] = G[0][0]\n    for j in range(1, m):\n        dp[0][j] = dp[0][j - 1] + G[0][j]\n    for i in range(1, n):\n        dp[i][0] = dp[i - 1][0] + G[i][0]\n    for i in range(1, n):\n        for j in range(1, m):\n            dp[i][j] = G[i][j] + min(dp[i - 1][j], dp[i][j - 1])\n    return dp[n - 1][m - 1]\n',
              tests: [
                { code: 'chemin_min_grille([[1, 3, 1], [1, 5, 1], [4, 2, 1]])', expected: 7 },
                { code: 'chemin_min_grille([[5]])', expected: 5 }
              ],
              explain: 'DP 2D classique en $O(n \\cdot m)$ — chemin `1 → 3 → 1 → 1 → 1` de somme 7 !'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 22 — AUTOMATES FINIS (AFD), EXPRESSIONS NPI & CODAGES
    // =========================================================================
    {
      id: 'u22',
      num: 22,
      section: 6,
      sectionTitle: 'Section 6 · Spécialité Major X-ENS · Mines · Centrale',
      title: 'Automates Finis, NPI & Codages',
      subtitle: 'Automates déterministes (MP/MPI), évaluation postfixée par pile et binaire/Gray.',
      color: '#1CB0F6',
      colorDark: '#1899D6',
      chapterId: 'ch9',
      mascotPose: 'wave',
      nodes: [
        {
          id: 'u22_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Automates Déterministes & Notation Polonaise', xp: 30,
          questions: [
            {
              type: 'mcq',
              prompt: 'Quelle est la complexité de reconnaissance d\'un mot de longueur $n$ par un Automate Fini Déterministe (AFD) stocké avec une table de transitions $O(1)$ ?',
              options: ['$O(1)$', '$O(n)$ (1 transition par lettre du mot !)', '$O(n \\log n)$', '$O(2^n)$'],
              answer: 1,
              explain: 'Un AFD lit chaque lettre exactement une fois et effectue une transition unique en $O(1)$ → temps strictement linéaire $O(n)$ et mémoire $O(1)$ !'
            },
            {
              type: 'mcq',
              prompt: 'Que vaut l\'expression en Notation Polonaise Inverse (postfixée) : `["3", "4", "+", "2", "*"]` ?',
              options: ['11', '14', '24', '9'],
              answer: 1,
              explain: 'Empile `3`, empile `4`, `+` donne `7` ; empile `2`, `*` donne `7 * 2 = 14` — zéro parenthèse nécessaire !'
            }
          ]
        },
        {
          id: 'u22_n2', type: 'lesson', kind: 'build', icon: 'puzzle',
          title: 'Ordre des Opérandes en NPI', xp: 30,
          questions: [
            {
              type: 'tokens',
              prompt: 'Pour l\'opérateur non commutatif `-` en NPI, dans quel ordre dépile-t-on les deux opérandes `a` et `b` pour calculer `a - b` ?',
              answer: ['b = pile.pop()', ';', 'a = pile.pop()', ';', 'pile.append(a - b)'],
              distractors: ['pile.append(b - a)', 'a = pile.pop(0)'],
              explain: '⚠️ Piège classique ! Le sommet de pile est l\'opérande de **droite** (`b`), et l\'élément dessous celui de **gauche** (`a`) !'
            }
          ]
        },
        {
          id: 'u22_chest', type: 'chest', icon: 'chest',
          title: 'Coffre des Automates', xp: 40, gems: 40
        },
        {
          id: 'u22_n3', type: 'lesson', kind: 'bugs', icon: 'bug',
          title: 'Piège de Soustraction en Pile NPI', xp: 35,
          questions: [
            {
              type: 'bug_spot',
              prompt: 'Clique sur la ligne qui inverse `a` et `b` et renvoie `-7` au lieu de `7` pour `["10", "3", "-"]` :',
              lines: [
                'def eval_sub_bug(pile):',
                '    a = pile.pop()',
                '    b = pile.pop()',
                '    pile.append(a - b)'
              ],
              bugLine: 3,
              explain: 'Sur `["10", "3", "-"]`, le premier `pop()` vaut `3` et le second `10` : `a - b` calcule `3 - 10 = -7` au lieu de `10 - 3 = 7` !'
            }
          ]
        },
        {
          id: 'u22_prog', type: 'lesson', kind: 'code', icon: 'terminal', pureCode: true,
          title: '💻 Programme Complet : AFD & Calculatrice NPI', xp: 65,
          questions: [
            {
              type: 'code_mini', fullProgram: true,
              prompt: '**Programme complet 1/2** — Écris `reconnait_afd(trans, init, finaux, mot)` qui simule un Automate Fini Déterministe où `trans` est un dict `(etat, lettre) -> etat_suivant`, `init` l\'état initial et `finaux` un ensemble d\'états acceptants. Renvoie `True` ssi `mot` est accepté.',
              hint: 'Pars de `etat = init`. Pour chaque `c in mot`, si `(etat, c)` n\'est pas dans `trans` renvoie `False`, sinon `etat = trans[(etat, c)]`. À la fin renvoie `etat in finaux`.',
              fn: 'reconnait_afd',
              starter: 'def reconnait_afd(trans, init, finaux, mot):\n    # Simulateur complet d\'Automate Fini Déterministe\n    pass\n',
              solution: 'def reconnait_afd(trans, init, finaux, mot):\n    etat = init\n    for c in mot:\n        if (etat, c) not in trans:\n            return False\n        etat = trans[(etat, c)]\n    return etat in finaux\n',
              tests: [
                { code: 'reconnait_afd({(0,"a"):1, (0,"b"):0, (1,"a"):0, (1,"b"):1}, 0, {0}, "aabba")', expected: false },
                { code: 'reconnait_afd({(0,"a"):1, (0,"b"):0, (1,"a"):0, (1,"b"):1}, 0, {0}, "aabb")', expected: true },
                { code: 'reconnait_afd({(0,"a"):1}, 0, {1}, "ab")', expected: false }
              ],
              explain: 'L\'automate des tests 1 & 2 reconnaît exactement les mots sur `{a, b}` contenant un nombre **pair** de `a` !'
            },
            {
              type: 'code_mini', fullProgram: true,
              prompt: '**Programme complet 2/2** — Écris `eval_npi(tokens)` évaluant une expression en Notation Polonaise Inverse (liste de chaînes contenant des entiers et les opérateurs `+`, `-`, `*`, `//`). Ex : `["10", "3", "-", "2", "*"]` $\\to$ `14`.',
              hint: 'Utilise une pile `p = []`. Pour un opérateur, dépile `b = p.pop()` PUIS `a = p.pop()`, et empile le résultat !',
              fn: 'eval_npi',
              starter: 'def eval_npi(tokens):\n    # Évaluateur complet de Notation Polonaise Inverse\n    pass\n',
              solution: 'def eval_npi(tokens):\n    p = []\n    for tok in tokens:\n        if tok in ("+", "-", "*", "//"):\n            b = p.pop()\n            a = p.pop()\n            if tok == "+": p.append(a + b)\n            elif tok == "-": p.append(a - b)\n            elif tok == "*": p.append(a * b)\n            else: p.append(a // b)\n        else:\n            p.append(int(tok))\n    return p[0]\n',
              tests: [
                { code: 'eval_npi(["10", "3", "-", "2", "*"])', expected: 14 },
                { code: 'eval_npi(["2", "1", "+", "3", "*"])', expected: 9 },
                { code: 'eval_npi(["20", "4", "//", "3", "+"])', expected: 8 }
              ],
              explain: 'C\'est ainsi que fonctionnent les machines virtuelles à pile (JVM, bytecode Python CPython !) en $O(n)$.'
            }
          ]
        },
        {
          id: 'u22_boss', type: 'lesson', kind: 'boss', icon: 'trophy',
          title: 'Épreuve de l\'Unité 22', xp: 65,
          questions: [
            {
              type: 'code_mini', fullProgram: true,
              prompt: 'Écris `code_gray(n)` qui renvoie la liste des $2^n$ entiers du **code de Gray** sur `n` bits (deux entiers consécutifs ne diffèrent que d\'un seul bit !). Astuce magique : le $k$-ième code de Gray vaut `k ^ (k >> 1)` !',
              hint: 'Pour `k` dans `range(1 << n)` (soit `2**n`), le $k$-ième entier de Gray est `k ^ (k >> 1)`.',
              fn: 'code_gray',
              starter: 'def code_gray(n):\n    pass\n',
              solution: 'def code_gray(n):\n    return [k ^ (k >> 1) for k in range(1 << n)]\n',
              tests: [
                { code: 'code_gray(1)', expected: [0, 1] },
                { code: 'code_gray(2)', expected: [0, 1, 3, 2] },
                { code: 'code_gray(3)', expected: [0, 1, 3, 2, 6, 7, 5, 4] }
              ],
              explain: 'Formule de Gray en 1 ligne (et équivalente à la construction récursive miroir) : `[00, 01, 11, 10]` pour $n = 2$ !'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 23 — IMAGES, CONVOLUTION & PHYSIQUE NUMÉRIQUE (RK4 / NEWTON)
    // =========================================================================
    {
      id: 'u23',
      num: 23,
      section: 6,
      sectionTitle: 'Section 6 · Spécialité Major X-ENS · Mines · Centrale',
      title: 'Images, Convolution & Physique Numérique',
      subtitle: 'Filtres 2D sur matrices pixels, convolution 1D, Newton-Raphson et intégrateur RK4.',
      color: '#3B82F6',
      colorDark: '#2563EB',
      chapterId: 'ch11',
      mascotPose: 'think',
      nodes: [
        {
          id: 'u23_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Traitement d\'Images & Précision RK4', xp: 30,
          questions: [
            {
              type: 'mcq',
              prompt: 'Pour appliquer un filtre de flou $3 \\times 3$ sur une image $H \\times W$ sans contaminer les pixels encore non traités, que faut-il impérativement faire ?',
              options: [
                'Modifier l\'image en place',
                'Écrire les nouveaux pixels dans une **nouvelle matrice** allouée séparément',
                'Trier les pixels',
                'Inverser les lignes'
              ],
              answer: 1,
              explain: 'Si on modifie l\'image en place, le calcul du pixel `(i, j)` lirait les valeurs déjà floutées de `(i-1, j)` et `(i, j-1)` — un piège récurrent en TP d\'oral !'
            },
            {
              type: 'mcq',
              prompt: 'Pour une EDO $y\' = F(t, y)$ intégrée sur $[0, 1]$ avec $n = 100$ pas ($h = 10^{-2}$), quel est l\'ordre de grandeur de l\'erreur globale de **RK4** vs **Euler explicite** ?',
              options: [
                'Euler $\\sim 10^{-2}$ · RK4 $\\sim 10^{-8}$',
                'Euler $\\sim 10^{-4}$ · RK4 $\\sim 10^{-4}$',
                'Euler $\\sim 10^{-8}$ · RK4 $\\sim 10^{-2}$',
                'Les deux sont exacts'
              ],
              answer: 0,
              explain: 'Euler est d\'ordre 1 ($O(h) \\approx 10^{-2}$) alors que Runge-Kutta 4 est d\'ordre 4 ($O(h^4) \\approx 10^{-8}$) — 1 million de fois plus précis !'
            }
          ]
        },
        {
          id: 'u23_n2', type: 'lesson', kind: 'build', icon: 'puzzle',
          title: 'Pondération des 4 Pentes RK4', xp: 30,
          questions: [
            {
              type: 'tokens',
              prompt: 'Assemble la mise à jour finale de `y` dans Runge-Kutta d\'ordre 4 à partir des 4 pentes `k1, k2, k3, k4` :',
              answer: ['y +=', '(h / 6) *', '(k1 + 2*k2 +', '2*k3 + k4)'],
              distractors: ['(h / 4) *', '(k1 + k2 + k3 + k4)', 'h * k4'],
              explain: 'Les poids `(1, 2, 2, 1) / 6` correspondent exactement à la quadrature de **Simpson** (ordre 4) sur $[t, t + h]$ !'
            }
          ]
        },
        {
          id: 'u23_chest', type: 'chest', icon: 'chest',
          title: 'Coffre de Runge-Kutta', xp: 40, gems: 40
        },
        {
          id: 'u23_prog', type: 'lesson', kind: 'code', icon: 'terminal', pureCode: true,
          title: '💻 Programme Complet : Convolution 1D & RK4', xp: 65,
          questions: [
            {
              type: 'code_mini', fullProgram: true,
              prompt: '**Programme complet 1/2** — Écris `convolution_1d(signal, noyau)` qui calcule la convolution discrète valide (de longueur `len(signal) - len(noyau) + 1`) : `res[i] = sum(signal[i + k] * noyau[k] for k in range(len(noyau)))`.',
              hint: 'Boucle `i` dans `range(len(signal) - len(noyau) + 1)` et somme `signal[i + k] * noyau[k]`.',
              fn: 'convolution_1d',
              starter: 'def convolution_1d(signal, noyau):\n    pass\n',
              solution: 'def convolution_1d(signal, noyau):\n    n, m = len(signal), len(noyau)\n    return [sum(signal[i + k] * noyau[k] for k in range(m)) for i in range(n - m + 1)]\n',
              tests: [
                { code: 'convolution_1d([1, 2, 3, 4, 5], [1, 0, -1])', expected: [-2, -2, -2] },
                { code: 'convolution_1d([10, 20, 30, 40], [0.5, 0.5])', expected: [15.0, 25.0, 35.0] }
              ],
              explain: 'Un noyau `[1, 0, -1]` détecte les variations (dérivée discrète / contours) tandis que `[0.5, 0.5]` lisse le signal !'
            },
            {
              type: 'code_mini', fullProgram: true,
              prompt: '**Programme complet 2/2** — Écris l\'intégrateur complet `rk4(F, t0, y0, t1, n)` qui approche $y(t_1)$ pour l\'EDO $y\' = F(t, y)$, $y(t_0) = y_0$ en `n` pas par Runge-Kutta d\'ordre 4, arrondi à 6 décimales (`round(y, 6)`).',
              hint: '`h = (t1 - t0) / n`, puis à chaque pas : `k1 = F(t, y)`, `k2 = F(t + h/2, y + h*k1/2)`, `k3 = F(t + h/2, y + h*k2/2)`, `k4 = F(t + h, y + h*k3)`, `y += (h/6)*(k1 + 2*k2 + 2*k3 + k4)`, `t += h`.',
              fn: 'rk4',
              starter: 'def rk4(F, t0, y0, t1, n):\n    # Méthode de Runge-Kutta d\'ordre 4\n    pass\n',
              solution: 'def rk4(F, t0, y0, t1, n):\n    h = (t1 - t0) / n\n    t, y = t0, y0\n    for _ in range(n):\n        k1 = F(t, y)\n        k2 = F(t + h / 2, y + h * k1 / 2)\n        k3 = F(t + h / 2, y + h * k2 / 2)\n        k4 = F(t + h, y + h * k3)\n        y += (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4)\n        t += h\n    return round(y, 6)\n',
              tests: [
                { code: 'rk4(lambda t, y: y, 0, 1, 1, 20)', expected: 2.718282 },
                { code: 'rk4(lambda t, y: 2 * t, 0, 0, 3, 10)', expected: 9.0 }
              ],
              explain: 'Avec seulement 20 pas sur $y\' = y$, RK4 retrouve $e = 2.718282$ exact à 6 décimales près !'
            }
          ]
        },
        {
          id: 'u23_boss', type: 'lesson', kind: 'boss', icon: 'trophy',
          title: 'Épreuve de l\'Unité 23', xp: 65,
          questions: [
            {
              type: 'code_mini', fullProgram: true,
              prompt: 'Écris `newton_racine(f, df, x0, eps)` qui résout $f(x) = 0$ par la méthode de Newton-Raphson jusqu\'à `abs(f(x)) < eps` (max 100 itérations) et renvoie `round(x, 6)`.',
              hint: 'Boucle `for _ in range(100):` — si `abs(f(x)) < eps: break`, puis `x = x - f(x) / df(x)`.',
              fn: 'newton_racine',
              starter: 'def newton_racine(f, df, x0, eps):\n    pass\n',
              solution: 'def newton_racine(f, df, x0, eps):\n    x = float(x0)\n    for _ in range(100):\n        fx = f(x)\n        if abs(fx) < eps:\n            break\n        x = x - fx / df(x)\n    return round(x, 6)\n',
              tests: [
                { code: 'newton_racine(lambda x: x*x - 2, lambda x: 2*x, 1.5, 1e-9)', expected: 1.414214 },
                { code: 'newton_racine(lambda x: x**3 - 27, lambda x: 3*x*x, 5.0, 1e-9)', expected: 3.0 }
              ],
              explain: 'Convergence quadratique : en 5 itérations seulement, $\\sqrt{2}$ est exact à 15 décimales !'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 24 — MARATHON FINAL MAJOR X-ENS : 100 % PROGRAMMES COMPLETS !
    // =========================================================================
    {
      id: 'u24',
      num: 24,
      section: 6,
      sectionTitle: 'Section 6 · Spécialité Major X-ENS · Mines · Centrale',
      title: '👑 Marathon Final Major X-ENS (100 % Code)',
      subtitle: '6 ateliers 100% Programmes Complets : Dijkstra, Kahn, N-Reines, Gauss, DFS 3 couleurs & Épreuve Ultime.',
      color: '#1899D6',
      colorDark: '#0369A1',
      chapterId: 'ch12',
      mascotPose: 'trophy',
      nodes: [
        {
          id: 'u24_p1', type: 'lesson', kind: 'code', icon: 'terminal', pureCode: true,
          title: '💻 Prog 1 : Dijkstra Complet (Tas Binaire)', xp: 70,
          questions: [
            {
              type: 'code_mini', fullProgram: true,
              prompt: '**Atelier X-ENS 100% Code** — Écris le programme complet `dijkstra_dist(G, dep, arr)` utilisant `heapq` qui renvoie la distance minimale de `dep` à `arr` dans un graphe pondéré à poids $\\ge 0$ (`G[u] = [(v, w), ...]`), ou `-1` si inatteignable.',
              hint: '`dist = {dep: 0}`, `tas = [(0, dep)]`. À chaque `heappop`, ignore si `d > dist.get(u, float("inf"))`, retourne `d` dès que `u == arr`, et relâche chaque voisin `(v, w)`.',
              fn: 'dijkstra_dist',
              starter: 'import heapq\n\ndef dijkstra_dist(G, dep, arr):\n    # Écris l\'algorithme complet de Dijkstra avec heapq\n    pass\n',
              solution: 'import heapq\n\ndef dijkstra_dist(G, dep, arr):\n    dist = {dep: 0}\n    tas = [(0, dep)]\n    while tas:\n        d, u = heapq.heappop(tas)\n        if d > dist.get(u, float("inf")):\n            continue\n        if u == arr:\n            return d\n        for v, w in G.get(u, []):\n            nd = d + w\n            if nd < dist.get(v, float("inf")):\n                dist[v] = nd\n                heapq.heappush(tas, (nd, v))\n    return -1\n',
              tests: [
                { code: 'dijkstra_dist({0:[(1,4),(2,1)], 2:[(1,2),(3,5)], 1:[(3,1)], 3:[]}, 0, 3)', expected: 4 },
                { code: 'dijkstra_dist({0:[(1,5)], 1:[], 2:[]}, 0, 2)', expected: -1 },
                { code: 'dijkstra_dist({0:[(1,2)], 1:[]}, 0, 0)', expected: 0 }
              ],
              explain: 'L\'algorithme de Dijkstra complet en $O((n + m) \\log n)$ — indispensable pour tout concours CPGE !'
            }
          ]
        },
        {
          id: 'u24_p2', type: 'lesson', kind: 'code', icon: 'terminal', pureCode: true,
          title: '💻 Prog 2 : Tri Topologique de Kahn (DAG)', xp: 70,
          questions: [
            {
              type: 'code_mini', fullProgram: true,
              prompt: '**Atelier Mines-Ponts 100% Code** — Écris le programme complet `tri_topo_kahn(n, arcs)` sur les sommets `0..n-1` (`arcs = [(u, v), ...]`) qui renvoie l\'ordre topologique **lexicographiquement minimal** (grâce à un tas min `heapq` des sommets de degré entrant 0), ou `[]` si le graphe contient un cycle !',
              hint: 'Construis `adj` et `deg_in = [0]*n`, empile les sommets de `deg_in == 0` dans un tas min `heapq`, extrais le plus petit, décrémente `deg_in[v]`, et vérifie `len(ordre) == n` à la fin !',
              fn: 'tri_topo_kahn',
              starter: 'import heapq\n\ndef tri_topo_kahn(n, arcs):\n    # Algorithme complet de Kahn avec heapq\n    pass\n',
              solution: 'import heapq\n\ndef tri_topo_kahn(n, arcs):\n    adj = [[] for _ in range(n)]\n    deg = [0] * n\n    for u, v in arcs:\n        adj[u].append(v)\n        deg[v] += 1\n    tas = [i for i in range(n) if deg[i] == 0]\n    heapq.heapify(tas)\n    ordre = []\n    while tas:\n        u = heapq.heappop(tas)\n        ordre.append(u)\n        for v in adj[u]:\n            deg[v] -= 1\n            if deg[v] == 0:\n                heapq.heappush(tas, v)\n    return ordre if len(ordre) == n else []\n',
              tests: [
                { code: 'tri_topo_kahn(4, [(0, 1), (0, 2), (1, 3), (2, 3)])', expected: [0, 1, 2, 3] },
                { code: 'tri_topo_kahn(3, [(0, 1), (1, 2), (2, 0)])', expected: [] },
                { code: 'tri_topo_kahn(4, [(2, 0), (3, 1), (0, 1)])', expected: [2, 0, 3, 1] }
              ],
              explain: 'L\'algorithme de Kahn avec tas min résout simultanément le tri topologique déterministe ET la détection de cycles en $O((n+m)\\log n)$ !'
            }
          ]
        },
        {
          id: 'u24_p3', type: 'lesson', kind: 'code', icon: 'terminal', pureCode: true,
          title: '💻 Prog 3 : Backtracking des N-Reines', xp: 75,
          questions: [
            {
              type: 'code_mini', fullProgram: true,
              prompt: '**Atelier Centrale 100% Code** — Écris le programme complet `nb_n_reines(n)` qui compte par backtracking optimisé le nombre de façons de placer `n` reines sur un échiquier $n \\times n$ sans qu\'aucune ne puisse en attaquer une autre. Ex : `n = 4` $\\to$ `2`, `n = 8` $\\to$ `92`.',
              hint: 'Utilise 3 ensembles `cols`, `diag1` (`r - c`), `diag2` (`r + c`) pour tester chaque case `(r, c)` en **$O(1)$** lors de la récursion ligne par ligne !',
              fn: 'nb_n_reines',
              starter: 'def nb_n_reines(n):\n    # Backtracking optimisé avec sets cols, diag1, diag2\n    pass\n',
              solution: 'def nb_n_reines(n):\n    cols, d1, d2 = set(), set(), set()\n    def aux(r):\n        if r == n:\n            return 1\n        tot = 0\n        for c in range(n):\n            if c not in cols and (r - c) not in d1 and (r + c) not in d2:\n                cols.add(c); d1.add(r - c); d2.add(r + c)\n                tot += aux(r + 1)\n                cols.remove(c); d1.remove(r - c); d2.remove(r + c)\n        return tot\n    return aux(0)\n',
              tests: [
                { code: 'nb_n_reines(1)', expected: 1 },
                { code: 'nb_n_reines(4)', expected: 2 },
                { code: 'nb_n_reines(5)', expected: 10 },
                { code: 'nb_n_reines(8)', expected: 92 }
              ],
              explain: 'Stocker `r - c` et `r + c` dans deux `set` rend chaque vérification $O(1)$ : `nb_n_reines(8) == 92` s\'exécute en un éclair !'
            }
          ]
        },
        {
          id: 'u24_chest', type: 'chest', icon: 'chest',
          title: 'Coffre Royal X-ENS', xp: 60, gems: 80
        },
        {
          id: 'u24_p4', type: 'lesson', kind: 'code', icon: 'terminal', pureCode: true,
          title: '💻 Prog 4 : Pivot de Gauss Complet (Ax = b)', xp: 80,
          questions: [
            {
              type: 'code_mini', fullProgram: true,
              prompt: '**Atelier Calcul Numérique 100% Code** — Écris le programme complet `resoudre_gauss(A, b)` qui résout le système linéaire inversible $A x = b$ par **Pivot de Gauss avec pivot partiel** (sans muter `A` ni `b`) et renvoie `[round(v, 4) for v in x]`.',
              hint: 'Copie `M = [ligne[:] for ligne in A]` et `y = b[:]`. À chaque colonne `k`, cherche `p` maximisant `abs(M[p][k])`, échange `M[k], M[p]` et `y[k], y[p]`, élimine sous `k`, puis fais la remontée triangulaire.',
              fn: 'resoudre_gauss',
              starter: 'def resoudre_gauss(A, b):\n    # Pivot de Gauss complet avec recherche de pivot partiel + remontée\n    pass\n',
              solution: 'def resoudre_gauss(A, b):\n    n = len(b)\n    M = [[float(x) for x in ligne] for ligne in A]\n    y = [float(v) for v in b]\n    for k in range(n):\n        piv = k\n        for i in range(k + 1, n):\n            if abs(M[i][k]) > abs(M[piv][k]):\n                piv = i\n        M[k], M[piv] = M[piv], M[k]\n        y[k], y[piv] = y[piv], y[k]\n        for i in range(k + 1, n):\n            fact = M[i][k] / M[k][k]\n            for j in range(k, n):\n                M[i][j] -= fact * M[k][j]\n            y[i] -= fact * y[k]\n    x = [0.0] * n\n    for i in range(n - 1, -1, -1):\n        s = y[i]\n        for j in range(i + 1, n):\n            s -= M[i][j] * x[j]\n        x[i] = s / M[i][i]\n    return [round(v, 4) for v in x]\n',
              tests: [
                { code: 'resoudre_gauss([[2, 1], [5, 7]], [11, 13])', expected: [7.1111, -3.2222] },
                { code: 'resoudre_gauss([[0, 1, 1], [1, 1, 1], [2, 1, -1]], [3, 6, 1])', expected: [3.0, -1.0, 4.0] }
              ],
              explain: 'Le 2e test démarre avec `A[0][0] == 0` : impossible sans pivot partiel ! Un incontournable des écrits de physique & info.'
            }
          ]
        },
        {
          id: 'u24_p5', type: 'lesson', kind: 'code', icon: 'terminal', pureCode: true,
          title: '💻 Prog 5 : Cycle Orienté (DFS 3 Couleurs)', xp: 80,
          questions: [
            {
              type: 'code_mini', fullProgram: true,
              prompt: '**Atelier Graphes 100% Code** — Écris le programme complet `a_cycle_oriente(G)` qui utilise un **DFS en 3 couleurs** (`0=blanc`, `1=gris`, `2=noir`) pour renvoyer `True` ssi le graphe orienté `G` (dict `sommet -> liste voisins`) possède au moins un circuit orienté.',
              hint: 'Pour chaque sommet `u in G` encore blanc (`0`), lance `dfs(u)` qui le marque gris (`1`), explore ses voisins (si un voisin est gris → cycle `True` !), puis le marque noir (`2`).',
              fn: 'a_cycle_oriente',
              starter: 'def a_cycle_oriente(G):\n    # DFS complet en 3 couleurs (0: blanc, 1: gris, 2: noir)\n    pass\n',
              solution: 'def a_cycle_oriente(G):\n    col = {u: 0 for u in G}\n    def dfs(u):\n        col[u] = 1\n        for v in G.get(u, []):\n            c = col.get(v, 0)\n            if c == 1:\n                return True\n            if c == 0 and dfs(v):\n                return True\n        col[u] = 2\n        return False\n    for u in G:\n        if col[u] == 0 and dfs(u):\n            return True\n    return False\n',
              tests: [
                { code: 'a_cycle_oriente({0:[1,2], 1:[3], 2:[3], 3:[]})', expected: false },
                { code: 'a_cycle_oriente({0:[1], 1:[2], 2:[0]})', expected: true },
                { code: 'a_cycle_oriente({0:[1], 1:[], 2:[3], 3:[2]})', expected: true }
              ],
              explain: 'Le test 1 est un losange acyclique (`0→1→3` et `0→2→3`) : sans la distinction gris/noir, un DFS naïf crierait faux-positif au cycle !'
            }
          ]
        },
        {
          id: 'u24_boss', type: 'lesson', kind: 'boss', icon: 'trophy', pureCode: true,
          title: '👑 ÉPREUVE ULTIME MAJOR X-ENS', xp: 120,
          questions: [
            {
              type: 'code_mini', fullProgram: true,
              prompt: '**Défi Ultime 1/2 (3-Sum en $O(n^2)$)** — Écris `trois_somme_zero(L)` qui renvoie la liste triée de tous les triplets uniques triés `[a, b, c]` extraits d\'indices distincts de `L` tels que `a + b + c == 0` (en $O(n^2)$ par tri + deux pointeurs). Ex : `[-1, 0, 1, 2, -1, -4]` $\\to$ `[[-1, -1, 2], [-1, 0, 1]]`.',
              hint: 'Trie `A = sorted(L)`. Fixe `i`, saute les doublons `A[i] == A[i-1]`, puis utilise deux pointeurs `g = i + 1`, `d = n - 1` en avançant selon le signe de `A[i] + A[g] + A[d]`.',
              fn: 'trois_somme_zero',
              starter: 'def trois_somme_zero(L):\n    # Algorithme complet 3-Sum en O(n^2)\n    pass\n',
              solution: 'def trois_somme_zero(L):\n    A = sorted(L)\n    n = len(A)\n    res = []\n    for i in range(n - 2):\n        if i > 0 and A[i] == A[i - 1]:\n            continue\n        g, d = i + 1, n - 1\n        while g < d:\n            s = A[i] + A[g] + A[d]\n            if s == 0:\n                res.append([A[i], A[g], A[d]])\n                while g < d and A[g] == A[g + 1]: g += 1\n                while g < d and A[d] == A[d - 1]: d -= 1\n                g += 1; d -= 1\n            elif s < 0:\n                g += 1\n            else:\n                d -= 1\n    return res\n',
              tests: [
                { code: 'trois_somme_zero([-1, 0, 1, 2, -1, -4])', expected: [[-1, -1, 2], [-1, 0, 1]] },
                { code: 'trois_somme_zero([0, 0, 0, 0])', expected: [[0, 0, 0]] },
                { code: 'trois_somme_zero([1, 2, 3])', expected: [] }
              ],
              explain: 'Tri + deux pointeurs avec déduplication propre : $O(n^2)$ au lieu du $O(n^3)$ naïf !'
            },
            {
              type: 'code_mini', fullProgram: true,
              prompt: '**Défi Ultime 2/2 (Plus Long Palindrome)** — Écris `plus_long_palindrome(s)` qui renvoie la **longueur maximale** d\'une sous-chaîne contiguë palindromique de `s` en $O(n^2)$ temps et $O(1)$ espace par expansion autour des centres. Ex : `"babad"` $\\to$ `3`, `"cbbd"` $\\to$ `2`.',
              hint: 'Pour chaque centre `i`, fais deux expansions : palindrome impair `(i, i)` et palindrome pair `(i, i + 1)` tant que `g >= 0 and d < n and s[g] == s[d]`.',
              fn: 'plus_long_palindrome',
              starter: 'def plus_long_palindrome(s):\n    # Expansion autour des 2n - 1 centres en O(n^2) temps, O(1) espace\n    pass\n',
              solution: 'def plus_long_palindrome(s):\n    n = len(s)\n    if n == 0:\n        return 0\n    best = 1\n    def etendre(g, d):\n        while g >= 0 and d < n and s[g] == s[d]:\n            g -= 1\n            d += 1\n        return d - g - 1\n    for i in range(n):\n        l1 = etendre(i, i)\n        l2 = etendre(i, i + 1)\n        if l1 > best: best = l1\n        if l2 > best: best = l2\n    return best\n',
              tests: [
                { code: 'plus_long_palindrome("babad")', expected: 3 },
                { code: 'plus_long_palindrome("cbbd")', expected: 2 },
                { code: 'plus_long_palindrome("abakayakxyz")', expected: 5 },
                { code: 'plus_long_palindrome("")', expected: 0 }
              ],
              explain: 'Bravo Major !! Tu viens de boucler l\'intégralité des 24 Unités du Parcours PyPrépa X-ENS ! 👑'
            }
          ]
        }
      ]
    }
  ];
});

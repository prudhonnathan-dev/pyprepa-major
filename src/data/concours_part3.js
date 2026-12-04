// PyPrépa Major — Banque Concours Partie 3 (Exercices 135 à 205)
// Thèmes : Graphes (15), Prog. Dynamique (14), Gloutons (10), Backtracking (10), Probabilités & Stats (10), BDD/Automates/Géométrie (12)

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.CONCOURS_PART3 = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  return [
    // ================= 11. GRAPHES & PLUS COURTS CHEMINS (15) =================
    {
      id: 'cc135', title: 'Conversion matrice vers listes d\'adjacence', concours: 'e3a-Polytech', year: 2021,
      theme: 'Graphes', difficulty: 1, complexity: 'O(V²)', fn: 'matrice_vers_listes',
      statement: 'Écrire `matrice_vers_listes(M)` qui convertit une matrice d\'adjacence binaire $n \\times n$ en liste d\'adjacence `adj` (où `adj[i]` contient les voisins `j` triés par ordre croissant).',
      starter: 'def matrice_vers_listes(M):\n    pass\n',
      hint: '`[[j for j, v in enumerate(ligne) if v] for ligne in M]`.',
      solution: 'def matrice_vers_listes(M):\n    return [[j for j, v in enumerate(ligne) if v] for ligne in M]\n',
      tests: [
        { args: [[[0, 1, 1], [1, 0, 0], [0, 1, 0]]], expected: [[1, 2], [0], [1]] },
        { args: [[[0, 0], [0, 0]]], expected: [[], []], hidden: true }
      ]
    },
    {
      id: 'cc136', title: 'Nombre de composantes connexes (Graphe non orienté)', concours: 'CCINP', year: 2022,
      theme: 'Graphes', difficulty: 2, complexity: 'O(V + E)', fn: 'nb_composantes',
      statement: 'Étant donné un graphe non orienté `adj` sur $0 \\dots n-1$, écrire `nb_composantes(adj)` qui renvoie son nombre de composantes connexes.',
      starter: 'def nb_composantes(adj):\n    pass\n',
      hint: 'Maintenez `vus = [False] * n`. Pour chaque sommet non visité, incrémentez `cpt` et parcourez toute sa composante (DFS itératif ou BFS).',
      solution: 'def nb_composantes(adj):\n    n = len(adj)\n    vus = [False] * n\n    cpt = 0\n    for u in range(n):\n        if not vus[u]:\n            cpt += 1\n            pile = [u]\n            vus[u] = True\n            while pile:\n                x = pile.pop()\n                for v in adj[x]:\n                    if not vus[v]:\n                        vus[v] = True\n                        pile.append(v)\n    return cpt\n',
      tests: [{ args: [[[1], [0], [3], [2], []]], expected: 3 }, { args: [[[1, 2], [0, 2], [0, 1]]], expected: 1 }, { args: [[]], expected: 0, hidden: true }]
    },
    {
      id: 'cc137', title: 'Test de graphe biparti (2-coloration BFS)', concours: 'Mines-Ponts', year: 2022,
      theme: 'Graphes', difficulty: 2, complexity: 'O(V + E)', fn: 'est_biparti',
      statement: 'Écrire `est_biparti(adj)` qui renvoie `True` si le graphe non orienté `adj` (pouvant être non connexe !) est 2-colorable (biparti), `False` sinon.',
      starter: 'from collections import deque\n\ndef est_biparti(adj):\n    pass\n',
      hint: 'Attribuez des couleurs `0` et `1` par BFS sur chaque composante. Si une arête relie deux sommets de même couleur, renvoyez `False`.',
      solution: 'from collections import deque\ndef est_biparti(adj):\n    n = len(adj)\n    coul = [-1] * n\n    for u in range(n):\n        if coul[u] != -1:\n            continue\n        coul[u] = 0\n        q = deque([u])\n        while q:\n            x = q.popleft()\n            for v in adj[x]:\n                if coul[v] == -1:\n                    coul[v] = 1 - coul[x]\n                    q.append(v)\n                elif coul[v] == coul[x]:\n                    return False\n    return True\n',
      tests: [
        { args: [[[1, 3], [0, 2], [1, 3], [0, 2]]], expected: true },
        { args: [[[1, 2], [0, 2], [0, 1]]], expected: false },
        { args: [[[], [2], [1]]], expected: true, hidden: true }
      ]
    },
    {
      id: 'cc138', title: 'Plus court chemin dans un labyrinthe (BFS)', concours: 'CCINP', year: 2023,
      theme: 'Graphes', difficulty: 2, complexity: 'O(H·W)', fn: 'plus_court_labyrinthe',
      statement: 'Une grille `G` contient `0` (case libre) et `1` (mur). Écrire `plus_court_labyrinthe(G, dep, arr)` renvoyant le nombre minimal de pas (4 directions) pour aller de `dep = (r0, c0)` à `arr = (r1, c1)`, ou `-1` si impossible.',
      starter: 'from collections import deque\n\ndef plus_court_labyrinthe(G, dep, arr):\n    pass\n',
      hint: 'BFS avec file de triplets `(r, c, dist)` et un `set` de positions `(r, c)` visitées.',
      solution: 'from collections import deque\ndef plus_court_labyrinthe(G, dep, arr):\n    H, W = len(G), len(G[0])\n    dep, arr = tuple(dep), tuple(arr)\n    if G[dep[0]][dep[1]] == 1 or G[arr[0]][arr[1]] == 1:\n        return -1\n    q = deque([(dep[0], dep[1], 0)])\n    vus = {dep}\n    while q:\n        r, c, d = q.popleft()\n        if (r, c) == arr:\n            return d\n        for dr, dc in ((-1,0),(1,0),(0,-1),(0,1)):\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < H and 0 <= nc < W and G[nr][nc] == 0 and (nr, nc) not in vus:\n                vus.add((nr, nc))\n                q.append((nr, nc, d + 1))\n    return -1\n',
      tests: [
        { args: [[[0, 0, 0], [1, 1, 0], [0, 0, 0]], [0, 0], [2, 0]], expected: 6 },
        { args: [[[0, 1], [1, 0]], [0, 0], [1, 1]], expected: -1 },
        { args: [[[0]], [0, 0], [0, 0]], expected: 0, hidden: true }
      ]
    },
    {
      id: 'cc139', title: 'Algorithme de Bellman-Ford (poids négatifs)', concours: 'Centrale-Supélec', year: 2023,
      theme: 'Graphes', difficulty: 3, complexity: 'O(V·E)', fn: 'bellman_ford',
      statement: 'Étant donné `n` sommets, une liste d\'arêtes orientées pondérées `aretes = [(u, v, w), ...]` (poids pouvant être négatifs) et un sommet `depart`, renvoyer la liste `dist` des plus courtes distances (`None` pour un sommet inaccessible), ou `None` globalement si un cycle de poids strictement négatif est accessible depuis `depart`.',
      starter: 'def bellman_ford(n, aretes, depart):\n    pass\n',
      hint: 'Relâchez toutes les arêtes `n - 1` fois. Faites une `n`-ème passe : si une distance diminue encore, un cycle négatif accessible existe -> renvoyez `None` !',
      solution: 'def bellman_ford(n, aretes, depart):\n    INF = float("inf")\n    dist = [INF] * n\n    dist[depart] = 0\n    for _ in range(n - 1):\n        modif = False\n        for u, v, w in aretes:\n            if dist[u] < INF and dist[u] + w < dist[v]:\n                dist[v] = dist[u] + w\n                modif = True\n        if not modif:\n            break\n    for u, v, w in aretes:\n        if dist[u] < INF and dist[u] + w < dist[v]:\n            return None\n    return [None if d == INF else d for d in dist]\n',
      tests: [
        { args: [4, [[0, 1, 4], [0, 2, 5], [2, 1, -3], [1, 3, 2]], 0], expected: [0, 2, 5, 4] },
        { args: [3, [[0, 1, 1], [1, 2, -2], [2, 0, -1]], 0], expected: null },
        { args: [3, [[0, 1, 5]], 0], expected: [0, 5, null], hidden: true }
      ]
    },
    {
      id: 'cc140', title: 'Algorithme de Floyd-Warshall (toutes paires)', concours: 'Mines-Ponts', year: 2022,
      theme: 'Graphes', difficulty: 3, complexity: 'O(V³)', fn: 'floyd_warshall',
      statement: 'On donne une matrice des poids `W` ($n \\times n$, `None` signifiant absence d\'arête, `0` sur la diagonale). Renvoyer la matrice des plus courtes distances entre toutes paires `(i, j)` (`None` si pas de chemin).',
      starter: 'def floyd_warshall(W):\n    pass\n',
      hint: 'Triple boucle dans l\'ordre IMPÉRATIF `k` puis `i` puis `j` : `D[i][j] = min(D[i][j], D[i][k] + D[k][j])` !',
      solution: 'def floyd_warshall(W):\n    n = len(W)\n    INF = float("inf")\n    D = [[INF if W[i][j] is None else W[i][j] for j in range(n)] for i in range(n)]\n    for k in range(n):\n        for i in range(n):\n            for j in range(n):\n                if D[i][k] + D[k][j] < D[i][j]:\n                    D[i][j] = D[i][k] + D[k][j]\n    return [[None if x == INF else x for x in l] for l in D]\n',
      tests: [
        { args: [[[0, 3, null], [null, 0, 1], [2, null, 0]]], expected: [[0, 3, 4], [3, 0, 1], [2, 5, 0]] },
        { args: [[[0, 5], [null, 0]]], expected: [[0, 5], [null, 0]], hidden: true }
      ]
    },
    {
      id: 'cc141', title: 'Arbre Couvrant Minimal : Algorithme de Kruskal (Union-Find)', concours: 'X-ENS', year: 2023,
      theme: 'Graphes', difficulty: 3, complexity: 'O(E log E)', fn: 'kruskal_poids',
      statement: 'Étant donné un graphe non orienté connexe de `n` sommets et une liste d\'arêtes pondérées `aretes = [(u, v, poids), ...]`, renvoyer le poids total d\'un Arbre Couvrant Minimal par l\'algorithme de Kruskal avec structure Union-Find.',
      starter: 'def kruskal_poids(n, aretes):\n    pass\n',
      hint: 'Triez les arêtes par poids croissant. Utilisez Union-Find (`parent = list(range(n))`) : si `find(u) != find(v)`, fusionnez et ajoutez `w` au total.',
      solution: 'def kruskal_poids(n, aretes):\n    parent = list(range(n))\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]\n            x = parent[x]\n        return x\n    total = 0\n    for u, v, w in sorted(aretes, key=lambda e: e[2]):\n        ru, rv = find(u), find(v)\n        if ru != rv:\n            parent[ru] = rv\n            total += w\n    return total\n',
      tests: [
        { args: [4, [[0, 1, 10], [0, 2, 6], [0, 3, 5], [1, 3, 15], [2, 3, 4]]], expected: 19 },
        { args: [3, [[0, 1, 1], [1, 2, 2], [0, 2, 10]]], expected: 3, hidden: true }
      ]
    },
    {
      id: 'cc142', title: 'Arbre Couvrant Minimal : Algorithme de Prim', concours: 'Centrale-Supélec', year: 2022,
      theme: 'Graphes', difficulty: 3, complexity: 'O(E log V)', fn: 'prim_poids',
      statement: 'Un graphe non orienté connexe pondéré est donné en liste d\'adjacence `adj` (`adj[u]` contient des couples `(v, poids)`). Renvoyer le poids total de son Arbre Couvrant Minimal par l\'algorithme de Prim (avec `heapq`).',
      starter: 'import heapq\n\ndef prim_poids(adj):\n    pass\n',
      hint: 'Démarrez de `0` avec `tas = [(0, 0)]` et un tableau `pris = [False] * n`. Ajoutez les voisins non pris au tas.',
      solution: 'import heapq\ndef prim_poids(adj):\n    n = len(adj)\n    if n == 0:\n        return 0\n    pris = [False] * n\n    tas = [(0, 0)]\n    total = 0\n    while tas:\n        w, u = heapq.heappop(tas)\n        if pris[u]:\n            continue\n        pris[u] = True\n        total += w\n        for v, p in adj[u]:\n            if not pris[v]:\n                heapq.heappush(tas, (p, v))\n    return total\n',
      tests: [
        { args: [[[[1, 1], [2, 4]], [[0, 1], [2, 2], [3, 5]], [[0, 4], [1, 2], [3, 1]], [[1, 5], [2, 1]]]], expected: 4 },
        { args: [[[]]], expected: 0, hidden: true }
      ]
    },
    {
      id: 'cc143', title: 'Composantes Fortement Connexes (Algorithme de Kosaraju)', concours: 'X-ENS', year: 2024,
      theme: 'Graphes', difficulty: 4, complexity: 'O(V + E)', fn: 'nb_cfc',
      statement: 'Étant donné un graphe orienté `adj` sur $0 \\dots n-1$, écrire `nb_cfc(adj)` renvoyant le nombre de composantes fortement connexes (algorithme de Kosaraju en deux DFS).',
      starter: 'def nb_cfc(adj):\n    pass\n',
      hint: '1er DFS sur `adj` pour empiler les sommets par ordre de fin. Construisez le graphe transposé `radj`. 2e DFS sur `radj` en dépilant `ordre` !',
      solution: 'def nb_cfc(adj):\n    n = len(adj)\n    vus = [False] * n\n    ordre = []\n    def dfs1(u):\n        vus[u] = True\n        for v in adj[u]:\n            if not vus[v]:\n                dfs1(v)\n        ordre.append(u)\n    for u in range(n):\n        if not vus[u]:\n            dfs1(u)\n    radj = [[] for _ in range(n)]\n    for u in range(n):\n        for v in adj[u]:\n            radj[v].append(u)\n    vus = [False] * n\n    cfc = 0\n    def dfs2(u):\n        vus[u] = True\n        for v in radj[u]:\n            if not vus[v]:\n                dfs2(v)\n    for u in reversed(ordre):\n        if not vus[u]:\n            cfc += 1\n            dfs2(u)\n    return cfc\n',
      tests: [
        { args: [[[1], [2], [0, 3], [4], [3]]], expected: 2 },
        { args: [[[1], [2], []]], expected: 3 },
        { args: [[[1], [0]]], expected: 1, hidden: true }
      ]
    },
    {
      id: 'cc144', title: 'Algorithme A* sur grille 2D (distance de Manhattan)', concours: 'Centrale-Supélec', year: 2024,
      theme: 'Graphes', difficulty: 3, complexity: 'O(E log V)', fn: 'astar_grille',
      statement: 'Implémenter A* avec l\'heuristique de Manhattan $|r - r_1| + |c - c_1|$ sur une grille de coûts positifs (`G[r][c] > 0` = coût d\'entrée, `0` = mur infranchissable). Renvoyer le coût minimal pour aller de `dep` à `arr` (sans compter le coût de la case de départ), ou `-1` si impossible.',
      starter: 'import heapq\n\ndef astar_grille(G, dep, arr):\n    pass\n',
      hint: 'Priorité dans le tas : `(g + h(r, c), g, r, c)`. Utilisez `h = abs(r - r1) + abs(c - c1)` (admissible car tous les coûts libres sont $\\ge 1$ !).',
      solution: 'import heapq\ndef astar_grille(G, dep, arr):\n    H, W = len(G), len(G[0])\n    r0, c0 = dep\n    r1, c1 = arr\n    if G[r0][c0] == 0 or G[r1][c1] == 0:\n        return -1\n    def h(r, c): return abs(r - r1) + abs(c - c1)\n    dist = {(r0, c0): 0}\n    tas = [(h(r0, c0), 0, r0, c0)]\n    while tas:\n        f, g, r, c = heapq.heappop(tas)\n        if (r, c) == (r1, c1):\n            return g\n        if g > dist.get((r, c), float("inf")):\n            continue\n        for dr, dc in ((-1,0),(1,0),(0,-1),(0,1)):\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < H and 0 <= nc < W and G[nr][nc] > 0:\n                ng = g + G[nr][nc]\n                if ng < dist.get((nr, nc), float("inf")):\n                    dist[(nr, nc)] = ng\n                    heapq.heappush(tas, (ng + h(nr, nc), ng, nr, nc))\n    return -1\n',
      tests: [
        { args: [[[1, 1, 5], [1, 0, 1], [1, 1, 1]], [0, 0], [0, 2]], expected: 6 },
        { args: [[[1, 0], [0, 1]], [0, 0], [1, 1]], expected: -1, hidden: true }
      ]
    },
    {
      id: 'cc145', title: 'Existence d\'un cycle eulérien (Théorème d\'Euler)', concours: 'Mines-Ponts', year: 2021,
      theme: 'Graphes', difficulty: 2, complexity: 'O(V + E)', fn: 'a_cycle_eulerien',
      statement: 'Un graphe non orienté possède un cycle eulérien ssi tous ses sommets sont de degré pair ET tous ses sommets de degré non nul appartiennent à une même composante connexe. Écrire `a_cycle_eulerien(adj)`.',
      starter: 'def a_cycle_eulerien(adj):\n    pass\n',
      hint: 'Vérifiez d\'abord que `len(adj[u]) % 2 == 0` pour tout `u`, puis lancez un parcours depuis un sommet de degré $> 0$ et vérifiez qu\'aucun autre sommet de degré $> 0$ n\'est laissé de côté.',
      solution: 'def a_cycle_eulerien(adj):\n    n = len(adj)\n    non_isoles = [u for u in range(n) if len(adj[u]) > 0]\n    for u in range(n):\n        if len(adj[u]) % 2 != 0:\n            return False\n    if not non_isoles:\n        return True\n    vus = set([non_isoles[0]])\n    pile = [non_isoles[0]]\n    while pile:\n        x = pile.pop()\n        for v in adj[x]:\n            if v not in vus:\n                vus.add(v)\n                pile.append(v)\n    return all(u in vus for u in non_isoles)\n',
      tests: [
        { args: [[[1, 2], [0, 2], [0, 1]]], expected: true },
        { args: [[[1], [0, 2], [1]]], expected: false },
        { args: [[[1, 2], [0, 2], [0, 1], [4, 5], [3, 5], [3, 4]]], expected: false, hidden: true }
      ]
    },
    {
      id: 'cc146', title: 'Vérification qu\'un graphe non orienté est un arbre', concours: 'CCINP', year: 2021,
      theme: 'Graphes', difficulty: 2, complexity: 'O(V + E)', fn: 'est_arbre',
      statement: 'Un graphe non orienté sur `n >= 1` sommets est un arbre ssi il est connexe et possède exactement `n - 1` arêtes. Écrire `est_arbre(n, aretes)` (chaque arête non orientée `[u, v]` listée une fois).',
      starter: 'def est_arbre(n, aretes):\n    pass\n',
      hint: 'Si `len(aretes) != n - 1`: `False`. Construisez `adj`, lancez un DFS depuis `0` et vérifiez `len(vus) == n`.',
      solution: 'def est_arbre(n, aretes):\n    if len(aretes) != n - 1:\n        return False\n    adj = [[] for _ in range(n)]\n    for u, v in aretes:\n        adj[u].append(v)\n        adj[v].append(u)\n    vus = {0}\n    pile = [0]\n    while pile:\n        x = pile.pop()\n        for v in adj[x]:\n            if v not in vus:\n                vus.add(v)\n                pile.append(v)\n    return len(vus) == n\n',
      tests: [
        { args: [4, [[0, 1], [1, 2], [1, 3]]], expected: true },
        { args: [4, [[0, 1], [1, 2], [2, 0]]], expected: false },
        { args: [1, []], expected: true, hidden: true }
      ]
    },
    {
      id: 'cc147', title: 'Nombre de plus courts chemins dans un graphe non pondéré', concours: 'X-ENS', year: 2022,
      theme: 'Graphes', difficulty: 3, complexity: 'O(V + E)', fn: 'nb_plus_courts_chemins',
      statement: 'Étant donné un graphe non pondéré `adj`, un sommet `depart` et un sommet `arrivee`, renvoyer le nombre de chemins distincts de longueur minimale de `depart` à `arrivee` (`0` si inaccessible).',
      starter: 'from collections import deque\n\ndef nb_plus_courts_chemins(adj, depart, arrivee):\n    pass\n',
      hint: 'BFS avec `dist` et `nb` : si `dist[v] == -1`, `dist[v] = dist[u] + 1` et `nb[v] = nb[u]`. Si `dist[v] == dist[u] + 1`, ajoutez `nb[v] += nb[u]` !',
      solution: 'from collections import deque\ndef nb_plus_courts_chemins(adj, depart, arrivee):\n    n = len(adj)\n    dist = [-1] * n\n    nb = [0] * n\n    dist[depart] = 0\n    nb[depart] = 1\n    q = deque([depart])\n    while q:\n        u = q.popleft()\n        for v in adj[u]:\n            if dist[v] == -1:\n                dist[v] = dist[u] + 1\n                nb[v] = nb[u]\n                q.append(v)\n            elif dist[v] == dist[u] + 1:\n                nb[v] += nb[u]\n    return nb[arrivee]\n',
      tests: [
        { args: [[[1, 2], [3], [3], []], 0, 3], expected: 2 },
        { args: [[[1, 2], [2, 3], [3], []], 0, 3], expected: 2 },
        { args: [[[1], [], []], 0, 2], expected: 0, hidden: true }
      ]
    },
    {
      id: 'cc148', title: 'Chemin le plus long dans un DAG (DP sur graphe)', concours: 'Mines-Ponts', year: 2024,
      theme: 'Graphes', difficulty: 3, complexity: 'O(V + E)', fn: 'plus_long_chemin_dag',
      statement: 'Dans un graphe orienté acyclique (DAG) non pondéré `adj`, renvoyer la longueur (en nombre d\'arêtes) du plus long chemin simple existant dans le graphe.',
      starter: 'def plus_long_chemin_dag(adj):\n    pass\n',
      hint: 'Mémoïsez `longueur(u) = max((1 + longueur(v) for v in adj[u]), default=0)` pour tout `u` et prenez le maximum global.',
      solution: 'def plus_long_chemin_dag(adj):\n    n = len(adj)\n    if n == 0:\n        return 0\n    memo = [-1] * n\n    def dfs(u):\n        if memo[u] != -1:\n            return memo[u]\n        best = 0\n        for v in adj[u]:\n            cand = 1 + dfs(v)\n            if cand > best:\n                best = cand\n        memo[u] = best\n        return best\n    return max(dfs(u) for u in range(n))\n',
      tests: [{ args: [[[1, 2], [3], [1, 3], [4], []]], expected: 4 }, { args: [[[], []]], expected: 0, hidden: true }]
    },
    {
      id: 'cc149', title: 'Reconstitution d\'un plus court chemin (parents BFS)', concours: 'CCINP', year: 2024,
      theme: 'Graphes', difficulty: 2, complexity: 'O(V + E)', fn: 'chemin_bfs',
      statement: 'Écrire `chemin_bfs(adj, dep, arr)` qui renvoie une liste représentant un plus court chemin de `dep` à `arr` (inclus) dans `adj`, ou `None` si aucun chemin n\'existe.',
      starter: 'from collections import deque\n\ndef chemin_bfs(adj, dep, arr):\n    pass\n',
      hint: 'Mémorisez `parent[v] = u` lors du BFS, puis remontez de `arr` jusqu\'à `dep` et inversez !',
      solution: 'from collections import deque\ndef chemin_bfs(adj, dep, arr):\n    parent = {dep: None}\n    q = deque([dep])\n    while q:\n        u = q.popleft()\n        if u == arr:\n            chemin = []\n            cur = arr\n            while cur is not None:\n                chemin.append(cur)\n                cur = parent[cur]\n            chemin.reverse()\n            return chemin\n        for v in adj[u]:\n            if v not in parent:\n                parent[v] = u\n                q.append(v)\n    return None\n',
      tests: [
        { args: [[[1, 2], [3], [3], [4], []], 0, 4], expected: [0, 1, 3, 4] },
        { args: [[[1], [], []], 0, 2], expected: null },
        { args: [[[1], [0]], 0, 0], expected: [0], hidden: true }
      ]
    },
    {
      id: 'cc206', title: 'Algorithme de Dijkstra avec reconstruction de chemin', concours: 'Mines-Ponts', year: 2024,
      theme: 'Graphes', difficulty: 3, complexity: 'O((V + E) log V)', fn: 'chemin_dijkstra',
      statement: 'Dans un graphe pondéré `adj` (`adj[u]` contient des couples `(v, poids)` avec `poids >= 0`), écrire `chemin_dijkstra(adj, dep, arr)` qui renvoie le couple `(distance_min, chemin)` où `chemin` est la liste des sommets de `dep` à `arr`, ou `(None, None)` si `arr` est inaccessible.',
      starter: 'import heapq\n\ndef chemin_dijkstra(adj, dep, arr):\n    pass\n',
      hint: 'Mémorisez `parent[v] = u` à chaque relâchement `nd < dist[v]`, puis reconstruisez le chemin en remontant depuis `arr` !',
      solution: 'import heapq\ndef chemin_dijkstra(adj, dep, arr):\n    n = len(adj)\n    INF = float("inf")\n    dist = [INF] * n\n    parent = [-1] * n\n    dist[dep] = 0\n    tas = [(0, dep)]\n    while tas:\n        d, u = heapq.heappop(tas)\n        if d > dist[u]:\n            continue\n        if u == arr:\n            chemin = []\n            cur = arr\n            while cur != -1:\n                chemin.append(cur)\n                cur = parent[cur]\n            chemin.reverse()\n            return (d, chemin)\n        for v, w in adj[u]:\n            if d + w < dist[v]:\n                dist[v] = d + w\n                parent[v] = u\n                heapq.heappush(tas, (dist[v], v))\n    return (None, None)\n',
      tests: [
        { args: [[[[1, 4], [2, 1]], [[3, 1]], [[1, 2], [3, 5]], []], 0, 3], expected: { __tuple: [4, [0, 2, 1, 3]] } },
        { args: [[[[1, 5]], [], []], 0, 2], expected: { __tuple: [null, null] } },
        { args: [[[[1, 2]], [[2, 3]], []], 0, 2], expected: { __tuple: [5, [0, 1, 2]] }, hidden: true }
      ]
    },

    // ================= 12. PROGRAMMATION DYNAMIQUE (14) =================
    {
      id: 'cc150', title: 'Plus Longue Sous-Séquence Commune (LCS)', concours: 'CCINP', year: 2022,
      theme: 'Prog. Dynamique', difficulty: 2, complexity: 'O(n·m)', fn: 'longueur_lcs',
      statement: 'Écrire `longueur_lcs(s1, s2)` qui renvoie la longueur de la plus longue sous-séquence commune aux chaînes `s1` et `s2` (pas nécessairement contiguë).',
      starter: 'def longueur_lcs(s1, s2):\n    pass\n',
      hint: 'Si `s1[i-1] == s2[j-1]`: `dp[i][j] = 1 + dp[i-1][j-1]`, sinon `max(dp[i-1][j], dp[i][j-1])`.',
      solution: 'def longueur_lcs(s1, s2):\n    n, m = len(s1), len(s2)\n    dp = [[0] * (m + 1) for _ in range(n + 1)]\n    for i in range(1, n + 1):\n        for j in range(1, m + 1):\n            if s1[i - 1] == s2[j - 1]:\n                dp[i][j] = dp[i - 1][j - 1] + 1\n            else:\n                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])\n    return dp[n][m]\n',
      tests: [{ args: ['ABCBDAB', 'BDCABA'], expected: 4 }, { args: ['abc', 'def'], expected: 0 }, { args: ['AGGTAB', 'GXTXAYB'], expected: 4, hidden: true }]
    },
    {
      id: 'cc151', title: 'Distance d\'édition (Levenshtein)', concours: 'Centrale-Supélec', year: 2022,
      theme: 'Prog. Dynamique', difficulty: 2, complexity: 'O(n·m)', fn: 'levenshtein',
      statement: 'Écrire `levenshtein(s1, s2)` renvoyant le nombre minimal d\'opérations (insertion, suppression ou substitution d\'un caractère) pour transformer `s1` en `s2`.',
      starter: 'def levenshtein(s1, s2):\n    pass\n',
      hint: 'Initialisez `dp[i][0] = i` et `dp[0][j] = j`. Coût de substitution = `0` si `s1[i-1] == s2[j-1]` sinon `1`.',
      solution: 'def levenshtein(s1, s2):\n    n, m = len(s1), len(s2)\n    dp = [[0] * (m + 1) for _ in range(n + 1)]\n    for i in range(n + 1): dp[i][0] = i\n    for j in range(m + 1): dp[0][j] = j\n    for i in range(1, n + 1):\n        for j in range(1, m + 1):\n            cout = 0 if s1[i - 1] == s2[j - 1] else 1\n            dp[i][j] = min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cout)\n    return dp[n][m]\n',
      tests: [{ args: ['kitten', 'sitting'], expected: 3 }, { args: ['chien', 'niche'], expected: 4 }, { args: ['', 'abc'], expected: 3, hidden: true }]
    },
    {
      id: 'cc152', title: 'Plus Longue Sous-Séquence Croissante (LIS en O(n log n))', concours: 'X-ENS', year: 2023,
      theme: 'Prog. Dynamique', difficulty: 3, complexity: 'O(n log n)', fn: 'longueur_lis',
      statement: 'Écrire `longueur_lis(L)` renvoyant la longueur de la plus longue sous-séquence **strictement croissante** de `L`.',
      starter: 'import bisect\n\ndef longueur_lis(L):\n    pass\n',
      hint: 'Maintenez `queues[k]` = plus petite valeur de fin d\'une sous-séquence croissante de longueur `k + 1`. Pour chaque `x`, remplacez en `bisect_left(queues, x)` !',
      solution: 'import bisect\ndef longueur_lis(L):\n    queues = []\n    for x in L:\n        pos = bisect.bisect_left(queues, x)\n        if pos == len(queues):\n            queues.append(x)\n        else:\n            queues[pos] = x\n    return len(queues)\n',
      tests: [{ args: [[10, 9, 2, 5, 3, 7, 101, 18]], expected: 4 }, { args: [[0, 1, 0, 3, 2, 3]], expected: 4 }, { args: [[7, 7, 7]], expected: 1, hidden: true }]
    },
    {
      id: 'cc153', title: 'Chemin de coût minimal dans une grille (droite / bas)', concours: 'CCINP', year: 2021,
      theme: 'Prog. Dynamique', difficulty: 2, complexity: 'O(n·m)', fn: 'chemin_cout_min',
      statement: 'Dans une matrice de coûts positifs `G`, on part de `(0, 0)` pour aller à `(n-1, m-1)` en ne se déplaçant que vers le bas ou vers la droite. Renvoyer la somme minimale des cases traversées (départ et arrivée inclus).',
      starter: 'def chemin_cout_min(G):\n    pass\n',
      hint: '`dp[i][j] = G[i][j] + min(dp[i-1][j], dp[i][j-1])` en gérant la première ligne et la première colonne.',
      solution: 'def chemin_cout_min(G):\n    n, m = len(G), len(G[0])\n    dp = [[0] * m for _ in range(n)]\n    dp[0][0] = G[0][0]\n    for i in range(1, n): dp[i][0] = dp[i - 1][0] + G[i][0]\n    for j in range(1, m): dp[0][j] = dp[0][j - 1] + G[0][j]\n    for i in range(1, n):\n        for j in range(1, m):\n            dp[i][j] = G[i][j] + min(dp[i - 1][j], dp[i][j - 1])\n    return dp[n - 1][m - 1]\n',
      tests: [{ args: [[[1, 3, 1], [1, 5, 1], [4, 2, 1]]], expected: 7 }, { args: [[[1, 2, 3], [4, 5, 6]]], expected: 12, hidden: true }]
    },
    {
      id: 'cc154', title: 'Découpe optimale d\'une barre (Rod Cutting)', concours: 'Mines-Ponts', year: 2021,
      theme: 'Prog. Dynamique', difficulty: 2, complexity: 'O(n²)', fn: 'decoupe_barre',
      statement: 'Une barre de longueur `n` peut être découpée en morceaux entiers ; `prix[k - 1]` est le prix de vente d\'un morceau de longueur `k` (`1 <= k <= n`). Écrire `decoupe_barre(prix)` renvoyant le revenu maximal.',
      starter: 'def decoupe_barre(prix):\n    pass\n',
      hint: '`dp[L] = max(prix[k - 1] + dp[L - k] for k in range(1, L + 1))`.',
      solution: 'def decoupe_barre(prix):\n    n = len(prix)\n    dp = [0] * (n + 1)\n    for L in range(1, n + 1):\n        dp[L] = max(prix[k - 1] + dp[L - k] for k in range(1, L + 1))\n    return dp[n]\n',
      tests: [{ args: [[1, 5, 8, 9, 10, 17, 17, 20]], expected: 22 }, { args: [[3, 5, 8, 9]], expected: 12, hidden: true }]
    },
    {
      id: 'cc155', title: 'Nombre de façons de rendre une somme (combinaisons)', concours: 'Centrale-Supélec', year: 2021,
      theme: 'Prog. Dynamique', difficulty: 2, complexity: 'O(n·S)', fn: 'nb_facons_rendu',
      statement: 'Étant donné des valeurs de pièces distinctes `pieces` et un `montant`, renvoyer le nombre de combinaisons (l\'ordre ne compte pas) formant exactement `montant`.',
      starter: 'def nb_facons_rendu(pieces, montant):\n    pass\n',
      hint: 'Mettez la boucle sur `p in pieces` À L\'EXTÉRIEUR (et `s` de `p` à `montant` à l\'intérieur) pour compter des combinaisons et non des permutations !',
      solution: 'def nb_facons_rendu(pieces, montant):\n    dp = [0] * (montant + 1)\n    dp[0] = 1\n    for p in pieces:\n        for s in range(p, montant + 1):\n            dp[s] += dp[s - p]\n    return dp[montant]\n',
      tests: [{ args: [[1, 2, 5], 5], expected: 4 }, { args: [[2], 3], expected: 0 }, { args: [[1, 2, 5], 10], expected: 10, hidden: true }]
    },
    {
      id: 'cc156', title: 'Partition en deux sous-ensembles de même somme', concours: 'Mines-Ponts', year: 2023,
      theme: 'Prog. Dynamique', difficulty: 2, complexity: 'O(n·S)', fn: 'peut_partitionner',
      statement: 'Écrire `peut_partitionner(L)` qui renvoie `True` si la liste d\'entiers positifs `L` peut être séparée en deux sous-ensembles de même somme.',
      starter: 'def peut_partitionner(L):\n    pass\n',
      hint: 'Si `sum(L)` est impair -> `False`. Sinon c\'est un Subset Sum de cible `sum(L) // 2` !',
      solution: 'def peut_partitionner(L):\n    total = sum(L)\n    if total % 2 != 0:\n        return False\n    cible = total // 2\n    dp = [False] * (cible + 1)\n    dp[0] = True\n    for x in L:\n        for s in range(cible, x - 1, -1):\n            if dp[s - x]:\n                dp[s] = True\n    return dp[cible]\n',
      tests: [{ args: [[1, 5, 11, 5]], expected: true }, { args: [[1, 2, 3, 5]], expected: false }, { args: [[2, 2, 3, 5]], expected: false, hidden: true }]
    },
    {
      id: 'cc157', title: 'Chemins dans une grille avec obstacles', concours: 'CCINP', year: 2023,
      theme: 'Prog. Dynamique', difficulty: 2, complexity: 'O(n·m)', fn: 'nb_chemins_obstacles',
      statement: 'Dans une grille `G` (`0` = libre, `1` = obstacle), compter le nombre de chemins allant de `(0, 0)` à `(n-1, m-1)` en ne bougeant qu\'à droite ou en bas.',
      starter: 'def nb_chemins_obstacles(G):\n    pass\n',
      hint: 'Si `G[i][j] == 1`, alors `dp[i][j] = 0` ! Sinon `dp[i][j] = dp[i-1][j] + dp[i][j-1]`.',
      solution: 'def nb_chemins_obstacles(G):\n    n, m = len(G), len(G[0])\n    dp = [[0] * m for _ in range(n)]\n    if G[0][0] == 1:\n        return 0\n    dp[0][0] = 1\n    for i in range(n):\n        for j in range(m):\n            if G[i][j] == 1 or (i == 0 and j == 0):\n                continue\n            dp[i][j] = (dp[i - 1][j] if i > 0 else 0) + (dp[i][j - 1] if j > 0 else 0)\n    return dp[n - 1][m - 1]\n',
      tests: [{ args: [[[0, 0, 0], [0, 1, 0], [0, 0, 0]]], expected: 2 }, { args: [[[0, 1], [0, 0]]], expected: 1 }, { args: [[[1, 0], [0, 0]]], expected: 0, hidden: true }]
    },
    {
      id: 'cc158', title: 'Multiplication chaînée de matrices (Coût minimal)', concours: 'X-ENS', year: 2022,
      theme: 'Prog. Dynamique', difficulty: 4, complexity: 'O(n³)', fn: 'cout_chainage_matrices',
      statement: 'On multiplie $n$ matrices $M_0, \\dots, M_{n-1}$ où $M_i$ est de taille `dims[i] × dims[i+1]`. Écrire `cout_chainage_matrices(dims)` renvoyant le nombre minimal de multiplications scalaires pour un parenthésage optimal.',
      starter: 'def cout_chainage_matrices(dims):\n    pass\n',
      hint: 'DP par intervalles `dp[i][j]` = coût minimal pour $M_i \\cdots M_j$ : `min(dp[i][k] + dp[k+1][j] + dims[i]*dims[k+1]*dims[j+1])`.',
      solution: 'def cout_chainage_matrices(dims):\n    n = len(dims) - 1\n    dp = [[0] * n for _ in range(n)]\n    for longueur in range(2, n + 1):\n        for i in range(n - longueur + 1):\n            j = i + longueur - 1\n            dp[i][j] = min(dp[i][k] + dp[k + 1][j] + dims[i] * dims[k + 1] * dims[j + 1] for k in range(i, j))\n    return dp[0][n - 1] if n > 0 else 0\n',
      tests: [{ args: [[10, 30, 5, 60]], expected: 4500 }, { args: [[40, 20, 30, 10, 30]], expected: 26000 }, { args: [[10, 20]], expected: 0, hidden: true }]
    },
    {
      id: 'cc159', title: 'Alignement global de séquences ADN (Needleman-Wunsch)', concours: 'Agro-Véto', year: 2023,
      theme: 'Prog. Dynamique', difficulty: 3, complexity: 'O(n·m)', fn: 'needleman_wunsch',
      statement: 'Aligner deux séquences `s1` et `s2` avec score `+1` pour un match, `-1` pour un mismatch et `-2` pour un trou (gap). Écrire `needleman_wunsch(s1, s2)` renvoyant le score d\'alignement global maximal.',
      starter: 'def needleman_wunsch(s1, s2):\n    pass\n',
      hint: '`dp[i][0] = -2 * i`, `dp[0][j] = -2 * j`, et `dp[i][j] = max(dp[i-1][j-1] + (1 if match else -1), dp[i-1][j] - 2, dp[i][j-1] - 2)`.',
      solution: 'def needleman_wunsch(s1, s2):\n    n, m = len(s1), len(s2)\n    dp = [[0] * (m + 1) for _ in range(n + 1)]\n    for i in range(n + 1): dp[i][0] = -2 * i\n    for j in range(m + 1): dp[0][j] = -2 * j\n    for i in range(1, n + 1):\n        for j in range(1, m + 1):\n            sc = 1 if s1[i - 1] == s2[j - 1] else -1\n            dp[i][j] = max(dp[i - 1][j - 1] + sc, dp[i - 1][j] - 2, dp[i][j - 1] - 2)\n    return dp[n][m]\n',
      tests: [{ args: ['ACGT', 'ACGT'], expected: 4 }, { args: ['AGT', 'ACGT'], expected: 1 }, { args: ['AA', 'TT'], expected: -2, hidden: true }]
    },
    {
      id: 'cc160', title: 'Escalier à coûts minimaux', concours: 'e3a-Polytech', year: 2023,
      theme: 'Prog. Dynamique', difficulty: 1, complexity: 'O(n)', fn: 'cout_escalier',
      statement: 'On peut démarrer à la marche `0` ou `1` et monter de 1 ou 2 marches à la fois. Quitter la marche `i` coûte `cout[i]`. Renvoyer le coût minimal pour dépasser la dernière marche (`len(cout)`).',
      starter: 'def cout_escalier(cout):\n    pass\n',
      hint: '`dp[i] = min(dp[i-1] + cout[i-1], dp[i-2] + cout[i-2])` avec `dp[0] = dp[1] = 0`.',
      solution: 'def cout_escalier(cout):\n    a, b = 0, 0\n    for i in range(2, len(cout) + 1):\n        a, b = b, min(b + cout[i - 1], a + cout[i - 2])\n    return b\n',
      tests: [{ args: [[10, 15, 20]], expected: 15 }, { args: [[1, 100, 1, 1, 1, 100, 1, 1, 100, 1]], expected: 6 }, { args: [[5, 2]], expected: 2, hidden: true }]
    },
    {
      id: 'cc161', title: 'Cambrioleur de maisons (somme max sans voisins adjacents)', concours: 'BCE/ECRICOME', year: 2022,
      theme: 'Prog. Dynamique', difficulty: 1, complexity: 'O(n)', fn: 'somme_non_adjacente',
      statement: 'Étant donné une liste d\'entiers positifs `L`, choisir un sous-ensemble d\'éléments de somme maximale sans jamais prendre deux éléments consécutifs.',
      starter: 'def somme_non_adjacente(L):\n    pass\n',
      hint: '`prev2, prev1 = 0, 0`; à chaque `x`, `prev2, prev1 = prev1, max(prev1, prev2 + x)`.',
      solution: 'def somme_non_adjacente(L):\n    a, b = 0, 0\n    for x in L:\n        a, b = b, max(b, a + x)\n    return b\n',
      tests: [{ args: [[2, 7, 9, 3, 1]], expected: 12 }, { args: [[1, 2, 3, 1]], expected: 4 }, { args: [[]], expected: 0, hidden: true }]
    },
    {
      id: 'cc162', title: 'Nombre minimal de sauts (Jump Game II)', concours: 'Mines-Ponts', year: 2024,
      theme: 'Prog. Dynamique', difficulty: 2, complexity: 'O(n)', fn: 'sauts_minimaux',
      statement: 'Depuis l\'indice `i`, on peut sauter de `1` jusqu\'à `L[i]` cases vers la droite. En supposant la fin atteignable, renvoyer le nombre minimal de sauts pour aller de `0` à `len(L) - 1`.',
      starter: 'def sauts_minimaux(L):\n    pass\n',
      hint: 'Suivez la portée courante `fin_saut` et la portée maximale `loin = max(loin, i + L[i])` ; dès que `i == fin_saut`, incrémentez `sauts` et posez `fin_saut = loin`.',
      solution: 'def sauts_minimaux(L):\n    if len(L) <= 1:\n        return 0\n    sauts = fin = loin = 0\n    for i in range(len(L) - 1):\n        loin = max(loin, i + L[i])\n        if i == fin:\n            sauts += 1\n            fin = loin\n    return sauts\n',
      tests: [{ args: [[2, 3, 1, 1, 4]], expected: 2 }, { args: [[2, 3, 0, 1, 4]], expected: 2 }, { args: [[0]], expected: 0, hidden: true }]
    },
    {
      id: 'cc163', title: 'Jeu des pièces aux extrémités (Minimax DP)', concours: 'X-ENS', year: 2024,
      theme: 'Prog. Dynamique', difficulty: 4, complexity: 'O(n²)', fn: 'score_optimal_jeu',
      statement: 'Deux joueurs prennent à tour de rôle soit la première soit la dernière pièce d\'une rangée `P`. Les deux jouent optimalement. Écrire `score_optimal_jeu(P)` renvoyant la différence maximale `(score_J1 - score_J2)` garantie par le premier joueur.',
      starter: 'def score_optimal_jeu(P):\n    pass\n',
      hint: '`dp[i][j]` = avantage maximal sur la sous-rangée `P[i..j]` : `max(P[i] - dp[i+1][j], P[j] - dp[i][j-1])`.',
      solution: 'def score_optimal_jeu(P):\n    n = len(P)\n    if n == 0:\n        return 0\n    dp = [[0] * n for _ in range(n)]\n    for i in range(n):\n        dp[i][i] = P[i]\n    for L in range(2, n + 1):\n        for i in range(n - L + 1):\n            j = i + L - 1\n            dp[i][j] = max(P[i] - dp[i + 1][j], P[j] - dp[i][j - 1])\n    return dp[0][n - 1]\n',
      tests: [{ args: [[3, 9, 1, 2]], expected: 7 }, { args: [[1, 5, 2]], expected: -2 }, { args: [[10]], expected: 10, hidden: true }]
    },

    // ================= 13. ALGORITHMES GLOUTONS & OPTIMISATION (10) =================
    {
      id: 'cc164', title: 'Sélection maximale d\'activités (Ordonnancement)', concours: 'CCINP', year: 2022,
      theme: 'Gloutons', difficulty: 2, complexity: 'O(n log n)', fn: 'max_activites',
      statement: 'Étant donné des activités `(debut, fin)`, sélectionner le nombre maximal d\'activités compatibles (deux activités sont compatibles si `debut2 >= fin1`).',
      starter: 'def max_activites(activites):\n    pass\n',
      hint: 'L\'astuce gloutonne prouvée optimale : triez les activités par **heure de fin croissante** !',
      solution: 'def max_activites(activites):\n    cpt = 0\n    fin_cour = float("-inf")\n    for deb, fin in sorted(activites, key=lambda a: a[1]):\n        if deb >= fin_cour:\n            cpt += 1\n            fin_cour = fin\n    return cpt\n',
      tests: [
        { args: [[[1, 4], [3, 5], [0, 6], [5, 7], [3, 9], [5, 9], [6, 10], [8, 11]]], expected: 3 },
        { args: [[[1, 2], [2, 3], [3, 4]]], expected: 3 },
        { args: [[]], expected: 0, hidden: true }
      ]
    },
    {
      id: 'cc165', title: 'Sac à dos fractionnaire', concours: 'e3a-Polytech', year: 2022,
      theme: 'Gloutons', difficulty: 1, complexity: 'O(n log n)', fn: 'sac_fractionnaire', tol: 1e-5,
      statement: 'On dispose d\'objets divisibles `(poids, valeur)` et d\'une capacité `cap`. Renvoyer la valeur maximale (flottant) pouvant être emportée.',
      starter: 'def sac_fractionnaire(objets, cap):\n    pass\n',
      hint: 'Triez par densité `valeur / poids` décroissante et remplissez tant que `cap > 0`.',
      solution: 'def sac_fractionnaire(objets, cap):\n    total = 0.0\n    reste = float(cap)\n    for p, v in sorted(objets, key=lambda o: o[1] / o[0], reverse=True):\n        if reste <= 0:\n            break\n        pris = min(p, reste)\n        total += pris * (v / p)\n        reste -= pris\n    return total\n',
      tests: [{ args: [[[10, 60], [20, 100], [30, 120]], 50], expected: 240.0 }, { args: [[[5, 50]], 2], expected: 20.0, hidden: true }]
    },
    {
      id: 'cc166', title: 'Nombre minimal de salles de réunion', concours: 'Mines-Ponts', year: 2023,
      theme: 'Gloutons', difficulty: 2, complexity: 'O(n log n)', fn: 'nb_salles_min',
      statement: 'Étant donné des réunions `[debut, fin]` (une réunion finissant à `t` libère la salle pour une réunion commençant à `t`), renvoyer le nombre minimal de salles nécessaires simultanément.',
      starter: 'def nb_salles_min(reunions):\n    pass\n',
      hint: 'Créez des événements `(debut, +1)` et `(fin, -1)` ; triez-les (les fins `-1` avant les débuts `+1` à instant égal) et prenez le pic de la somme cumulée !',
      solution: 'def nb_salles_min(reunions):\n    evts = []\n    for d, f in reunions:\n        evts.append((d, 1))\n        evts.append((f, -1))\n    evts.sort()\n    cur = best = 0\n    for _, delta in evts:\n        cur += delta\n        if cur > best:\n            best = cur\n    return best\n',
      tests: [{ args: [[[0, 30], [5, 10], [15, 20]]], expected: 2 }, { args: [[[1, 5], [5, 10]]], expected: 1 }, { args: [[]], expected: 0, hidden: true }]
    },
    {
      id: 'cc167', title: 'Station-service : nombre minimal de ravitaillements', concours: 'Centrale-Supélec', year: 2022,
      theme: 'Gloutons', difficulty: 2, complexity: 'O(n)', fn: 'min_ravitaillements',
      statement: 'Une voiture doit parcourir `dist` km avec un réservoir d\'autonomie `cap` km (plein au départ). Les stations sont aux positions triées `stations`. Renvoyer le nombre minimal d\'arrêts nécessaires, ou `-1` si le trajet est impossible.',
      starter: 'def min_ravitaillements(dist, cap, stations):\n    pass\n',
      hint: 'Allez toujours jusqu\'à la station la plus lointaine encore atteignable avant de faire le plein !',
      solution: 'def min_ravitaillements(dist, cap, stations):\n    pts = [0] + stations + [dist]\n    arrets = 0\n    pos = 0\n    i = 0\n    n = len(pts)\n    while pos + cap < dist:\n        dernier = i\n        while i + 1 < n and pts[i + 1] <= pos + cap:\n            i += 1\n        if i == dernier:\n            return -1\n        pos = pts[i]\n        arrets += 1\n    return arrets\n',
      tests: [{ args: [950, 400, [200, 375, 550, 750]], expected: 2 }, { args: [10, 3, [1, 2, 5, 9]], expected: -1 }, { args: [100, 100, []], expected: 0, hidden: true }]
    },
    {
      id: 'cc168', title: 'Coloriage glouton de graphe (Welsh-Powell)', concours: 'CCINP', year: 2023,
      theme: 'Gloutons', difficulty: 2, complexity: 'O(V²)', fn: 'coloriage_welsh_powell',
      statement: 'Ordonner les sommets par degré décroissant (puis indice croissant en cas d\'égalité) et attribuer à chacun la plus petite couleur entière `0, 1, 2, ...` non utilisée par ses voisins. Renvoyer le nombre de couleurs utilisées.',
      starter: 'def coloriage_welsh_powell(adj):\n    pass\n',
      hint: 'Triez `ordre = sorted(range(n), key=lambda u: (-len(adj[u]), u))`. Pour chaque `u`, cherchez le plus petit `c >= 0` absent des couleurs de `adj[u]`.',
      solution: 'def coloriage_welsh_powell(adj):\n    n = len(adj)\n    if n == 0:\n        return 0\n    ordre = sorted(range(n), key=lambda u: (-len(adj[u]), u))\n    coul = [-1] * n\n    for u in ordre:\n        prises = {coul[v] for v in adj[u] if coul[v] != -1}\n        c = 0\n        while c in prises:\n            c += 1\n        coul[u] = c\n    return max(coul) + 1\n',
      tests: [
        { args: [[[1, 2], [0, 2], [0, 1]]], expected: 3 },
        { args: [[[1, 3], [0, 2], [1, 3], [0, 2]]], expected: 2 },
        { args: [[[], [], []]], expected: 1, hidden: true }
      ]
    },
    {
      id: 'cc169', title: 'Temps d\'attente total minimal (Shortest Job First)', concours: 'Banque PT', year: 2022,
      theme: 'Gloutons', difficulty: 1, complexity: 'O(n log n)', fn: 'temps_attente_total_min',
      statement: 'Une machine exécute séquentiellement des tâches de durées `durees`. L\'attente d\'une tâche est la somme des durées des tâches qui la précèdent. Renvoyer la somme minimale des temps d\'attente.',
      starter: 'def temps_attente_total_min(durees):\n    pass\n',
      hint: 'Exécutez toujours les tâches les plus courtes en premier (SJF : `sorted(durees)`) !',
      solution: 'def temps_attente_total_min(durees):\n    t = sorted(durees)\n    cumul = total = 0\n    for d in t[:-1]:\n        cumul += d\n        total += cumul\n    return total\n',
      tests: [{ args: [[3, 2, 1, 2, 6]], expected: 17 }, { args: [[5]], expected: 0 }, { args: [[1, 2, 3]], expected: 4, hidden: true }]
    },
    {
      id: 'cc170', title: 'Couverture minimale de points par segments de longueur L', concours: 'Mines-Ponts', year: 2022,
      theme: 'Gloutons', difficulty: 2, complexity: 'O(n log n)', fn: 'min_segments_couvrants',
      statement: 'Étant donné une liste de points réels `pts` et une longueur `L >= 0`, quel est le nombre minimal de segments fermés de longueur `L` nécessaires pour recouvrir tous les points ?',
      starter: 'def min_segments_couvrants(pts, L):\n    pass\n',
      hint: 'Triez `pts`. Placez le segment commençant sur le premier point non couvert `x` : il couvre tout point `<= x + L`.',
      solution: 'def min_segments_couvrants(pts, L):\n    if not pts:\n        return 0\n    p = sorted(pts)\n    cpt = 0\n    fin = float("-inf")\n    for x in p:\n        if x > fin:\n            cpt += 1\n            fin = x + L\n    return cpt\n',
      tests: [{ args: [[1, 2, 3, 6, 7, 10], 2], expected: 3 }, { args: [[0, 1, 2], 5], expected: 1 }, { args: [[], 2], expected: 0, hidden: true }]
    },
    {
      id: 'cc171', title: 'Voyageur de commerce : heuristique du plus proche voisin', concours: 'Centrale-Supélec', year: 2021,
      theme: 'Gloutons', difficulty: 2, complexity: 'O(n²)', fn: 'tsp_plus_proche_voisin',
      statement: 'Étant donné une matrice symétrique de distances `D` ($n \\times n$), partir de la ville `0`, aller à chaque étape vers la ville non visitée la plus proche (en cas d\'égalité, plus petit indice), puis revenir à `0`. Renvoyer la distance totale du circuit.',
      starter: 'def tsp_plus_proche_voisin(D):\n    pass\n',
      hint: 'Maintenez `vus = {0}` et `cur = 0`, faites `n - 1` étapes pour choisir le voisin minimal, puis ajoutez `D[cur][0]`.',
      solution: 'def tsp_plus_proche_voisin(D):\n    n = len(D)\n    if n <= 1:\n        return 0\n    vus = [False] * n\n    vus[0] = True\n    cur = 0\n    total = 0\n    for _ in range(n - 1):\n        suiv = min((j for j in range(n) if not vus[j]), key=lambda j: (D[cur][j], j))\n        total += D[cur][suiv]\n        vus[suiv] = True\n        cur = suiv\n    return total + D[cur][0]\n',
      tests: [
        { args: [[[0, 10, 15, 20], [10, 0, 35, 25], [15, 35, 0, 30], [20, 25, 30, 0]]], expected: 80 },
        { args: [[[0, 5], [5, 0]]], expected: 10, hidden: true }
      ]
    },
    {
      id: 'cc172', title: 'Rendu de monnaie glouton (système euro)', concours: 'e3a-Polytech', year: 2021,
      theme: 'Gloutons', difficulty: 1, complexity: 'O(k)', fn: 'rendu_glouton',
      statement: 'Écrire `rendu_glouton(montant, pieces)` (où `pieces` est triée par ordre décroissant, ex `[50, 20, 10, 5, 2, 1]`) qui renvoie un dictionnaire `{piece: quantite}` pour les pièces effectivement utilisées.',
      starter: 'def rendu_glouton(montant, pieces):\n    pass\n',
      hint: 'Pour chaque `p` dans `pieces`, `q = montant // p`; si `q > 0`, enregistrez `res[p] = q` et `montant %= p`.',
      solution: 'def rendu_glouton(montant, pieces):\n    res = {}\n    for p in pieces:\n        q = montant // p\n        if q > 0:\n            res[p] = q\n            montant %= p\n    return res\n',
      tests: [
        { args: [87, [50, 20, 10, 5, 2, 1]], expected: { __dict: [[50, 1], [20, 1], [10, 1], [5, 1], [2, 1]] } },
        { args: [0, [10, 5, 1]], expected: { __dict: [] }, hidden: true }
      ]
    },
    {
      id: 'cc173', title: 'Circuit circulaire de stations essence (Gas Station)', concours: 'X-ENS', year: 2023,
      theme: 'Gloutons', difficulty: 3, complexity: 'O(n)', fn: 'station_depart_circuit',
      statement: 'Sur un circuit circulaire de `n` stations, la station `i` fournit `gaz[i]` litres et le trajet vers `i+1` coûte `cout[i]` litres. Renvoyer l\'unique indice de départ permettant de faire le tour complet avec un réservoir vide au départ, ou `-1` si impossible.',
      starter: 'def station_depart_circuit(gaz, cout):\n    pass\n',
      hint: 'Si `sum(gaz) < sum(cout)` -> `-1`. Sinon parcourez `0..n-1` : dès que le réservoir courant devient `< 0`, réinitialisez le départ à `i + 1` !',
      solution: 'def station_depart_circuit(gaz, cout):\n    if sum(gaz) < sum(cout):\n        return -1\n    depart = 0\n    reservoir = 0\n    for i in range(len(gaz)):\n        reservoir += gaz[i] - cout[i]\n        if reservoir < 0:\n            depart = i + 1\n            reservoir = 0\n    return depart\n',
      tests: [{ args: [[1, 2, 3, 4, 5], [3, 4, 5, 1, 2]], expected: 3 }, { args: [[2, 3, 4], [3, 4, 3]], expected: -1, hidden: true }]
    },

    // ================= 14. BACKTRACKING & COMBINATOIRE (10) =================
    {
      id: 'cc174', title: 'Génération des combinaisons C(n, k)', concours: 'CCINP', year: 2022,
      theme: 'Backtracking', difficulty: 2, complexity: 'O(k·C(n,k))', fn: 'combinaisons',
      statement: 'Écrire `combinaisons(n, k)` renvoyant la liste (en ordre lexicographique) de toutes les sous-listes croissantes de `k` entiers choisis parmi `1 .. n`.',
      starter: 'def combinaisons(n, k):\n    pass\n',
      hint: 'Backtracking `bt(debut, cur)` : quand `len(cur) == k`, ajoutez `cur[:]`. Élagage : arrêtez la boucle si pas assez d\'éléments restants !',
      solution: 'def combinaisons(n, k):\n    res = []\n    def bt(debut, cur):\n        if len(cur) == k:\n            res.append(cur[:])\n            return\n        besoin = k - len(cur)\n        for x in range(debut, n - besoin + 2):\n            cur.append(x)\n            bt(x + 1, cur)\n            cur.pop()\n    bt(1, [])\n    return res\n',
      tests: [{ args: [4, 2], expected: [[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]] }, { args: [3, 0], expected: [[]] }, { args: [3, 3], expected: [[1, 2, 3]], hidden: true }]
    },
    {
      id: 'cc175', title: 'Somme de sous-ensembles (Subset Sum exact)', concours: 'Mines-Ponts', year: 2021,
      theme: 'Backtracking', difficulty: 2, complexity: 'O(2^n)', fn: 'existe_somme_sous_ensemble',
      statement: 'Écrire `existe_somme_sous_ensemble(L, cible)` renvoyant `True` s\'il existe un sous-ensemble de `L` (entiers positifs) dont la somme vaut exactement `cible`.',
      starter: 'def existe_somme_sous_ensemble(L, cible):\n    pass\n',
      hint: 'Backtracking avec élagage si `somme > cible` (ou programmation dynamique booléenne !).',
      solution: 'def existe_somme_sous_ensemble(L, cible):\n    memo = {}\n    def bt(i, reste):\n        if reste == 0: return True\n        if reste < 0 or i == len(L): return False\n        cle = (i, reste)\n        if cle in memo: return memo[cle]\n        ans = bt(i + 1, reste - L[i]) or bt(i + 1, reste)\n        memo[cle] = ans\n        return ans\n    return bt(0, cible)\n',
      tests: [{ args: [[3, 34, 4, 12, 5, 2], 9], expected: true }, { args: [[3, 34, 4, 12, 5, 2], 30], expected: false }, { args: [[1, 2, 5], 0], expected: true, hidden: true }]
    },
    {
      id: 'cc176', title: 'k-coloration exacte d\'un graphe (Backtracking)', concours: 'X-ENS', year: 2022,
      theme: 'Backtracking', difficulty: 3, complexity: 'O(k^V)', fn: 'est_k_colorable',
      statement: 'Écrire `est_k_colorable(adj, k)` qui décide par backtracking si le graphe non orienté `adj` peut être colorié proprement avec au plus `k` couleurs.',
      starter: 'def est_k_colorable(adj, k):\n    pass\n',
      hint: 'Coloriez les sommets un par un `u = 0 .. n - 1` en ne testant que les couleurs `c` absentes des voisins déjà coloriés.',
      solution: 'def est_k_colorable(adj, k):\n    n = len(adj)\n    coul = [-1] * n\n    def bt(u):\n        if u == n:\n            return True\n        interdites = {coul[v] for v in adj[u] if coul[v] != -1}\n        for c in range(k):\n            if c not in interdites:\n                coul[u] = c\n                if bt(u + 1):\n                    return True\n                coul[u] = -1\n        return False\n    return bt(0)\n',
      tests: [
        { args: [[[1, 2], [0, 2], [0, 1]], 2], expected: false },
        { args: [[[1, 2], [0, 2], [0, 1]], 3], expected: true },
        { args: [[[1, 2, 3], [0, 2, 3], [0, 1, 3], [0, 1, 2]], 3], expected: false, hidden: true }
      ]
    },
    {
      id: 'cc177', title: 'Recherche de mot dans une grille (Boggle / Word Search)', concours: 'Centrale-Supélec', year: 2023,
      theme: 'Backtracking', difficulty: 3, complexity: 'O(H·W·3^L)', fn: 'mot_dans_grille',
      statement: 'Étant donné une grille de lettres `grille` et un `mot`, décider si `mot` peut être formé par un chemin de cases 4-adjacentes sans jamais réutiliser la même case.',
      starter: 'def mot_dans_grille(grille, mot):\n    pass\n',
      hint: 'Lancez un DFS backtracking depuis chaque case égale à `mot[0]` en marquant temporairement `(r, c)` dans un ensemble `vus`.',
      solution: 'def mot_dans_grille(grille, mot):\n    H, W = len(grille), len(grille[0])\n    vus = set()\n    def dfs(r, c, idx):\n        if idx == len(mot):\n            return True\n        if not (0 <= r < H and 0 <= c < W) or (r, c) in vus or grille[r][c] != mot[idx]:\n            return False\n        vus.add((r, c))\n        ok = any(dfs(r + dr, c + dc, idx + 1) for dr, dc in ((-1,0),(1,0),(0,-1),(0,1)))\n        vus.remove((r, c))\n        return ok\n    return any(dfs(r, c, 0) for r in range(H) for c in range(W))\n',
      tests: [
        { args: [[['A', 'B', 'C', 'E'], ['S', 'F', 'C', 'S'], ['A', 'D', 'E', 'E']], 'ABCCED'], expected: true },
        { args: [[['A', 'B', 'C', 'E'], ['S', 'F', 'C', 'S'], ['A', 'D', 'E', 'E']], 'ABCB'], expected: false },
        { args: [[['P', 'Y'], ['N', 'T']], 'PYT'], expected: true, hidden: true }
      ]
    },
    {
      id: 'cc178', title: 'Nombre de partitions d\'un entier n', concours: 'X-ENS', year: 2021,
      theme: 'Backtracking', difficulty: 2, complexity: 'O(n²)', fn: 'nb_partitions',
      statement: 'Écrire `nb_partitions(n)` renvoyant le nombre de façons d\'écrire `n` comme somme d\'entiers positifs sans tenir compte de l\'ordre. Ex : `4 = 4 = 3+1 = 2+2 = 2+1+1 = 1+1+1+1` → `5`.',
      starter: 'def nb_partitions(n):\n    pass\n',
      hint: 'Mémoïsation sur `(reste, max_part)` ou DP identique au rendu de monnaie avec les pièces `1 .. n` !',
      solution: 'def nb_partitions(n):\n    dp = [0] * (n + 1)\n    dp[0] = 1\n    for k in range(1, n + 1):\n        for s in range(k, n + 1):\n            dp[s] += dp[s - k]\n    return dp[n]\n',
      tests: [{ args: [4], expected: 5 }, { args: [5], expected: 7 }, { args: [10], expected: 42, hidden: true }]
    },
    {
      id: 'cc179', title: 'Nombre de chemins simples dans un labyrinthe', concours: 'CCINP', year: 2023,
      theme: 'Backtracking', difficulty: 2, complexity: 'Backtracking', fn: 'compter_chemins_simples',
      statement: 'Dans une petite grille `G` (`0` = libre, `1` = mur), compter par backtracking le nombre de chemins simples (sans repasser deux fois par la même case) allant de `(0, 0)` à `(H-1, W-1)` en 4 directions.',
      starter: 'def compter_chemins_simples(G):\n    pass\n',
      hint: 'Utilisez `vus.add((r, c))`, explorez les 4 voisins valides, puis `vus.remove((r, c))` !',
      solution: 'def compter_chemins_simples(G):\n    H, W = len(G), len(G[0])\n    if G[0][0] == 1 or G[H - 1][W - 1] == 1:\n        return 0\n    vus = {(0, 0)}\n    def bt(r, c):\n        if (r, c) == (H - 1, W - 1):\n            return 1\n        tot = 0\n        for dr, dc in ((-1,0),(1,0),(0,-1),(0,1)):\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < H and 0 <= nc < W and G[nr][nc] == 0 and (nr, nc) not in vus:\n                vus.add((nr, nc))\n                tot += bt(nr, nc)\n                vus.remove((nr, nc))\n        return tot\n    return bt(0, 0)\n',
      tests: [{ args: [[[0, 0], [0, 0]]], expected: 2 }, { args: [[[0, 0, 0], [0, 1, 0], [0, 0, 0]]], expected: 2 }, { args: [[[0, 0, 0], [0, 0, 0]]], expected: 4, hidden: true }]
    },
    {
      id: 'cc180', title: 'Décomposition en sommes distinctes (Somme cible avec répétition)', concours: 'Mines-Ponts', year: 2022,
      theme: 'Backtracking', difficulty: 2, complexity: 'Backtracking', fn: 'combinaisons_somme',
      statement: 'Étant donné une liste d\'entiers positifs distincts triés `candidats` et une `cible`, renvoyer toutes les listes triées (ordre lexicographique global) dont la somme vaut `cible` (chaque candidat réutilisable à volonté).',
      starter: 'def combinaisons_somme(candidats, cible):\n    pass\n',
      hint: 'Gardez un indice `i` de départ dans `candidats` pour garantir que les listes générées restent triées sans doublons.',
      solution: 'def combinaisons_somme(candidats, cible):\n    res = []\n    c = sorted(candidats)\n    def bt(idx, reste, cur):\n        if reste == 0:\n            res.append(cur[:])\n            return\n        for i in range(idx, len(c)):\n            if c[i] > reste:\n                break\n            cur.append(c[i])\n            bt(i, reste - c[i], cur)\n            cur.pop()\n    bt(0, cible, [])\n    return res\n',
      tests: [{ args: [[2, 3, 6, 7], 7], expected: [[2, 2, 3], [7]] }, { args: [[2, 3, 5], 8], expected: [[2, 2, 2, 2], [2, 3, 3], [3, 5]], hidden: true }]
    },
    {
      id: 'cc181', title: 'Chemin hamiltonien dans un graphe', concours: 'X-ENS', year: 2023,
      theme: 'Backtracking', difficulty: 3, complexity: 'O(n!)', fn: 'a_chemin_hamiltonien',
      statement: 'Un chemin hamiltonien passe par chaque sommet du graphe exactement une fois. Écrire `a_chemin_hamiltonien(adj)` qui décide par backtracking si le graphe `adj` en possède un.',
      starter: 'def a_chemin_hamiltonien(adj):\n    pass\n',
      hint: 'Essayez chaque sommet de départ `u` et explorez ses voisins non visités jusqu\'à `len(vus) == n`.',
      solution: 'def a_chemin_hamiltonien(adj):\n    n = len(adj)\n    if n <= 1:\n        return True\n    vus = [False] * n\n    def bt(u, nb):\n        if nb == n:\n            return True\n        for v in adj[u]:\n            if not vus[v]:\n                vus[v] = True\n                if bt(v, nb + 1):\n                    return True\n                vus[v] = False\n        return False\n    for u in range(n):\n        vus[u] = True\n        if bt(u, 1):\n            return True\n        vus[u] = False\n    return False\n',
      tests: [
        { args: [[[1], [0, 2], [1, 3], [2]]], expected: true },
        { args: [[[1, 2, 3], [0], [0], [0]]], expected: false },
        { args: [[[]]], expected: true, hidden: true }
      ]
    },
    {
      id: 'cc182', title: 'Validation d\'un parcours du cavalier (échecs)', concours: 'Banque PT', year: 2023,
      theme: 'Backtracking', difficulty: 1, complexity: 'O(n²)', fn: 'parcours_cavalier_valide',
      statement: 'Une grille $n \\times n$ contient les entiers `0` à `n*n - 1` indiquant l\'ordre de visite d\'un cavalier. Écrire `parcours_cavalier_valide(grille)` vérifiant que tous les entiers `0..n²-1` apparaissent une fois et que chaque transition `k -> k+1` est un saut de cavalier (`{|dr|, |dc|} == {1, 2}`).',
      starter: 'def parcours_cavalier_valide(grille):\n    pass\n',
      hint: 'Enregistrez `pos[k] = (r, c)` dans un dictionnaire puis vérifiez chaque saut consécutif `k -> k + 1`.',
      solution: 'def parcours_cavalier_valide(grille):\n    n = len(grille)\n    pos = {}\n    for r in range(n):\n        for c in range(n):\n            pos[grille[r][c]] = (r, c)\n    if len(pos) != n * n or any(k not in pos for k in range(n * n)):\n        return False\n    for k in range(n * n - 1):\n        r1, c1 = pos[k]\n        r2, c2 = pos[k + 1]\n        if sorted([abs(r1 - r2), abs(c1 - c2)]) != [1, 2]:\n            return False\n    return True\n',
      tests: [
        { args: [[[0, 3, 6], [5, 8, 1], [2, 7, 4]]], expected: false },
        { args: [[[0, 5, 14, 9, 20], [13, 8, 19, 4, 15], [18, 1, 6, 21, 10], [7, 12, 23, 16, 3], [24, 17, 2, 11, 22]]], expected: true, hidden: true }
      ]
    },
    {
      id: 'cc183', title: 'Solveur SAT par backtracking (2-SAT / 3-SAT petit)', concours: 'X-ENS', year: 2024,
      theme: 'Backtracking', difficulty: 3, complexity: 'O(2^n)', fn: 'est_satisfiable',
      statement: 'Une formule FNC est une liste de clauses ; chaque clause est une liste de littéraux entiers non nuls (`k` = variable $x_k$, `-k` = $\\neg x_k$, variables de `1` à `n`). Écrire `est_satisfiable(n, clauses)` qui renvoie `True` s\'il existe une valuation satisfaisant toutes les clauses.',
      starter: 'def est_satisfiable(n, clauses):\n    pass\n',
      hint: 'Affectez les variables `1..n` récursivement (`True`/`False`) en élaguant dès qu\'une clause devient entièrement fausse.',
      solution: 'def est_satisfiable(n, clauses):\n    val = {}\n    def clause_fausse(cl):\n        for lit in cl:\n            v = abs(lit)\n            if v not in val:\n                return False\n            if (lit > 0 and val[v]) or (lit < 0 and not val[v]):\n                return False\n        return True\n    def bt(k):\n        if any(clause_fausse(cl) for cl in clauses):\n            return False\n        if k > n:\n            return True\n        for b in (True, False):\n            val[k] = b\n            if bt(k + 1):\n                return True\n        del val[k]\n        return False\n    return bt(1)\n',
      tests: [
        { args: [2, [[1, 2], [-1, 2], [1, -2]]], expected: true },
        { args: [2, [[1, 2], [-1, 2], [1, -2], [-1, -2]]], expected: false },
        { args: [3, [[1, 2, 3], [-1, -2], [-2, -3], [-1, -3]]], expected: true, hidden: true }
      ]
    },

    // ================= 15. PROBABILITÉS, STATISTIQUES & SIMULATIONS (10) =================
    {
      id: 'cc184', title: 'Paradoxe des anniversaires (probabilité exacte)', concours: 'BCE/ECRICOME', year: 2021,
      theme: 'Probas & Stats', difficulty: 1, complexity: 'O(n)', fn: 'proba_anniversaires', tol: 1e-5,
      statement: 'Dans un groupe de `n` personnes (année de 365 jours équiprobables), renvoyer la probabilité exacte qu\'au moins deux personnes aient le même anniversaire.',
      starter: 'def proba_anniversaires(n):\n    pass\n',
      hint: 'Passez au complémentaire : $p = 1 - \\prod_{k=0}^{n-1} \\frac{365 - k}{365}$. Attention si `n > 365` -> `1.0`.',
      solution: 'def proba_anniversaires(n):\n    if n > 365:\n        return 1.0\n    comp = 1.0\n    for k in range(n):\n        comp *= (365 - k) / 365.0\n    return 1.0 - comp\n',
      tests: [{ args: [1], expected: 0.0 }, { args: [23], expected: 0.50729723 }, { args: [366], expected: 1.0, hidden: true }]
    },
    {
      id: 'cc185', title: 'Coefficient de corrélation linéaire de Pearson', concours: 'BCE/ECRICOME', year: 2023,
      theme: 'Probas & Stats', difficulty: 2, complexity: 'O(n)', fn: 'pearson', tol: 1e-5,
      statement: 'Écrire `pearson(X, Y)` calculant le coefficient de corrélation linéaire $r = \\frac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{\\sqrt{\\sum (x_i - \\bar{x})^2} \\sqrt{\\sum (y_i - \\bar{y})^2}}$.',
      starter: 'import math\n\ndef pearson(X, Y):\n    pass\n',
      hint: 'Calculez les moyennes `mx, my`, puis le numérateur et les deux sommes des carrés.',
      solution: 'import math\ndef pearson(X, Y):\n    n = len(X)\n    mx, my = sum(X) / n, sum(Y) / n\n    num = sum((x - mx) * (y - my) for x, y in zip(X, Y))\n    dx = math.sqrt(sum((x - mx) ** 2 for x in X))\n    dy = math.sqrt(sum((y - my) ** 2 for y in Y))\n    return num / (dx * dy)\n',
      tests: [{ args: [[1, 2, 3, 4], [2, 4, 6, 8]], expected: 1.0 }, { args: [[1, 2, 3], [6, 4, 2]], expected: -1.0 }, { args: [[1, 2, 3, 4], [1, 3, 2, 4]], expected: 0.8, hidden: true }]
    },
    {
      id: 'cc186', title: 'Entropie de Shannon d\'une chaîne', concours: 'Centrale-Supélec', year: 2022,
      theme: 'Probas & Stats', difficulty: 2, complexity: 'O(n)', fn: 'entropie_shannon', tol: 1e-5,
      statement: 'L\'entropie de Shannon en bits d\'un texte non vide est $H = -\\sum_{c} p_c \\log_2(p_c)$ où $p_c$ est la fréquence relative du caractère `c`. Écrire `entropie_shannon(texte)`.',
      starter: 'import math\n\ndef entropie_shannon(texte):\n    pass\n',
      hint: 'Comptez les occurrences de chaque caractère, divisez par `len(texte)` et appliquez `-sum(p * math.log2(p) ...)`.',
      solution: 'import math\ndef entropie_shannon(texte):\n    if not texte:\n        return 0.0\n    n = len(texte)\n    freq = {}\n    for c in texte:\n        freq[c] = freq.get(c, 0) + 1\n    return -sum((v / n) * math.log2(v / n) for v in freq.values())\n',
      tests: [{ args: ['AAAA'], expected: 0.0 }, { args: ['AB'], expected: 1.0 }, { args: ['ABCD'], expected: 2.0, hidden: true }]
    },
    {
      id: 'cc187', title: 'Évolution d\'une chaîne de Markov (distribution à l\'étape k)', concours: 'Mines-Ponts', year: 2023,
      theme: 'Probas & Stats', difficulty: 2, complexity: 'O(k·n²)', fn: 'markov_etape', tol: 1e-5,
      statement: 'On donne un vecteur ligne de probabilités initiales `pi0` et une matrice de transition `P` (`P[i][j]` = proba d\'aller de `i` à `j`). Calculer $\\pi_k = \\pi_0 P^k$ au bout de `k` étapes.',
      starter: 'def markov_etape(pi0, P, k):\n    pass\n',
      hint: 'À chaque étape : `pi_suiv[j] = sum(pi[i] * P[i][j] for i in range(n))`.',
      solution: 'def markov_etape(pi0, P, k):\n    n = len(pi0)\n    pi = [float(x) for x in pi0]\n    for _ in range(k):\n        pi = [sum(pi[i] * P[i][j] for i in range(n)) for j in range(n)]\n    return pi\n',
      tests: [
        { args: [[1, 0], [[0.5, 0.5], [0.2, 0.8]], 2], expected: [0.35, 0.65] },
        { args: [[0.5, 0.5], [[0, 1], [1, 0]], 3], expected: [0.5, 0.5], hidden: true }
      ]
    },
    {
      id: 'cc188', title: 'Loi binomiale P(X = k)', concours: 'Agro-Véto', year: 2021,
      theme: 'Probas & Stats', difficulty: 1, complexity: 'O(k)', fn: 'proba_binomiale', tol: 1e-6,
      statement: 'Écrire `proba_binomiale(n, p, k)` calculant $\\binom{n}{k} p^k (1 - p)^{n - k}$ pour $X \\sim \\mathcal{B}(n, p)$.',
      starter: 'import math\n\ndef proba_binomiale(n, p, k):\n    pass\n',
      hint: 'Utilisez `math.comb(n, k) * (p ** k) * ((1 - p) ** (n - k))`.',
      solution: 'import math\ndef proba_binomiale(n, p, k):\n    if k < 0 or k > n:\n        return 0.0\n    return math.comb(n, k) * (p ** k) * ((1 - p) ** (n - k))\n',
      tests: [{ args: [4, 0.5, 2], expected: 0.375 }, { args: [5, 0.2, 0], expected: 0.32768 }, { args: [3, 0.5, 4], expected: 0.0, hidden: true }]
    },
    {
      id: 'cc189', title: 'Médiane et écart interquartile (IQR)', concours: 'BCE/ECRICOME', year: 2022,
      theme: 'Probas & Stats', difficulty: 2, complexity: 'O(n log n)', fn: 'mediane', tol: 1e-6,
      statement: 'Écrire `mediane(L)` qui renvoie la médiane statistique (en `float`) d\'une liste non vide de nombres `L` (moyenne des deux valeurs centrales si `len(L)` est pair, sans modifier `L`).',
      starter: 'def mediane(L):\n    pass\n',
      hint: 'Triez `S = sorted(L)`, `m = len(S) // 2` : si impair `float(S[m])`, sinon `(S[m - 1] + S[m]) / 2.0`.',
      solution: 'def mediane(L):\n    S = sorted(L)\n    n = len(S)\n    m = n // 2\n    return float(S[m]) if n % 2 == 1 else (S[m - 1] + S[m]) / 2.0\n',
      tests: [{ args: [[3, 1, 4, 1, 5]], expected: 3.0 }, { args: [[10, 2, 8, 4]], expected: 6.0 }, { args: [[7]], expected: 7.0, hidden: true }]
    },
    {
      id: 'cc190', title: 'Générateur congruentiel linéaire (LCG)', concours: 'CCINP', year: 2021,
      theme: 'Probas & Stats', difficulty: 1, complexity: 'O(n)', fn: 'lcg',
      statement: 'Un générateur pseudo-aléatoire LCG produit $x_{k+1} = (a x_k + c) \\bmod m$. Écrire `lcg(x0, a, c, m, n)` renvoyant la liste `[x_1, x_2, ..., x_n]` des `n` premières valeurs générées.',
      starter: 'def lcg(x0, a, c, m, n):\n    pass\n',
      hint: 'Itérez `n` fois `x = (a * x + c) % m` et empilez dans `res`.',
      solution: 'def lcg(x0, a, c, m, n):\n    res = []\n    x = x0\n    for _ in range(n):\n        x = (a * x + c) % m\n        res.append(x)\n    return res\n',
      tests: [{ args: [1, 5, 3, 16, 4], expected: [8, 11, 10, 5] }, { args: [0, 3, 1, 7, 3], expected: [1, 4, 6], hidden: true }]
    },
    {
      id: 'cc191', title: 'Distribution exacte d\'une marche aléatoire 1D', concours: 'X-ENS', year: 2021,
      theme: 'Probas & Stats', difficulty: 2, complexity: 'O(n²)', fn: 'proba_marche_1d', tol: 1e-6,
      statement: 'Une particule part de `0` et fait `n` pas indépendants : `+1` avec probabilité `p`, `-1` avec probabilité `1 - p`. Écrire `proba_marche_1d(n, p, k)` renvoyant la probabilité exacte d\'être en position `k` après `n` pas.',
      starter: 'import math\n\ndef proba_marche_1d(n, p, k):\n    pass\n',
      hint: 'Soit $r$ le nombre de pas `+1` : $r - (n - r) = k \\iff 2r = n + k$. Si `(n + k)` est impair ou hors `[0, 2n]`, la probabilité est `0.0` !',
      solution: 'import math\ndef proba_marche_1d(n, p, k):\n    if (n + k) % 2 != 0:\n        return 0.0\n    r = (n + k) // 2\n    if r < 0 or r > n:\n        return 0.0\n    return math.comb(n, r) * (p ** r) * ((1 - p) ** (n - r))\n',
      tests: [{ args: [4, 0.5, 0], expected: 0.375 }, { args: [3, 0.5, 0], expected: 0.0 }, { args: [2, 0.3, 2], expected: 0.09, hidden: true }]
    },
    {
      id: 'cc192', title: 'Statistique du test du χ² d\'adéquation', concours: 'Agro-Véto', year: 2022,
      theme: 'Probas & Stats', difficulty: 1, complexity: 'O(k)', fn: 'statistique_chi2', tol: 1e-5,
      statement: 'Étant donné les effectifs observés `obs` et théoriques `theo` (tous $> 0$), calculer $D^2 = \\sum_i \\frac{(O_i - T_i)^2}{T_i}$.',
      starter: 'def statistique_chi2(obs, theo):\n    pass\n',
      hint: '`sum(((o - t) ** 2) / t for o, t in zip(obs, theo))`.',
      solution: 'def statistique_chi2(obs, theo):\n    return sum(((o - t) ** 2) / t for o, t in zip(obs, theo))\n',
      tests: [{ args: [[18, 22, 20], [20, 20, 20]], expected: 0.4 }, { args: [[10, 10], [10, 10]], expected: 0.0, hidden: true }]
    },
    {
      id: 'cc193', title: 'Espérance du nombre de tirages (Problème du collectionneur)', concours: 'BCE/ECRICOME', year: 2024,
      theme: 'Probas & Stats', difficulty: 1, complexity: 'O(n)', fn: 'collectionneur', tol: 1e-5,
      statement: 'Pour obtenir `n` vignettes différentes tirées uniformément avec remise, l\'espérance du nombre de tirages vaut $E[T_n] = n \\sum_{k=1}^{n} \\frac{1}{k}$. Écrire `collectionneur(n)`.',
      starter: 'def collectionneur(n):\n    pass\n',
      hint: 'Calculez `n * sum(1.0 / k for k in range(1, n + 1))`.',
      solution: 'def collectionneur(n):\n    return n * sum(1.0 / k for k in range(1, n + 1))\n',
      tests: [{ args: [1], expected: 1.0 }, { args: [3], expected: 5.5 }, { args: [6], expected: 14.7, hidden: true }]
    },

    // ================= 16. BASES DE DONNÉES, AUTOMATES & GÉOMÉTRIE (12) =================
    {
      id: 'cc194', title: 'Équi-jointure relationnelle (Hash Join SQL en Python)', concours: 'CCINP', year: 2023,
      theme: 'BDD, Automates & Géométrie', difficulty: 2, complexity: 'O(n + m)', fn: 'jointure_interne',
      statement: 'Deux tables `T1` et `T2` sont des listes de dictionnaires. Écrire `jointure_interne(T1, T2, cle)` renvoyant la liste des dictionnaires fusionnés (les champs de `T1` + ceux de `T2`) pour chaque paire `(r1, r2)` ayant `r1[cle] == r2[cle]`, en $O(|T_1| + |T_2|)$ grâce à un index de hachage !',
      starter: 'def jointure_interne(T1, T2, cle):\n    pass\n',
      hint: 'Indexez `T2` par `r2[cle]` dans un dictionnaire `idx`, puis parcourez `T1` et fusionnez `{**r1, **r2}` (via `.copy()` + `.update()`).',
      solution: 'def jointure_interne(T1, T2, cle):\n    idx = {}\n    for r2 in T2:\n        k = r2[cle]\n        if k not in idx:\n            idx[k] = []\n        idx[k].append(r2)\n    res = []\n    for r1 in T1:\n        for r2 in idx.get(r1[cle], []):\n            ligne = r1.copy()\n            ligne.update(r2)\n            res.append(ligne)\n    return res\n',
      tests: [
        { args: [[{ id: 1, nom: 'Ada' }, { id: 2, nom: 'Alan' }], [{ id: 1, note: 19 }, { id: 3, note: 15 }], 'id'], expected: [{ id: 1, nom: 'Ada', note: 19 }] },
        { args: [[{ id: 1, a: 10 }], [{ id: 1, b: 1 }, { id: 1, b: 2 }], 'id'], expected: [{ id: 1, a: 10, b: 1 }, { id: 1, a: 10, b: 2 }], hidden: true }
      ]
    },
    {
      id: 'cc195', title: 'Agrégation SQL GROUP BY + AVG', concours: 'Centrale-Supélec', year: 2023,
      theme: 'BDD, Automates & Géométrie', difficulty: 2, complexity: 'O(n)', fn: 'group_by_moyenne', tol: 1e-5,
      statement: 'Étant donné une table `T` (liste de dicts), une colonne de regroupement `col_grp` et une colonne numérique `col_val`, renvoyer un dictionnaire associant chaque valeur de `col_grp` à la moyenne de `col_val`.',
      starter: 'def group_by_moyenne(T, col_grp, col_val):\n    pass\n',
      hint: 'Accumulez `(somme, compteur)` par groupe, puis divisez.',
      solution: 'def group_by_moyenne(T, col_grp, col_val):\n    sommes, cpts = {}, {}\n    for r in T:\n        g = r[col_grp]\n        sommes[g] = sommes.get(g, 0.0) + r[col_val]\n        cpts[g] = cpts.get(g, 0) + 1\n    return {g: sommes[g] / cpts[g] for g in sommes}\n',
      tests: [
        { args: [[{ classe: 'MP', note: 14 }, { classe: 'PC', note: 16 }, { classe: 'MP', note: 18 }], 'classe', 'note'], expected: { MP: 16.0, PC: 16.0 } },
        { args: [[{ k: 'A', v: 10 }], 'k', 'v'], expected: { A: 10.0 }, hidden: true }
      ]
    },
    {
      id: 'cc196', title: 'Simulation d\'un Automate Fini Déterministe (AFD)', concours: 'Mines-Ponts', year: 2022,
      theme: 'BDD, Automates & Géométrie', difficulty: 2, complexity: 'O(|mot|)', fn: 'accepte_afd',
      statement: 'Un AFD est défini par `init` (état initial), `finaux` (liste/ensemble d\'états acceptants) et `delta` (dictionnaire `{(etat, lettre): etat_suivant}`). Écrire `accepte_afd(init, finaux, delta, mot)` renvoyant `True` ssi `mot` est reconnu.',
      starter: 'def accepte_afd(init, finaux, delta, mot):\n    pass\n',
      hint: 'Partez de `q = init` et pour chaque lettre `c` de `mot`, vérifiez si `(q, c)` est dans `delta`. À la fin vérifiez `q in finaux`.',
      solution: 'def accepte_afd(init, finaux, delta, mot):\n    q = init\n    for c in mot:\n        if (q, c) not in delta:\n            return False\n        q = delta[(q, c)]\n    return q in finaux\n',
      tests: [
        { args: [0, [1], { __dict: [[{ __tuple: [0, 'a'] }, 1], [{ __tuple: [1, 'b'] }, 1], [{ __tuple: [1, 'a'] }, 0]] }, 'abb'], expected: true },
        { args: [0, [1], { __dict: [[{ __tuple: [0, 'a'] }, 1], [{ __tuple: [1, 'b'] }, 1]] }, 'aba'], expected: false },
        { args: [0, [0], { __dict: [] }, ''], expected: true, hidden: true }
      ]
    },
    {
      id: 'cc197', title: 'Orientation de 3 points (Produit vectoriel 2D)', concours: 'CCINP', year: 2022,
      theme: 'BDD, Automates & Géométrie', difficulty: 1, complexity: 'O(1)', fn: 'orientation',
      statement: 'Pour trois points `A, B, C` du plan (`[x, y]`), calculer le signe du déterminant $\\det(\\overrightarrow{AB}, \\overrightarrow{AC})$ : renvoyer `1` (sens trigonométrique / gauche), `-1` (sens horaire / droite), ou `0` (alignés).',
      starter: 'def orientation(A, B, C):\n    pass\n',
      hint: '`det = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0])`.',
      solution: 'def orientation(A, B, C):\n    det = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0])\n    if det > 0: return 1\n    if det < 0: return -1\n    return 0\n',
      tests: [{ args: [[0, 0], [1, 0], [1, 1]], expected: 1 }, { args: [[0, 0], [1, 0], [1, -1]], expected: -1 }, { args: [[0, 0], [2, 2], [5, 5]], expected: 0, hidden: true }]
    },
    {
      id: 'cc198', title: 'Enveloppe convexe (Algorithme d\'Andrew en O(n log n))', concours: 'X-ENS', year: 2023,
      theme: 'BDD, Automates & Géométrie', difficulty: 4, complexity: 'O(n log n)', fn: 'enveloppe_convexe',
      statement: 'Étant donné un nuage de points `pts` (`[x, y]`), renvoyer la liste des sommets de son enveloppe convexe (dans le sens trigonométrique, sans points alignés intérieurs, en partant du point lexicographiquement minimal).',
      starter: 'def enveloppe_convexe(pts):\n    pass\n',
      hint: 'Triez les points par `(x, y)` sans doublons, construisez l\'enveloppe inférieure puis l\'enveloppe supérieure en dépilant tant que le virage est `<= 0` (horaire ou aligné).',
      solution: 'def enveloppe_convexe(pts):\n    P = sorted(set((p[0], p[1]) for p in pts))\n    if len(P) <= 1:\n        return [list(p) for p in P]\n    def cross(o, a, b):\n        return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])\n    bas = []\n    for p in P:\n        while len(bas) >= 2 and cross(bas[-2], bas[-1], p) <= 0:\n            bas.pop()\n        bas.append(p)\n    haut = []\n    for p in reversed(P):\n        while len(haut) >= 2 and cross(haut[-2], haut[-1], p) <= 0:\n            haut.pop()\n        haut.append(p)\n    return [list(p) for p in bas[:-1] + haut[:-1]]\n',
      tests: [
        { args: [[[0, 0], [2, 0], [2, 2], [0, 2], [1, 1], [1, 0]]], expected: [[0, 0], [2, 0], [2, 2], [0, 2]] },
        { args: [[[0, 0], [4, 0], [2, 3], [2, 1]]], expected: [[0, 0], [4, 0], [2, 3]], hidden: true }
      ]
    },
    {
      id: 'cc199', title: 'Aire d\'un polygone simple (Formule du lacet / Shoelace)', concours: 'Mines-Ponts', year: 2021,
      theme: 'BDD, Automates & Géométrie', difficulty: 1, complexity: 'O(n)', fn: 'aire_polygone', tol: 1e-5,
      statement: 'Étant donné les sommets ordonnés `pts = [[x0, y0], ...]` d\'un polygone simple, calculer son aire par la formule de Gauss (Shoelace) : $\\frac{1}{2} |\\sum (x_i y_{i+1} - x_{i+1} y_i)|$.',
      starter: 'def aire_polygone(pts):\n    pass\n',
      hint: 'Bouclez sur `i` de `0` à `n - 1` avec `j = (i + 1) % n`.',
      solution: 'def aire_polygone(pts):\n    n = len(pts)\n    s = 0.0\n    for i in range(n):\n        x1, y1 = pts[i]\n        x2, y2 = pts[(i + 1) % n]\n        s += x1 * y2 - x2 * y1\n    return abs(s) / 2.0\n',
      tests: [
        { args: [[[0, 0], [4, 0], [4, 3], [0, 3]]], expected: 12.0 },
        { args: [[[0, 0], [2, 0], [0, 5]]], expected: 5.0, hidden: true }
      ]
    },
    {
      id: 'cc200', title: 'Automate cellulaire 1D (Règle 30 / Règle 110 de Wolfram)', concours: 'Centrale-Supélec', year: 2022,
      theme: 'BDD, Automates & Géométrie', difficulty: 2, complexity: 'O(n·t)', fn: 'automate_1d',
      statement: 'On donne un ruban binaire `etat` (`0` et `1`, bords fixes à `0` hors ruban), un numéro de règle Wolfram `regle` (0..255) et un nombre d\'étapes `t`. Le triplet `(g, c, d)` donne l\'indice `k = 4*g + 2*c + d`, et la nouvelle cellule vaut `(regle >> k) & 1`. Renvoyer l\'état après `t` étapes.',
      starter: 'def automate_1d(etat, regle, t):\n    pass\n',
      hint: 'À chaque étape, créez une NOUVELLE liste `suiv` (mise à jour synchrone !) en calculant `g = cur[i-1] if i > 0 else 0`, `c = cur[i]`, `d = cur[i+1] if i+1 < n else 0`.',
      solution: 'def automate_1d(etat, regle, t):\n    cur = etat[:]\n    n = len(cur)\n    for _ in range(t):\n        suiv = [0] * n\n        for i in range(n):\n            g = cur[i - 1] if i > 0 else 0\n            c = cur[i]\n            d = cur[i + 1] if i + 1 < n else 0\n            suiv[i] = (regle >> (4 * g + 2 * c + d)) & 1\n        cur = suiv\n    return cur\n',
      tests: [
        { args: [[0, 0, 1, 0, 0], 30, 1], expected: [0, 1, 1, 1, 0] },
        { args: [[0, 0, 1, 0, 0], 30, 2], expected: [1, 1, 0, 0, 1] },
        { args: [[0, 1, 0, 1], 110, 1], expected: [1, 1, 1, 1], hidden: true }
      ]
    },
    {
      id: 'cc201', title: 'Système de réécriture L-System (fractales)', concours: 'Banque PT', year: 2022,
      theme: 'BDD, Automates & Géométrie', difficulty: 1, complexity: 'O(|sortie|)', fn: 'lsystem',
      statement: 'Écrire `lsystem(axiome, regles, n)` qui applique simultanément `n` fois les règles de réécriture du dictionnaire `regles` (tout caractère absent de `regles` reste inchangé).',
      starter: 'def lsystem(axiome, regles, n):\n    pass\n',
      hint: 'À chaque itération : `s = "".join(regles.get(c, c) for c in s)`.',
      solution: 'def lsystem(axiome, regles, n):\n    s = axiome\n    for _ in range(n):\n        s = "".join(regles.get(c, c) for c in s)\n    return s\n',
      tests: [
        { args: ['A', { A: 'AB', B: 'A' }, 4], expected: 'ABAABABA' },
        { args: ['F', { F: 'F+F-F' }, 2], expected: 'F+F-F+F+F-F-F+F-F', hidden: true }
      ]
    },
    {
      id: 'cc202', title: 'Intersection stricte de deux segments [AB] et [CD]', concours: 'Mines-Ponts', year: 2023,
      theme: 'BDD, Automates & Géométrie', difficulty: 2, complexity: 'O(1)', fn: 'segments_se_coupent',
      statement: 'Écrire `segments_se_coupent(A, B, C, D)` renvoyant `True` si les segments ouverts `]A, B[` et `]C, D[` se croisent strictement en un point intérieur.',
      starter: 'def segments_se_coupent(A, B, C, D):\n    pass\n',
      hint: '`C` et `D` doivent être strictement de part et d\'autre de `(AB)` (`orient(A, B, C) * orient(A, B, D) < 0`), ET `A` et `B` strictement de part et d\'autre de `(CD)`.',
      solution: 'def segments_se_coupent(A, B, C, D):\n    def det(p, q, r):\n        return (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])\n    return det(A, B, C) * det(A, B, D) < 0 and det(C, D, A) * det(C, D, B) < 0\n',
      tests: [
        { args: [[0, 0], [2, 2], [0, 2], [2, 0]], expected: true },
        { args: [[0, 0], [1, 1], [2, 2], [3, 3]], expected: false },
        { args: [[0, 0], [4, 0], [2, 1], [2, 3]], expected: false, hidden: true }
      ]
    },
    {
      id: 'cc203', title: 'Point à l\'intérieur d\'un polygone (Ray Casting)', concours: 'Centrale-Supélec', year: 2024,
      theme: 'BDD, Automates & Géométrie', difficulty: 3, complexity: 'O(n)', fn: 'point_dans_polygone',
      statement: 'Écrire `point_dans_polygone(pt, poly)` décidant si le point strictement hors-frontière `pt = [px, py]` est à l\'intérieur du polygone simple `poly` par la méthode du lancer de rayon horizontal vers $+\\infty$.',
      starter: 'def point_dans_polygone(pt, poly):\n    pass\n',
      hint: 'Comptez la parité du nombre d\'arêtes `(A, B)` qui croisent la demi-droite horizontale à droite de `pt` (`(y1 > py) != (y2 > py)` et `px < x_inter`).',
      solution: 'def point_dans_polygone(pt, poly):\n    px, py = pt\n    dedans = False\n    n = len(poly)\n    for i in range(n):\n        x1, y1 = poly[i]\n        x2, y2 = poly[(i + 1) % n]\n        if (y1 > py) != (y2 > py):\n            x_inter = x1 + (py - y1) * (x2 - x1) / (y2 - y1)\n            if px < x_inter:\n                dedans = not dedans\n    return dedans\n',
      tests: [
        { args: [[1, 1], [[0, 0], [4, 0], [4, 4], [0, 4]]], expected: true },
        { args: [[5, 2], [[0, 0], [4, 0], [4, 4], [0, 4]]], expected: false },
        { args: [[2, 2], [[0, 0], [4, 0], [4, 4], [2, 1], [0, 4]]], expected: false, hidden: true }
      ]
    },
    {
      id: 'cc204', title: 'Sélection, projection et tri SQL (SELECT ... WHERE ... ORDER BY)', concours: 'e3a-Polytech', year: 2023,
      theme: 'BDD, Automates & Géométrie', difficulty: 1, complexity: 'O(n log n)', fn: 'requete_sql',
      statement: 'Étant donné une table d\'élèves `T` (dicts avec `"nom"`, `"filiere"`, `"note"`), écrire `requete_sql(T, filiere, note_min)` qui renvoie la liste des noms des élèves de `filiere` ayant `note >= note_min`, triés par note décroissante puis nom croissant.',
      starter: 'def requete_sql(T, filiere, note_min):\n    pass\n',
      hint: 'Filtrez par compréhension puis triez avec `key=lambda r: (-r["note"], r["nom"])`.',
      solution: 'def requete_sql(T, filiere, note_min):\n    filt = [r for r in T if r["filiere"] == filiere and r["note"] >= note_min]\n    filt.sort(key=lambda r: (-r["note"], r["nom"]))\n    return [r["nom"] for r in filt]\n',
      tests: [
        { args: [[{ nom: 'Bob', filiere: 'MP', note: 14 }, { nom: 'Ada', filiere: 'MP', note: 18 }, { nom: 'Zoe', filiere: 'PC', note: 19 }, { nom: 'Leo', filiere: 'MP', note: 9 }], 'MP', 12], expected: ['Ada', 'Bob'] },
        { args: [[{ nom: 'A', filiere: 'PSI', note: 10 }], 'MP', 10], expected: [], hidden: true }
      ]
    },
    {
      id: 'cc205', title: 'Détection d\'expression régulière simple (automate . et *)', concours: 'X-ENS', year: 2024,
      theme: 'BDD, Automates & Géométrie', difficulty: 4, complexity: 'O(n·m)', fn: 'regex_match',
      statement: 'Implémenter `regex_match(s, p)` qui vérifie si toute la chaîne `s` correspond au motif `p` supportant `.` (n\'importe quel caractère) et `*` (zéro ou plusieurs répétitions du caractère précédent).',
      starter: 'def regex_match(s, p):\n    pass\n',
      hint: 'Mémoïsez `(i, j)`. Si `j + 1 < len(p) and p[j + 1] == "*"`, soit on saute le motif `x*` (`(i, j + 2)`), soit si le premier caractère matche on consomme `s[i]` (`(i + 1, j)`).',
      solution: 'def regex_match(s, p):\n    memo = {}\n    def dp(i, j):\n        if (i, j) in memo:\n            return memo[(i, j)]\n        if j == len(p):\n            return i == len(s)\n        premier = i < len(s) and (p[j] == s[i] or p[j] == ".")\n        if j + 1 < len(p) and p[j + 1] == "*":\n            ans = dp(i, j + 2) or (premier and dp(i + 1, j))\n        else:\n            ans = premier and dp(i + 1, j + 1)\n        memo[(i, j)] = ans\n        return ans\n    return dp(0, 0)\n',
      tests: [
        { args: ['aab', 'c*a*b'], expected: true },
        { args: ['mississippi', 'mis*is*p*.'], expected: false },
        { args: ['ab', '.*'], expected: true, hidden: true }
      ]
    }
  ];
});

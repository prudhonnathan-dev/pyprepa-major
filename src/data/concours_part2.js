// PyPrépa Major — Banque Concours Partie 2 (Exercices 68 à 134)
// Thèmes : Piles & Files (12), Dictionnaires & Hachage (12), Matrices & Images (15), Calcul Numérique (15), Arbres & ABR (13)

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.CONCOURS_PART2 = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  return [
    // ================= 6. PILES, FILES & STRUCTURES LINÉAIRES (12) =================
    {
      id: 'cc068', title: 'Conversion infixe vers postfixe (Shunting-Yard)', concours: 'X-ENS', year: 2022,
      theme: 'Piles & Files', difficulty: 3, complexity: 'O(n)', fn: 'infixe_vers_postfixe',
      statement: 'Écrire `infixe_vers_postfixe(tokens)` qui convertit une expression arithmétique tokenisée (entiers, `+`, `-`, `*`, `/`, `(`, `)`) en Notation Polonaise Inversée (liste de tokens) par l\'algorithme de Dijkstra (Shunting-Yard).',
      starter: 'def infixe_vers_postfixe(tokens):\n    pass\n',
      hint: 'Priorités : `{"+": 1, "-": 1, "*": 2, "/": 2}`. Empilez `(`, dépilez vers la sortie tant que le sommet a priorité `>=` à l\'opérateur courant.',
      solution: 'def infixe_vers_postfixe(tokens):\n    prio = {"+": 1, "-": 1, "*": 2, "/": 2}\n    sortie, pile = [], []\n    for t in tokens:\n        if t == "(":\n            pile.append(t)\n        elif t == ")":\n            while pile and pile[-1] != "(":\n                sortie.append(pile.pop())\n            pile.pop()\n        elif t in prio:\n            while pile and pile[-1] in prio and prio[pile[-1]] >= prio[t]:\n                sortie.append(pile.pop())\n            pile.append(t)\n        else:\n            sortie.append(t)\n    while pile:\n        sortie.append(pile.pop())\n    return sortie\n',
      tests: [
        { args: [['3', '+', '4', '*', '2']], expected: ['3', '4', '2', '*', '+'] },
        { args: [['(', '3', '+', '4', ')', '*', '2']], expected: ['3', '4', '+', '2', '*'] },
        { args: [['10', '-', '3', '-', '2']], expected: ['10', '3', '-', '2', '-'], hidden: true }
      ]
    },
    {
      id: 'cc069', title: 'Plus grand rectangle dans un histogramme', concours: 'X-ENS', year: 2023,
      theme: 'Piles & Files', difficulty: 3, complexity: 'O(n)', fn: 'plus_grand_rectangle',
      statement: 'Étant donné les hauteurs `H` des barres d\'un histogramme (largeur 1), calculer l\'aire du plus grand rectangle inscrit dans l\'histogramme en $O(n)$ grâce à une pile monotone.',
      starter: 'def plus_grand_rectangle(H):\n    pass\n',
      hint: 'Ajoutez une sentinelle `0` à la fin de `H`. Maintenez une pile d\'indices de hauteurs croissantes : quand `h < H[pile[-1]]`, dépilez la hauteur et calculez sa largeur `i - pile[-1] - 1`.',
      solution: 'def plus_grand_rectangle(H):\n    pile = []\n    best = 0\n    hauteurs = H + [0]\n    for i, h in enumerate(hauteurs):\n        while pile and hauteurs[pile[-1]] > h:\n            ht = hauteurs[pile.pop()]\n            larg = i if not pile else i - pile[-1] - 1\n            if ht * larg > best:\n                best = ht * larg\n        pile.append(i)\n    return best\n',
      tests: [{ args: [[2, 1, 5, 6, 2, 3]], expected: 10 }, { args: [[2, 4]], expected: 4 }, { args: [[6, 2, 5, 4, 5, 1, 6]], expected: 12, hidden: true }]
    },
    {
      id: 'cc070', title: 'Prochain plus grand élément (Pile monotone)', concours: 'Mines-Ponts', year: 2022,
      theme: 'Piles & Files', difficulty: 2, complexity: 'O(n)', fn: 'prochain_plus_grand',
      statement: 'Pour chaque élément `L[i]`, trouver le premier élément strictement supérieur situé à sa droite dans `L` (ou `-1` s\'il n\'en existe pas), en $O(n)$.',
      starter: 'def prochain_plus_grand(L):\n    pass\n',
      hint: 'Maintenez une pile d\'indices en attente de leur prochain plus grand élément : dès que `L[i] > L[pile[-1]]`, résolvez `res[pile.pop()] = L[i]`.',
      solution: 'def prochain_plus_grand(L):\n    res = [-1] * len(L)\n    pile = []\n    for i, x in enumerate(L):\n        while pile and L[pile[-1]] < x:\n            res[pile.pop()] = x\n        pile.append(i)\n    return res\n',
      tests: [{ args: [[4, 5, 2, 25]], expected: [5, 25, 25, -1] }, { args: [[3, 2, 1]], expected: [-1, -1, -1] }, { args: [[2, 1, 2, 4, 3]], expected: [4, 2, 4, -1, -1], hidden: true }]
    },
    {
      id: 'cc071', title: 'File implémentée avec deux piles', concours: 'CCINP', year: 2021,
      theme: 'Piles & Files', difficulty: 2, complexity: 'O(1) amorti', fn: 'simuler_file_deux_piles',
      statement: 'Simulez une file FIFO à l\'aide de deux piles `entree` et `sortie` sur une liste d\'opérations `ops` (`("E", x)` pour enfiler `x`, `("D",)` pour défiler). Renvoyer la liste des éléments défilés dans l\'ordre.',
      starter: 'def simuler_file_deux_piles(ops):\n    entree, sortie = [], []\n    pass\n',
      hint: 'Pour `("D",)`, si `sortie` est vide, transvasez toute `entree` dans `sortie` avec `while entree: sortie.append(entree.pop())`, puis dépilez `sortie`.',
      solution: 'def simuler_file_deux_piles(ops):\n    entree, sortie, res = [], [], []\n    for op in ops:\n        if op[0] == "E":\n            entree.append(op[1])\n        else:\n            if not sortie:\n                while entree:\n                    sortie.append(entree.pop())\n            res.append(sortie.pop())\n    return res\n',
      tests: [
        { args: [[['E', 1], ['E', 2], ['D'], ['E', 3], ['D'], ['D']]], expected: [1, 2, 3] },
        { args: [[['E', 10], ['D'], ['E', 20], ['E', 30], ['D']]], expected: [10, 20], hidden: true }
      ]
    },
    {
      id: 'cc072', title: 'Pile avec minimum en O(1)', concours: 'Centrale-Supélec', year: 2021,
      theme: 'Piles & Files', difficulty: 2, complexity: 'O(1) par op', fn: 'executer_min_pile',
      statement: 'Exécuter une suite d\'opérations sur une pile : `["push", x]`, `["pop"]`, `["min"]` (en $O(1)$). Renvoyer la liste des valeurs retournées par toutes les opérations `"min"`.',
      starter: 'def executer_min_pile(ops):\n    pass\n',
      hint: 'Maintenez une seconde pile `mins` contenant le minimum courant à chaque hauteur de pile.',
      solution: 'def executer_min_pile(ops):\n    pile, mins, res = [], [], []\n    for op in ops:\n        if op[0] == "push":\n            x = op[1]\n            pile.append(x)\n            mins.append(x if not mins else min(x, mins[-1]))\n        elif op[0] == "pop":\n            pile.pop()\n            mins.pop()\n        elif op[0] == "min":\n            res.append(mins[-1])\n    return res\n',
      tests: [
        { args: [[['push', 5], ['push', 2], ['min'], ['push', 7], ['pop'], ['pop'], ['min']]], expected: [2, 5] },
        { args: [[['push', 3], ['push', 3], ['pop'], ['min']]], expected: [3], hidden: true }
      ]
    },
    {
      id: 'cc073', title: 'Problème de Josèphe (survivant)', concours: 'Mines-Ponts', year: 2021,
      theme: 'Piles & Files', difficulty: 2, complexity: 'O(n)', fn: 'josephe',
      statement: '`n` personnes numérotées `0 .. n-1` sont en cercle. On élimine une personne toutes les `k` personnes ($k \\ge 1$) jusqu\'à ce qu\'il n\'en reste qu\'une. Écrire `josephe(n, k)` renvoyant le numéro du survivant.',
      starter: 'def josephe(n, k):\n    pass\n',
      hint: 'Formule de récurrence magique en $O(n)$ : `J(1, k) = 0`, `J(m, k) = (J(m - 1, k) + k) % m` (ou simulation avec `deque`).',
      solution: 'def josephe(n, k):\n    pos = 0\n    for m in range(2, n + 1):\n        pos = (pos + k) % m\n    return pos\n',
      tests: [{ args: [5, 2], expected: 2 }, { args: [7, 3], expected: 3 }, { args: [1, 5], expected: 0 }, { args: [10, 4], expected: 4, hidden: true }]
    },
    {
      id: 'cc074', title: 'Portée boursière (Stock Span)', concours: 'BCE/ECRICOME', year: 2022,
      theme: 'Piles & Files', difficulty: 2, complexity: 'O(n)', fn: 'stock_span',
      statement: 'Pour chaque jour `i`, la portée `span[i]` est le nombre maximal de jours consécutifs se terminant en `i` (inclus) où le cours était $\\le \\text{prix}[i]$. Écrire `stock_span(prix)` en $O(n)$.',
      starter: 'def stock_span(prix):\n    pass\n',
      hint: 'Pile monotone décroissante d\'indices : dépilez tant que `prix[pile[-1]] <= prix[i]`, alors `span[i] = i - pile[-1]` (ou `i + 1` si pile vide).',
      solution: 'def stock_span(prix):\n    pile = []\n    res = []\n    for i, p in enumerate(prix):\n        while pile and prix[pile[-1]] <= p:\n            pile.pop()\n        res.append(i + 1 if not pile else i - pile[-1])\n        pile.append(i)\n    return res\n',
      tests: [{ args: [[100, 80, 60, 70, 60, 75, 85]], expected: [1, 1, 1, 2, 1, 4, 6] }, { args: [[10, 20, 30]], expected: [1, 2, 3], hidden: true }]
    },
    {
      id: 'cc075', title: 'Simplification de chemin Unix', concours: 'CCINP', year: 2023,
      theme: 'Piles & Files', difficulty: 2, complexity: 'O(n)', fn: 'simplifier_chemin',
      statement: 'Écrire `simplifier_chemin(chemin)` qui normalise un chemin absolu Unix (gère `//`, `.`, `..` et supprime le `/` final sauf à la racine `"/"`). Ex : `"/a/./b/../../c/"` → `"/c"`.',
      starter: 'def simplifier_chemin(chemin):\n    pass\n',
      hint: 'Découpez avec `.split("/")` et utilisez une pile : ignorez `""` et `"."`, dépilez pour `".."` si non vide, empilez le reste.',
      solution: 'def simplifier_chemin(chemin):\n    pile = []\n    for p in chemin.split("/"):\n        if p == "" or p == ".":\n            continue\n        elif p == "..":\n            if pile:\n                pile.pop()\n        else:\n            pile.append(p)\n    return "/" + "/".join(pile)\n',
      tests: [{ args: ['/a/./b/../../c/'], expected: '/c' }, { args: ['/../'], expected: '/' }, { args: ['/home//foo/bar/..'], expected: '/home/foo', hidden: true }]
    },
    {
      id: 'cc076', title: 'Tri d\'une pile avec une pile auxiliaire', concours: 'e3a-Polytech', year: 2022,
      theme: 'Piles & Files', difficulty: 2, complexity: 'O(n²)', fn: 'trier_pile',
      statement: 'Écrire `trier_pile(pile)` qui renvoie la pile triée (plus grand élément au sommet, soit à la fin de la liste) en n\'utilisant que les opérations de pile (`.append()`, `.pop()`, `[-1]`) et une pile auxiliaire `aux`.',
      starter: 'def trier_pile(pile):\n    pass\n',
      hint: 'Copiez `p = pile[:]`. Dépilez `x = p.pop()`, remettez dans `p` tous les éléments de `aux` qui sont `> x`, puis empilez `x` dans `aux`.',
      solution: 'def trier_pile(pile):\n    p = pile[:]\n    aux = []\n    while p:\n        x = p.pop()\n        while aux and aux[-1] > x:\n            p.append(aux.pop())\n        aux.append(x)\n    return aux\n',
      tests: [{ args: [[34, 3, 31, 98, 92, 23]], expected: [3, 23, 31, 34, 92, 98] }, { args: [[1]], expected: [1], hidden: true }]
    },
    {
      id: 'cc077', title: 'Validation de balises HTML simplifiées', concours: 'Centrale-Supélec', year: 2021,
      theme: 'Piles & Files', difficulty: 2, complexity: 'O(n)', fn: 'balises_valides',
      statement: 'On donne une liste de balises ouvrantes `"<tag>"` et fermantes `"</tag>"` (ex : `["<div>", "<p>", "</p>", "</div>"]`). Écrire `balises_valides(balises)` renvoyant `True` si l\'imbrication est correcte.',
      starter: 'def balises_valides(balises):\n    pass\n',
      hint: 'Si une balise commence par `"</"`, vérifiez que le nom correspond au sommet de la pile.',
      solution: 'def balises_valides(balises):\n    pile = []\n    for b in balises:\n        if b.startswith("</"):\n            nom = b[2:-1]\n            if not pile or pile.pop() != nom:\n                return False\n        else:\n            pile.append(b[1:-1])\n    return len(pile) == 0\n',
      tests: [
        { args: [['<div>', '<p>', '</p>', '</div>']], expected: true },
        { args: [['<div>', '<p>', '</div>', '</p>']], expected: false },
        { args: [['<a>', '</a>', '<b>']], expected: false, hidden: true }
      ]
    },
    {
      id: 'cc078', title: 'Simulation de guichet (temps d\'attente moyen)', concours: 'Banque PT', year: 2022,
      theme: 'Piles & Files', difficulty: 2, complexity: 'O(n)', fn: 'temps_attente_moyen', tol: 1e-5,
      statement: 'Des clients arrivent par ordre croissant d\'instant `arrivee` avec une durée de service `duree` : `clients = [(t_arr, duree), ...]`. Un seul guichet les sert dans l\'ordre FIFO. Renvoyer le temps d\'attente moyen avant le début du service.',
      starter: 'def temps_attente_moyen(clients):\n    pass\n',
      hint: 'Maintenez `libre` (instant où le guichet se libère). Le client commence à `debut = max(libre, t_arr)`, attend `debut - t_arr`, et `libre = debut + duree`.',
      solution: 'def temps_attente_moyen(clients):\n    if not clients:\n        return 0.0\n    libre = 0\n    total = 0\n    for arr, dur in clients:\n        debut = max(libre, arr)\n        total += debut - arr\n        libre = debut + dur\n    return total / len(clients)\n',
      tests: [
        { args: [[[0, 5], [2, 3], [4, 2]]], expected: 2.33333333 },
        { args: [[[0, 2], [5, 3]]], expected: 0.0, hidden: true }
      ]
    },
    {
      id: 'cc079', title: 'Décodage de chaîne imbriquée 3[a2[bc]]', concours: 'Mines-Ponts', year: 2024,
      theme: 'Piles & Files', difficulty: 3, complexity: 'O(taille sortie)', fn: 'decoder_chaine',
      statement: 'Écrire `decoder_chaine(s)` qui décode des motifs répétés imbriqués du type `"3[a2[c]]"` → `"accaccacc"`.',
      starter: 'def decoder_chaine(s):\n    pass\n',
      hint: 'Maintenez une pile de paires `(prefixe_courant, multiplicateur)`. Sur `[` empilez et réinitialisez ; sur `]` dépilez et concaténez `pref + mult * cur`.',
      solution: 'def decoder_chaine(s):\n    pile = []\n    cur = ""\n    k = 0\n    for c in s:\n        if c.isdigit():\n            k = k * 10 + int(c)\n        elif c == "[":\n            pile.append((cur, k))\n            cur, k = "", 0\n        elif c == "]":\n            pref, mult = pile.pop()\n            cur = pref + cur * mult\n        else:\n            cur += c\n    return cur\n',
      tests: [{ args: ['3[a]2[bc]'], expected: 'aaabcbc' }, { args: ['3[a2[c]]'], expected: 'accaccacc' }, { args: ['2[abc]3[cd]ef'], expected: 'abcabccdcdcdef', hidden: true }]
    },

    // ================= 7. DICTIONNAIRES, HACHAGE & ENSEMBLES (12) =================
    {
      id: 'cc080', title: 'Plus longue sous-chaîne sans caractère répété', concours: 'Mines-Ponts', year: 2022,
      theme: 'Dictionnaires & Hachage', difficulty: 2, complexity: 'O(n)', fn: 'plus_longue_sans_rep',
      statement: 'Écrire `plus_longue_sans_rep(s)` renvoyant la longueur de la plus longue sous-chaîne contiguë de `s` dont tous les caractères sont distincts, en $O(n)$.',
      starter: 'def plus_longue_sans_rep(s):\n    pass\n',
      hint: 'Fenêtre glissante avec dictionnaire `dernier[c] = indice`. Si `c` a déjà été vu à un indice `>= debut`, avancez `debut = dernier[c] + 1`.',
      solution: 'def plus_longue_sans_rep(s):\n    dernier = {}\n    debut = best = 0\n    for i, c in enumerate(s):\n        if c in dernier and dernier[c] >= debut:\n            debut = dernier[c] + 1\n        dernier[c] = i\n        if i - debut + 1 > best:\n            best = i - debut + 1\n    return best\n',
      tests: [{ args: ['abcabcbb'], expected: 3 }, { args: ['bbbbb'], expected: 1 }, { args: ['pwwkew'], expected: 3 }, { args: [''], expected: 0, hidden: true }]
    },
    {
      id: 'cc081', title: 'Sous-tableaux de somme égale à k (Sommes préfixes)', concours: 'X-ENS', year: 2023,
      theme: 'Dictionnaires & Hachage', difficulty: 3, complexity: 'O(n)', fn: 'nb_sous_tableaux_somme',
      statement: 'Étant donné une liste d\'entiers (positifs, nuls ou négatifs) `L` et un entier `k`, compter le nombre de tranches contiguës non vides de somme exactement `k`, en $O(n)$.',
      starter: 'def nb_sous_tableaux_somme(L, k):\n    pass\n',
      hint: 'Comptez les fréquences des sommes préfixes `S` vues jusqu\'ici (initialisé à `{0: 1}`). À chaque étape, ajoutez `freq.get(S - k, 0)` !',
      solution: 'def nb_sous_tableaux_somme(L, k):\n    freq = {0: 1}\n    s = 0\n    total = 0\n    for x in L:\n        s += x\n        total += freq.get(s - k, 0)\n        freq[s] = freq.get(s, 0) + 1\n    return total\n',
      tests: [{ args: [[1, 1, 1], 2], expected: 2 }, { args: [[1, 2, 3], 3], expected: 2 }, { args: [[1, -1, 0], 0], expected: 3, hidden: true }]
    },
    {
      id: 'cc082', title: 'Plus longue suite d\'entiers consécutifs en O(n)', concours: 'X-ENS', year: 2021,
      theme: 'Dictionnaires & Hachage', difficulty: 3, complexity: 'O(n)', fn: 'plus_longue_consecutive',
      statement: 'Étant donné une liste non triée `L`, trouver la longueur de la plus longue suite d\'entiers consécutifs (ex : `[100, 4, 200, 1, 3, 2]` → `4` pour `1, 2, 3, 4`) en $O(n)$ sans trier.',
      starter: 'def plus_longue_consecutive(L):\n    pass\n',
      hint: 'Mettez `L` dans un `set` `S`. Ne démarrez un comptage depuis `x` que si `x - 1 not in S` (début de séquence) !',
      solution: 'def plus_longue_consecutive(L):\n    S = set(L)\n    best = 0\n    for x in S:\n        if x - 1 not in S:\n            cur = x\n            while cur in S:\n                cur += 1\n            if cur - x > best:\n                best = cur - x\n    return best\n',
      tests: [{ args: [[100, 4, 200, 1, 3, 2]], expected: 4 }, { args: [[0, 3, 7, 2, 5, 8, 4, 6, 0, 1]], expected: 9 }, { args: [[]], expected: 0, hidden: true }]
    },
    {
      id: 'cc083', title: 'Regroupement d\'anagrammes en classes', concours: 'CCINP', year: 2023,
      theme: 'Dictionnaires & Hachage', difficulty: 2, complexity: 'O(n·k log k)', fn: 'grouper_anagrammes',
      statement: 'Écrire `grouper_anagrammes(mots)` qui regroupe les mots anagrammes entre eux. Pour une sortie canonique, chaque groupe doit être trié alphabétiquement et la liste des groupes triée par son premier mot.',
      starter: 'def grouper_anagrammes(mots):\n    pass\n',
      hint: 'Utilisez `"".join(sorted(mot))` comme clé canonique d\'un dictionnaire.',
      solution: 'def grouper_anagrammes(mots):\n    d = {}\n    for m in mots:\n        cle = "".join(sorted(m))\n        if cle not in d:\n            d[cle] = []\n        d[cle].append(m)\n    groupes = [sorted(g) for g in d.values()]\n    return sorted(groupes, key=lambda g: g[0])\n',
      tests: [
        { args: [['eat', 'tea', 'tan', 'ate', 'nat', 'bat']], expected: [['ate', 'eat', 'tea'], ['bat'], ['nat', 'tan']] },
        { args: [['a']], expected: [['a']], hidden: true }
      ]
    },
    {
      id: 'cc084', title: 'Simulation d\'un cache LRU', concours: 'Centrale-Supélec', year: 2024,
      theme: 'Dictionnaires & Hachage', difficulty: 3, complexity: 'O(1) / op', fn: 'simuler_lru',
      statement: 'Un cache LRU (Least Recently Used) de capacité `cap` exécute des opérations `["put", k, v]` et `["get", k]` (renvoyant la valeur ou `-1`). Chaque accès rend la clé la plus récente ; en cas de dépassement, la moins récemment utilisée est évincée. Renvoyer la liste des résultats de tous les `"get"`.',
      starter: 'def simuler_lru(cap, ops):\n    pass\n',
      hint: 'En Python 3.7+, un `dict` conserve l\'ordre d\'insertion ! Supprimer puis réinsérer une clé la déplace en fin (plus récente), et la première clé est la plus ancienne.',
      solution: 'def simuler_lru(cap, ops):\n    cache = {}\n    res = []\n    for op in ops:\n        if op[0] == "get":\n            k = op[1]\n            if k in cache:\n                v = cache.pop(k)\n                cache[k] = v\n                res.append(v)\n            else:\n                res.append(-1)\n        else:\n            k, v = op[1], op[2]\n            if k in cache:\n                cache.pop(k)\n            elif len(cache) >= cap:\n                vieux = list(cache.keys())[0]\n                cache.pop(vieux)\n            cache[k] = v\n    return res\n',
      tests: [
        { args: [2, [['put', 1, 10], ['put', 2, 20], ['get', 1], ['put', 3, 30], ['get', 2], ['get', 3]]], expected: [10, -1, 30] },
        { args: [2, [['put', 1, 1], ['put', 2, 2], ['put', 1, 100], ['put', 3, 3], ['get', 1], ['get', 2]]], expected: [100, -1], hidden: true }
      ]
    },
    {
      id: 'cc085', title: 'Mots isomorphes (bijection de caractères)', concours: 'CCINP', year: 2022,
      theme: 'Dictionnaires & Hachage', difficulty: 2, complexity: 'O(n)', fn: 'sont_isomorphes',
      statement: 'Deux chaînes `s` et `t` de même longueur sont isomorphes s\'il existe une bijection entre les caractères de `s` et ceux de `t` transformant `s` en `t` (ex : `"egg"` et `"add"` → `True`, `"foo"` et `"bar"` → `False`).',
      starter: 'def sont_isomorphes(s, t):\n    pass\n',
      hint: 'Vérifiez l\'injectivité dans LES DEUX SENS avec deux dictionnaires `s_vers_t` et `t_vers_s` !',
      solution: 'def sont_isomorphes(s, t):\n    if len(s) != len(t):\n        return False\n    st, ts = {}, {}\n    for a, b in zip(s, t):\n        if (a in st and st[a] != b) or (b in ts and ts[b] != a):\n            return False\n        st[a] = b\n        ts[b] = a\n    return True\n',
      tests: [{ args: ['egg', 'add'], expected: true }, { args: ['foo', 'bar'], expected: false }, { args: ['ab', 'aa'], expected: false }, { args: ['paper', 'title'], expected: true, hidden: true }]
    },
    {
      id: 'cc086', title: 'Index inversé d\'un corpus de documents', concours: 'Centrale-Supélec', year: 2022,
      theme: 'Dictionnaires & Hachage', difficulty: 2, complexity: 'O(N)', fn: 'index_inverse',
      statement: 'Étant donné une liste de documents `docs` (chaînes de mots séparés par des espaces), construire un dictionnaire associant à chaque mot en minuscules la liste triée des indices de documents (sans doublon) où il apparaît.',
      starter: 'def index_inverse(docs):\n    pass\n',
      hint: 'Pour chaque document `(i, texte)`, parcourez `set(texte.lower().split())` et ajoutez `i` dans `idx[mot]`.',
      solution: 'def index_inverse(docs):\n    idx = {}\n    for i, doc in enumerate(docs):\n        for mot in set(doc.lower().split()):\n            if mot not in idx:\n                idx[mot] = []\n            idx[mot].append(i)\n    for k in idx:\n        idx[k].sort()\n    return idx\n',
      tests: [
        { args: [['Le chat dort', 'Le chien court', 'Un chat court']], expected: { le: [0, 1], chat: [0, 2], dort: [0], chien: [1], court: [1, 2], un: [2] } },
        { args: [['python python']], expected: { python: [0] }, hidden: true }
      ]
    },
    {
      id: 'cc087', title: 'Indice de Jaccard entre deux textes', concours: 'Agro-Véto', year: 2022,
      theme: 'Dictionnaires & Hachage', difficulty: 1, complexity: 'O(n + m)', fn: 'jaccard', tol: 1e-5,
      statement: 'L\'indice de Jaccard entre les ensembles de mots `A` et `B` (en minuscules) vaut $|A \\cap B| / |A \\cup B|$ (et `1.0` si les deux sont vides). Écrire `jaccard(t1, t2)`.',
      starter: 'def jaccard(t1, t2):\n    pass\n',
      hint: 'Utilisez `set(t1.lower().split())` et les opérateurs `&` et `|`.',
      solution: 'def jaccard(t1, t2):\n    a = set(t1.lower().split())\n    b = set(t2.lower().split())\n    if not a and not b:\n        return 1.0\n    return len(a & b) / len(a | b)\n',
      tests: [{ args: ['le chat noir', 'le chien noir'], expected: 0.5 }, { args: ['a b', 'c d'], expected: 0.0 }, { args: ['', ''], expected: 1.0, hidden: true }]
    },
    {
      id: 'cc088', title: 'Détection de cycle dans une suite fonctionnelle (ρ de Pollard / Floyd)', concours: 'Mines-Ponts', year: 2023,
      theme: 'Dictionnaires & Hachage', difficulty: 2, complexity: 'O(μ + λ)', fn: 'longueur_cycle_suite',
      statement: 'On définit une suite $u_0 = x_0$, $u_{k+1} = f(u_k)$ prenant ses valeurs dans un ensemble fini. Écrire `longueur_cycle_suite(f, x0)` renvoyant `(mu, lam)` où `mu` est la longueur de la prépériode et `lam` la longueur du cycle.',
      starter: 'def longueur_cycle_suite(f, x0):\n    pass\n',
      hint: 'Stockez chaque valeur vue avec son rang dans un dictionnaire `vu = {}` : dès que `x in vu`, `mu = vu[x]` et `lam = rang - vu[x]` !',
      solution: 'def longueur_cycle_suite(f, x0):\n    vu = {}\n    x = x0\n    k = 0\n    while x not in vu:\n        vu[x] = k\n        x = f(x)\n        k += 1\n    return (vu[x], k - vu[x])\n',
      tests: [
        { code: 'longueur_cycle_suite(lambda x: (x * x + 1) % 7, 2)', expected: { __tuple: [1, 1] } },
        { code: 'longueur_cycle_suite(lambda x: (x * x + 1) % 11, 2)', expected: { __tuple: [2, 2] } },
        { code: 'longueur_cycle_suite(lambda x: (x + 2) % 6, 0)', expected: { __tuple: [0, 3] } },
        { code: 'longueur_cycle_suite(lambda x: 5 if x == 5 else x + 1, 1)', expected: { __tuple: [4, 1] }, hidden: true }
      ]
    },
    {
      id: 'cc089', title: 'Table de hachage à sondage linéaire', concours: 'X-ENS', year: 2021,
      theme: 'Dictionnaires & Hachage', difficulty: 2, complexity: 'O(1) moyen', fn: 'hachage_lineaire',
      statement: 'Dans une table de taille `m` initialement remplie de `None`, on insère chaque entier `x` de `cles` à la première case libre en partant de `x % m` (sondage linéaire `(h + k) % m`). Renvoyer la table finale.',
      starter: 'def hachage_lineaire(cles, m):\n    pass\n',
      hint: 'Pour chaque `x`, démarrez à `idx = x % m` et faites `while table[idx] is not None: idx = (idx + 1) % m`.',
      solution: 'def hachage_lineaire(cles, m):\n    table = [None] * m\n    for x in cles:\n        idx = x % m\n        while table[idx] is not None:\n            idx = (idx + 1) % m\n        table[idx] = x\n    return table\n',
      tests: [{ args: [[10, 20, 15, 7], 5], expected: [10, 20, 15, 7, null] }, { args: [[4, 9], 5], expected: [9, null, null, null, 4], hidden: true }]
    },
    {
      id: 'cc090', title: 'Intersection ordonnée de k ensembles', concours: 'e3a-Polytech', year: 2023,
      theme: 'Dictionnaires & Hachage', difficulty: 1, complexity: 'O(N)', fn: 'intersection_multiple',
      statement: 'Écrire `intersection_multiple(listes)` qui renvoie la liste triée des éléments présents dans **toutes** les sous-listes de `listes` (ou `[]` si `listes` est vide).',
      starter: 'def intersection_multiple(listes):\n    pass\n',
      hint: 'Initialisez `commun = set(listes[0])` puis faites `commun = commun & set(L)` pour chaque liste suivante.',
      solution: 'def intersection_multiple(listes):\n    if not listes:\n        return []\n    commun = set(listes[0])\n    for L in listes[1:]:\n        commun = commun & set(L)\n    return sorted(commun)\n',
      tests: [{ args: [[[1, 2, 3, 4], [2, 3, 5], [3, 2, 8]]], expected: [2, 3] }, { args: [[[1, 2], [3, 4]]], expected: [] }, { args: [[]], expected: [], hidden: true }]
    },
    {
      id: 'cc091', title: 'Nombre heureux (détection de boucle)', concours: 'BCE/ECRICOME', year: 2021,
      theme: 'Dictionnaires & Hachage', difficulty: 1, complexity: 'O(log n)', fn: 'est_heureux',
      statement: 'Un entier est *heureux* si en remplaçant répétitivement le nombre par la somme des carrés de ses chiffres, on atteint `1` (sinon on boucle indéfiniment). Écrire `est_heureux(n)`.',
      starter: 'def est_heureux(n):\n    pass\n',
      hint: 'Mémorisez les nombres déjà vus dans un `set` `vus` pour détecter une boucle et renvoyer `False`.',
      solution: 'def est_heureux(n):\n    vus = set()\n    while n != 1 and n not in vus:\n        vus.add(n)\n        s = 0\n        while n > 0:\n            d = n % 10\n            s += d * d\n            n //= 10\n        n = s\n    return n == 1\n',
      tests: [{ args: [19], expected: true }, { args: [2], expected: false }, { args: [7], expected: true, hidden: true }]
    },

    // ================= 8. MATRICES, ALGÈBRE LINÉAIRE & IMAGES (15) =================
    {
      id: 'cc092', title: 'Produit matriciel A × B', concours: 'e3a-Polytech', year: 2021,
      theme: 'Matrices & Images', difficulty: 1, complexity: 'O(n·m·p)', fn: 'produit_matrices',
      statement: 'Écrire `produit_matrices(A, B)` qui calcule le produit matriciel $C = A \\times B$ de deux matrices compatibles ($n \\times m$ et $m \\times p$).',
      starter: 'def produit_matrices(A, B):\n    pass\n',
      hint: '`C[i][j] = sum(A[i][k] * B[k][j] for k in range(m))`.',
      solution: 'def produit_matrices(A, B):\n    n, m, p = len(A), len(B), len(B[0])\n    return [[sum(A[i][k] * B[k][j] for k in range(m)) for j in range(p)] for i in range(n)]\n',
      tests: [
        { args: [[[1, 2], [3, 4]], [[5, 6], [7, 8]]], expected: [[19, 22], [43, 50]] },
        { args: [[[1, 2, 3]], [[4], [5], [6]]], expected: [[32]], hidden: true }
      ]
    },
    {
      id: 'cc093', title: 'Rotation d\'image carrée de 90° horaire', concours: 'CCINP', year: 2022,
      theme: 'Matrices & Images', difficulty: 2, complexity: 'O(n²)', fn: 'rotation_90',
      statement: 'Écrire `rotation_90(M)` qui renvoie une nouvelle matrice $n \\times n$ obtenue en tournant `M` de $90^\\circ$ dans le sens horaire.',
      starter: 'def rotation_90(M):\n    pass\n',
      hint: 'Transposer puis inverser chaque ligne : `R[i][j] = M[n - 1 - j][i]`.',
      solution: 'def rotation_90(M):\n    n = len(M)\n    return [[M[n - 1 - j][i] for j in range(n)] for i in range(n)]\n',
      tests: [
        { args: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], expected: [[7, 4, 1], [8, 5, 2], [9, 6, 3]] },
        { args: [[[1, 2], [3, 4]]], expected: [[3, 1], [4, 2]], hidden: true }
      ]
    },
    {
      id: 'cc094', title: 'Parcours en spirale d\'une matrice', concours: 'Mines-Ponts', year: 2022,
      theme: 'Matrices & Images', difficulty: 2, complexity: 'O(n·m)', fn: 'parcours_spirale',
      statement: 'Écrire `parcours_spirale(M)` qui renvoie la liste des éléments de la matrice rectangulaire `M` parcourus en spirale dans le sens horaire depuis `(0, 0)`.',
      starter: 'def parcours_spirale(M):\n    pass\n',
      hint: 'Maintenez 4 bornes `haut, bas, gauche, droite` et réduisez-les après chaque bord parcouru.',
      solution: 'def parcours_spirale(M):\n    if not M or not M[0]:\n        return []\n    h, b, g, d = 0, len(M) - 1, 0, len(M[0]) - 1\n    res = []\n    while h <= b and g <= d:\n        for j in range(g, d + 1): res.append(M[h][j])\n        h += 1\n        for i in range(h, b + 1): res.append(M[i][d])\n        d -= 1\n        if h <= b:\n            for j in range(d, g - 1, -1): res.append(M[b][j])\n            b -= 1\n        if g <= d:\n            for i in range(b, h - 1, -1): res.append(M[i][g])\n            g += 1\n    return res\n',
      tests: [
        { args: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], expected: [1, 2, 3, 6, 9, 8, 7, 4, 5] },
        { args: [[[1, 2, 3, 4], [5, 6, 7, 8]]], expected: [1, 2, 3, 4, 8, 7, 6, 5], hidden: true }
      ]
    },
    {
      id: 'cc095', title: 'Nombre d\'îles (Composantes connexes en grille 2D)', concours: 'Centrale-Supélec', year: 2023,
      theme: 'Matrices & Images', difficulty: 2, complexity: 'O(n·m)', fn: 'compter_iles',
      statement: 'Dans une grille binaire (`1` = terre, `0` = eau, 4-connexité haut/bas/gauche/droite), écrire `compter_iles(grille)` renvoyant le nombre d\'îles distinctes (sans modifier `grille`).',
      starter: 'def compter_iles(grille):\n    pass\n',
      hint: 'Pour chaque case `1` non encore visitée, incrémentez le compteur et lancez un BFS/DFS pour marquer toute l\'île.',
      solution: 'from collections import deque\ndef compter_iles(grille):\n    if not grille:\n        return 0\n    n, m = len(grille), len(grille[0])\n    vus = set()\n    iles = 0\n    for i in range(n):\n        for j in range(m):\n            if grille[i][j] == 1 and (i, j) not in vus:\n                iles += 1\n                q = deque([(i, j)])\n                vus.add((i, j))\n                while q:\n                    r, c = q.popleft()\n                    for dr, dc in ((-1,0),(1,0),(0,-1),(0,1)):\n                        nr, nc = r + dr, c + dc\n                        if 0 <= nr < n and 0 <= nc < m and grille[nr][nc] == 1 and (nr, nc) not in vus:\n                            vus.add((nr, nc))\n                            q.append((nr, nc))\n    return iles\n',
      tests: [
        { args: [[[1, 1, 0, 0], [1, 0, 0, 1], [0, 0, 1, 1]]], expected: 2 },
        { args: [[[1, 0, 1], [0, 1, 0], [1, 0, 1]]], expected: 5 },
        { args: [[[0, 0], [0, 0]]], expected: 0, hidden: true }
      ]
    },
    {
      id: 'cc096', title: 'Remplissage par diffusion (Pot de peinture / Flood Fill)', concours: 'CCINP', year: 2021,
      theme: 'Matrices & Images', difficulty: 2, complexity: 'O(n·m)', fn: 'flood_fill',
      statement: 'Écrire `flood_fill(img, r, c, nouvelle_couleur)` qui renvoie une copie de l\'image 2D `img` où toute la zone 4-connexe de même couleur que `(r, c)` est repeinte avec `nouvelle_couleur`.',
      starter: 'def flood_fill(img, r, c, nouvelle_couleur):\n    pass\n',
      hint: 'Copiez `res = [ligne[:] for ligne in img]`. Si `ancienne == nouvelle_couleur`, renvoyez directement `res` pour éviter une boucle infinie !',
      solution: 'from collections import deque\ndef flood_fill(img, r, c, nouvelle_couleur):\n    res = [l[:] for l in img]\n    n, m = len(res), len(res[0])\n    anc = res[r][c]\n    if anc == nouvelle_couleur:\n        return res\n    q = deque([(r, c)])\n    res[r][c] = nouvelle_couleur\n    while q:\n        i, j = q.popleft()\n        for di, dj in ((-1,0),(1,0),(0,-1),(0,1)):\n            ni, nj = i + di, j + dj\n            if 0 <= ni < n and 0 <= nj < m and res[ni][nj] == anc:\n                res[ni][nj] = nouvelle_couleur\n                q.append((ni, nj))\n    return res\n',
      tests: [
        { args: [[[1, 1, 1], [1, 1, 0], [1, 0, 1]], 1, 1, 2], expected: [[2, 2, 2], [2, 2, 0], [2, 0, 1]] },
        { args: [[[0, 0], [0, 1]], 0, 0, 0], expected: [[0, 0], [0, 1]], hidden: true }
      ]
    },
    {
      id: 'cc097', title: 'Déterminant d\'une matrice par pivot de Gauss', concours: 'Mines-Ponts', year: 2023,
      theme: 'Matrices & Images', difficulty: 3, complexity: 'O(n³)', fn: 'determinant', tol: 1e-5,
      statement: 'Écrire `determinant(A)` qui calcule le déterminant d\'une matrice carrée $n \\times n$ par réduction triangulaire de Gauss avec pivot partiel (sans modifier `A`).',
      starter: 'def determinant(A):\n    pass\n',
      hint: 'Chaque permutation de deux lignes inverse le signe du déterminant ! À la fin, le déterminant est `signe * produit des éléments diagonaux`.',
      solution: 'def determinant(A):\n    n = len(A)\n    M = [[float(x) for x in l] for l in A]\n    det = 1.0\n    for k in range(n):\n        p = max(range(k, n), key=lambda i: abs(M[i][k]))\n        if abs(M[p][k]) < 1e-12:\n            return 0.0\n        if p != k:\n            M[k], M[p] = M[p], M[k]\n            det = -det\n        det *= M[k][k]\n        for i in range(k + 1, n):\n            f = M[i][k] / M[k][k]\n            for j in range(k + 1, n):\n                M[i][j] -= f * M[k][j]\n    return det\n',
      tests: [
        { args: [[[1, 2], [3, 4]]], expected: -2.0 },
        { args: [[[0, 1, 2], [1, 2, 3], [2, 4, 6]]], expected: 0.0 },
        { args: [[[6, 1, 1], [4, -2, 5], [2, 8, 7]]], expected: -306.0, hidden: true }
      ]
    },
    {
      id: 'cc098', title: 'Convolution 2D valide (traitement d\'images)', concours: 'Centrale-Supélec', year: 2022,
      theme: 'Matrices & Images', difficulty: 2, complexity: 'O(n·m·k²)', fn: 'convolution_2d',
      statement: 'Écrire `convolution_2d(img, noyau)` qui applique le produit de convolution (corrélation croisée) valide d\'une image `img` ($H \\times W$) par un noyau `noyau` ($k \\times k$), renvoyant une matrice de taille $(H - k + 1) \\times (W - k + 1)$.',
      starter: 'def convolution_2d(img, noyau):\n    pass\n',
      hint: 'Pour chaque `(i, j)`, `out[i][j] = sum(img[i+u][j+v] * noyau[u][v] for u in range(k) for v in range(k))`.',
      solution: 'def convolution_2d(img, noyau):\n    H, W = len(img), len(img[0])\n    k = len(noyau)\n    return [\n        [sum(img[i + u][j + v] * noyau[u][v] for u in range(k) for v in range(k)) for j in range(W - k + 1)]\n        for i in range(H - k + 1)\n    ]\n',
      tests: [
        { args: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]], [[1, 0], [0, 1]]], expected: [[6, 8], [12, 14]] },
        { args: [[[2, 2, 2], [2, 2, 2], [2, 2, 2]], [[1, 1, 1], [1, 1, 1], [1, 1, 1]]], expected: [[18]], hidden: true }
      ]
    },
    {
      id: 'cc099', title: 'Vérification d\'un carré magique', concours: 'e3a-Polytech', year: 2022,
      theme: 'Matrices & Images', difficulty: 1, complexity: 'O(n²)', fn: 'est_carre_magique',
      statement: 'Une matrice carrée $n \\times n$ est un carré magique normal si elle contient exactement les entiers $1 \\dots n^2$ et si toutes les lignes, toutes les colonnes et les 2 diagonales ont la même somme. Écrire `est_carre_magique(M)`.',
      starter: 'def est_carre_magique(M):\n    pass\n',
      hint: 'Vérifiez d\'abord `{x for l in M for x in l} == set(range(1, n*n + 1))`, puis comparez toutes les sommes à `cible = sum(M[0])`.',
      solution: 'def est_carre_magique(M):\n    n = len(M)\n    if {x for l in M for x in l} != set(range(1, n * n + 1)):\n        return False\n    cible = sum(M[0])\n    for i in range(n):\n        if sum(M[i]) != cible or sum(M[k][i] for k in range(n)) != cible:\n            return False\n    if sum(M[i][i] for i in range(n)) != cible or sum(M[i][n - 1 - i] for i in range(n)) != cible:\n        return False\n    return True\n',
      tests: [
        { args: [[[8, 1, 6], [3, 5, 7], [4, 9, 2]]], expected: true },
        { args: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], expected: false },
        { args: [[[5, 5], [5, 5]]], expected: false, hidden: true }
      ]
    },
    {
      id: 'cc100', title: 'Matrice creuse (Produit matrice-vecteur format COO)', concours: 'Banque PT', year: 2023,
      theme: 'Matrices & Images', difficulty: 2, complexity: 'O(nnz)', fn: 'produit_creux',
      statement: 'Une matrice creuse $n \\times m$ est stockée sous forme de liste de triplets `(i, j, valeur)` des coefficients non nuls. Écrire `produit_creux(n, entries, x)` renvoyant le vecteur $y = Ax$ de taille `n` en $O(\\text{nnz})$.',
      starter: 'def produit_creux(n, entries, x):\n    pass\n',
      hint: 'Initialisez `y = [0] * n`, puis pour chaque `(i, j, val)` dans `entries`, ajoutez `val * x[j]` à `y[i]`.',
      solution: 'def produit_creux(n, entries, x):\n    y = [0] * n\n    for i, j, val in entries:\n        y[i] += val * x[j]\n    return y\n',
      tests: [
        { args: [3, [[0, 1, 2], [2, 0, 5], [2, 2, -1]], [3, 4, 10]], expected: [8, 0, 5] },
        { args: [2, [], [1, 2]], expected: [0, 0], hidden: true }
      ]
    },
    {
      id: 'cc101', title: 'Puissance rapide d\'une matrice A^k', concours: 'Mines-Ponts', year: 2021,
      theme: 'Matrices & Images', difficulty: 2, complexity: 'O(n³ log k)', fn: 'puissance_matrice',
      statement: 'Écrire `puissance_matrice(A, k)` qui calcule $A^k$ ($k \\ge 0$) pour une matrice carrée `A` par exponentiation rapide.',
      starter: 'def puissance_matrice(A, k):\n    pass\n',
      hint: 'Initialisez `res` à la matrice identité $I_n$ et `base` à une copie de `A`, puis appliquez l\'exponentiation binaire.',
      solution: 'def puissance_matrice(A, k):\n    n = len(A)\n    def mul(X, Y):\n        return [[sum(X[i][t] * Y[t][j] for t in range(n)) for j in range(n)] for i in range(n)]\n    res = [[1 if i == j else 0 for j in range(n)] for i in range(n)]\n    base = [l[:] for l in A]\n    while k > 0:\n        if k % 2 == 1:\n            res = mul(res, base)\n        base = mul(base, base)\n        k //= 2\n    return res\n',
      tests: [
        { args: [[[1, 1], [1, 0]], 5], expected: [[8, 5], [5, 3]] },
        { args: [[[2, 0], [0, 3]], 0], expected: [[1, 0], [0, 1]], hidden: true }
      ]
    },
    {
      id: 'cc102', title: 'Seuillage binaire & histogramme d\'image PGM', concours: 'CCINP', year: 2021,
      theme: 'Matrices & Images', difficulty: 1, complexity: 'O(n·m)', fn: 'seuillage_image',
      statement: 'Écrire `seuillage_image(img, seuil)` renvoyant une nouvelle matrice de même taille où chaque pixel $\\ge \\text{seuil}$ vaut `255` et les autres `0`.',
      starter: 'def seuillage_image(img, seuil):\n    pass\n',
      hint: 'Double compréhension : `[[255 if p >= seuil else 0 for p in ligne] for ligne in img]`.',
      solution: 'def seuillage_image(img, seuil):\n    return [[255 if p >= seuil else 0 for p in ligne] for ligne in img]\n',
      tests: [
        { args: [[[50, 130], [200, 127]], 128], expected: [[0, 255], [255, 0]] },
        { args: [[[10, 20]], 10], expected: [[255, 255]], hidden: true }
      ]
    },
    {
      id: 'cc103', title: 'Somme de sous-matrice en O(1) via image intégrale', concours: 'X-ENS', year: 2022,
      theme: 'Matrices & Images', difficulty: 3, complexity: 'O(n·m + q)', fn: 'sommes_rectangles',
      statement: 'On donne une matrice `M` et une liste de requêtes `[r1, c1, r2, c2]` (coins inclus). Renvoyer la liste des sommes des sous-matrices correspondantes en construisant d\'abord le tableau des sommes préfixes 2D `S`.',
      starter: 'def sommes_rectangles(M, requetes):\n    pass\n',
      hint: '`S[i+1][j+1] = M[i][j] + S[i][j+1] + S[i+1][j] - S[i][j]`. Une requête vaut `S[r2+1][c2+1] - S[r1][c2+1] - S[r2+1][c1] + S[r1][c1]`.',
      solution: 'def sommes_rectangles(M, requetes):\n    n, m = len(M), len(M[0])\n    S = [[0] * (m + 1) for _ in range(n + 1)]\n    for i in range(n):\n        for j in range(m):\n            S[i + 1][j + 1] = M[i][j] + S[i][j + 1] + S[i + 1][j] - S[i][j]\n    return [S[r2 + 1][c2 + 1] - S[r1][c2 + 1] - S[r2 + 1][c1] + S[r1][c1] for r1, c1, r2, c2 in requetes]\n',
      tests: [
        { args: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]], [[0, 0, 1, 1], [1, 1, 2, 2], [0, 0, 2, 2]]], expected: [12, 28, 45] },
        { args: [[[5]], [[0, 0, 0, 0]]], expected: [5], hidden: true }
      ]
    },
    {
      id: 'cc104', title: 'Résolution d\'un système triangulaire supérieur (Remontée)', concours: 'Banque PT', year: 2021,
      theme: 'Matrices & Images', difficulty: 2, complexity: 'O(n²)', fn: 'remontee_triangulaire', tol: 1e-5,
      statement: 'Écrire `remontee_triangulaire(U, B)` qui résout $UX = B$ où `U` est triangulaire supérieure à diagonale non nulle.',
      starter: 'def remontee_triangulaire(U, B):\n    pass\n',
      hint: 'Calculez `X[i]` de `i = n - 1` jusqu\'à `0` : `X[i] = (B[i] - sum(U[i][j] * X[j] for j in range(i+1, n))) / U[i][i]`.',
      solution: 'def remontee_triangulaire(U, B):\n    n = len(B)\n    X = [0.0] * n\n    for i in range(n - 1, -1, -1):\n        s = sum(U[i][j] * X[j] for j in range(i + 1, n))\n        X[i] = (B[i] - s) / U[i][i]\n    return X\n',
      tests: [
        { args: [[[2, 1, -1], [0, 3, 2], [0, 0, 4]], [5, 13, 8]], expected: [2.0, 3.0, 2.0] },
        { args: [[[4, 2], [0, 5]], [10, 15]], expected: [1.0, 3.0], hidden: true }
      ]
    },
    {
      id: 'cc105', title: 'Matrice de Vandermonde', concours: 'BCE/ECRICOME', year: 2023,
      theme: 'Matrices & Images', difficulty: 1, complexity: 'O(n·d)', fn: 'vandermonde',
      statement: 'Écrire `vandermonde(X, d)` qui renvoie la matrice de taille `len(X) × d` dont la ligne `i` est `[1, X[i], X[i]**2, ..., X[i]**(d-1)]`.',
      starter: 'def vandermonde(X, d):\n    pass\n',
      hint: '`[[x ** j for j in range(d)] for x in X]` (ou par multiplication itérative pour éviter `**`).',
      solution: 'def vandermonde(X, d):\n    return [[x ** j for j in range(d)] for x in X]\n',
      tests: [{ args: [[1, 2, 3], 3], expected: [[1, 1, 1], [1, 2, 4], [1, 3, 9]] }, { args: [[0, 5], 2], expected: [[1, 0], [1, 5]], hidden: true }]
    },
    {
      id: 'cc106', title: 'Détection de contours par gradient discret (Sobel simplifié)', concours: 'Centrale-Supélec', year: 2021,
      theme: 'Matrices & Images', difficulty: 2, complexity: 'O(n·m)', fn: 'gradient_image', tol: 1e-5,
      statement: 'Pour chaque pixel intérieur `(i, j)` d\'une image `img` ($H \\ge 3, W \\ge 3$), la norme du gradient discret est $\\sqrt{(img[i][j+1] - img[i][j-1])^2 + (img[i+1][j] - img[i-1][j])^2}$. Renvoyer la matrice $(H-2) \\times (W-2)$ des normes.',
      starter: 'import math\n\ndef gradient_image(img):\n    pass\n',
      hint: 'Parcourez `i` de `1` à `H - 2` et `j` de `1` à `W - 2` et utilisez `math.hypot(gx, gy)`.',
      solution: 'import math\ndef gradient_image(img):\n    H, W = len(img), len(img[0])\n    return [\n        [math.hypot(img[i][j + 1] - img[i][j - 1], img[i + 1][j] - img[i - 1][j]) for j in range(1, W - 1)]\n        for i in range(1, H - 1)\n    ]\n',
      tests: [
        { args: [[[0, 0, 0], [0, 0, 3], [0, 4, 0]]], expected: [[5.0]] },
        { args: [[[1, 1, 1], [1, 1, 1], [1, 1, 1]]], expected: [[0.0]], hidden: true }
      ]
    },

    // ================= 9. CALCUL NUMÉRIQUE & ANALYSE (15) =================
    {
      id: 'cc107', title: 'Zéro d\'une fonction par dichotomie', concours: 'CCINP', year: 2021,
      theme: 'Calcul Numérique', difficulty: 1, complexity: 'O(log((b-a)/eps))', fn: 'dichotomie_zero', tol: 1e-5,
      statement: 'Soit `f` continue sur `[a, b]` avec `f(a) * f(b) <= 0`. Écrire `dichotomie_zero(f, a, b, eps)` qui renvoie une valeur approchée d\'un zéro de `f` à `eps` près.',
      starter: 'def dichotomie_zero(f, a, b, eps=1e-7):\n    pass\n',
      hint: 'Tant que `b - a > 2 * eps`, posez `m = (a + b) / 2` et choisissez le demi-intervalle où `f` change de signe (`f(a) * f(m) <= 0`).',
      solution: 'def dichotomie_zero(f, a, b, eps=1e-7):\n    fa = f(a)\n    while b - a > 2 * eps:\n        m = (a + b) / 2\n        fm = f(m)\n        if fm == 0:\n            return m\n        if fa * fm <= 0:\n            b = m\n        else:\n            a, fa = m, fm\n    return (a + b) / 2\n',
      tests: [
        { code: 'dichotomie_zero(lambda x: x*x - 2, 1, 2, 1e-7)', expected: Math.SQRT2 },
        { code: 'dichotomie_zero(lambda x: x**3 - x - 2, 1, 2, 1e-7)', expected: 1.5213797, hidden: true }
      ]
    },
    {
      id: 'cc108', title: 'Méthode de la sécante', concours: 'Centrale-Supélec', year: 2022,
      theme: 'Calcul Numérique', difficulty: 2, complexity: 'Ordre φ ≈ 1.618', fn: 'secante', tol: 1e-5,
      statement: 'Sans connaître la dérivée $f\'$, la méthode de la sécante itère $x_{k+1} = x_k - f(x_k) \\frac{x_k - x_{k-1}}{f(x_k) - f(x_{k-1})}$. Écrire `secante(f, x0, x1, eps)` jusqu\'à $|x_{k+1} - x_k| < \\text{eps}$.',
      starter: 'def secante(f, x0, x1, eps=1e-8):\n    pass\n',
      hint: 'Attention à arrêter si `abs(f(x1) - f(x0)) < 1e-15` ou `abs(f(x1)) < eps`.',
      solution: 'def secante(f, x0, x1, eps=1e-8):\n    a, b = float(x0), float(x1)\n    fa, fb = f(a), f(b)\n    for _ in range(500):\n        if abs(fb) < eps or abs(fb - fa) < 1e-15:\n            return b\n        c = b - fb * (b - a) / (fb - fa)\n        if abs(c - b) < eps:\n            return c\n        a, fa, b, fb = b, fb, c, f(c)\n    return b\n',
      tests: [
        { code: 'secante(lambda x: x*x - 2, 1.0, 2.0, 1e-8)', expected: Math.SQRT2 },
        { code: 'secante(lambda x: x**3 - 8, 1.0, 3.0, 1e-8)', expected: 2.0, hidden: true }
      ]
    },
    {
      id: 'cc109', title: 'Intégration par la méthode des trapèzes', concours: 'e3a-Polytech', year: 2022,
      theme: 'Calcul Numérique', difficulty: 1, complexity: 'O(n), err O(h²)', fn: 'trapezes', tol: 1e-4,
      statement: 'Écrire `trapezes(f, a, b, n)` qui approche $\\int_a^b f(x)\\,dx$ par la méthode des trapèzes composites sur `n` subdivisions égales.',
      starter: 'def trapezes(f, a, b, n):\n    pass\n',
      hint: '`h = (b - a) / n`, somme $= h \\cdot (\\frac{f(a) + f(b)}{2} + \\sum_{k=1}^{n-1} f(a + kh))$.',
      solution: 'def trapezes(f, a, b, n):\n    h = (b - a) / n\n    s = 0.5 * (f(a) + f(b))\n    for k in range(1, n):\n        s += f(a + k * h)\n    return s * h\n',
      tests: [
        { code: 'trapezes(lambda x: x*x, 0, 1, 200)', expected: 1 / 3 },
        { code: 'trapezes(lambda x: 2*x + 1, 0, 3, 10)', expected: 12.0, hidden: true }
      ]
    },
    {
      id: 'cc110', title: 'Intégration par rectangles au point milieu', concours: 'Banque PT', year: 2021,
      theme: 'Calcul Numérique', difficulty: 1, complexity: 'O(n), err O(h²)', fn: 'point_milieu', tol: 1e-4,
      statement: 'Écrire `point_milieu(f, a, b, n)` approchant $\\int_a^b f(x)\\,dx$ en évaluant `f` au centre de chacun des `n` sous-intervalles.',
      starter: 'def point_milieu(f, a, b, n):\n    pass\n',
      hint: 'Centre du $k$-ème intervalle : `a + (k + 0.5) * h`.',
      solution: 'def point_milieu(f, a, b, n):\n    h = (b - a) / n\n    return h * sum(f(a + (k + 0.5) * h) for k in range(n))\n',
      tests: [
        { code: 'point_milieu(lambda x: x*x, 0, 1, 100)', expected: 1 / 3 },
        { code: 'point_milieu(lambda x: x, 0, 4, 20)', expected: 8.0, hidden: true }
      ]
    },
    {
      id: 'cc111', title: 'EDO par méthode d\'Euler explicite (liste des points)', concours: 'CCINP', year: 2022,
      theme: 'Calcul Numérique', difficulty: 1, complexity: 'O(n)', fn: 'euler_explicite', tol: 1e-4,
      statement: 'Résoudre $y\'(t) = F(t, y)$, $y(t_0) = y_0$ sur $[t_0, t_1]$ en `n` pas par Euler explicite. Renvoyer la liste `[y_0, y_1, ..., y_n]` de longueur `n + 1`.',
      starter: 'def euler_explicite(F, t0, y0, t1, n):\n    pass\n',
      hint: '`h = (t1 - t0) / n`, `y = y + h * F(t, y)`, `t += h`.',
      solution: 'def euler_explicite(F, t0, y0, t1, n):\n    h = (t1 - t0) / n\n    t, y = float(t0), float(y0)\n    res = [y]\n    for _ in range(n):\n        y = y + h * F(t, y)\n        t += h\n        res.append(y)\n    return res\n',
      tests: [
        { code: 'euler_explicite(lambda t, y: y, 0, 1, 1, 2)', expected: [1.0, 1.5, 2.25] },
        { code: 'euler_explicite(lambda t, y: 2*t, 0, 0, 1, 2)', expected: [0.0, 0.0, 0.5], hidden: true }
      ]
    },
    {
      id: 'cc112', title: 'EDO par méthode de Runge-Kutta d\'ordre 4 (RK4)', concours: 'Mines-Ponts', year: 2023,
      theme: 'Calcul Numérique', difficulty: 3, complexity: 'O(n), err O(h⁴)', fn: 'rk4', tol: 1e-5,
      statement: 'Écrire `rk4(F, t0, y0, t1, n)` qui renvoie la valeur finale approchée $y(t_1)$ de l\'EDO $y\' = F(t, y)$ par la méthode RK4 en `n` pas.',
      starter: 'def rk4(F, t0, y0, t1, n):\n    pass\n',
      hint: '$k_1=F(t,y)$, $k_2=F(t+h/2, y+hk_1/2)$, $k_3=F(t+h/2, y+hk_2/2)$, $k_4=F(t+h, y+hk_3)$, puis $y \\leftarrow y + \\frac{h}{6}(k_1 + 2k_2 + 2k_3 + k_4)$.',
      solution: 'def rk4(F, t0, y0, t1, n):\n    h = (t1 - t0) / n\n    t, y = float(t0), float(y0)\n    for _ in range(n):\n        k1 = F(t, y)\n        k2 = F(t + 0.5 * h, y + 0.5 * h * k1)\n        k3 = F(t + 0.5 * h, y + 0.5 * h * k2)\n        k4 = F(t + h, y + h * k3)\n        y += (h / 6.0) * (k1 + 2 * k2 + 2 * k3 + k4)\n        t += h\n    return y\n',
      tests: [
        { code: 'rk4(lambda t, y: y, 0, 1, 1, 20)', expected: Math.E },
        { code: 'rk4(lambda t, y: -2*y, 0, 1, 1, 20)', expected: Math.exp(-2), hidden: true }
      ]
    },
    {
      id: 'cc113', title: 'Évaluation de polynôme par méthode de Horner', concours: 'e3a-Polytech', year: 2021,
      theme: 'Calcul Numérique', difficulty: 1, complexity: 'O(d)', fn: 'horner', tol: 1e-6,
      statement: 'Un polynôme $P(x) = a_0 + a_1 x + \\dots + a_d x^d$ est représenté par `coeffs = [a_0, a_1, ..., a_d]`. Écrire `horner(coeffs, x)` qui évalue $P(x)$ en $d$ multiplications par le schéma de Horner.',
      starter: 'def horner(coeffs, x):\n    pass\n',
      hint: 'Parcourez `coeffs` à l\'envers (`reversed(coeffs)`) : `res = res * x + c`.',
      solution: 'def horner(coeffs, x):\n    res = 0\n    for c in reversed(coeffs):\n        res = res * x + c\n    return res\n',
      tests: [{ args: [[1, 2, 3], 2], expected: 17 }, { args: [[5], 10], expected: 5 }, { args: [[], 3], expected: 0, hidden: true }]
    },
    {
      id: 'cc114', title: 'Interpolation polynomiale de Lagrange', concours: 'Centrale-Supélec', year: 2023,
      theme: 'Calcul Numérique', difficulty: 2, complexity: 'O(n²)', fn: 'lagrange', tol: 1e-5,
      statement: 'Étant donné les abscisses distinctes `X` et ordonnées `Y`, écrire `lagrange(X, Y, x)` évaluant en `x` l\'unique polynôme de degré $< n$ passant par les points `(X[i], Y[i])`.',
      starter: 'def lagrange(X, Y, x):\n    pass\n',
      hint: '$P(x) = \\sum_{i} y_i \\prod_{j \\ne i} \\frac{x - x_j}{x_i - x_j}$.',
      solution: 'def lagrange(X, Y, x):\n    n = len(X)\n    total = 0.0\n    for i in range(n):\n        terme = Y[i]\n        for j in range(n):\n            if j != i:\n                terme *= (x - X[j]) / (X[i] - X[j])\n        total += terme\n    return total\n',
      tests: [
        { args: [[0, 1, 2], [0, 1, 4], 3], expected: 9.0 },
        { args: [[-1, 0, 1], [1, 0, 1], 0.5], expected: 0.25, hidden: true }
      ]
    },
    {
      id: 'cc115', title: 'Dérivation et produit de polynômes', concours: 'CCINP', year: 2023,
      theme: 'Calcul Numérique', difficulty: 2, complexity: 'O(d1·d2)', fn: 'produit_polynomes',
      statement: 'Écrire `produit_polynomes(P, Q)` calculant le produit de deux polynômes représentés par leurs coefficients croissants `[a_0, ..., a_d]` (en supprimant les zéros dominants inutiles, sauf `[0]` pour le polynôme nul).',
      starter: 'def produit_polynomes(P, Q):\n    pass\n',
      hint: '`R[i + j] += P[i] * Q[j]`, puis retirez les zéros en fin de liste tant que `len(R) > 1 and R[-1] == 0`.',
      solution: 'def produit_polynomes(P, Q):\n    if not P or not Q:\n        return [0]\n    R = [0] * (len(P) + len(Q) - 1)\n    for i, a in enumerate(P):\n        for j, b in enumerate(Q):\n            R[i + j] += a * b\n    while len(R) > 1 and R[-1] == 0:\n        R.pop()\n    return R\n',
      tests: [{ args: [[1, 1], [1, -1]], expected: [1, 0, -1] }, { args: [[2, 3], [4, 5]], expected: [8, 22, 15] }, { args: [[0], [1, 2, 3]], expected: [0], hidden: true }]
    },
    {
      id: 'cc116', title: 'Régression linéaire par moindres carrés', concours: 'BCE/ECRICOME', year: 2023,
      theme: 'Calcul Numérique', difficulty: 2, complexity: 'O(n)', fn: 'regression_lineaire', tol: 1e-5,
      statement: 'Écrire `regression_lineaire(X, Y)` renvoyant le couple `(a, b)` de la droite $y = ax + b$ minimisant $\\sum (y_i - (ax_i + b))^2$ : $a = \\text{Cov}(X, Y) / \\text{Var}(X)$, $b = \\bar{y} - a\\bar{x}$.',
      starter: 'def regression_lineaire(X, Y):\n    pass\n',
      hint: 'Calculez `mx = sum(X)/n`, `my = sum(Y)/n`, `cov = sum((x-mx)*(y-my) ...)`, `var = sum((x-mx)**2 ...)`.',
      solution: 'def regression_lineaire(X, Y):\n    n = len(X)\n    mx, my = sum(X) / n, sum(Y) / n\n    cov = sum((x - mx) * (y - my) for x, y in zip(X, Y))\n    var = sum((x - mx) ** 2 for x in X)\n    a = cov / var\n    b = my - a * mx\n    return (a, b)\n',
      tests: [
        { args: [[1, 2, 3, 4], [3, 5, 7, 9]], expected: { __tuple: [2.0, 1.0] } },
        { args: [[0, 1, 2], [1, 2, 2]], expected: { __tuple: [0.5, 1.16666667] }, hidden: true }
      ]
    },
    {
      id: 'cc117', title: 'Méthode du point fixe', concours: 'Agro-Véto', year: 2021,
      theme: 'Calcul Numérique', difficulty: 1, complexity: 'O(k)', fn: 'point_fixe', tol: 1e-5,
      statement: 'Écrire `point_fixe(g, x0, eps, max_iter)` qui itère $x_{k+1} = g(x_k)$ jusqu\'à $|x_{k+1} - x_k| < \\text{eps}$ (en au plus `max_iter` itérations) et renvoie la limite approchée.',
      starter: 'def point_fixe(g, x0, eps=1e-7, max_iter=1000):\n    pass\n',
      hint: 'À chaque étape, calculez `x1 = g(x)`, testez `abs(x1 - x) < eps`, puis `x = x1`.',
      solution: 'def point_fixe(g, x0, eps=1e-7, max_iter=1000):\n    x = float(x0)\n    for _ in range(max_iter):\n        x1 = g(x)\n        if abs(x1 - x) < eps:\n            return x1\n        x = x1\n    return x\n',
      tests: [
        { code: 'import math; point_fixe(math.cos, 0.5, 1e-7, 200)', expected: 0.73908513 },
        { code: 'point_fixe(lambda x: 0.5 * (x + 2 / x), 1.0, 1e-8, 100)', expected: Math.SQRT2, hidden: true }
      ]
    },
    {
      id: 'cc118', title: 'Système proie-prédateur (Lotka-Volterra par Euler 2D)', concours: 'Agro-Véto', year: 2024,
      theme: 'Calcul Numérique', difficulty: 2, complexity: 'O(n)', fn: 'lotka_volterra', tol: 1e-4,
      statement: 'Résoudre le système couplé $x\' = a x - b x y$, $y\' = -c y + d x y$ depuis `(x0, y0)` sur `n` pas de taille `h` par Euler explicite. Renvoyer le couple final `(x, y)`.',
      starter: 'def lotka_volterra(x0, y0, a, b, c, d, h, n):\n    pass\n',
      hint: 'Calculez `nx = x + h * (a*x - b*x*y)` et `ny = y + h * (-c*y + d*x*y)` **simultanément** (à partir des anciennes valeurs `x, y`) !',
      solution: 'def lotka_volterra(x0, y0, a, b, c, d, h, n):\n    x, y = float(x0), float(y0)\n    for _ in range(n):\n        x, y = x + h * (a * x - b * x * y), y + h * (-c * y + d * x * y)\n    return (x, y)\n',
      tests: [
        { args: [10, 5, 1.0, 0.1, 1.5, 0.075, 0.01, 10], expected: { __tuple: [10.528485, 4.645563] } },
        { args: [20, 10, 1.0, 0.1, 1.5, 0.075, 0.01, 1], expected: { __tuple: [20.0, 10.0] }, hidden: true }
      ]
    },
    {
      id: 'cc119', title: 'Somme compensée de Kahan (stabilité flottante)', concours: 'X-ENS', year: 2023,
      theme: 'Calcul Numérique', difficulty: 3, complexity: 'O(n)', fn: 'somme_kahan', tol: 1e-12,
      statement: 'L\'algorithme de Kahan maintient une compensation d\'erreur `c = 0.0` lors de l\'addition flottante : `y = x - c`, `t = s + y`, `c = (t - s) - y`, `s = t`. Implémenter `somme_kahan(L)`.',
      starter: 'def somme_kahan(L):\n    pass\n',
      hint: 'Suivez exactement les 4 instructions de Kahan à chaque élément `x` de `L` !',
      solution: 'def somme_kahan(L):\n    s = 0.0\n    c = 0.0\n    for x in L:\n        y = x - c\n        t = s + y\n        c = (t - s) - y\n        s = t\n    return s\n',
      tests: [
        { code: 'somme_kahan([0.1] * 100)', expected: 10.0 },
        { code: 'somme_kahan([1e4] + [1e-6] * 1000)', expected: 10000.001, hidden: true }
      ]
    },
    {
      id: 'cc120', title: 'Approximation de π par formule de Machin / Leibniz accélérée', concours: 'Mines-Ponts', year: 2020,
      theme: 'Calcul Numérique', difficulty: 2, complexity: 'O(n)', fn: 'approx_pi_nilakantha', tol: 1e-6,
      statement: 'La série de Nilakantha converge vite vers $\\pi$ : $\\pi = 3 + \\frac{4}{2\\cdot 3\\cdot 4} - \\frac{4}{4\\cdot 5\\cdot 6} + \\frac{4}{6\\cdot 7\\cdot 8} - \\dots$. Écrire `approx_pi_nilakantha(n)` renvoyant la somme partielle avec `n` termes fractionnaires.',
      starter: 'def approx_pi_nilakantha(n):\n    pass\n',
      hint: 'Pour `k` de `1` à `n`, ajoutez `signe * 4 / ((2*k) * (2*k+1) * (2*k+2))` en alternant `signe = -signe`.',
      solution: 'def approx_pi_nilakantha(n):\n    s = 3.0\n    signe = 1.0\n    for k in range(1, n + 1):\n        a = 2 * k\n        s += signe * 4.0 / (a * (a + 1) * (a + 2))\n        signe = -signe\n    return s\n',
      tests: [{ args: [1], expected: 3 + 4 / 24 }, { args: [100], expected: Math.PI, hidden: true }]
    },
    {
      id: 'cc121', title: 'Dérivée centrée d\'ordre 2', concours: 'Banque PT', year: 2022,
      theme: 'Calcul Numérique', difficulty: 1, complexity: 'O(1)', fn: 'derivee_centree', tol: 1e-5,
      statement: 'Écrire `derivee_centree(f, x, h)` approchant $f\'(x)$ par différence finie centrée $\\frac{f(x+h) - f(x-h)}{2h}$ (erreur en $O(h^2)$).',
      starter: 'def derivee_centree(f, x, h=1e-5):\n    pass\n',
      hint: 'Renvoyez `(f(x + h) - f(x - h)) / (2 * h)`.',
      solution: 'def derivee_centree(f, x, h=1e-5):\n    return (f(x + h) - f(x - h)) / (2 * h)\n',
      tests: [
        { code: 'derivee_centree(lambda x: x**3, 2.0, 1e-5)', expected: 12.0 },
        { code: 'import math; derivee_centree(math.sin, 0.0, 1e-5)', expected: 1.0, hidden: true }
      ]
    },

    // ================= 10. ARBRES BINAIRES, ABR & TAS (13) =================
    {
      id: 'cc122', title: 'Hauteur et taille d\'un arbre binaire', concours: 'e3a-Polytech', year: 2021,
      theme: 'Arbres & ABR', difficulty: 1, complexity: 'O(n)', fn: 'taille_et_hauteur',
      statement: 'Un arbre est `None` ou `(val, g, d)`. Écrire `taille_et_hauteur(a)` renvoyant `(taille, hauteur)` avec la convention `hauteur(None) = -1` et `hauteur(feuille) = 0`.',
      starter: 'def taille_et_hauteur(a):\n    pass\n',
      hint: 'Si `a is None`: renvoyez `(0, -1)`. Sinon calculez récursivement sur `g` et `d`.',
      solution: 'def taille_et_hauteur(a):\n    if a is None:\n        return (0, -1)\n    _, g, d = a\n    tg, hg = taille_et_hauteur(g)\n    td, hd = taille_et_hauteur(d)\n    return (1 + tg + td, 1 + max(hg, hd))\n',
      tests: [
        { args: [null], expected: { __tuple: [0, -1] } },
        { args: [{ __tuple: [1, { __tuple: [2, null, null] }, { __tuple: [3, { __tuple: [4, null, null] }, null] }] }], expected: { __tuple: [4, 2] } },
        { args: [{ __tuple: [9, null, null] }], expected: { __tuple: [1, 0] }, hidden: true }
      ]
    },
    {
      id: 'cc123', title: 'Parcours préfixe, infixe et postfixe', concours: 'CCINP', year: 2021,
      theme: 'Arbres & ABR', difficulty: 1, complexity: 'O(n)', fn: 'parcours_postfixe',
      statement: 'Écrire `parcours_postfixe(a)` renvoyant la liste des valeurs d\'un arbre `(val, g, d)` dans l\'ordre postfixe (gauche, droite, racine).',
      starter: 'def parcours_postfixe(a):\n    pass\n',
      hint: 'Si `a is None`: `[]`. Sinon `parcours_postfixe(g) + parcours_postfixe(d) + [v]`.',
      solution: 'def parcours_postfixe(a):\n    if a is None:\n        return []\n    v, g, d = a\n    return parcours_postfixe(g) + parcours_postfixe(d) + [v]\n',
      tests: [
        { args: [{ __tuple: [1, { __tuple: [2, { __tuple: [4, null, null] }, { __tuple: [5, null, null] }] }, { __tuple: [3, null, null] }] }], expected: [4, 5, 2, 3, 1] },
        { args: [null], expected: [], hidden: true }
      ]
    },
    {
      id: 'cc124', title: 'Plus petit ancêtre commun (LCA) dans un ABR', concours: 'Mines-Ponts', year: 2022,
      theme: 'Arbres & ABR', difficulty: 2, complexity: 'O(h)', fn: 'lca_abr',
      statement: 'Étant donné un ABR `a` (en tuples `(v, g, d)`) et deux clés `p` et `q` présentes dans `a`, écrire `lca_abr(a, p, q)` renvoyant la valeur de leur plus bas ancêtre commun en $O(h)$.',
      starter: 'def lca_abr(a, p, q):\n    pass\n',
      hint: 'Si `p` et `q` sont tous deux `< v`, descendez à gauche ; s\'ils sont tous deux `> v`, descendez à droite ; sinon `v` est le LCA !',
      solution: 'def lca_abr(a, p, q):\n    while a is not None:\n        v, g, d = a\n        if p < v and q < v:\n            a = g\n        elif p > v and q > v:\n            a = d\n        else:\n            return v\n',
      tests: [
        { args: [{ __tuple: [6, { __tuple: [2, { __tuple: [0, null, null] }, { __tuple: [4, null, null] }] }, { __tuple: [8, null, null] }] }, 0, 4], expected: 2 },
        { args: [{ __tuple: [6, { __tuple: [2, { __tuple: [0, null, null] }, { __tuple: [4, null, null] }] }, { __tuple: [8, null, null] }] }, 2, 8], expected: 6, hidden: true }
      ]
    },
    {
      id: 'cc125', title: 'Diamètre d\'un arbre binaire en O(n)', concours: 'X-ENS', year: 2023,
      theme: 'Arbres & ABR', difficulty: 3, complexity: 'O(n)', fn: 'diametre_arbre',
      statement: 'Le diamètre d\'un arbre binaire `(v, g, d)` est la longueur (en nombre d\'arêtes) du plus long chemin simple entre deux nœuds quelconques (passant ou non par la racine). Écrire `diametre_arbre(a)` en $O(n)$.',
      starter: 'def diametre_arbre(a):\n    pass\n',
      hint: 'Calculez en une seule passe récursive `(hauteur, meilleur_diametre)` : un chemin passant par le nœud a pour longueur `hg + hd + 2`.',
      solution: 'def diametre_arbre(a):\n    def aux(n):\n        if n is None:\n            return (-1, 0)\n        _, g, d = n\n        hg, dg = aux(g)\n        hd, dd = aux(d)\n        return (1 + max(hg, hd), max(dg, dd, hg + hd + 2))\n    return aux(a)[1]\n',
      tests: [
        { args: [{ __tuple: [1, { __tuple: [2, { __tuple: [4, null, null] }, { __tuple: [5, null, null] }] }, { __tuple: [3, null, null] }] }], expected: 3 },
        { args: [null], expected: 0 },
        { args: [{ __tuple: [1, null, null] }], expected: 0, hidden: true }
      ]
    },
    {
      id: 'cc126', title: 'Vérifier si un arbre binaire est équilibré (AVL)', concours: 'Centrale-Supélec', year: 2022,
      theme: 'Arbres & ABR', difficulty: 2, complexity: 'O(n)', fn: 'est_equilibre',
      statement: 'Un arbre est équilibré (au sens AVL) si en tout nœud, les hauteurs de ses deux sous-arbres diffèrent d\'au plus 1. Écrire `est_equilibre(a)` en $O(n)$.',
      starter: 'def est_equilibre(a):\n    pass\n',
      hint: 'Renvoyez `(est_ok, hauteur)` récursivement pour éviter de recalculer les hauteurs en $O(n^2)$.',
      solution: 'def est_equilibre(a):\n    def aux(n):\n        if n is None:\n            return (True, 0)\n        _, g, d = n\n        okg, hg = aux(g)\n        okd, hd = aux(d)\n        return (okg and okd and abs(hg - hd) <= 1, 1 + max(hg, hd))\n    return aux(a)[0]\n',
      tests: [
        { args: [{ __tuple: [1, { __tuple: [2, null, null] }, { __tuple: [3, null, null] }] }], expected: true },
        { args: [{ __tuple: [1, { __tuple: [2, { __tuple: [3, null, null] }, null] }, null] }], expected: false },
        { args: [null], expected: true, hidden: true }
      ]
    },
    {
      id: 'cc127', title: 'Évaluation d\'un arbre d\'expression arithmétique', concours: 'CCINP', year: 2022,
      theme: 'Arbres & ABR', difficulty: 2, complexity: 'O(n)', fn: 'evaluer_arbre_expr',
      statement: 'Un arbre d\'expression est `(val, g, d)` où les feuilles ont `g = d = None` et un nombre `val`, et les nœuds internes ont `val` dans `"+", "-", "*", "//"`. Écrire `evaluer_arbre_expr(a)`.',
      starter: 'def evaluer_arbre_expr(a):\n    pass\n',
      hint: 'Si `g is None and d is None`, renvoyez `v`. Sinon évaluez `vg = evaluer_arbre_expr(g)` et `vd = evaluer_arbre_expr(d)` et appliquez l\'opérateur `v`.',
      solution: 'def evaluer_arbre_expr(a):\n    v, g, d = a\n    if g is None and d is None:\n        return v\n    vg, vd = evaluer_arbre_expr(g), evaluer_arbre_expr(d)\n    if v == "+": return vg + vd\n    if v == "-": return vg - vd\n    if v == "*": return vg * vd\n    return vg // vd\n',
      tests: [
        { args: [{ __tuple: ['*', { __tuple: ['+', { __tuple: [3, null, null] }, { __tuple: [4, null, null] }] }, { __tuple: [2, null, null] }] }], expected: 14 },
        { args: [{ __tuple: ['-', { __tuple: [10, null, null] }, { __tuple: [3, null, null] }] }], expected: 7, hidden: true }
      ]
    },
    {
      id: 'cc128', title: 'Miroir d\'un arbre binaire', concours: 'e3a-Polytech', year: 2023,
      theme: 'Arbres & ABR', difficulty: 1, complexity: 'O(n)', fn: 'miroir_arbre',
      statement: 'Écrire `miroir_arbre(a)` qui renvoie l\'image miroir de l\'arbre binaire `(v, g, d)` en inversant gauche et droite à chaque nœud.',
      starter: 'def miroir_arbre(a):\n    pass\n',
      hint: 'Si `a is None`: `None`. Sinon `(v, miroir_arbre(d), miroir_arbre(g))`.',
      solution: 'def miroir_arbre(a):\n    if a is None:\n        return None\n    v, g, d = a\n    return (v, miroir_arbre(d), miroir_arbre(g))\n',
      tests: [
        { args: [{ __tuple: [1, { __tuple: [2, null, null] }, { __tuple: [3, { __tuple: [4, null, null] }, null] }] }], expected: { __tuple: [1, { __tuple: [3, null, { __tuple: [4, null, null] }] }, { __tuple: [2, null, null] }] } },
        { args: [null], expected: null, hidden: true }
      ]
    },
    {
      id: 'cc129', title: 'Chemin racine-feuille de somme cible', concours: 'CCINP', year: 2023,
      theme: 'Arbres & ABR', difficulty: 2, complexity: 'O(n)', fn: 'existe_chemin_somme',
      statement: 'Écrire `existe_chemin_somme(a, cible)` renvoyant `True` s\'il existe un chemin de la racine jusqu\'à une **feuille** dont la somme des valeurs vaut exactement `cible`.',
      starter: 'def existe_chemin_somme(a, cible):\n    pass\n',
      hint: 'Attention : une feuille vérifie `g is None and d is None` (ne pas confondre avec un nœud qui n\'a qu\'un seul fils !).',
      solution: 'def existe_chemin_somme(a, cible):\n    if a is None:\n        return False\n    v, g, d = a\n    if g is None and d is None:\n        return v == cible\n    return existe_chemin_somme(g, cible - v) or existe_chemin_somme(d, cible - v)\n',
      tests: [
        { args: [{ __tuple: [5, { __tuple: [4, { __tuple: [11, null, null] }, null] }, { __tuple: [8, null, null] }] }, 20], expected: true },
        { args: [{ __tuple: [1, { __tuple: [2, null, null] }, null] }, 1], expected: false },
        { args: [null, 0], expected: false, hidden: true }
      ]
    },
    {
      id: 'cc130', title: 'Construction d\'un ABR équilibré depuis une liste triée', concours: 'Mines-Ponts', year: 2022,
      theme: 'Arbres & ABR', difficulty: 2, complexity: 'O(n)', fn: 'liste_vers_abr',
      statement: 'Écrire `liste_vers_abr(L)` qui construit un ABR équilibré (en tuples `(v, g, d)`) depuis une liste triée `L` en choisissant toujours `m = len(L) // 2` comme racine.',
      starter: 'def liste_vers_abr(L):\n    pass\n',
      hint: 'Utilisez deux indices `(g, d)` pour éviter les copies de tranches, ou `m = len(L) // 2` : `(L[m], liste_vers_abr(L[:m]), liste_vers_abr(L[m+1:]))`.',
      solution: 'def liste_vers_abr(L):\n    if not L:\n        return None\n    m = len(L) // 2\n    return (L[m], liste_vers_abr(L[:m]), liste_vers_abr(L[m + 1:]))\n',
      tests: [
        { args: [[1, 2, 3]], expected: { __tuple: [2, { __tuple: [1, null, null] }, { __tuple: [3, null, null] }] } },
        { args: [[]], expected: null, hidden: true }
      ]
    },
    {
      id: 'cc131', title: 'k-ème plus petit élément d\'un ABR', concours: 'Centrale-Supélec', year: 2023,
      theme: 'Arbres & ABR', difficulty: 2, complexity: 'O(n)', fn: 'kieme_abr',
      statement: 'Écrire `kieme_abr(a, k)` qui renvoie le `k`-ème plus petit élément (`k` commence à `1`) de l\'ABR `a` (en tuples `(v, g, d)`).',
      starter: 'def kieme_abr(a, k):\n    pass\n',
      hint: 'Le parcours infixe d\'un ABR visite les valeurs par ordre croissant !',
      solution: 'def kieme_abr(a, k):\n    vals = []\n    def infixe(n):\n        if n is None or len(vals) >= k:\n            return\n        v, g, d = n\n        infixe(g)\n        if len(vals) < k:\n            vals.append(v)\n        infixe(d)\n    infixe(a)\n    return vals[k - 1]\n',
      tests: [
        { args: [{ __tuple: [5, { __tuple: [3, { __tuple: [2, null, null] }, { __tuple: [4, null, null] }] }, { __tuple: [6, null, null] }] }, 3], expected: 4 },
        { args: [{ __tuple: [5, { __tuple: [3, null, null] }, { __tuple: [6, null, null] }] }, 1], expected: 3, hidden: true }
      ]
    },
    {
      id: 'cc132', title: 'Coût minimal d\'un arbre de Huffman', concours: 'X-ENS', year: 2022,
      theme: 'Arbres & ABR', difficulty: 2, complexity: 'O(n log n)', fn: 'cout_huffman',
      statement: 'On donne les fréquences `freqs` des symboles d\'un alphabet (taille $\\ge 2$). Écrire `cout_huffman(freqs)` renvoyant le nombre total minimal de bits $\\sum f_i \\cdot \\text{profondeur}_i$ d\'un codage préfixe optimal (Huffman).',
      starter: 'import heapq\n\ndef cout_huffman(freqs):\n    pass\n',
      hint: 'À chaque fusion des deux plus petites fréquences `a` et `b` extraites d\'un tas min, ajoutez `a + b` au coût total et réinsérez `a + b` dans le tas !',
      solution: 'import heapq\ndef cout_huffman(freqs):\n    if len(freqs) <= 1:\n        return 0\n    tas = freqs[:]\n    heapq.heapify(tas)\n    cout = 0\n    while len(tas) > 1:\n        a = heapq.heappop(tas)\n        b = heapq.heappop(tas)\n        cout += a + b\n        heapq.heappush(tas, a + b)\n    return cout\n',
      tests: [{ args: [[5, 9, 12, 13, 16, 45]], expected: 224 }, { args: [[1, 1, 1, 1]], expected: 8 }, { args: [[10, 20]], expected: 30, hidden: true }]
    },
    {
      id: 'cc133', title: 'Arbre binaire parfait / complet en tableau (vérification tas min)', concours: 'Banque PT', year: 2023,
      theme: 'Arbres & ABR', difficulty: 1, complexity: 'O(n)', fn: 'est_tas_min',
      statement: 'Un tableau `T` représente un arbre binaire complet (fils de `i` en `2*i+1` et `2*i+2`). Écrire `est_tas_min(T)` renvoyant `True` ssi `T` vérifie la propriété de tas min (chaque parent $\\le$ ses enfants).',
      starter: 'def est_tas_min(T):\n    pass\n',
      hint: 'Pour tout indice `i` de `1` à `len(T) - 1`, vérifiez `T[(i - 1) // 2] <= T[i]`.',
      solution: 'def est_tas_min(T):\n    for i in range(1, len(T)):\n        if T[(i - 1) // 2] > T[i]:\n            return False\n    return True\n',
      tests: [{ args: [[1, 3, 2, 7, 6, 5, 4]], expected: true }, { args: [[1, 5, 2, 3]], expected: false }, { args: [[]], expected: true, hidden: true }]
    },
    {
      id: 'cc134', title: 'Reconstruction d\'arbre depuis préfixe et infixe', concours: 'X-ENS', year: 2024,
      theme: 'Arbres & ABR', difficulty: 3, complexity: 'O(n²)', fn: 'reconstruire_arbre',
      statement: 'Étant donné les parcours `pref` (préfixe) et `inf` (infixe) d\'un arbre binaire à valeurs distinctes, reconstruire l\'arbre en tuples `(v, g, d)`.',
      starter: 'def reconstruire_arbre(pref, inf):\n    pass\n',
      hint: 'La racine est `r = pref[0]`. Son indice `k = inf.index(r)` donne la taille du sous-arbre gauche (`k` éléments) !',
      solution: 'def reconstruire_arbre(pref, inf):\n    if not pref:\n        return None\n    r = pref[0]\n    k = inf.index(r)\n    return (r, reconstruire_arbre(pref[1:1 + k], inf[:k]), reconstruire_arbre(pref[1 + k:], inf[k + 1:]))\n',
      tests: [
        { args: [[3, 9, 20, 15, 7], [9, 3, 15, 20, 7]], expected: { __tuple: [3, { __tuple: [9, null, null] }, { __tuple: [20, { __tuple: [15, null, null] }, { __tuple: [7, null, null] }] }] } },
        { args: [[], []], expected: null, hidden: true }
      ]
    }
  ];
});

// PyPrépa Major — 12 Ateliers "100% Programme Complet" injectés dans les Unités 1 à 12
// Chaque atelier ne contient QUE des défis où l'étudiant écrit un programme Python complet exécuté et testé automatiquement !

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.PARCOURS_WORKSHOPS = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  return {
    u1: {
      id: 'u1_prog', type: 'lesson', kind: 'code', icon: 'terminal', pureCode: true,
      title: '💻 Programme Complet : Distributeur & Conversions', xp: 40,
      questions: [
        {
          type: 'code_mini', fullProgram: true,
          prompt: '**Programme complet 1/2** — Écris `decomp_monnaie(montant)` qui décompose un entier positif `montant` en nombre minimal de billets/pièces de `[100, 50, 20, 10, 5, 2, 1]` et renvoie la liste des quantités correspondantes (longueur 7). Ex : `decomp_monnaie(187)` $\\to$ `[1, 1, 1, 1, 1, 1, 0]`.',
          hint: 'Parcours la liste des coupures `for c in [100, 50, 20, 10, 5, 2, 1]:`, ajoute `montant // c` au résultat puis mets à jour `montant %= c`.',
          fn: 'decomp_monnaie',
          starter: 'def decomp_monnaie(montant):\n    # Renvoie [nb100, nb50, nb20, nb10, nb5, nb2, nb1]\n    pass\n',
          solution: 'def decomp_monnaie(montant):\n    res = []\n    for c in [100, 50, 20, 10, 5, 2, 1]:\n        res.append(montant // c)\n        montant %= c\n    return res\n',
          tests: [
            { code: 'decomp_monnaie(187)', expected: [1, 1, 1, 1, 1, 1, 0] },
            { code: 'decomp_monnaie(0)', expected: [0, 0, 0, 0, 0, 0, 0] },
            { code: 'decomp_monnaie(253)', expected: [2, 1, 0, 0, 0, 1, 1] }
          ],
          explain: 'Le système euro `{1, 2, 5, 10, 20, 50, 100}` est canonique : les divisions euclidiennes successives `//` et `%` donnent toujours la décomposition optimale.'
        },
        {
          type: 'code_mini', fullProgram: true,
          prompt: '**Programme complet 2/2** — Écris `celsius_vers_fk(c)` qui convertit une température `c` en degrés Celsius vers le tuple `(round(F, 2), round(K, 2))` où $F = \\frac{9}{5} c + 32$ et $K = c + 273.15$.',
          hint: 'Calcule `f = c * 9 / 5 + 32` et `k = c + 273.15`, puis renvoie `(round(f, 2), round(k, 2))`.',
          fn: 'celsius_vers_fk',
          starter: 'def celsius_vers_fk(c):\n    pass\n',
          solution: 'def celsius_vers_fk(c):\n    f = c * 9 / 5 + 32\n    k = c + 273.15\n    return (round(f, 2), round(k, 2))\n',
          tests: [
            { code: 'celsius_vers_fk(0)', expected: { __tuple: [32.0, 273.15] } },
            { code: 'celsius_vers_fk(100)', expected: { __tuple: [212.0, 373.15] } },
            { code: 'celsius_vers_fk(-40)', expected: { __tuple: [-40.0, 233.15] } }
          ],
          explain: 'Fait amusant de physique : $-40°\\text{C}$ est exactement égal à $-40°\\text{F}$ !'
        }
      ]
    },

    u2: {
      id: 'u2_prog', type: 'lesson', kind: 'code', icon: 'terminal', pureCode: true,
      title: '💻 Programme Complet : Nombres Parfaits & Collatz', xp: 45,
      questions: [
        {
          type: 'code_mini', fullProgram: true,
          prompt: '**Programme complet 1/2** — Un entier `n >= 2` est **parfait** s\'il est égal à la somme de ses diviseurs stricts (ex : $6 = 1 + 2 + 3$, $28 = 1 + 2 + 4 + 7 + 14$). Écris `est_parfait(n)` en **$O(\\sqrt{n})$**.',
          hint: 'Initialise `s = 1`. Pour chaque `d` de `2` jusqu\'à `d * d <= n` : si `n % d == 0`, ajoute `d` et aussi `n // d` si `d * d != n` !',
          fn: 'est_parfait',
          starter: 'def est_parfait(n):\n    # Programme complet en O(sqrt(n))\n    pass\n',
          solution: 'def est_parfait(n):\n    if n < 2:\n        return False\n    s = 1\n    d = 2\n    while d * d <= n:\n        if n % d == 0:\n            s += d\n            if d * d != n:\n                s += n // d\n        d += 1\n    return s == n\n',
          tests: [
            { code: 'est_parfait(6)', expected: true },
            { code: 'est_parfait(28)', expected: true },
            { code: 'est_parfait(496)', expected: true },
            { code: 'est_parfait(12)', expected: false },
            { code: 'est_parfait(1)', expected: false }
          ],
          explain: 'Parcourir jusqu\'à $\\sqrt{n}$ par paires `(d, n // d)` évite le double comptage quand `n` est un carré parfait (`d * d == n`).'
        },
        {
          type: 'code_mini', fullProgram: true,
          prompt: '**Programme complet 2/2** — Écris `altitude_max_syracuse(n)` qui renvoie la valeur **maximale** atteinte par la suite de Syracuse partant de `n >= 1` jusqu\'à atteindre `1`. Ex : `n = 3` (`3→10→5→16→8→4→2→1`) $\\to$ `16`.',
          hint: 'Initialise `maxi = n` et mets à jour `if n > maxi: maxi = n` à chaque itération de `while n != 1:`.',
          fn: 'altitude_max_syracuse',
          starter: 'def altitude_max_syracuse(n):\n    pass\n',
          solution: 'def altitude_max_syracuse(n):\n    maxi = n\n    while n != 1:\n        if n % 2 == 0:\n            n //= 2\n        else:\n            n = 3 * n + 1\n        if n > maxi:\n            maxi = n\n    return maxi\n',
          tests: [
            { code: 'altitude_max_syracuse(1)', expected: 1 },
            { code: 'altitude_max_syracuse(3)', expected: 16 },
            { code: 'altitude_max_syracuse(7)', expected: 52 }
          ],
          explain: 'N\'oubliez pas d\'initialiser `maxi = n` (pour `n = 1` ou une puissance de 2, le maximum est atteint dès le départ !).'
        }
      ]
    },

    u3: {
      id: 'u3_prog', type: 'lesson', kind: 'code', icon: 'terminal', pureCode: true,
      title: '💻 Programme Complet : Base 2 & Pascal', xp: 45,
      questions: [
        {
          type: 'code_mini', fullProgram: true,
          prompt: '**Programme complet 1/2** — Écris `vers_binaire(n)` qui convertit un entier `n >= 0` en sa chaîne binaire (ex : `13` $\\to$ `"1101"`, `0` $\\to$ `"0"`) **sans utiliser `bin()` ni `format()`**.',
          hint: 'Cas de base : `if n < 2: return str(n)`. Sinon `return vers_binaire(n // 2) + str(n % 2)` !',
          fn: 'vers_binaire',
          starter: 'def vers_binaire(n):\n    # Sans utiliser bin()\n    pass\n',
          solution: 'def vers_binaire(n):\n    if n < 2:\n        return str(n)\n    return vers_binaire(n // 2) + str(n % 2)\n',
          tests: [
            { code: 'vers_binaire(0)', expected: '0' },
            { code: 'vers_binaire(1)', expected: '1' },
            { code: 'vers_binaire(13)', expected: '1101' },
            { code: 'vers_binaire(42)', expected: '101010' }
          ],
          explain: 'La récursion sur `n // 2` empile automatiquement les bits de poids fort avant le reste `n % 2` !'
        },
        {
          type: 'code_mini', fullProgram: true,
          prompt: '**Programme complet 2/2** — Écris `ligne_pascal(n)` qui renvoie la `n`-ième ligne du triangle de Pascal (liste des $\\binom{n}{k}$ pour $k = 0..n$). Ex : `ligne_pascal(4)` $\\to$ `[1, 4, 6, 4, 1]`.',
          hint: 'Construis ligne par ligne à partir de `[1]`, ou utilise la relation multiplicative `c = c * (n - k) // (k + 1)` en $O(n)$ !',
          fn: 'ligne_pascal',
          starter: 'def ligne_pascal(n):\n    pass\n',
          solution: 'def ligne_pascal(n):\n    ligne = [1]\n    for _ in range(n):\n        suiv = [1]\n        for i in range(len(ligne) - 1):\n            suiv.append(ligne[i] + ligne[i + 1])\n        suiv.append(1)\n        ligne = suiv\n    return ligne\n',
          tests: [
            { code: 'ligne_pascal(0)', expected: [1] },
            { code: 'ligne_pascal(4)', expected: [1, 4, 6, 4, 1] },
            { code: 'ligne_pascal(5)', expected: [1, 5, 10, 10, 5, 1] }
          ],
          explain: 'Ne conserve que la ligne courante en mémoire ($O(n)$ espace) et calcule exactement sans aucun flottant.'
        }
      ]
    },

    u4: {
      id: 'u4_prog', type: 'lesson', kind: 'code', icon: 'terminal', pureCode: true,
      title: '💻 Programme Complet : Matrice Spirale & Zéros', xp: 50,
      questions: [
        {
          type: 'code_mini', fullProgram: true,
          prompt: '**Programme complet 1/2** — Écris `matrice_spirale(n)` qui génère une matrice $n \\times n$ remplie de `1` à $n^2$ en spirale horaire depuis le coin haut-gauche. Ex pour `n = 3` : `[[1, 2, 3], [8, 9, 4], [7, 6, 5]]`.',
          hint: 'Garde 4 bornes `haut, bas, gauche, droite = 0, n-1, 0, n-1` et remplis successivement bord haut, bord droit, bord bas, bord gauche tant que `val <= n * n`.',
          fn: 'matrice_spirale',
          starter: 'def matrice_spirale(n):\n    # Génère la matrice n x n remplie de 1 à n^2 en spirale\n    pass\n',
          solution: 'def matrice_spirale(n):\n    M = [[0] * n for _ in range(n)]\n    haut, bas, gauche, droite = 0, n - 1, 0, n - 1\n    val = 1\n    while val <= n * n:\n        for c in range(gauche, droite + 1):\n            M[haut][c] = val; val += 1\n        haut += 1\n        for r in range(haut, bas + 1):\n            M[r][droite] = val; val += 1\n        droite -= 1\n        for c in range(droite, gauche - 1, -1):\n            M[bas][c] = val; val += 1\n        bas -= 1\n        for r in range(bas, haut - 1, -1):\n            M[r][gauche] = val; val += 1\n        gauche += 1\n    return M\n',
          tests: [
            { code: 'matrice_spirale(1)', expected: [[1]] },
            { code: 'matrice_spirale(2)', expected: [[1, 2], [4, 3]] },
            { code: 'matrice_spirale(3)', expected: [[1, 2, 3], [8, 9, 4], [7, 6, 5]] }
          ],
          explain: 'Un grand classique de manipulation de matrices 2D et de gestion rigoureuse des 4 bornes !'
        },
        {
          type: 'code_mini', fullProgram: true,
          prompt: '**Programme complet 2/2** — Écris `zeros_a_la_fin(L)` qui renvoie une nouvelle liste contenant tous les éléments non nuls de `L` dans leur ordre initial, suivis de tous les `0` en $O(n)$. Ex : `[0, 1, 0, 3, 12]` $\\to$ `[1, 3, 12, 0, 0]`.',
          hint: 'Filtre les non-nuls dans `res = [x for x in L if x != 0]` puis complète avec `[0] * (len(L) - len(res))` !',
          fn: 'zeros_a_la_fin',
          starter: 'def zeros_a_la_fin(L):\n    pass\n',
          solution: 'def zeros_a_la_fin(L):\n    non_nuls = [x for x in L if x != 0]\n    return non_nuls + [0] * (len(L) - len(non_nuls))\n',
          tests: [
            { code: 'zeros_a_la_fin([0, 1, 0, 3, 12])', expected: [1, 3, 12, 0, 0] },
            { code: 'zeros_a_la_fin([0, 0])', expected: [0, 0] },
            { code: 'zeros_a_la_fin([4, 5])', expected: [4, 5] }
          ],
          explain: 'Linéaire en $O(n)$, stable (préserve l\'ordre relatif) et ne mute pas la liste d\'entrée.'
        }
      ]
    },

    u5: {
      id: 'u5_prog', type: 'lesson', kind: 'code', icon: 'terminal', pureCode: true,
      title: '💻 Programme Complet : César & Groupes d\'Anagrammes', xp: 50,
      questions: [
        {
          type: 'code_mini', fullProgram: true,
          prompt: '**Programme complet 1/2** — Écris `chiffre_cesar(texte, k)` qui décale chaque lettre minuscule `a..z` et majuscule `A..Z` de `k` rangs (cycliquement modulo 26) tout en laissant intacts les espaces et la ponctuation. Ex : `("Abc Z!", 2)` $\\to$ `"Cde B!"`.',
          hint: 'Teste `"a" <= c <= "z"` (base `ord("a")`) et `"A" <= c <= "Z"` (base `ord("A")`), stocke dans une liste et renvoie `"".join(res)`.',
          fn: 'chiffre_cesar',
          starter: 'def chiffre_cesar(texte, k):\n    # Gère minuscules, majuscules et autres caractères\n    pass\n',
          solution: 'def chiffre_cesar(texte, k):\n    res = []\n    for c in texte:\n        if "a" <= c <= "z":\n            res.append(chr(ord("a") + (ord(c) - ord("a") + k) % 26))\n        elif "A" <= c <= "Z":\n            res.append(chr(ord("A") + (ord(c) - ord("A") + k) % 26))\n        else:\n            res.append(c)\n    return "".join(res)\n',
          tests: [
            { code: 'chiffre_cesar("Abc Z!", 2)', expected: 'Cde B!' },
            { code: 'chiffre_cesar("Python 3", 13)', expected: 'Clguba 3' },
            { code: 'chiffre_cesar("Cde B!", -2)', expected: 'Abc Z!' }
          ],
          explain: 'Grâce au modulo Python qui est toujours dans `[0..25]` même pour `k < 0`, la même fonction déchiffre avec `-k` !'
        },
        {
          type: 'code_mini', fullProgram: true,
          prompt: '**Programme complet 2/2** — Écris `nb_classes_anagrammes(mots)` qui renvoie le nombre de **groupes distincts d\'anagrammes** dans la liste `mots`. Ex : `["eat", "tea", "tan", "ate", "nat", "bat"]` $\\to$ `3`.',
          hint: 'La signature canonique d\'un mot `m` est `"".join(sorted(m))` : il suffit de compter la taille du `set` des signatures !',
          fn: 'nb_classes_anagrammes',
          starter: 'def nb_classes_anagrammes(mots):\n    pass\n',
          solution: 'def nb_classes_anagrammes(mots):\n    return len({"".join(sorted(m)) for m in mots})\n',
          tests: [
            { code: 'nb_classes_anagrammes(["eat", "tea", "tan", "ate", "nat", "bat"])', expected: 3 },
            { code: 'nb_classes_anagrammes(["abc", "cab", "bca"])', expected: 1 },
            { code: 'nb_classes_anagrammes([])', expected: 0 }
          ],
          explain: 'Un `set` de clés canoniques `"".join(sorted(m))` partitionne instantanément les mots par classe d\'équivalence !'
        }
      ]
    },

    u6: {
      id: 'u6_prog', type: 'lesson', kind: 'code', icon: 'terminal', pureCode: true,
      title: '💻 Programme Complet : Tri Fusion & Tableau Pivoté', xp: 55,
      questions: [
        {
          type: 'code_mini', fullProgram: true,
          prompt: '**Programme complet 1/2** — Écris le programme complet `tri_fusion(L)` implémentant le **Tri Fusion** en $O(n \\log n)$ sans utiliser `sort()` ni `sorted()`, et sans modifier `L` en place.',
          hint: 'Cas de base `len(L) <= 1` → `L[:]`. Coupe en `m = len(L) // 2`, trie récursivement `g` et `d`, puis fusionne avec deux indices `i, j`.',
          fn: 'tri_fusion',
          starter: 'def tri_fusion(L):\n    # Implémentation complète du Tri Fusion en O(n log n)\n    pass\n',
          solution: 'def tri_fusion(L):\n    if len(L) <= 1:\n        return L[:]\n    m = len(L) // 2\n    g = tri_fusion(L[:m])\n    d = tri_fusion(L[m:])\n    res, i, j = [], 0, 0\n    while i < len(g) and j < len(d):\n        if g[i] <= d[j]:\n            res.append(g[i]); i += 1\n        else:\n            res.append(d[j]); j += 1\n    res.extend(g[i:])\n    res.extend(d[j:])\n    return res\n',
          tests: [
            { code: 'tri_fusion([5, 2, 9, 1, 5, 6])', expected: [1, 2, 5, 5, 6, 9] },
            { code: 'tri_fusion([])', expected: [] },
            { code: 'tri_fusion([3, 2, 1])', expected: [1, 2, 3] }
          ],
          explain: 'Savoir écrire le Tri Fusion de mémoire sans aucune erreur d\'indice est un prérequis absolu en Spé !'
        },
        {
          type: 'code_mini', fullProgram: true,
          prompt: '**Programme complet 2/2** — Classique Mines/Centrale : un tableau trié strictement croissant a subi une rotation circulaire (ex : `[4, 5, 6, 7, 0, 1, 2]`). Écris `chercher_pivote(T, x)` qui trouve l\'indice de `x` (ou `-1`) en **$O(\\log n)$**.',
          hint: 'À chaque milieu `m`, **au moins une des deux moitiés** `[g..m]` ou `[m..d]` est triée ! Teste si `T[g] <= T[m]` (moitié gauche triée) et vérifie si `x` appartient à cet intervalle.',
          fn: 'chercher_pivote',
          starter: 'def chercher_pivote(T, x):\n    # Dichotomie en O(log n) dans un tableau trié pivoté\n    pass\n',
          solution: 'def chercher_pivote(T, x):\n    g, d = 0, len(T) - 1\n    while g <= d:\n        m = (g + d) // 2\n        if T[m] == x:\n            return m\n        if T[g] <= T[m]:\n            if T[g] <= x < T[m]:\n                d = m - 1\n            else:\n                g = m + 1\n        else:\n            if T[m] < x <= T[d]:\n                g = m + 1\n            else:\n                d = m - 1\n    return -1\n',
          tests: [
            { code: 'chercher_pivote([4, 5, 6, 7, 0, 1, 2], 0)', expected: 4 },
            { code: 'chercher_pivote([4, 5, 6, 7, 0, 1, 2], 3)', expected: -1 },
            { code: 'chercher_pivote([3, 1], 1)', expected: 1 }
          ],
          explain: 'Attention à `T[g] <= T[m]` (large !) pour le cas `g == m` (ex : tableau de taille 2 `[3, 1]`).'
        }
      ]
    },

    u7: {
      id: 'u7_prog', type: 'lesson', kind: 'code', icon: 'terminal', pureCode: true,
      title: '💻 Programme Complet : Backtracking & Saut Glouton', xp: 55,
      questions: [
        {
          type: 'code_mini', fullProgram: true,
          prompt: '**Programme complet 1/2** — Écris `sous_ensembles_somme(L, cible)` par backtracking qui renvoie `True` s\'il existe un sous-ensemble d\'éléments de la liste d\'entiers positifs `L` dont la somme vaut exactement `cible`.',
          hint: 'Fonction récursive `aux(i, reste)` : si `reste == 0` -> `True` ; si `i == len(L)` ou `reste < 0` -> `False` ; sinon essaie de prendre `L[i]` OU de le laisser.',
          fn: 'sous_ensembles_somme',
          starter: 'def sous_ensembles_somme(L, cible):\n    pass\n',
          solution: 'def sous_ensembles_somme(L, cible):\n    def aux(i, reste):\n        if reste == 0:\n            return True\n        if i == len(L) or reste < 0:\n            return False\n        return aux(i + 1, reste - L[i]) or aux(i + 1, reste)\n    return aux(0, cible)\n',
          tests: [
            { code: 'sous_ensembles_somme([3, 34, 4, 12, 5, 2], 9)', expected: true },
            { code: 'sous_ensembles_somme([3, 34, 4, 12, 5, 2], 30)', expected: false },
            { code: 'sous_ensembles_somme([1, 2, 5], 0)', expected: true }
          ],
          explain: 'Le court-circuit de `or` stoppe l\'exploration dès qu\'une solution est trouvée, et l\'élagage `reste < 0` coupe les branches mortes !'
        },
        {
          type: 'code_mini', fullProgram: true,
          prompt: '**Programme complet 2/2** — *Jump Game* (Glouton $O(n)$) : `L[i]` est la longueur maximale d\'un saut depuis l\'indice `i`. Écris `peut_atteindre_fin(L)` renvoyant `True` si on peut atteindre le dernier indice `len(L) - 1` en partant de `0`.',
          hint: 'Maintiens la portée maximale atteignable `portee = 0`. Parcours `i, saut in enumerate(L)` : si `i > portee`, on est bloqué (`return False`), sinon `portee = max(portee, i + saut)`.',
          fn: 'peut_atteindre_fin',
          starter: 'def peut_atteindre_fin(L):\n    # Algorithme glouton en O(n)\n    pass\n',
          solution: 'def peut_atteindre_fin(L):\n    portee = 0\n    for i, s in enumerate(L):\n        if i > portee:\n            return False\n        if i + s > portee:\n            portee = i + s\n    return True\n',
          tests: [
            { code: 'peut_atteindre_fin([2, 3, 1, 1, 4])', expected: true },
            { code: 'peut_atteindre_fin([3, 2, 1, 0, 4])', expected: false },
            { code: 'peut_atteindre_fin([0])', expected: true }
          ],
          explain: 'Une preuve d\'invariant limpide : `portee` est le plus grand indice atteignable depuis les cases `0..i` ($O(n)$ temps, $O(1)$ espace) !'
        }
      ]
    },

    u8: {
      id: 'u8_prog', type: 'lesson', kind: 'code', icon: 'terminal', pureCode: true,
      title: '💻 Programme Complet : Sac à Dos 0/1 & LIS', xp: 60,
      questions: [
        {
          type: 'code_mini', fullProgram: true,
          prompt: '**Programme complet 1/2** — Écris le programme complet `sac_a_dos_01(objets, W)` où `objets` est une liste de couples `(poids, valeur)` et `W` la capacité maximale. Renvoie la valeur maximale transportable (chaque objet pris 0 ou 1 fois) en $O(n \\cdot W)$.',
          hint: 'Tableau 1D `dp = [0] * (W + 1)`. Pour chaque `(p, v)` dans `objets`, parcours `w` en ordre **décroissant** `range(W, p - 1, -1)` : `dp[w] = max(dp[w], dp[w - p] + v)`.',
          fn: 'sac_a_dos_01',
          starter: 'def sac_a_dos_01(objets, W):\n    # Sac à dos 0/1 complet en O(n*W)\n    pass\n',
          solution: 'def sac_a_dos_01(objets, W):\n    dp = [0] * (W + 1)\n    for p, v in objets:\n        for w in range(W, p - 1, -1):\n            if dp[w - p] + v > dp[w]:\n                dp[w] = dp[w - p] + v\n    return dp[W]\n',
          tests: [
            { code: 'sac_a_dos_01([(2, 3), (3, 4), (4, 5), (5, 8)], 5)', expected: 8 },
            { code: 'sac_a_dos_01([(1, 6), (2, 10), (3, 12)], 5)', expected: 22 },
            { code: 'sac_a_dos_01([(10, 100)], 5)', expected: 0 }
          ],
          explain: 'En 1D décroissant : $O(n \\cdot W)$ temps et seulement $O(W)$ mémoire !'
        },
        {
          type: 'code_mini', fullProgram: true,
          prompt: '**Programme complet 2/2** — Écris `lis_longueur(L)` qui calcule la longueur de la plus longue sous-séquence **strictement croissante** de `L` (ex : `[10, 9, 2, 5, 3, 7, 101, 18]` $\\to$ `4` pour `[2, 3, 7, 18]`).',
          hint: '`dp = [1] * len(L)`. Pour `i` de `0` à `n-1` et `j` de `0` à `i-1` : si `L[j] < L[i]`, `dp[i] = max(dp[i], dp[j] + 1)`. Renvoie `max(dp)` (ou `0` si `L` vide).',
          fn: 'lis_longueur',
          starter: 'def lis_longueur(L):\n    pass\n',
          solution: 'def lis_longueur(L):\n    if not L:\n        return 0\n    n = len(L)\n    dp = [1] * n\n    for i in range(n):\n        for j in range(i):\n            if L[j] < L[i] and dp[j] + 1 > dp[i]:\n                dp[i] = dp[j] + 1\n    return max(dp)\n',
          tests: [
            { code: 'lis_longueur([10, 9, 2, 5, 3, 7, 101, 18])', expected: 4 },
            { code: 'lis_longueur([7, 7, 7, 7])', expected: 1 },
            { code: 'lis_longueur([])', expected: 0 }
          ],
          explain: 'Attention à bien renvoyer `max(dp)` (la plus longue sous-séquence ne se termine pas forcément au dernier élément `L[-1]` !).'
        }
      ]
    },

    u9: {
      id: 'u9_prog', type: 'lesson', kind: 'code', icon: 'terminal', pureCode: true,
      title: '💻 Programme Complet : Parcours Arbre & Validation ABR', xp: 60,
      questions: [
        {
          type: 'code_mini', fullProgram: true,
          prompt: '**Programme complet 1/2** — Un arbre binaire est représenté par `None` ou `(val, gauche, droit)`. Écris `parcours_niveaux(A)` qui renvoie la liste des valeurs par niveau (BFS avec `deque`). Ex : `(1, (2, None, None), (3, (4, None, None), None))` $\\to$ `[[1], [2, 3], [4]]`.',
          hint: 'Enfile `A` dans `q = deque([A])`. À chaque niveau, traite exactement `len(q)` nœuds pour construire `niv`, en enfilant leurs enfants non `None`.',
          fn: 'parcours_niveaux',
          starter: 'from collections import deque\ndef parcours_niveaux(A):\n    pass\n',
          solution: 'from collections import deque\ndef parcours_niveaux(A):\n    if A is None:\n        return []\n    res = []\n    q = deque([A])\n    while q:\n        niv = []\n        for _ in range(len(q)):\n            v, g, d = q.popleft()\n            niv.append(v)\n            if g is not None: q.append(g)\n            if d is not None: q.append(d)\n        res.append(niv)\n    return res\n',
          tests: [
            { code: 'parcours_niveaux((1, (2, None, None), (3, (4, None, None), None)))', expected: [[1], [2, 3], [4]] },
            { code: 'parcours_niveaux(None)', expected: [] },
            { code: 'parcours_niveaux((7, None, None))', expected: [[7]] }
          ],
          explain: 'La boucle `for _ in range(len(q)):` sépare proprement chaque profondeur de l\'arbre en $O(n)$ !'
        },
        {
          type: 'code_mini', fullProgram: true,
          prompt: '**Programme complet 2/2** — Écris `est_abr(A)` qui vérifie rigoureusement si un arbre binaire `(val, gauche, droit)` est un Arbre Binaire de Recherche strict (`gauche < val < droit` sur **tous** les sous-arbres !).',
          hint: 'Écris une fonction auxiliaire `aux(noeud, mini, maxi)` initialisée à `(-inf, +inf)` qui vérifie `mini < v < maxi` puis descend avec `(mini, v)` à gauche et `(v, maxi)` à droite !',
          fn: 'est_abr',
          starter: 'def est_abr(A):\n    # Propagation des bornes (mini, maxi) en O(n)\n    pass\n',
          solution: 'def est_abr(A):\n    def aux(noeud, mini, maxi):\n        if noeud is None:\n            return True\n        v, g, d = noeud\n        if not (mini < v < maxi):\n            return False\n        return aux(g, mini, v) and aux(d, v, maxi)\n    return aux(A, float("-inf"), float("inf"))\n',
          tests: [
            { code: 'est_abr((10, (5, (2, None, None), (7, None, None)), (15, None, None)))', expected: true },
            { code: 'est_abr((10, (5, None, (12, None, None)), None))', expected: false },
            { code: 'est_abr(None)', expected: true }
          ],
          explain: 'Le test 2 `(10, (5, None, 12), None)` est le contre-exemple classique des oraux X-ENS : la propagation des bornes le piège instantanément !'
        }
      ]
    },

    u10: {
      id: 'u10_prog', type: 'lesson', kind: 'code', icon: 'terminal', pureCode: true,
      title: '💻 Programme Complet : Labyrinthe BFS & Bellman-Ford', xp: 65,
      questions: [
        {
          type: 'code_mini', fullProgram: true,
          prompt: '**Programme complet 1/2** — Écris `labyrinthe_dist(grille)` qui trouve par **BFS sur grille 2D** (4 directions) le nombre minimal de pas de `(0, 0)` à `(n-1, m-1)` (`0` = libre, `1` = mur), ou `-1` si bloqué ou impossible.',
          hint: 'Vérifie d\'abord si `(0,0)` ou `(n-1,m-1)` vaut `1`. Utilise `deque([(0, 0, 0)])` et un ensemble `vus = {(0, 0)}` avec tuples `(r, c)`.',
          fn: 'labyrinthe_dist',
          starter: 'from collections import deque\ndef labyrinthe_dist(grille):\n    # BFS 4-connexe de (0, 0) à (n-1, m-1)\n    pass\n',
          solution: 'from collections import deque\ndef labyrinthe_dist(grille):\n    n, m = len(grille), len(grille[0])\n    if grille[0][0] == 1 or grille[n - 1][m - 1] == 1:\n        return -1\n    if n == 1 and m == 1:\n        return 0\n    q = deque([(0, 0, 0)])\n    vus = {(0, 0)}\n    while q:\n        r, c, d = q.popleft()\n        for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < n and 0 <= nc < m and grille[nr][nc] == 0 and (nr, nc) not in vus:\n                if nr == n - 1 and nc == m - 1:\n                    return d + 1\n                vus.add((nr, nc))\n                q.append((nr, nc, d + 1))\n    return -1\n',
          tests: [
            { code: 'labyrinthe_dist([[0, 0, 1], [1, 0, 0], [1, 1, 0]])', expected: 4 },
            { code: 'labyrinthe_dist([[0, 1], [1, 0]])', expected: -1 },
            { code: 'labyrinthe_dist([[0]])', expected: 0 }
          ],
          explain: 'Un des exercices les plus fréquents en TP Python CPGE : BFS sur grille avec `deque` et `set` de tuples `(r, c)` !'
        },
        {
          type: 'code_mini', fullProgram: true,
          prompt: '**Programme complet 2/2** — Écris `bellman_ford(n, arcs, dep)` sur les sommets `0..n-1` (`arcs = [(u, v, w), ...]` avec poids éventuellement négatifs) qui renvoie la liste des distances minimales depuis `dep`, ou `None` si un **circuit absorbant** accessible depuis `dep` existe.',
          hint: 'Initialise `dist = [float("inf")] * n`, `dist[dep] = 0`. Fais `n - 1` passes de relâchement sur tous les arcs, puis une `n`-ième passe : si un arc relâche encore, `return None` !',
          fn: 'bellman_ford',
          starter: 'def bellman_ford(n, arcs, dep):\n    # Algorithme complet de Bellman-Ford avec détection de cycle négatif\n    pass\n',
          solution: 'def bellman_ford(n, arcs, dep):\n    INF = float("inf")\n    dist = [INF] * n\n    dist[dep] = 0\n    for _ in range(n - 1):\n        modif = False\n        for u, v, w in arcs:\n            if dist[u] != INF and dist[u] + w < dist[v]:\n                dist[v] = dist[u] + w\n                modif = True\n        if not modif:\n            break\n    for u, v, w in arcs:\n        if dist[u] != INF and dist[u] + w < dist[v]:\n            return None\n    return dist\n',
          tests: [
            { code: 'bellman_ford(4, [(0,1,4), (0,2,5), (2,1,-3), (1,3,2)], 0)', expected: [0, 2, 5, 4] },
            { code: 'bellman_ford(3, [(0,1,1), (1,2,-3), (2,1,1)], 0)', expected: null }
          ],
          explain: 'Gère les poids négatifs (où Dijkstra échoue !) et détecte tout circuit absorbant en $O(n \\cdot m)$.'
        }
      ]
    },

    u11: {
      id: 'u11_prog', type: 'lesson', kind: 'code', icon: 'terminal', pureCode: true,
      title: '💻 Programme Complet : Simpson & Dichotomie Continue', xp: 60,
      questions: [
        {
          type: 'code_mini', fullProgram: true,
          prompt: '**Programme complet 1/2** — Écris `simpson(f, a, b, n)` (avec `n` pair) calculant $\\int_a^b f(t)\\,dt$ par la formule de **Simpson composite** (ordre 4), arrondi à 5 décimales (`round(..., 5)`).',
          hint: '`h = (b - a) / n`, `s = f(a) + f(b)`. Pour `k` de `1` à `n-1`, ajoute `4 * f(a + k*h)` si `k` impair et `2 * f(a + k*h)` si `k` pair, puis multiplie par `h / 3`.',
          fn: 'simpson',
          starter: 'def simpson(f, a, b, n):\n    # Formule de Simpson composite (n pair)\n    pass\n',
          solution: 'def simpson(f, a, b, n):\n    h = (b - a) / n\n    s = f(a) + f(b)\n    for k in range(1, n):\n        coef = 4 if k % 2 == 1 else 2\n        s += coef * f(a + k * h)\n    return round(s * h / 3, 5)\n',
          tests: [
            { code: 'simpson(lambda x: x**3, 0, 2, 4)', expected: 4.0 },
            { code: 'simpson(lambda x: x*x, 0, 1, 10)', expected: 0.33333 }
          ],
          explain: 'Simpson est **exact** pour tout polynôme de degré $\\le 3$ (même avec seulement `n = 2` ou `4` subdivisions !).'
        },
        {
          type: 'code_mini', fullProgram: true,
          prompt: '**Programme complet 2/2** — Écris `zero_dichotomie(f, a, b, eps)` qui trouve par dichotomie (TVI) un zéro de la fonction continue `f` sur `[a, b]` (avec $f(a)\\cdot f(b) \\le 0$) à `eps` près, renvoyant `round((a + b) / 2, 5)`.',
          hint: 'Tant que `b - a > eps`, calcule `m = (a + b) / 2` ; si `f(a) * f(m) <= 0` alors `b = m`, sinon `a = m`.',
          fn: 'zero_dichotomie',
          starter: 'def zero_dichotomie(f, a, b, eps):\n    pass\n',
          solution: 'def zero_dichotomie(f, a, b, eps):\n    fa = f(a)\n    while b - a > eps:\n        m = (a + b) / 2\n        fm = f(m)\n        if fa * fm <= 0:\n            b = m\n        else:\n            a = m\n            fa = fm\n    return round((a + b) / 2, 5)\n',
          tests: [
            { code: 'zero_dichotomie(lambda x: x*x - 2, 1.0, 2.0, 1e-7)', expected: 1.41421 },
            { code: 'zero_dichotomie(lambda x: x**3 - x - 2, 1.0, 2.0, 1e-7)', expected: 1.52138 }
          ],
          explain: 'Mémoriser `fa = f(a)` divise par 2 le nombre d\'évaluations de `f` (1 seul appel par itération) !'
        }
      ]
    },

    u12: {
      id: 'u12_prog', type: 'lesson', kind: 'code', icon: 'terminal', pureCode: true,
      title: '💻 Programme Complet : Fusion K-Listes & Double Horner', xp: 65,
      questions: [
        {
          type: 'code_mini', fullProgram: true,
          prompt: '**Programme complet 1/2** — Classique X-ENS : écris `fusionner_k_listes(listes)` qui fusionne `k` listes déjà triées en une seule liste triée en **$O(N \\log k)$** grâce à un tas binaire `heapq` (sans concaténer puis trier !).',
          hint: 'Empile `(L[0], idx_liste, 0)` pour chaque liste non vide dans un tas min `heapq`. À chaque `heappop`, ajoute `val` au résultat et empile l\'élément suivant de la même liste s\'il existe.',
          fn: 'fusionner_k_listes',
          starter: 'import heapq\ndef fusionner_k_listes(listes):\n    # Fusion optimale de k listes triées en O(N log k)\n    pass\n',
          solution: 'import heapq\ndef fusionner_k_listes(listes):\n    tas = []\n    for i, L in enumerate(listes):\n        if L:\n            heapq.heappush(tas, (L[0], i, 0))\n    res = []\n    while tas:\n        val, i, j = heapq.heappop(tas)\n        res.append(val)\n        if j + 1 < len(listes[i]):\n            heapq.heappush(tas, (listes[i][j + 1], i, j + 1))\n    return res\n',
          tests: [
            { code: 'fusionner_k_listes([[1, 4, 5], [1, 3, 4], [2, 6]])', expected: [1, 1, 2, 3, 4, 4, 5, 6] },
            { code: 'fusionner_k_listes([[], [5], []])', expected: [5] },
            { code: 'fusionner_k_listes([])', expected: [] }
          ],
          explain: 'Le tas ne contient jamais plus de `k` éléments simultanément : chaque extraction/insertion coûte $O(\\log k)$ → total $O(N \\log k)$ !'
        },
        {
          type: 'code_mini', fullProgram: true,
          prompt: '**Programme complet 2/2** — Écris `horner_et_derivee(P, x)` (`P[k]` = coeff de $x^k$) qui calcule en une seule passe $O(d)$ le tuple `(P(x), P\'(x))` par le **double schéma de Horner**.',
          hint: 'Initialise `val = 0`, `der = 0`. Pour chaque coeff `c` de `reversed(P)` : `der = der * x + val`, puis `val = val * x + c` !',
          fn: 'horner_et_derivee',
          starter: 'def horner_et_derivee(P, x):\n    # Renvoie (P(x), P\'(x)) en une seule passe O(d)\n    pass\n',
          solution: 'def horner_et_derivee(P, x):\n    val, der = 0, 0\n    for c in reversed(P):\n        der = der * x + val\n        val = val * x + c\n    return (val, der)\n',
          tests: [
            { code: 'horner_et_derivee([1, 2, 3], 2)', expected: { __tuple: [17, 14] } },
            { code: 'horner_et_derivee([5], 10)', expected: { __tuple: [5, 0] } },
            { code: 'horner_et_derivee([0, 0, 1], 3)', expected: { __tuple: [9, 6] } }
          ],
          explain: 'En dérivant $P(x) = x Q(x) + a_0$, on obtient $P\'(x) = Q(x) + x Q\'(x)$ — élégant, optimal et très apprécié des jurys Mines/X !'
        }
      ]
    }
  };
});

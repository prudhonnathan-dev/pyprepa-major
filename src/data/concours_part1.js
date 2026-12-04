// PyPrépa Major — Banque Concours Partie 1 (Exercices 1 à 67)
// Thèmes : Arithmétique (14), Tableaux & Fenêtres (15), Chaînes (13), Récursivité & DPR (13), Tris & Ordre (12)

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.CONCOURS_PART1 = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  return [
    // ================= 1. ARITHMÉTIQUE & NOMBRES PREMIERS (14) =================
    {
      id: 'cc001', title: 'Algorithme d\'Euclide itératif (PGCD)', concours: 'e3a-Polytech', year: 2021,
      theme: 'Arithmétique', difficulty: 1, complexity: 'O(log min(a,b))', fn: 'pgcd',
      statement: 'Écrire `pgcd(a, b)` renvoyant le plus grand commun diviseur de deux entiers naturels `a` et `b` (non tous deux nuls) par l\'algorithme d\'Euclide.',
      starter: 'def pgcd(a, b):\n    pass\n',
      hint: 'Tant que `b != 0`, remplacez `(a, b)` par `(b, a % b)`.',
      solution: 'def pgcd(a, b):\n    while b != 0:\n        a, b = b, a % b\n    return abs(a)\n',
      tests: [{ args: [48, 18], expected: 6 }, { args: [17, 13], expected: 1 }, { args: [0, 9], expected: 9 }, { args: [270, 192], expected: 6, hidden: true }]
    },
    {
      id: 'cc002', title: 'Algorithme d\'Euclide étendu (Bézout)', concours: 'CCINP', year: 2023,
      theme: 'Arithmétique', difficulty: 2, complexity: 'O(log min(a,b))', fn: 'euclide_etendu',
      statement: 'Écrire `euclide_etendu(a, b)` qui renvoie `(d, u, v)` tels que $d = \\text{pgcd}(a, b)$ et $au + bv = d$ (pour $a, b \\ge 0$).',
      starter: 'def euclide_etendu(a, b):\n    pass\n',
      hint: 'Si `b == 0`, renvoyez `(a, 1, 0)`. Sinon `(d, u1, v1) = euclide_etendu(b, a % b)` et renvoyez `(d, v1, u1 - (a // b) * v1)`.',
      solution: 'def euclide_etendu(a, b):\n    if b == 0:\n        return (a, 1, 0)\n    d, u1, v1 = euclide_etendu(b, a % b)\n    return (d, v1, u1 - (a // b) * v1)\n',
      tests: [
        { args: [30, 18], expected: { __tuple: [6, -1, 2] }, check: (g, [a, b]) => g && g.items && g.items[0] === 6 && a * g.items[1] + b * g.items[2] === 6 },
        { args: [17, 5], expected: { __tuple: [1, -2, 7] }, check: (g, [a, b]) => g && g.items && g.items[0] === 1 && a * g.items[1] + b * g.items[2] === 1 },
        { args: [99, 78], expected: { __tuple: [3, -11, 14] }, check: (g, [a, b]) => g && g.items && g.items[0] === 3 && a * g.items[1] + b * g.items[2] === 3, hidden: true }
      ]
    },
    {
      id: 'cc003', title: 'Crible d\'Ératosthène', concours: 'CCINP', year: 2022,
      theme: 'Arithmétique', difficulty: 2, complexity: 'O(n log log n)', fn: 'crible',
      statement: 'Écrire `crible(n)` renvoyant la liste triée de tous les nombres premiers inférieurs ou égaux à `n`.',
      starter: 'def crible(n):\n    pass\n',
      hint: 'Tableau booléen `est_prem = [True] * (n + 1)`. Pour chaque `p` tel que `p * p <= n`, barrez ses multiples à partir de `p * p`.',
      solution: 'def crible(n):\n    if n < 2:\n        return []\n    prem = [True] * (n + 1)\n    prem[0] = prem[1] = False\n    p = 2\n    while p * p <= n:\n        if prem[p]:\n            for m in range(p * p, n + 1, p):\n                prem[m] = False\n        p += 1\n    return [i for i in range(2, n + 1) if prem[i]]\n',
      tests: [{ args: [10], expected: [2, 3, 5, 7] }, { args: [1], expected: [] }, { args: [30], expected: [2, 3, 5, 7, 11, 13, 17, 19, 23, 29] }, { args: [2], expected: [2], hidden: true }]
    },
    {
      id: 'cc004', title: 'Décomposition en facteurs premiers', concours: 'Mines-Ponts', year: 2021,
      theme: 'Arithmétique', difficulty: 2, complexity: 'O(√n)', fn: 'facteurs_premiers',
      statement: 'Écrire `facteurs_premiers(n)` qui renvoie la liste des couples `(p, e)` de la décomposition en facteurs premiers de `n >= 2`, triés par `p` croissant. Ex : `360 -> [(2, 3), (3, 2), (5, 1)]`.',
      starter: 'def facteurs_premiers(n):\n    pass\n',
      hint: 'Testez `d` à partir de 2 tant que `d * d <= n`. S\'il divise `n`, comptez son exposant `e` en divisant `n` par `d`. Si `n > 1` à la fin, ajoutez `(n, 1)`.',
      solution: 'def facteurs_premiers(n):\n    res = []\n    d = 2\n    while d * d <= n:\n        if n % d == 0:\n            e = 0\n            while n % d == 0:\n                n //= d\n                e += 1\n            res.append((d, e))\n        d += 1 if d == 2 else 2\n    if n > 1:\n        res.append((n, 1))\n    return res\n',
      tests: [
        { args: [360], expected: [{ __tuple: [2, 3] }, { __tuple: [3, 2] }, { __tuple: [5, 1] }] },
        { args: [13], expected: [{ __tuple: [13, 1] }] },
        { args: [64], expected: [{ __tuple: [2, 6] }] },
        { args: [210], expected: [{ __tuple: [2, 1] }, { __tuple: [3, 1] }, { __tuple: [5, 1] }, { __tuple: [7, 1] }], hidden: true }
      ]
    },
    {
      id: 'cc005', title: 'Indicatrice d\'Euler φ(n)', concours: 'X-ENS', year: 2022,
      theme: 'Arithmétique', difficulty: 2, complexity: 'O(√n)', fn: 'euler_phi',
      statement: 'L\'indicatrice d\'Euler $\\varphi(n)$ compte les entiers dans $\\{1, \\dots, n\\}$ premiers avec $n$. Écrire `euler_phi(n)` en $O(\\sqrt{n})$ grâce à la formule $\\varphi(n) = n \\prod_{p|n} (1 - 1/p)$.',
      starter: 'def euler_phi(n):\n    pass\n',
      hint: 'Pour chaque facteur premier `p` de `n`, faites `res = res - res // p` et divisez `n` par toutes les puissances de `p`.',
      solution: 'def euler_phi(n):\n    res = n\n    d = 2\n    m = n\n    while d * d <= m:\n        if m % d == 0:\n            while m % d == 0:\n                m //= d\n            res -= res // d\n        d += 1\n    if m > 1:\n        res -= res // m\n    return res\n',
      tests: [{ args: [1], expected: 1 }, { args: [9], expected: 6 }, { args: [12], expected: 4 }, { args: [36], expected: 12 }, { args: [97], expected: 96, hidden: true }]
    },
    {
      id: 'cc006', title: 'Inverse modulaire', concours: 'Centrale-Supélec', year: 2023,
      theme: 'Arithmétique', difficulty: 2, complexity: 'O(log m)', fn: 'inverse_mod',
      statement: 'Écrire `inverse_mod(a, m)` renvoyant l\'unique entier $x \\in [0, m-1]$ tel que $ax \\equiv 1 \\pmod m$, ou `None` si `a` et `m` ne sont pas premiers entre eux.',
      starter: 'def inverse_mod(a, m):\n    pass\n',
      hint: 'Utilisez Euclide étendu sur `(a % m, m)` : si `d != 1`, renvoyez `None`, sinon `u % m`.',
      solution: 'def inverse_mod(a, m):\n    def egcd(x, y):\n        if y == 0:\n            return x, 1, 0\n        d, u, v = egcd(y, x % y)\n        return d, v, u - (x // y) * v\n    d, u, _ = egcd(a % m, m)\n    return u % m if d == 1 else None\n',
      tests: [{ args: [3, 11], expected: 4 }, { args: [6, 9], expected: null }, { args: [17, 43], expected: 38 }, { args: [7, 26], expected: 15, hidden: true }]
    },
    {
      id: 'cc007', title: 'Conversion vers la base b', concours: 'Banque PT', year: 2021,
      theme: 'Arithmétique', difficulty: 1, complexity: 'O(log_b n)', fn: 'vers_base',
      statement: 'Écrire `vers_base(n, b)` qui convertit un entier naturel `n >= 0` en base `b` ($2 \\le b \\le 16$) sous forme de chaîne en majuscules (`0-9`, `A-F`). Ex : `vers_base(255, 16) == "FF"`.',
      starter: 'def vers_base(n, b):\n    pass\n',
      hint: 'Traitez `n == 0 -> "0"`. Utilisez `digits = "0123456789ABCDEF"` et empilez `digits[n % b]` tant que `n > 0`, puis inversez.',
      solution: 'def vers_base(n, b):\n    if n == 0:\n        return "0"\n    digits = "0123456789ABCDEF"\n    res = []\n    while n > 0:\n        res.append(digits[n % b])\n        n //= b\n    return "".join(reversed(res))\n',
      tests: [{ args: [255, 16], expected: 'FF' }, { args: [13, 2], expected: '1101' }, { args: [0, 2], expected: '0' }, { args: [42, 8], expected: '52', hidden: true }]
    },
    {
      id: 'cc008', title: 'Formule de Legendre (valuation p-adique de n!)', concours: 'X-ENS', year: 2020,
      theme: 'Arithmétique', difficulty: 2, complexity: 'O(log_p n)', fn: 'valuation_fact',
      statement: 'Écrire `valuation_fact(n, p)` qui renvoie l\'exposant du nombre premier `p` dans la décomposition en facteurs premiers de $n!$ (sans calculer $n!$ !).',
      starter: 'def valuation_fact(n, p):\n    pass\n',
      hint: 'Formule de Legendre : $v_p(n!) = \\sum_{k \\ge 1} \\lfloor n / p^k \\rfloor$. Divisez `n` successivement par `p` et sommez !',
      solution: 'def valuation_fact(n, p):\n    total = 0\n    while n >= p:\n        n //= p\n        total += n\n    return total\n',
      tests: [{ args: [100, 5], expected: 24 }, { args: [10, 2], expected: 8 }, { args: [5, 7], expected: 0 }, { args: [1000, 5], expected: 249, hidden: true }]
    },
    {
      id: 'cc009', title: 'Décomposition en fractions égyptiennes (glouton)', concours: 'Centrale-Supélec', year: 2021,
      theme: 'Arithmétique', difficulty: 2, complexity: 'O(p)', fn: 'fractions_egyptiennes',
      statement: 'Toute fraction $p/q$ ($0 < p < q$) s\'écrit comme somme de fractions unitaires distinctes $1/d_1 + 1/d_2 + \\dots$. L\'algorithme glouton de Fibonacci choisit à chaque étape $d = \\lceil q / p \\rceil$. Écrire `fractions_egyptiennes(p, q)` renvoyant la liste des dénominateurs `[d1, d2, ...]`.',
      starter: 'def fractions_egyptiennes(p, q):\n    pass\n',
      hint: 'Le plafond de `q / p` en entiers exacts vaut `(q + p - 1) // p`. Ensuite $p/q - 1/d = (pd - q) / (qd)$ ; réduisez par le PGCD !',
      solution: 'import math\ndef fractions_egyptiennes(p, q):\n    res = []\n    while p > 0:\n        d = (q + p - 1) // p\n        res.append(d)\n        p, q = p * d - q, q * d\n        g = math.gcd(p, q)\n        if g > 1:\n            p //= g\n            q //= g\n    return res\n',
      tests: [{ args: [2, 3], expected: [2, 6] }, { args: [3, 7], expected: [3, 11, 231] }, { args: [5, 6], expected: [2, 3] }, { args: [4, 13], expected: [4, 18, 468], hidden: true }]
    },
    {
      id: 'cc010', title: 'Nombres parfaits jusqu\'à n', concours: 'Agro-Véto', year: 2022,
      theme: 'Arithmétique', difficulty: 1, complexity: 'O(n√n)', fn: 'nombres_parfaits',
      statement: 'Un entier $k \\ge 2$ est parfait s\'il est égal à la somme de ses diviseurs stricts (ex : $6 = 1 + 2 + 3$). Écrire `nombres_parfaits(n)` renvoyant la liste des nombres parfaits $\\le n$.',
      starter: 'def nombres_parfaits(n):\n    pass\n',
      hint: 'Calculez la somme des diviseurs stricts de `k` en parcourant `d` de `2` jusqu\'à `d * d <= k` (ajoutez `d` et `k // d` si distincts).',
      solution: 'def nombres_parfaits(n):\n    res = []\n    for k in range(2, n + 1):\n        s = 1\n        d = 2\n        while d * d <= k:\n            if k % d == 0:\n                s += d\n                if d * d != k:\n                    s += k // d\n            d += 1\n        if s == k:\n            res.append(k)\n    return res\n',
      tests: [{ args: [30], expected: [6, 28] }, { args: [5], expected: [] }, { args: [500], expected: [6, 28, 496] }]
    },
    {
      id: 'cc011', title: 'Théorème des Restes Chinois (2 congruences)', concours: 'Mines-Ponts', year: 2023,
      theme: 'Arithmétique', difficulty: 2, complexity: 'O(log m)', fn: 'restes_chinois',
      statement: 'Étant donné deux modules premiers entre eux `m1, m2` et deux restes `a1, a2`, écrire `restes_chinois(a1, m1, a2, m2)` renvoyant l\'unique $x \\in [0, m_1 m_2 - 1]$ tel que $x \\equiv a_1 \\pmod{m_1}$ et $x \\equiv a_2 \\pmod{m_2}$.',
      starter: 'def restes_chinois(a1, m1, a2, m2):\n    pass\n',
      hint: 'Cherchez $u$ tel que $m_1 u \\equiv 1 \\pmod{m_2}$ (Euclide étendu), alors $x = (a_1 + m_1 ((a_2 - a_1) u \\bmod m_2)) \\bmod (m_1 m_2)$.',
      solution: 'def restes_chinois(a1, m1, a2, m2):\n    def egcd(a, b):\n        if b == 0: return a, 1, 0\n        d, u, v = egcd(b, a % b)\n        return d, v, u - (a // b) * v\n    _, u, _ = egcd(m1, m2)\n    k = ((a2 - a1) * u) % m2\n    return (a1 + m1 * k) % (m1 * m2)\n',
      tests: [{ args: [2, 3, 3, 5], expected: 8 }, { args: [1, 4, 2, 7], expected: 9 }, { args: [0, 5, 1, 6], expected: 25, hidden: true }]
    },
    {
      id: 'cc012', title: 'Altitude maximale de Syracuse', concours: 'e3a-Polytech', year: 2023,
      theme: 'Arithmétique', difficulty: 1, complexity: 'O(vol(n))', fn: 'altitude_syracuse',
      statement: 'Écrire `altitude_syracuse(n)` renvoyant la valeur maximale atteinte par la suite de Syracuse démarrant en $n \\ge 1$ avant d\'atteindre $1$.',
      starter: 'def altitude_syracuse(n):\n    pass\n',
      hint: 'Maintenez `maxi = n` et mettez-le à jour dans la boucle `while n != 1:`.',
      solution: 'def altitude_syracuse(n):\n    maxi = n\n    while n != 1:\n        n = n // 2 if n % 2 == 0 else 3 * n + 1\n        if n > maxi:\n            maxi = n\n    return maxi\n',
      tests: [{ args: [1], expected: 1 }, { args: [7], expected: 52 }, { args: [27], expected: 9232, hidden: true }]
    },
    {
      id: 'cc013', title: 'Décomposition en base factorielle', concours: 'X-ENS', year: 2021,
      theme: 'Arithmétique', difficulty: 2, complexity: 'O(k)', fn: 'base_factorielle',
      statement: 'Tout entier $n \\ge 0$ s\'écrit de façon unique $n = \\sum_{k=1}^{m} c_k \\cdot k!$ avec $0 \\le c_k \\le k$. Écrire `base_factorielle(n)` renvoyant `[c_m, ..., c_2, c_1]` (et `[0]` si `n == 0`). Ex : `463 -> [3, 4, 1, 0, 1]` car $3\\cdot 5! + 4\\cdot 4! + 1\\cdot 3! + 0\\cdot 2! + 1\\cdot 1! = 463$.',
      starter: 'def base_factorielle(n):\n    pass\n',
      hint: 'Divisions euclidiennes successives par `k = 2, 3, 4, ...` : wait attention, `c_1` est `n % 2` (sur `n //= 1` puis `% 2`), puis `n //= 2`, `c_2 = n % 3`, etc. !',
      solution: 'def base_factorielle(n):\n    if n == 0:\n        return [0]\n    res = []\n    k = 2\n    while n > 0:\n        res.append(n % k)\n        n //= k\n        k += 1\n    res.reverse()\n    return res\n',
      tests: [{ args: [463], expected: [3, 4, 1, 0, 1] }, { args: [0], expected: [0] }, { args: [5], expected: [2, 1] }, { args: [23], expected: [3, 2, 1], hidden: true }]
    },
    {
      id: 'cc014', title: 'Racine carrée entière par dichotomie', concours: 'CCINP', year: 2024,
      theme: 'Arithmétique', difficulty: 1, complexity: 'O(log n)', fn: 'racine_entiere',
      statement: 'Écrire `racine_entiere(n)` qui renvoie $\\lfloor \\sqrt{n} \\rfloor$ pour un entier $n \\ge 0$, sans utiliser `math.sqrt` ni `** 0.5`, par recherche dichotomique.',
      starter: 'def racine_entiere(n):\n    pass\n',
      hint: 'Cherchez le plus grand `m` dans `[0, n]` tel que `m * m <= n`.',
      solution: 'def racine_entiere(n):\n    if n < 2:\n        return n\n    g, d = 1, n // 2\n    ans = 1\n    while g <= d:\n        m = (g + d) // 2\n        if m * m <= n:\n            ans = m\n            g = m + 1\n        else:\n            d = m - 1\n    return ans\n',
      tests: [{ args: [0], expected: 0 }, { args: [1], expected: 1 }, { args: [15], expected: 3 }, { args: [16], expected: 4 }, { args: [1000000], expected: 1000, hidden: true }]
    },

    // ================= 2. TABLEAUX, LISTES & FENÊTRES GLISSANTES (15) =================
    {
      id: 'cc015', title: 'Élément majoritaire (Boyer-Moore)', concours: 'X-ENS', year: 2022,
      theme: 'Tableaux & Fenêtres', difficulty: 2, complexity: 'O(n) temps, O(1) espace', fn: 'majoritaire',
      statement: 'Un élément est majoritaire dans `L` s\'il apparaît strictement plus de `len(L) // 2` fois. Écrire `majoritaire(L)` renvoyant cet élément s\'il existe, ou `None` sinon, en $O(n)$ et $O(1)$ mémoire.',
      starter: 'def majoritaire(L):\n    pass\n',
      hint: 'Phase 1 (Boyer-Moore) : maintenez `(candidat, compteur)`. Phase 2 : vérifiez que `L.count(candidat) > len(L) // 2` !',
      solution: 'def majoritaire(L):\n    cand, cpt = None, 0\n    for x in L:\n        if cpt == 0:\n            cand, cpt = x, 1\n        elif x == cand:\n            cpt += 1\n        else:\n            cpt -= 1\n    if cand is not None and L.count(cand) > len(L) // 2:\n        return cand\n    return None\n',
      tests: [{ args: [[2, 2, 1, 1, 2, 2]], expected: 2 }, { args: [[1, 2, 3, 2]], expected: null }, { args: [[7]], expected: 7 }, { args: [[]], expected: null, hidden: true }]
    },
    {
      id: 'cc016', title: 'Fusion d\'intervalles chevauchants', concours: 'Centrale-Supélec', year: 2023,
      theme: 'Tableaux & Fenêtres', difficulty: 2, complexity: 'O(n log n)', fn: 'fusion_intervalles',
      statement: 'Étant donné une liste d\'intervalles fermés `[debut, fin]`, écrire `fusion_intervalles(intervalles)` qui fusionne tous les intervalles qui se chevauchent ou se touchent et renvoie la liste triée.',
      starter: 'def fusion_intervalles(intervalles):\n    pass\n',
      hint: 'Triez par `debut` croissant. Si `debut <= res[-1][1]`, fusionnez en mettant `res[-1][1] = max(res[-1][1], fin)`.',
      solution: 'def fusion_intervalles(intervalles):\n    if not intervalles:\n        return []\n    tries = sorted([list(iv) for iv in intervalles])\n    res = [tries[0]]\n    for a, b in tries[1:]:\n        if a <= res[-1][1]:\n            res[-1][1] = max(res[-1][1], b)\n        else:\n            res.append([a, b])\n    return res\n',
      tests: [
        { args: [[[1, 3], [2, 6], [8, 10], [15, 18]]], expected: [[1, 6], [8, 10], [15, 18]] },
        { args: [[[1, 4], [4, 5]]], expected: [[1, 5]] },
        { args: [[[5, 7], [1, 3], [2, 6]]], expected: [[1, 7]], hidden: true }
      ]
    },
    {
      id: 'cc017', title: 'Drapeau hollandais (tri 3 valeurs en un parcours)', concours: 'Mines-Ponts', year: 2022,
      theme: 'Tableaux & Fenêtres', difficulty: 2, complexity: 'O(n)', fn: 'drapeau_hollandais',
      statement: 'Étant donné une liste `L` ne contenant que des `0`, `1` et `2`, renvoyer une nouvelle liste triée en effectuant un seul parcours (algorithme de Dijkstra à 3 pointeurs `bas, mid, haut`).',
      starter: 'def drapeau_hollandais(L):\n    pass\n',
      hint: 'Copiez `A = L[:]`. Si `A[mid] == 0`, échangez avec `bas` et avancez `bas, mid`. Si `1`, avancez `mid`. Si `2`, échangez avec `haut` et reculez `haut`.',
      solution: 'def drapeau_hollandais(L):\n    A = L[:]\n    lo, mid, hi = 0, 0, len(A) - 1\n    while mid <= hi:\n        if A[mid] == 0:\n            A[lo], A[mid] = A[mid], A[lo]\n            lo += 1; mid += 1\n        elif A[mid] == 1:\n            mid += 1\n        else:\n            A[mid], A[hi] = A[hi], A[mid]\n            hi -= 1\n    return A\n',
      tests: [{ args: [[2, 0, 2, 1, 1, 0]], expected: [0, 0, 1, 1, 2, 2] }, { args: [[2, 0, 1]], expected: [0, 1, 2] }, { args: [[1, 1, 0]], expected: [0, 1, 1], hidden: true }]
    },
    {
      id: 'cc018', title: 'Eau de pluie piégée (Trapping Rain Water)', concours: 'X-ENS', year: 2024,
      theme: 'Tableaux & Fenêtres', difficulty: 3, complexity: 'O(n)', fn: 'eau_piegee',
      statement: 'Une liste `H` d\'entiers positifs donne la hauteur des barres d\'un relief de largeur 1. Écrire `eau_piegee(H)` qui calcule le volume total d\'eau de pluie retenu entre les barres en $O(n)$.',
      starter: 'def eau_piegee(H):\n    pass\n',
      hint: 'Au-dessus de la barre `i`, la hauteur d\'eau est `min(max_gauche[i], max_droite[i]) - H[i]`. Deux pointeurs `g, d` permettent même un espace $O(1)$ !',
      solution: 'def eau_piegee(H):\n    if len(H) < 3:\n        return 0\n    g, d = 0, len(H) - 1\n    mg, md = H[g], H[d]\n    eau = 0\n    while g < d:\n        if mg <= md:\n            g += 1\n            mg = max(mg, H[g])\n            eau += mg - H[g]\n        else:\n            d -= 1\n            md = max(md, H[d])\n            eau += md - H[d]\n    return eau\n',
      tests: [{ args: [[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]], expected: 6 }, { args: [[4, 2, 0, 3, 2, 5]], expected: 9 }, { args: [[1, 2, 3]], expected: 0, hidden: true }]
    },
    {
      id: 'cc019', title: 'Rotation circulaire d\'un tableau de k crans', concours: 'CCINP', year: 2021,
      theme: 'Tableaux & Fenêtres', difficulty: 1, complexity: 'O(n)', fn: 'rotation_droite',
      statement: 'Écrire `rotation_droite(L, k)` renvoyant une nouvelle liste obtenue en décalant circulairement `L` de `k` positions vers la droite (`k` pouvant être plus grand que `len(L)`).',
      starter: 'def rotation_droite(L, k):\n    pass\n',
      hint: 'Si `L` est vide, renvoyez `[]`. Posez `k %= len(L)` et utilisez le slicing `L[-k:] + L[:-k]` (attention au cas `k == 0` !).',
      solution: 'def rotation_droite(L, k):\n    if not L:\n        return []\n    k %= len(L)\n    return L[-k:] + L[:-k] if k else L[:]\n',
      tests: [{ args: [[1, 2, 3, 4, 5], 2], expected: [4, 5, 1, 2, 3] }, { args: [[1, 2, 3], 3], expected: [1, 2, 3] }, { args: [[1, 2, 3], 7], expected: [3, 1, 2] }, { args: [[], 4], expected: [], hidden: true }]
    },
    {
      id: 'cc020', title: 'Produit des autres éléments sans division', concours: 'Mines-Ponts', year: 2023,
      theme: 'Tableaux & Fenêtres', difficulty: 2, complexity: 'O(n)', fn: 'produit_hors_soi',
      statement: 'Écrire `produit_hors_soi(L)` renvoyant une liste `R` où `R[i]` est le produit de tous les éléments de `L` sauf `L[i]`, en $O(n)$ et **sans utiliser de division** (pour gérer les zéros proprement).',
      starter: 'def produit_hors_soi(L):\n    pass\n',
      hint: 'Un premier passage calcule le produit des préfixes à gauche de `i`, un second passage à rebours multiplie par le produit des suffixes à droite.',
      solution: 'def produit_hors_soi(L):\n    n = len(L)\n    res = [1] * n\n    pref = 1\n    for i in range(n):\n        res[i] = pref\n        pref *= L[i]\n    suff = 1\n    for i in range(n - 1, -1, -1):\n        res[i] *= suff\n        suff *= L[i]\n    return res\n',
      tests: [{ args: [[1, 2, 3, 4]], expected: [24, 12, 8, 6] }, { args: [[-1, 1, 0, -3, 3]], expected: [0, 0, 9, 0, 0] }, { args: [[2, 5]], expected: [5, 2], hidden: true }]
    },
    {
      id: 'cc021', title: 'Plus petit entier strictement positif manquant', concours: 'X-ENS', year: 2023,
      theme: 'Tableaux & Fenêtres', difficulty: 3, complexity: 'O(n)', fn: 'premier_positif_manquant',
      statement: 'Écrire `premier_positif_manquant(L)` renvoyant le plus petit entier $\\ge 1$ absent de la liste d\'entiers `L`, en $O(n)$. Ex : `[3, 4, -1, 1] -> 2`.',
      starter: 'def premier_positif_manquant(L):\n    pass\n',
      hint: 'La réponse est forcément dans `1 .. len(L) + 1`. Mettez les éléments dans un `set` (ou placez chaque `x` à l\'indice `x - 1` en place) puis parcourez `1 .. n + 1`.',
      solution: 'def premier_positif_manquant(L):\n    presents = set(x for x in L if x > 0)\n    k = 1\n    while k in presents:\n        k += 1\n    return k\n',
      tests: [{ args: [[3, 4, -1, 1]], expected: 2 }, { args: [[1, 2, 0]], expected: 3 }, { args: [[7, 8, 9]], expected: 1 }, { args: [[1, 2, 3, 4]], expected: 5, hidden: true }]
    },
    {
      id: 'cc022', title: 'Maximum d\'une fenêtre glissante (File monotone)', concours: 'X-ENS', year: 2021,
      theme: 'Tableaux & Fenêtres', difficulty: 3, complexity: 'O(n)', fn: 'max_fenetre',
      statement: 'Étant donné une liste `L` et une taille de fenêtre `k >= 1`, renvoyer la liste des maximums de chaque fenêtre contiguë de taille `k`, en $O(n)$ grâce à une `deque` monotone.',
      starter: 'from collections import deque\n\ndef max_fenetre(L, k):\n    pass\n',
      hint: 'Maintenez dans la `deque` les indices des éléments utiles par valeurs décroissantes : retirez par la droite les éléments `<= L[i]` et par la gauche ceux sortis de la fenêtre (`<= i - k`).',
      solution: 'from collections import deque\ndef max_fenetre(L, k):\n    if not L or k <= 0:\n        return []\n    dq = deque()\n    res = []\n    for i, x in enumerate(L):\n        while dq and dq[0] <= i - k:\n            dq.popleft()\n        while dq and L[dq[-1]] <= x:\n            dq.pop()\n        dq.append(i)\n        if i >= k - 1:\n            res.append(L[dq[0]])\n    return res\n',
      tests: [{ args: [[1, 3, -1, -3, 5, 3, 6, 7], 3], expected: [3, 3, 5, 5, 6, 7] }, { args: [[4, 2, 1], 1], expected: [4, 2, 1] }, { args: [[9, 11], 2], expected: [11], hidden: true }]
    },
    {
      id: 'cc023', title: 'Recherche d\'un pic local en O(log n)', concours: 'Centrale-Supélec', year: 2022,
      theme: 'Tableaux & Fenêtres', difficulty: 2, complexity: 'O(log n)', fn: 'trouver_pic',
      statement: 'Un indice `i` est un pic dans `L` s\'il est supérieur ou égal à ses voisins existants (`L[i-1]` et `L[i+1]`). Écrire `trouver_pic(L)` renvoyant l\'indice d\'un pic quelconque en $O(\\log n)$.',
      starter: 'def trouver_pic(L):\n    pass\n',
      hint: 'Par dichotomie : si `L[m] < L[m + 1]`, il existe forcément un pic dans la moitié droite (`g = m + 1`), sinon dans la moitié gauche (`d = m`).',
      solution: 'def trouver_pic(L):\n    g, d = 0, len(L) - 1\n    while g < d:\n        m = (g + d) // 2\n        if L[m] < L[m + 1]:\n            g = m + 1\n        else:\n            d = m\n    return g\n',
      tests: [
        { args: [[1, 2, 3, 1]], expected: 2, check: (i, [L]) => i >= 0 && i < L.length && (i === 0 || L[i] >= L[i - 1]) && (i === L.length - 1 || L[i] >= L[i + 1]) },
        { args: [[1, 2, 1, 3, 5, 6, 4]], expected: 5, check: (i, [L]) => i >= 0 && i < L.length && (i === 0 || L[i] >= L[i - 1]) && (i === L.length - 1 || L[i] >= L[i + 1]) },
        { args: [[10]], expected: 0, hidden: true }
      ]
    },
    {
      id: 'cc024', title: 'Plus longue tranche croissante contiguë', concours: 'e3a-Polytech', year: 2022,
      theme: 'Tableaux & Fenêtres', difficulty: 1, complexity: 'O(n)', fn: 'plus_longue_montee',
      statement: 'Écrire `plus_longue_montee(L)` qui renvoie la longueur de la plus longue sous-liste contiguë **strictement croissante** dans `L` (0 si `L` est vide).',
      starter: 'def plus_longue_montee(L):\n    pass\n',
      hint: 'Parcourez `L` en gardant la longueur courante `cur` (remise à 1 dès que `L[i] <= L[i - 1]`) et le maximum `best`.',
      solution: 'def plus_longue_montee(L):\n    if not L:\n        return 0\n    best = cur = 1\n    for i in range(1, len(L)):\n        cur = cur + 1 if L[i] > L[i - 1] else 1\n        if cur > best:\n            best = cur\n    return best\n',
      tests: [{ args: [[1, 3, 5, 4, 7]], expected: 3 }, { args: [[2, 2, 2, 2]], expected: 1 }, { args: [[]], expected: 0 }, { args: [[1, 2, 3, 4, 5]], expected: 5, hidden: true }]
    },
    {
      id: 'cc025', title: 'Plus petit sous-tableau de somme ≥ S (deux pointeurs)', concours: 'CCINP', year: 2023,
      theme: 'Tableaux & Fenêtres', difficulty: 2, complexity: 'O(n)', fn: 'min_longueur_somme',
      statement: 'Étant donné une liste d\'entiers strictement positifs `L` et un seuil `S`, renvoyer la longueur minimale d\'une tranche contiguë de somme $\\ge S$, ou `0` si aucune n\'existe.',
      starter: 'def min_longueur_somme(L, S):\n    pass\n',
      hint: 'Fenêtre glissante `[g..d]` : ajoutez `L[d]` puis tant que `somme >= S`, réduisez par la gauche en incrémentant `g`.',
      solution: 'def min_longueur_somme(L, S):\n    n = len(L)\n    best = n + 1\n    g = 0\n    somme = 0\n    for d in range(n):\n        somme += L[d]\n        while somme >= S:\n            best = min(best, d - g + 1)\n            somme -= L[g]\n            g += 1\n    return best if best <= n else 0\n',
      tests: [{ args: [[2, 3, 1, 2, 4, 3], 7], expected: 2 }, { args: [[1, 4, 4], 4], expected: 1 }, { args: [[1, 1, 1], 11], expected: 0, hidden: true }]
    },
    {
      id: 'cc026', title: 'Déduplication d\'une liste triée', concours: 'Banque PT', year: 2022,
      theme: 'Tableaux & Fenêtres', difficulty: 1, complexity: 'O(n)', fn: 'sans_doublons_tries',
      statement: 'Écrire `sans_doublons_tries(L)` qui prend une liste triée `L` et renvoie une nouvelle liste triée contenant chaque valeur distincte une seule fois (sans utiliser `set`).',
      starter: 'def sans_doublons_tries(L):\n    pass\n',
      hint: 'Ajoutez `x` dans `res` uniquement si `not res` ou `x != res[-1]`.',
      solution: 'def sans_doublons_tries(L):\n    res = []\n    for x in L:\n        if not res or x != res[-1]:\n            res.append(x)\n    return res\n',
      tests: [{ args: [[1, 1, 2, 3, 3, 3, 5]], expected: [1, 2, 3, 5] }, { args: [[]], expected: [] }, { args: [[4, 4, 4]], expected: [4], hidden: true }]
    },
    {
      id: 'cc027', title: 'Profit maximal sur une transaction boursière', concours: 'BCE/ECRICOME', year: 2023,
      theme: 'Tableaux & Fenêtres', difficulty: 1, complexity: 'O(n)', fn: 'profit_max',
      statement: 'La liste `prix` donne le cours d\'une action jour après jour. Écrire `profit_max(prix)` renvoyant le bénéfice maximal possible en achetant un jour `i` et revendant un jour `j > i` (0 si aucun profit possible).',
      starter: 'def profit_max(prix):\n    pass\n',
      hint: 'Suivez le prix minimum rencontré jusqu\'à présent `mini` et mettez à jour `best = max(best, p - mini)`.',
      solution: 'def profit_max(prix):\n    if not prix:\n        return 0\n    mini = prix[0]\n    best = 0\n    for p in prix[1:]:\n        if p < mini:\n            mini = p\n        elif p - mini > best:\n            best = p - mini\n    return best\n',
      tests: [{ args: [[7, 1, 5, 3, 6, 4]], expected: 5 }, { args: [[7, 6, 4, 3, 1]], expected: 0 }, { args: [[2, 4, 1, 7]], expected: 6, hidden: true }]
    },
    {
      id: 'cc028', title: 'Plus grand récipient d\'eau (deux pointeurs)', concours: 'Mines-Ponts', year: 2021,
      theme: 'Tableaux & Fenêtres', difficulty: 2, complexity: 'O(n)', fn: 'max_aire_conteneur',
      statement: 'Étant donné les hauteurs `H`, trouver la plus grande aire `(j - i) * min(H[i], H[j])` entre deux lignes verticales $i < j$, en $O(n)$.',
      starter: 'def max_aire_conteneur(H):\n    pass\n',
      hint: 'Partez de `i = 0, j = len(H) - 1`. À chaque étape, déplacez le pointeur qui a la plus petite hauteur.',
      solution: 'def max_aire_conteneur(H):\n    i, j = 0, len(H) - 1\n    best = 0\n    while i < j:\n        aire = (j - i) * min(H[i], H[j])\n        if aire > best:\n            best = aire\n        if H[i] < H[j]:\n            i += 1\n        else:\n            j -= 1\n    return best\n',
      tests: [{ args: [[1, 8, 6, 2, 5, 4, 8, 3, 7]], expected: 49 }, { args: [[1, 1]], expected: 1 }, { args: [[4, 3, 2, 1, 4]], expected: 16, hidden: true }]
    },
    {
      id: 'cc029', title: 'Somme maximale circulaire d\'un sous-tableau', concours: 'X-ENS', year: 2023,
      theme: 'Tableaux & Fenêtres', difficulty: 3, complexity: 'O(n)', fn: 'kadane_circulaire',
      statement: 'Comme Kadane, mais le tableau `L` (non vide) est circulaire (la fin reboucle sur le début). Renvoyer la somme maximale d\'une tranche non vide de longueur au plus `len(L)`.',
      starter: 'def kadane_circulaire(L):\n    pass\n',
      hint: 'Soit la tranche optimale ne reboucle pas (`max_kadane`), soit elle reboucle et vaut `sum(L) - min_kadane` (sauf si tous les éléments sont négatifs !).',
      solution: 'def kadane_circulaire(L):\n    total = 0\n    cur_max = max_s = L[0]\n    cur_min = min_s = L[0]\n    total = L[0]\n    for x in L[1:]:\n        total += x\n        cur_max = max(x, cur_max + x)\n        max_s = max(max_s, cur_max)\n        cur_min = min(x, cur_min + x)\n        min_s = min(min_s, cur_min)\n    return max_s if max_s < 0 else max(max_s, total - min_s)\n',
      tests: [{ args: [[5, -3, 5]], expected: 10 }, { args: [[1, -2, 3, -2]], expected: 3 }, { args: [[-3, -2, -3]], expected: -2 }, { args: [[3, -1, 2, -1]], expected: 4, hidden: true }]
    },

    // ================= 3. CHAÎNES DE CARACTÈRES & TEXTOLOGIE (13) =================
    {
      id: 'cc030', title: 'Compression RLE (Run-Length Encoding)', concours: 'CCINP', year: 2022,
      theme: 'Chaînes & Texte', difficulty: 1, complexity: 'O(n)', fn: 'compresser_rle',
      statement: 'Écrire `compresser_rle(s)` qui compresse une chaîne en remplaçant chaque plage de caractères identiques par `<caractere><nb>`. Ex : `"aaabbc"` → `"a3b2c1"`, `""` → `""`.',
      starter: 'def compresser_rle(s):\n    pass\n',
      hint: 'Parcourez `s` en comptant les répétitions consécutives et accumulez dans une liste avant `"".join(...)`.',
      solution: 'def compresser_rle(s):\n    if not s:\n        return ""\n    res = []\n    cour = s[0]\n    cpt = 1\n    for c in s[1:]:\n        if c == cour:\n            cpt += 1\n        else:\n            res.append(f"{cour}{cpt}")\n            cour, cpt = c, 1\n    res.append(f"{cour}{cpt}")\n    return "".join(res)\n',
      tests: [{ args: ['aaabbc'], expected: 'a3b2c1' }, { args: [''], expected: '' }, { args: ['xxxx'], expected: 'x4' }, { args: ['abcd'], expected: 'a1b1c1d1', hidden: true }]
    },
    {
      id: 'cc031', title: 'Décompression RLE multi-chiffres', concours: 'CCINP', year: 2022,
      theme: 'Chaînes & Texte', difficulty: 2, complexity: 'O(n)', fn: 'decompresser_rle',
      statement: 'Écrire `decompresser_rle(s)` qui décompresse une chaîne RLE (le compteur pouvant avoir plusieurs chiffres !). Ex : `"a12b2"` → `"aaaaaaaaaaaabb"`.',
      starter: 'def decompresser_rle(s):\n    pass\n',
      hint: 'Lisez le caractère `ch = s[i]`, avancez `i`, puis lisez tous les chiffres consécutifs avec `while i < len(s) and s[i].isdigit():`.',
      solution: 'def decompresser_rle(s):\n    res = []\n    i, n = 0, len(s)\n    while i < n:\n        ch = s[i]\n        i += 1\n        num = 0\n        while i < n and s[i].isdigit():\n            num = num * 10 + int(s[i])\n            i += 1\n        res.append(ch * num)\n    return "".join(res)\n',
      tests: [{ args: ['a3b2c1'], expected: 'aaabbc' }, { args: ['a10b1'], expected: 'aaaaaaaaaab' }, { args: [''], expected: '', hidden: true }]
    },
    {
      id: 'cc032', title: 'Chiffrement de César', concours: 'e3a-Polytech', year: 2021,
      theme: 'Chaînes & Texte', difficulty: 1, complexity: 'O(n)', fn: 'cesar',
      statement: 'Écrire `cesar(texte, decalage)` qui décale chaque lettre ASCII `a-z` et `A-Z` de `decalage` positions dans l\'alphabet (modulo 26), en conservant inchangés les espaces et la ponctuation.',
      starter: 'def cesar(texte, decalage):\n    pass\n',
      hint: 'Utilisez `ord(c)` et `chr(...)` : pour une minuscule, `chr((ord(c) - ord("a") + decalage) % 26 + ord("a"))`.',
      solution: 'def cesar(texte, decalage):\n    res = []\n    for c in texte:\n        if "a" <= c <= "z":\n            res.append(chr((ord(c) - 97 + decalage) % 26 + 97))\n        elif "A" <= c <= "Z":\n            res.append(chr((ord(c) - 65 + decalage) % 26 + 65))\n        else:\n            res.append(c)\n    return "".join(res)\n',
      tests: [{ args: ['Bonjour!', 3], expected: 'Erqmrxu!' }, { args: ['xyz', 3], expected: 'abc' }, { args: ['abc', -3], expected: 'xyz', hidden: true }]
    },
    {
      id: 'cc033', title: 'Chiffrement de Vigenère', concours: 'Centrale-Supélec', year: 2020,
      theme: 'Chaînes & Texte', difficulty: 2, complexity: 'O(n)', fn: 'vigenere',
      statement: 'Écrire `vigenere(texte, cle)` qui chiffre les lettres majuscules `A-Z` de `texte` avec la clé en majuscules `cle` (les caractères non alphabétiques sont conservés sans avancer dans la clé).',
      starter: 'def vigenere(texte, cle):\n    pass\n',
      hint: 'Maintenez un indice `k = 0` qui n\'est incrémenté que lorsqu\'on chiffre une lettre, avec décalage `ord(cle[k % len(cle)]) - 65`.',
      solution: 'def vigenere(texte, cle):\n    res = []\n    k = 0\n    m = len(cle)\n    for c in texte:\n        if "A" <= c <= "Z":\n            dec = ord(cle[k % m]) - 65\n            res.append(chr((ord(c) - 65 + dec) % 26 + 65))\n            k += 1\n        else:\n            res.append(c)\n    return "".join(res)\n',
      tests: [{ args: ['BONJOUR', 'CLE'], expected: 'DZRLZYT' }, { args: ['A B C', 'BC'], expected: 'B D D' }, { args: ['PYTHON', 'A'], expected: 'PYTHON', hidden: true }]
    },
    {
      id: 'cc034', title: 'Recherche de motif (Boyer-Moore-Horspool)', concours: 'Mines-Ponts', year: 2022,
      theme: 'Chaînes & Texte', difficulty: 3, complexity: 'O(n/m) moyen', fn: 'rechercher_motif',
      statement: 'Écrire `rechercher_motif(texte, motif)` renvoyant la liste de tous les indices de départ où `motif` (non vide) apparaît dans `texte` (y compris occurrences chevauchantes), sans utiliser `.find()` ni `in` sur tranches.',
      starter: 'def rechercher_motif(texte, motif):\n    pass\n',
      hint: 'Construisez la table de décalage Horspool pour les `m - 1` premiers caractères du motif, ou comparez caractère par caractère en reculant depuis la fin du motif.',
      solution: 'def rechercher_motif(texte, motif):\n    n, m = len(texte), len(motif)\n    if m == 0 or m > n:\n        return []\n    dec = {motif[i]: m - 1 - i for i in range(m - 1)}\n    res = []\n    i = 0\n    while i <= n - m:\n        j = m - 1\n        while j >= 0 and texte[i + j] == motif[j]:\n            j -= 1\n        if j < 0:\n            res.append(i)\n            i += 1\n        else:\n            i += dec.get(texte[i + m - 1], m)\n    return res\n',
      tests: [{ args: ['ababa', 'aba'], expected: [0, 2] }, { args: ['hello world', 'xyz'], expected: [] }, { args: ['aaaaa', 'aa'], expected: [0, 1, 2, 3], hidden: true }]
    },
    {
      id: 'cc035', title: 'Distance de Hamming', concours: 'Agro-Véto', year: 2021,
      theme: 'Chaînes & Texte', difficulty: 1, complexity: 'O(n)', fn: 'hamming',
      statement: 'Écrire `hamming(s1, s2)` renvoyant le nombre de positions où deux brins ADN `s1` et `s2` de même longueur diffèrent.',
      starter: 'def hamming(s1, s2):\n    pass\n',
      hint: '`sum(1 for a, b in zip(s1, s2) if a != b)`.',
      solution: 'def hamming(s1, s2):\n    return sum(1 for a, b in zip(s1, s2) if a != b)\n',
      tests: [{ args: ['ACGTACGT', 'ACGTTCGA'], expected: 2 }, { args: ['AAAA', 'AAAA'], expected: 0 }, { args: ['ATGC', 'CGTA'], expected: 4, hidden: true }]
    },
    {
      id: 'cc036', title: 'Plus long préfixe commun', concours: 'e3a-Polytech', year: 2023,
      theme: 'Chaînes & Texte', difficulty: 1, complexity: 'O(S)', fn: 'prefixe_commun',
      statement: 'Écrire `prefixe_commun(mots)` qui renvoie le plus long préfixe commun à toutes les chaînes de la liste `mots` (et `""` si `mots` est vide).',
      starter: 'def prefixe_commun(mots):\n    pass\n',
      hint: 'Comparez caractère par caractère en vous arrêtant à la longueur du mot le plus court (ou comparez seulement `min(mots)` et `max(mots)` !).',
      solution: 'def prefixe_commun(mots):\n    if not mots:\n        return ""\n    a, b = min(mots), max(mots)\n    i = 0\n    while i < len(a) and a[i] == b[i]:\n        i += 1\n    return a[:i]\n',
      tests: [{ args: [['fleur', 'fleuve', 'flotte']], expected: 'fl' }, { args: [['chien', 'chat', 'oiseau']], expected: '' }, { args: [['prepa']], expected: 'prepa', hidden: true }]
    },
    {
      id: 'cc037', title: 'Est une sous-séquence', concours: 'Banque PT', year: 2023,
      theme: 'Chaînes & Texte', difficulty: 1, complexity: 'O(n)', fn: 'est_sous_sequence',
      statement: 'Écrire `est_sous_sequence(petit, grand)` qui renvoie `True` si on peut obtenir `petit` en supprimant zéro ou plusieurs caractères de `grand` (en conservant l\'ordre).',
      starter: 'def est_sous_sequence(petit, grand):\n    pass\n',
      hint: 'Maintenez un indice `i = 0` dans `petit` et parcourez chaque caractère `c` de `grand` : si `i < len(petit)` et `c == petit[i]`, incrémentez `i`.',
      solution: 'def est_sous_sequence(petit, grand):\n    i = 0\n    for c in grand:\n        if i < len(petit) and c == petit[i]:\n            i += 1\n    return i == len(petit)\n',
      tests: [{ args: ['abc', 'ahbgdc'], expected: true }, { args: ['axc', 'ahbgdc'], expected: false }, { args: ['', 'abc'], expected: true, hidden: true }]
    },
    {
      id: 'cc038', title: 'Comptage de k-mères ADN les plus fréquents', concours: 'Agro-Véto', year: 2023,
      theme: 'Chaînes & Texte', difficulty: 2, complexity: 'O(n·k)', fn: 'k_meres_max',
      statement: 'Étant donné une séquence ADN `seq` et un entier `k`, écrire `k_meres_max(seq, k)` qui renvoie la liste triée par ordre alphabétique des sous-chaînes de longueur `k` apparaissant le plus souvent.',
      starter: 'def k_meres_max(seq, k):\n    pass\n',
      hint: 'Comptez chaque tranche `seq[i:i+k]` dans un dictionnaire `freq`, trouvez `m = max(freq.values())` et filtrez puis triez.',
      solution: 'def k_meres_max(seq, k):\n    if k <= 0 or k > len(seq):\n        return []\n    freq = {}\n    for i in range(len(seq) - k + 1):\n        sub = seq[i:i + k]\n        freq[sub] = freq.get(sub, 0) + 1\n    m = max(freq.values())\n    return sorted([s for s, c in freq.items() if c == m])\n',
      tests: [{ args: ['ACGTTGCATGTCGCATGATGCATGAGAGCT', 4], expected: ['CATG', 'GCAT'] }, { args: ['ATATAT', 2], expected: ['AT'] }, { args: ['ACGT', 5], expected: [], hidden: true }]
    },
    {
      id: 'cc039', title: 'Compression LZW (liste de codes)', concours: 'X-ENS', year: 2022,
      theme: 'Chaînes & Texte', difficulty: 3, complexity: 'O(n)', fn: 'lzw_encoder',
      statement: 'Implémenter l\'encodage LZW : le dictionnaire initial associe chaque caractère ASCII `chr(i)` à son code `i` (0..255). On lit le plus long préfixe `w` présent dans le dictionnaire, on émet `dico[w]` et on ajoute `w + c` au prochain code libre (`256, 257, ...`). Renvoyer la liste des codes.',
      starter: 'def lzw_encoder(texte):\n    pass\n',
      hint: 'Initialisez `dico = {chr(i): i for i in range(256)}`, `prochain = 256`, `w = ""`. Pour chaque `c`, si `w + c in dico: w = w + c`, sinon émettez `dico[w]`, ajoutez `w + c`, et posez `w = c`.',
      solution: 'def lzw_encoder(texte):\n    if not texte:\n        return []\n    dico = {chr(i): i for i in range(256)}\n    prochain = 256\n    w = ""\n    res = []\n    for c in texte:\n        wc = w + c\n        if wc in dico:\n            w = wc\n        else:\n            res.append(dico[w])\n            dico[wc] = prochain\n            prochain += 1\n            w = c\n    if w:\n        res.append(dico[w])\n    return res\n',
      tests: [{ args: ['ABABABA'], expected: [65, 66, 256, 258] }, { args: ['AAA'], expected: [65, 256] }, { args: [''], expected: [], hidden: true }]
    },
    {
      id: 'cc040', title: 'Plus long palindrome contigu', concours: 'Mines-Ponts', year: 2023,
      theme: 'Chaînes & Texte', difficulty: 2, complexity: 'O(n²)', fn: 'plus_long_palindrome',
      statement: 'Écrire `plus_long_palindrome(s)` qui renvoie la **longueur** de la plus longue sous-chaîne contiguë palindromique de `s`.',
      starter: 'def plus_long_palindrome(s):\n    pass\n',
      hint: 'Pour chaque centre `i`, étendez deux pointeurs `(g, d)` autour de `(i, i)` (longueur impaire) et `(i, i + 1)` (longueur paire).',
      solution: 'def plus_long_palindrome(s):\n    n = len(s)\n    best = 0\n    for i in range(n):\n        for g, d in ((i, i), (i, i + 1)):\n            while g >= 0 and d < n and s[g] == s[d]:\n                if d - g + 1 > best:\n                    best = d - g + 1\n                g -= 1; d += 1\n    return best\n',
      tests: [{ args: ['babad'], expected: 3 }, { args: ['cbbd'], expected: 2 }, { args: ['kayak'], expected: 5 }, { args: [''], expected: 0, hidden: true }]
    },
    {
      id: 'cc041', title: 'Indice de coïncidence (cryptanalyse)', concours: 'Centrale-Supélec', year: 2021,
      theme: 'Chaînes & Texte', difficulty: 2, complexity: 'O(n)', fn: 'indice_coincidence', tol: 1e-5,
      statement: 'L\'indice de coïncidence d\'un texte de $N \\ge 2$ lettres (majuscules A-Z) est $IC = \\frac{\\sum_{c} n_c (n_c - 1)}{N(N - 1)}$. Écrire `indice_coincidence(texte)` en ignorant les caractères hors `A-Z` (après `.upper()`).',
      starter: 'def indice_coincidence(texte):\n    pass\n',
      hint: 'Filtrez les lettres `A-Z`, comptez chaque fréquence `n_c` et appliquez la formule.',
      solution: 'def indice_coincidence(texte):\n    freq = {}\n    n = 0\n    for c in texte.upper():\n        if "A" <= c <= "Z":\n            freq[c] = freq.get(c, 0) + 1\n            n += 1\n    if n < 2:\n        return 0.0\n    return sum(v * (v - 1) for v in freq.values()) / (n * (n - 1))\n',
      tests: [{ args: ['AAAA'], expected: 1.0 }, { args: ['ABCD'], expected: 0.0 }, { args: ['AABBC'], expected: 0.2, hidden: true }]
    },
    {
      id: 'cc042', title: 'Décodage de code Morse', concours: 'CCINP', year: 2021,
      theme: 'Chaînes & Texte', difficulty: 2, complexity: 'O(n)', fn: 'decoder_morse',
      statement: 'Écrire `decoder_morse(code)` qui décode un message en Morse où les lettres sont séparées par un espace `" "` et les mots par `" / "` (table A-Z standard). Ex : `"... --- ..."` → `"SOS"`.',
      starter: 'MORSE = {\n    ".-":"A","-...":"B","-.-.":"C","-..":"D",".":"E","..-.":"F","--.":"G",\n    "....":"H","..":"I",".---":"J","-.-":"K",".-..":"L","--":"M","-.":"N",\n    "---":"O",".--.":"P","--.-":"Q",".-.":"R","...":"S","-":"T","..-":"U",\n    "...-":"V",".--":"W","-..-":"X","-.--":"Y","--..":"Z"\n}\n\ndef decoder_morse(code):\n    pass\n',
      hint: 'Découpez par `" / "` pour les mots, puis chaque mot par `" "` pour traduire chaque lettre avec `MORSE[sym]`.',
      solution: 'MORSE = {\n    ".-":"A","-...":"B","-.-.":"C","-..":"D",".":"E","..-.":"F","--.":"G",\n    "....":"H","..":"I",".---":"J","-.-":"K",".-..":"L","--":"M","-.":"N",\n    "---":"O",".--.":"P","--.-":"Q",".-.":"R","...":"S","-":"T","..-":"U",\n    "...-":"V",".--":"W","-..-":"X","-.--":"Y","--..":"Z"\n}\ndef decoder_morse(code):\n    if not code.strip():\n        return ""\n    mots = []\n    for m in code.strip().split(" / "):\n        mots.append("".join(MORSE[s] for s in m.split()))\n    return " ".join(mots)\n',
      tests: [{ args: ['... --- ...'], expected: 'SOS' }, { args: ['.... .. / .- .-'], expected: 'HI AA' }, { args: ['.--. -.--'], expected: 'PY', hidden: true }]
    },

    // ================= 4. RÉCURSIVITÉ & DIVISER POUR RÉGNER (13) =================
    {
      id: 'cc043', title: 'Tours de Hanoï (liste des coups)', concours: 'CCINP', year: 2021,
      theme: 'Récursivité & DPR', difficulty: 2, complexity: 'O(2^n)', fn: 'hanoi',
      statement: 'Écrire `hanoi(n, dep, arr, aux)` renvoyant la liste des déplacements `(de, vers)` pour transférer `n` disques de `dep` vers `arr` via `aux`.',
      starter: 'def hanoi(n, dep="A", arr="C", aux="B"):\n    pass\n',
      hint: 'Si `n == 0`: `[]`. Sinon `hanoi(n-1, dep, aux, arr) + [(dep, arr)] + hanoi(n-1, aux, arr, dep)`.',
      solution: 'def hanoi(n, dep="A", arr="C", aux="B"):\n    if n == 0:\n        return []\n    return hanoi(n - 1, dep, aux, arr) + [(dep, arr)] + hanoi(n - 1, aux, arr, dep)\n',
      tests: [
        { args: [1], expected: [{ __tuple: ['A', 'C'] }] },
        { args: [2], expected: [{ __tuple: ['A', 'B'] }, { __tuple: ['A', 'C'] }, { __tuple: ['B', 'C'] }] },
        { args: [0], expected: [], hidden: true }
      ]
    },
    {
      id: 'cc044', title: 'Fibonacci en O(log n) par exponentiation matricielle', concours: 'X-ENS', year: 2023,
      theme: 'Récursivité & DPR', difficulty: 3, complexity: 'O(log n)', fn: 'fibo_mod',
      statement: 'Écrire `fibo_mod(n, mod)` calculant $F_n \\bmod \\text{mod}$ ($F_0 = 0, F_1 = 1$) en $O(\\log n)$ en élevant la matrice $\\begin{pmatrix}1 & 1 \\\\ 1 & 0\\end{pmatrix}$ à la puissance $n$.',
      starter: 'def fibo_mod(n, mod=1000000007):\n    pass\n',
      hint: 'Écrivez une multiplication 2×2 modulo `mod` et appliquez l\'exponentiation rapide matricielle !',
      solution: 'def fibo_mod(n, mod=1000000007):\n    def mul(A, B):\n        return [\n            [(A[0][0]*B[0][0] + A[0][1]*B[1][0]) % mod, (A[0][0]*B[0][1] + A[0][1]*B[1][1]) % mod],\n            [(A[1][0]*B[0][0] + A[1][1]*B[1][0]) % mod, (A[1][0]*B[0][1] + A[1][1]*B[1][1]) % mod]\n        ]\n    res = [[1, 0], [0, 1]]\n    base = [[1, 1], [1, 0]]\n    k = n\n    while k > 0:\n        if k % 2 == 1:\n            res = mul(res, base)\n        base = mul(base, base)\n        k //= 2\n    return res[0][1] % mod\n',
      tests: [{ args: [0, 1000], expected: 0 }, { args: [10, 1000], expected: 55 }, { args: [50, 1000000], expected: 269025 }, { args: [100, 1000003], expected: 391360, hidden: true }]
    },
    {
      id: 'cc045', title: 'Recherche dans un tableau trié pivoté', concours: 'Mines-Ponts', year: 2023,
      theme: 'Récursivité & DPR', difficulty: 3, complexity: 'O(log n)', fn: 'recherche_pivote',
      statement: 'Une liste triée d\'éléments distincts a subi une rotation inconnue (ex : `[4, 5, 6, 7, 0, 1, 2]`). Écrire `recherche_pivote(L, x)` renvoyant l\'indice de `x` ou `-1` en $O(\\log n)$.',
      starter: 'def recherche_pivote(L, x):\n    pass\n',
      hint: 'À chaque étape, au moins une des deux moitiés `[g..m]` ou `[m..d]` est triée ! Testez si `x` appartient à la moitié triée pour choisir de quel côté continuer.',
      solution: 'def recherche_pivote(L, x):\n    g, d = 0, len(L) - 1\n    while g <= d:\n        m = (g + d) // 2\n        if L[m] == x:\n            return m\n        if L[g] <= L[m]:\n            if L[g] <= x < L[m]:\n                d = m - 1\n            else:\n                g = m + 1\n        else:\n            if L[m] < x <= L[d]:\n                g = m + 1\n            else:\n                d = m - 1\n    return -1\n',
      tests: [{ args: [[4, 5, 6, 7, 0, 1, 2], 0], expected: 4 }, { args: [[4, 5, 6, 7, 0, 1, 2], 3], expected: -1 }, { args: [[3, 1], 1], expected: 1, hidden: true }]
    },
    {
      id: 'cc046', title: 'Triangle de Pascal (ligne n)', concours: 'e3a-Polytech', year: 2022,
      theme: 'Récursivité & DPR', difficulty: 1, complexity: 'O(n)', fn: 'ligne_pascal',
      statement: 'Écrire `ligne_pascal(n)` qui renvoie la `n`-ème ligne du triangle de Pascal (coefficients binomiaux $\\binom{n}{0}, \\dots, \\binom{n}{n}$). Ex : `n = 4 -> [1, 4, 6, 4, 1]`.',
      starter: 'def ligne_pascal(n):\n    pass\n',
      hint: 'On peut passer de $\\binom{n}{k}$ à $\\binom{n}{k+1}$ par $\\binom{n}{k} \\cdot (n - k) // (k + 1)$ en $O(n)$ !',
      solution: 'def ligne_pascal(n):\n    res = [1]\n    for k in range(n):\n        res.append(res[-1] * (n - k) // (k + 1))\n    return res\n',
      tests: [{ args: [0], expected: [1] }, { args: [4], expected: [1, 4, 6, 4, 1] }, { args: [6], expected: [1, 6, 15, 20, 15, 6, 1], hidden: true }]
    },
    {
      id: 'cc047', title: 'Ensemble des parties (Powerset)', concours: 'CCINP', year: 2022,
      theme: 'Récursivité & DPR', difficulty: 2, complexity: 'O(n·2^n)', fn: 'parties', unordered: true,
      statement: 'Écrire `parties(L)` qui renvoie la liste de toutes les sous-listes (parties) de `L`. Ex : `[1, 2]` → `[[], [1], [2], [1, 2]]`.',
      starter: 'def parties(L):\n    pass\n',
      hint: 'Récursivement : les parties de `[x] + reste` sont les parties de `reste`, plus chacune de ces parties précédée de `x`.',
      solution: 'def parties(L):\n    if not L:\n        return [[]]\n    p = parties(L[1:])\n    return p + [[L[0]] + sub for sub in p]\n',
      tests: [{ args: [[1, 2]], expected: [[], [1], [2], [1, 2]] }, { args: [[]], expected: [[]] }, { args: [[1, 2, 3]], expected: [[], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3]], hidden: true }]
    },
    {
      id: 'cc048', title: 'Génération de toutes les permutations', concours: 'Centrale-Supélec', year: 2022,
      theme: 'Récursivité & DPR', difficulty: 2, complexity: 'O(n·n!)', fn: 'permutations', unordered: true,
      statement: 'Écrire `permutations(L)` renvoyant la liste de toutes les permutations de la liste d\'éléments distincts `L`.',
      starter: 'def permutations(L):\n    pass\n',
      hint: 'Pour chaque élément `L[i]`, placez-le en tête et combinez-le avec `permutations(L[:i] + L[i+1:])`.',
      solution: 'def permutations(L):\n    if len(L) <= 1:\n        return [L[:]]\n    res = []\n    for i in range(len(L)):\n        reste = L[:i] + L[i+1:]\n        for p in permutations(reste):\n            res.append([L[i]] + p)\n    return res\n',
      tests: [
        { args: [[1, 2]], expected: [[1, 2], [2, 1]] },
        { args: [[1, 2, 3]], expected: [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]] },
        { args: [[]], expected: [[]], hidden: true }
      ]
    },
    {
      id: 'cc049', title: 'Parenthésages bien formés (Nombres de Catalan)', concours: 'X-ENS', year: 2021,
      theme: 'Récursivité & DPR', difficulty: 3, complexity: 'O(C_n)', fn: 'generer_parentheses', unordered: true,
      statement: 'Écrire `generer_parentheses(n)` renvoyant la liste de toutes les chaînes bien parenthésées composées de `n` paires de `(` et `)`. Ex : `n = 2` → `["(())", "()()"]`.',
      starter: 'def generer_parentheses(n):\n    pass\n',
      hint: 'Fonction récursive `aux(ouv, ferm, cur)` : on peut ajouter `(` si `ouv < n`, et `)` si `ferm < ouv`.',
      solution: 'def generer_parentheses(n):\n    res = []\n    def aux(ouv, ferm, cur):\n        if len(cur) == 2 * n:\n            res.append(cur)\n            return\n        if ouv < n:\n            aux(ouv + 1, ferm, cur + "(")\n        if ferm < ouv:\n            aux(ouv, ferm + 1, cur + ")")\n    aux(0, 0, "")\n    return res\n',
      tests: [
        { args: [1], expected: ['()'] },
        { args: [2], expected: ['(())', '()()'] },
        { args: [3], expected: ['((()))', '(()())', '(())()', '()(())', '()()()'], hidden: true }
      ]
    },
    {
      id: 'cc050', title: 'Recherche en escalier dans une matrice triée', concours: 'Mines-Ponts', year: 2024,
      theme: 'Récursivité & DPR', difficulty: 2, complexity: 'O(n + m)', fn: 'chercher_matrice_triee',
      statement: 'Chaque ligne et chaque colonne de la matrice `M` sont triées par ordre croissant. Écrire `chercher_matrice_triee(M, x)` renvoyant `True` si `x` est dans `M`, en $O(n + m)$.',
      starter: 'def chercher_matrice_triee(M, x):\n    pass\n',
      hint: 'Partez du coin **en haut à droite** `(0, m - 1)` : si `M[i][j] > x`, allez à gauche (`j -= 1`), sinon descendez (`i += 1`) !',
      solution: 'def chercher_matrice_triee(M, x):\n    if not M or not M[0]:\n        return False\n    i, j = 0, len(M[0]) - 1\n    while i < len(M) and j >= 0:\n        if M[i][j] == x:\n            return True\n        elif M[i][j] > x:\n            j -= 1\n        else:\n            i += 1\n    return False\n',
      tests: [
        { args: [[[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16]], 5], expected: true },
        { args: [[[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16]], 10], expected: false },
        { args: [[[1]], 1], expected: true, hidden: true }
      ]
    },
    {
      id: 'cc051', title: 'Distance minimale entre deux points du plan (DPR)', concours: 'X-ENS', year: 2020,
      theme: 'Récursivité & DPR', difficulty: 4, complexity: 'O(n log n)', fn: 'distance_min_points', tol: 1e-5,
      statement: 'Étant donné une liste `pts` d\'au moins 2 points `(x, y)`, écrire `distance_min_points(pts)` renvoyant la distance euclidienne minimale entre deux points distincts.',
      starter: 'import math\n\ndef distance_min_points(pts):\n    pass\n',
      hint: 'Triez par `x`, coupez en deux moitiés récursivement pour obtenir `d = min(dg, dd)`, puis ne testez que les points de la bande centrale `|x - x_mid| < d` triés par `y` (au plus 7 voisins chacun !).',
      solution: 'import math\ndef distance_min_points(pts):\n    px = sorted(pts)\n    def dist(a, b):\n        return math.hypot(a[0] - b[0], a[1] - b[1])\n    def rec(arr):\n        n = len(arr)\n        if n <= 3:\n            return min(dist(arr[i], arr[j]) for i in range(n) for j in range(i + 1, n))\n        m = n // 2\n        xm = arr[m][0]\n        d = min(rec(arr[:m]), rec(arr[m:]))\n        bande = sorted([p for p in arr if abs(p[0] - xm) < d], key=lambda p: p[1])\n        for i in range(len(bande)):\n            for j in range(i + 1, min(i + 8, len(bande))):\n                if bande[j][1] - bande[i][1] >= d:\n                    break\n                d = min(d, dist(bande[i], bande[j]))\n        return d\n    return rec(px)\n',
      tests: [
        { args: [[[0, 0], [3, 4], [1, 1], [5, 5]]], expected: Math.SQRT2 },
        { args: [[[0, 0], [10, 0], [5, 1], [5, 2]]], expected: 1.0 },
        { args: [[[2, 3], [12, 30], [40, 50], [5, 1], [12, 10], [3, 4]]], expected: Math.SQRT2, hidden: true }
      ]
    },
    {
      id: 'cc052', title: 'Médiane de deux tableaux triés en O(log min(n,m))', concours: 'X-ENS', year: 2024,
      theme: 'Récursivité & DPR', difficulty: 4, complexity: 'O(log min(n,m))', fn: 'mediane_deux_tableaux', tol: 1e-6,
      statement: 'Étant donné deux listes triées `A` et `B` (non toutes deux vides), écrire `mediane_deux_tableaux(A, B)` qui renvoie la médiane (en `float`) de leur union triée.',
      starter: 'def mediane_deux_tableaux(A, B):\n    pass\n',
      hint: 'Recherche dichotomique sur la coupure `i` dans le plus petit tableau `A` (avec `j = (m + n + 1) // 2 - i`) pour que `max(gauche) <= min(droite)`.',
      solution: 'def mediane_deux_tableaux(A, B):\n    if len(A) > len(B):\n        A, B = B, A\n    m, n = len(A), len(B)\n    g, d = 0, m\n    INF = float("inf")\n    while g <= d:\n        i = (g + d) // 2\n        j = (m + n + 1) // 2 - i\n        ag = -INF if i == 0 else A[i - 1]\n        ad = INF if i == m else A[i]\n        bg = -INF if j == 0 else B[j - 1]\n        bd = INF if j == n else B[j]\n        if ag <= bd and bg <= ad:\n            if (m + n) % 2 == 1:\n                return float(max(ag, bg))\n            return (max(ag, bg) + min(ad, bd)) / 2.0\n        elif ag > bd:\n            d = i - 1\n        else:\n            g = i + 1\n',
      tests: [{ args: [[1, 3], [2]], expected: 2.0 }, { args: [[1, 2], [3, 4]], expected: 2.5 }, { args: [[], [1, 2, 3]], expected: 2.0, hidden: true }]
    },
    {
      id: 'cc053', title: 'Code de Gray à n bits', concours: 'Centrale-Supélec', year: 2023,
      theme: 'Récursivité & DPR', difficulty: 2, complexity: 'O(2^n)', fn: 'code_gray',
      statement: 'Le code de Gray de longueur `n` est une liste de $2^n$ chaînes binaires où deux mots consécutifs ne diffèrent que d\'un seul bit : `G(1) = ["0", "1"]`, `G(n) = ["0"+x for x in G(n-1)] + ["1"+x for x in reversed(G(n-1))]`. Écrire `code_gray(n)`.',
      starter: 'def code_gray(n):\n    pass\n',
      hint: 'Appliquez directement la récurrence miroir donnée dans l\'énoncé !',
      solution: 'def code_gray(n):\n    if n == 0:\n        return [""]\n    prev = code_gray(n - 1)\n    return ["0" + x for x in prev] + ["1" + x for x in reversed(prev)]\n',
      tests: [{ args: [1], expected: ['0', '1'] }, { args: [2], expected: ['00', '01', '11', '10'] }, { args: [3], expected: ['000', '001', '011', '010', '110', '111', '101', '100'], hidden: true }]
    },
    {
      id: 'cc054', title: 'Aplatissement récursif de listes imbriquées', concours: 'CCINP', year: 2021,
      theme: 'Récursivité & DPR', difficulty: 1, complexity: 'O(N)', fn: 'aplatir',
      statement: 'Écrire `aplatir(L)` qui transforme une liste pouvant contenir arbitrairement des sous-listes imbriquées en une liste plate d\'éléments. Ex : `[1, [2, [3, 4]], 5]` → `[1, 2, 3, 4, 5]`.',
      starter: 'def aplatir(L):\n    pass\n',
      hint: 'Pour chaque élément `x` de `L`, si `isinstance(x, list)`, étendez avec `aplatir(x)`, sinon ajoutez `x`.',
      solution: 'def aplatir(L):\n    res = []\n    for x in L:\n        if isinstance(x, list):\n            res.extend(aplatir(x))\n        else:\n            res.append(x)\n    return res\n',
      tests: [{ args: [[1, [2, [3, 4]], 5]], expected: [1, 2, 3, 4, 5] }, { args: [[[], [1], [[2]]]], expected: [1, 2] }, { args: [[]], expected: [], hidden: true }]
    },
    {
      id: 'cc055', title: 'Nombre de façons de tuiler un couloir 2 × n (mémoïsation)', concours: 'BCE/ECRICOME', year: 2022,
      theme: 'Récursivité & DPR', difficulty: 2, complexity: 'O(n)', fn: 'pavage_dominos',
      statement: 'De combien de façons peut-on paver un rectangle $2 \\times n$ avec des dominos $2 \\times 1$ (verticaux ou horizontaux) ? Écrire `pavage_dominos(n)` pour $n \\ge 0$.',
      starter: 'def pavage_dominos(n):\n    pass\n',
      hint: 'Soit on pose 1 domino vertical (reste $2 \\times (n-1)$), soit 2 dominos horizontaux (reste $2 \\times (n-2)$) : $u_n = u_{n-1} + u_{n-2}$ avec $u_0 = 1, u_1 = 1$.',
      solution: 'def pavage_dominos(n):\n    a, b = 1, 1\n    for _ in range(n):\n        a, b = b, a + b\n    return a\n',
      tests: [{ args: [0], expected: 1 }, { args: [3], expected: 3 }, { args: [5], expected: 8 }, { args: [10], expected: 89, hidden: true }]
    },

    // ================= 5. TRIS & ORDRE (12) =================
    {
      id: 'cc056', title: 'Tri par insertion', concours: 'e3a-Polytech', year: 2021,
      theme: 'Tris & Ordre', difficulty: 1, complexity: 'O(n²) / O(n) presque trié', fn: 'tri_insertion',
      statement: 'Écrire `tri_insertion(L)` renvoyant une nouvelle liste triée par ordre croissant par l\'algorithme du tri par insertion (sans `.sort()` ni `sorted()`).',
      starter: 'def tri_insertion(L):\n    pass\n',
      hint: 'Copiez `A = L[:]`. Pour `i` de `1` à `n-1`, sauvegardez `cle = A[i]` et décalez vers la droite les `A[j] > cle`.',
      solution: 'def tri_insertion(L):\n    A = L[:]\n    for i in range(1, len(A)):\n        cle = A[i]\n        j = i - 1\n        while j >= 0 and A[j] > cle:\n            A[j + 1] = A[j]\n            j -= 1\n        A[j + 1] = cle\n    return A\n',
      tests: [{ args: [[5, 2, 4, 6, 1, 3]], expected: [1, 2, 3, 4, 5, 6] }, { args: [[]], expected: [] }, { args: [[3, -2, 0]], expected: [-2, 0, 3], hidden: true }]
    },
    {
      id: 'cc057', title: 'Tri rapide (Quicksort)', concours: 'CCINP', year: 2022,
      theme: 'Tris & Ordre', difficulty: 2, complexity: 'O(n log n) moyen', fn: 'tri_rapide',
      statement: 'Écrire `tri_rapide(L)` qui trie `L` en utilisant le paradigme Quicksort (partitionnement autour d\'un pivot médian) sans utiliser `sort`/`sorted`.',
      starter: 'def tri_rapide(L):\n    pass\n',
      hint: 'Choisissez `pivot = L[len(L) // 2]` et partitionnez en `< pivot`, `== pivot` et `> pivot` (gère parfaitement les doublons en $O(n)$ !).',
      solution: 'def tri_rapide(L):\n    if len(L) <= 1:\n        return L[:]\n    p = L[len(L) // 2]\n    g = [x for x in L if x < p]\n    e = [x for x in L if x == p]\n    d = [x for x in L if x > p]\n    return tri_rapide(g) + e + tri_rapide(d)\n',
      tests: [{ args: [[9, 3, 7, 1, 8, 2, 3]], expected: [1, 2, 3, 3, 7, 8, 9] }, { args: [[5, 5, 5, 5]], expected: [5, 5, 5, 5] }, { args: [[]], expected: [], hidden: true }]
    },
    {
      id: 'cc058', title: 'Tri comptage (Counting Sort en O(n + k))', concours: 'Mines-Ponts', year: 2021,
      theme: 'Tris & Ordre', difficulty: 2, complexity: 'O(n + M)', fn: 'tri_comptage',
      statement: 'Écrire `tri_comptage(L)` qui trie une liste d\'entiers naturels `L` en temps linéaire $O(n + \\max(L))$ sans aucune comparaison entre éléments.',
      starter: 'def tri_comptage(L):\n    pass\n',
      hint: 'Créez un tableau `compteurs = [0] * (max(L) + 1)`, incrémentez `compteurs[x]` pour chaque `x`, puis reconstruisez la liste triée.',
      solution: 'def tri_comptage(L):\n    if not L:\n        return []\n    m = max(L)\n    c = [0] * (m + 1)\n    for x in L:\n        c[x] += 1\n    res = []\n    for val, nb in enumerate(c):\n        res.extend([val] * nb)\n    return res\n',
      tests: [{ args: [[4, 2, 2, 8, 3, 3, 1]], expected: [1, 2, 2, 3, 3, 4, 8] }, { args: [[]], expected: [] }, { args: [[0, 5, 0, 2]], expected: [0, 0, 2, 5], hidden: true }]
    },
    {
      id: 'cc059', title: 'Tri topologique d\'un DAG (Algorithme de Kahn)', concours: 'X-ENS', year: 2023,
      theme: 'Tris & Ordre', difficulty: 3, complexity: 'O(V + E)', fn: 'tri_topologique',
      statement: 'Étant donné un graphe orienté acyclique (DAG) `adj` sur $0 \\dots n-1$, renvoyer un ordre topologique valide (ou `None` s\'il y a un cycle). En cas de plusieurs sommets de degré entrant 0, choisir le plus petit indice (via `heapq`) pour un résultat unique !',
      starter: 'import heapq\n\ndef tri_topologique(adj):\n    pass\n',
      hint: 'Calculez `deg_in[v]` pour chaque sommet. Mettez tous les sommets de `deg_in == 0` dans un tas min `heapq`, puis dépilez et décrémentez leurs voisins.',
      solution: 'import heapq\ndef tri_topologique(adj):\n    n = len(adj)\n    deg = [0] * n\n    for u in range(n):\n        for v in adj[u]:\n            deg[v] += 1\n    tas = [u for u in range(n) if deg[u] == 0]\n    heapq.heapify(tas)\n    ordre = []\n    while tas:\n        u = heapq.heappop(tas)\n        ordre.append(u)\n        for v in adj[u]:\n            deg[v] -= 1\n            if deg[v] == 0:\n                heapq.heappush(tas, v)\n    return ordre if len(ordre) == n else None\n',
      tests: [
        { args: [[[1, 2], [3], [3], []]], expected: [0, 1, 2, 3] },
        { args: [[[1], [2], [0]]], expected: null },
        { args: [[[], [0], [0], [1, 2]]], expected: [3, 1, 2, 0], hidden: true }
      ]
    },
    {
      id: 'cc060', title: 'Fusion de k listes triées (Tas min)', concours: 'Centrale-Supélec', year: 2023,
      theme: 'Tris & Ordre', difficulty: 3, complexity: 'O(N log k)', fn: 'fusion_k_listes',
      statement: 'Écrire `fusion_k_listes(listes)` qui fusionne `k` listes déjà triées en une seule liste triée en $O(N \\log k)$ grâce à `heapq`.',
      starter: 'import heapq\n\ndef fusion_k_listes(listes):\n    pass\n',
      hint: 'Stockez des triplets `(valeur, id_liste, indice_element)` dans un tas min.',
      solution: 'import heapq\ndef fusion_k_listes(listes):\n    tas = []\n    for i, L in enumerate(listes):\n        if L:\n            heapq.heappush(tas, (L[0], i, 0))\n    res = []\n    while tas:\n        val, i, j = heapq.heappop(tas)\n        res.append(val)\n        if j + 1 < len(listes[i]):\n            heapq.heappush(tas, (listes[i][j + 1], i, j + 1))\n    return res\n',
      tests: [{ args: [[[1, 4, 5], [1, 3, 4], [2, 6]]], expected: [1, 1, 2, 3, 4, 4, 5, 6] }, { args: [[[], [1], []]], expected: [1] }, { args: [[]], expected: [], hidden: true }]
    },
    {
      id: 'cc061', title: 'Classement multi-critères de candidats', concours: 'CCINP', year: 2023,
      theme: 'Tris & Ordre', difficulty: 1, complexity: 'O(n log n)', fn: 'classer_candidats',
      statement: 'On donne une liste de tuples `(nom, note_maths, note_info)`. Écrire `classer_candidats(L)` renvoyant la liste des noms triés par moyenne décroissante (`(maths + info)/2`), puis en cas d\'égalité par `note_info` décroissante, puis par `nom` alphabétique croissant.',
      starter: 'def classer_candidats(L):\n    pass\n',
      hint: 'Utilisez `sorted(L, key=lambda c: (-(c[1] + c[2]), -c[2], c[0]))` !',
      solution: 'def classer_candidats(L):\n    tries = sorted(L, key=lambda c: (-(c[1] + c[2]), -c[2], c[0]))\n    return [c[0] for c in tries]\n',
      tests: [
        { args: [[{ __tuple: ['Bob', 14, 16] }, { __tuple: ['Alice', 16, 14] }, { __tuple: ['Chloé', 18, 17] }]], expected: ['Chloé', 'Bob', 'Alice'] },
        { args: [[{ __tuple: ['Zoe', 15, 15] }, { __tuple: ['Ada', 15, 15] }]], expected: ['Ada', 'Zoe'], hidden: true }
      ]
    },
    {
      id: 'cc062', title: 'Tri par base (Radix Sort LSD en base 10)', concours: 'Mines-Ponts', year: 2022,
      theme: 'Tris & Ordre', difficulty: 3, complexity: 'O(d·n)', fn: 'tri_radix',
      statement: 'Implémenter `tri_radix(L)` qui trie une liste d\'entiers naturels par tri par base (chiffre des unités, puis dizaines, etc.) en utilisant 10 paquets stables.',
      starter: 'def tri_radix(L):\n    pass\n',
      hint: 'Bouclez sur `exp = 1, 10, 100, ...` tant que `exp <= max(L)`. Répartissez chaque `x` dans `paquets[(x // exp) % 10]`, puis concaténez les 10 paquets.',
      solution: 'def tri_radix(L):\n    if not L:\n        return []\n    A = L[:]\n    maxi = max(A)\n    exp = 1\n    while maxi // exp > 0:\n        paquets = [[] for _ in range(10)]\n        for x in A:\n            paquets[(x // exp) % 10].append(x)\n        A = [x for p in paquets for x in p]\n        exp *= 10\n    return A\n',
      tests: [{ args: [[170, 45, 75, 90, 802, 24, 2, 66]], expected: [2, 24, 45, 66, 75, 90, 170, 802] }, { args: [[0, 10, 1]], expected: [0, 1, 10], hidden: true }]
    },
    {
      id: 'cc063', title: 'Plus grand nombre formable par concaténation', concours: 'X-ENS', year: 2022,
      theme: 'Tris & Ordre', difficulty: 3, complexity: 'O(n log n)', fn: 'plus_grand_nombre',
      statement: 'Étant donné une liste d\'entiers naturels `L`, renvoyer la chaîne représentant le plus grand nombre entier qu\'on puisse former en les concaténant. Ex : `[3, 30, 34, 5, 9]` → `"9534330"`.',
      starter: 'def plus_grand_nombre(L):\n    pass\n',
      hint: 'Un nombre `a` doit précéder `b` si `str(a) + str(b) > str(b) + str(a)`. Attention au cas `[0, 0]` qui doit renvoyer `"0"` !',
      solution: 'def plus_grand_nombre(L):\n    s = [str(x) for x in L]\n    # Tri par comparaison personnalisée a+b > b+a\n    for i in range(1, len(s)):\n        cle = s[i]\n        j = i - 1\n        while j >= 0 and cle + s[j] > s[j] + cle:\n            s[j + 1] = s[j]\n            j -= 1\n        s[j + 1] = cle\n    res = "".join(s)\n    return "0" if not res or res[0] == "0" else res\n',
      tests: [{ args: [[3, 30, 34, 5, 9]], expected: '9534330' }, { args: [[10, 2]], expected: '210' }, { args: [[0, 0]], expected: '0', hidden: true }]
    },
    {
      id: 'cc064', title: 'Tri d\'un tableau k-presque trié (Tas min)', concours: 'Centrale-Supélec', year: 2024,
      theme: 'Tris & Ordre', difficulty: 2, complexity: 'O(n log k)', fn: 'trier_presque_trie',
      statement: 'Chaque élément de `L` se trouve à au plus `k` positions de sa position finale triée. Écrire `trier_presque_trie(L, k)` en $O(n \\log k)$ à l\'aide d\'un tas min de taille `k + 1`.',
      starter: 'import heapq\n\ndef trier_presque_trie(L, k):\n    pass\n',
      hint: 'Chargez les `k + 1` premiers éléments dans un tas, puis pour chaque nouvel élément, extrayez le min et poussez le suivant.',
      solution: 'import heapq\ndef trier_presque_trie(L, k):\n    tas = L[:k + 1]\n    heapq.heapify(tas)\n    res = []\n    for x in L[k + 1:]:\n        res.append(heapq.heappop(tas))\n        heapq.heappush(tas, x)\n    while tas:\n        res.append(heapq.heappop(tas))\n    return res\n',
      tests: [{ args: [[6, 5, 3, 2, 8, 10, 9], 3], expected: [2, 3, 5, 6, 8, 9, 10] }, { args: [[3, 1, 2], 2], expected: [1, 2, 3], hidden: true }]
    },
    {
      id: 'cc065', title: 'Paire de différence minimale', concours: 'Banque PT', year: 2023,
      theme: 'Tris & Ordre', difficulty: 1, complexity: 'O(n log n)', fn: 'ecart_minimal',
      statement: 'Écrire `ecart_minimal(L)` renvoyant la plus petite différence absolue `|L[i] - L[j]|` entre deux éléments d\'indices distincts de `L` (taille $\\ge 2$), en $O(n \\log n)$.',
      starter: 'def ecart_minimal(L):\n    pass\n',
      hint: 'Après tri, la paire la plus proche est obligatoirement composée de deux éléments consécutifs `S[i+1] - S[i]` !',
      solution: 'def ecart_minimal(L):\n    S = sorted(L)\n    return min(S[i + 1] - S[i] for i in range(len(S) - 1))\n',
      tests: [{ args: [[3, 8, 15, 17, 1]], expected: 2 }, { args: [[10, 4, 10, 20]], expected: 0 }, { args: [[-5, 2, -1]], expected: 3, hidden: true }]
    },
    {
      id: 'cc066', title: 'Indice H d\'un chercheur (h-index)', concours: 'BCE/ECRICOME', year: 2024,
      theme: 'Tris & Ordre', difficulty: 2, complexity: 'O(n log n)', fn: 'indice_h',
      statement: 'La liste `citations` donne le nombre de citations de chaque article d\'un chercheur. L\'indice $h$ est le plus grand entier $h$ tel qu\'au moins $h$ articles ont chacun au moins $h$ citations. Écrire `indice_h(citations)`.',
      starter: 'def indice_h(citations):\n    pass\n',
      hint: 'Triez par ordre décroissant et comptez combien d\'articles vérifient `citations[i] >= i + 1`.',
      solution: 'def indice_h(citations):\n    c = sorted(citations, reverse=True)\n    h = 0\n    for i, val in enumerate(c):\n        if val >= i + 1:\n            h = i + 1\n        else:\n            break\n    return h\n',
      tests: [{ args: [[3, 0, 6, 1, 5]], expected: 3 }, { args: [[1, 3, 1]], expected: 1 }, { args: [[0, 0]], expected: 0, hidden: true }]
    },
    {
      id: 'cc067', title: 'k éléments les plus fréquents', concours: 'CCINP', year: 2024,
      theme: 'Tris & Ordre', difficulty: 2, complexity: 'O(n log n)', fn: 'top_k_frequents',
      statement: 'Écrire `top_k_frequents(L, k)` renvoyant la liste des `k` éléments les plus fréquents de `L`, classés par fréquence décroissante (puis par valeur croissante en cas d\'égalité).',
      starter: 'def top_k_frequents(L, k):\n    pass\n',
      hint: 'Comptez les fréquences dans un dict `freq`, puis triez `freq.keys()` par `key=lambda x: (-freq[x], x)` et prenez `[:k]`.',
      solution: 'def top_k_frequents(L, k):\n    freq = {}\n    for x in L:\n        freq[x] = freq.get(x, 0) + 1\n    return sorted(freq.keys(), key=lambda x: (-freq[x], x))[:k]\n',
      tests: [{ args: [[1, 1, 1, 2, 2, 3], 2], expected: [1, 2] }, { args: [[4, 1, 4, 2, 2, 3], 2], expected: [2, 4] }, { args: [[7], 1], expected: [7], hidden: true }]
    }
  ];
});

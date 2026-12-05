// PyPrépa Major — Parcours Progressif Style Duolingo (Partie 3 : Section 5 · Unités 13 à 18)
// Arithmétique & RSA, Algèbre Linéaire, Chaînes & Fenêtre Glissante, Géométrie, Union-Find/Piles Monotones, Probabilités & Markov
// Inclut des niveaux dédiés "100% Programme Complet" (pureCode: true) !

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.PARCOURS_PART3 = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  return [
    // =========================================================================
    // UNITÉ 13 — ARITHMÉTIQUE, PREMIERS, BÉZOUT & RSA (SECTION 5)
    // =========================================================================
    {
      id: 'u13',
      num: 13,
      section: 5,
      sectionTitle: 'Section 5 · Algorithmique Avancée & Maths Appliquées',
      title: 'Arithmétique, Bézout & Cryptographie RSA',
      subtitle: 'Crible d\'Ératosthène, factorisation, Euclide étendu et inverse modulaire.',
      color: '#0EA5E9',
      colorDark: '#0284C7',
      chapterId: 'ch3',
      mascotPose: 'think',
      nodes: [
        {
          id: 'u13_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Primalité, Bézout & Congruences', xp: 30,
          questions: [
            {
              type: 'mcq',
              prompt: 'Un entier $a$ admet un inverse modulo $m$ ($a \\cdot u \\equiv 1 \\pmod m$) si et seulement si :',
              options: [
                '$a$ est premier',
                '$\\text{pgcd}(a, m) = 1$',
                '$a < m$',
                '$m$ est pair'
              ],
              answer: 1,
              explain: 'Par le théorème de Bézout, il existe $u, v \\in \\mathbb{Z}$ tels que $au + mv = 1 \\iff \\text{pgcd}(a, m) = 1$.'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque algorithme arithmétique à sa complexité :',
              pairs: [
                ['Test naïf de primalité de n', 'O(√n)'],
                ['Crible d\'Ératosthène jusqu\'à n', 'O(n log log n)'],
                ['Algorithme d\'Euclide pgcd(a, b)', 'O(log(min(a, b)))'],
                ['Exponentiation modulaire a^e mod m', 'O(log e)']
              ],
              explain: 'Le crible bat largement $n$ tests individuels en $O(n \\sqrt{n})$ grâce à l\'élimination directe par multiples dès $p^2$.'
            },
            {
              type: 'mcq',
              prompt: 'Dans le crible d\'Ératosthène, pourquoi commence-t-on à barrer les multiples d\'un premier $p$ à partir de $p^2$ (et non $2p$) ?',
              options: [
                'Parce que $2p$ est toujours pair',
                'Parce que tout multiple $k \\cdot p$ avec $k < p$ a déjà un facteur premier $\\le k < p$ donc est déjà barré',
                'Pour économiser de la mémoire',
                'Parce que Python interdit `range(2*p, n)`'
              ],
              answer: 1,
              explain: 'Tout entier composé $k \\cdot p$ ($2 \\le k < p$) a déjà été rayé lors du passage sur le plus petit diviseur premier de $k$ !'
            }
          ]
        },
        {
          id: 'u13_n2', type: 'lesson', kind: 'build', icon: 'puzzle',
          title: 'Euclide Étendu & Petit Théorème de Fermat', xp: 30,
          questions: [
            {
              type: 'tokens',
              prompt: 'Par le petit théorème de Fermat, si $p$ est premier et $p \\nmid a$, assemble l\'inverse de $a$ modulo $p$ :',
              answer: ['inv =', 'pow(', 'a,', 'p - 2,', 'p)'],
              distractors: ['p - 1,', 'a ** -1', 'a % p'],
              explain: '$a^{p-1} \\equiv 1 \\pmod p \\implies a \\cdot a^{p-2} \\equiv 1 \\pmod p$. `pow(a, p - 2, p)` le calcule en $O(\\log p)$ !'
            },
            {
              type: 'fill',
              prompt: 'Complète la remontée récursive de l\'algorithme d\'Euclide étendu `bezout(a, b)` renvoyant `(g, u, v)` avec $au + bv = g$ :',
              codeBefore: 'def bezout(a, b):\n    if b == 0: return (a, 1, 0)\n    g, u1, v1 = bezout(b, a % b)\n    return (g, v1, ',
              codeAfter: ')',
              choices: ['u1 - (a // b) * v1', 'u1 + (a // b) * v1', 'v1 - (a % b) * u1', 'u1 * v1'],
              answer: 'u1 - (a // b) * v1',
              explain: '$b u_1 + (a - q b) v_1 = a v_1 + b (u_1 - q v_1) = g$ avec $q = a // b$ !'
            }
          ]
        },
        {
          id: 'u13_chest', type: 'chest', icon: 'chest',
          title: 'Coffre d\'Euclide', xp: 35, gems: 30
        },
        {
          id: 'u13_n3', type: 'lesson', kind: 'bugs', icon: 'bug',
          title: 'Pièges d\'Arithmétique & RSA', xp: 35,
          questions: [
            {
              type: 'bug_spot',
              prompt: 'Clique sur la ligne qui rend la factorisation en facteurs premiers **FAUSSE** pour `n = 14` (oublie le grand facteur premier final `7`) :',
              lines: [
                'def facteurs(n):',
                '    res, d = [], 2',
                '    while d * d <= n:',
                '        while n % d == 0:',
                '            res.append(d); n //= d',
                '        d += 1',
                '    return res'
              ],
              bugLine: 6,
              explain: 'Ligne 7 : à la sortie de la boucle `while d * d <= n`, si `n > 1`, alors le `n` restant est **lui-même premier** ! Il faut ajouter `if n > 1: res.append(n)` avant `return res`.'
            },
            {
              type: 'mcq',
              prompt: 'Dans le chiffrement RSA avec module $n = p \\cdot q$ ($p, q$ premiers distincts), quelle est la valeur de l\'indicatrice d\'Euler $\\varphi(n)$ ?',
              options: ['$p \\cdot q - 1$', '$(p - 1)(q - 1)$', '$p + q - 1$', '$2pq$'],
              answer: 1,
              explain: 'La clé privée $d$ est l\'inverse de l\'exposant public $e$ modulo $\\varphi(n) = (p - 1)(q - 1)$.'
            }
          ]
        },
        {
          id: 'u13_prog', type: 'lesson', kind: 'code', icon: 'terminal', pureCode: true,
          title: '💻 Programme Complet : Crible & Bézout', xp: 50,
          questions: [
            {
              type: 'code_mini', fullProgram: true,
              prompt: '**Programme complet 1/2** — Écris `decomposition(n)` qui renvoie la liste triée des facteurs premiers (avec répétitions) d\'un entier `n >= 2` en $O(\\sqrt{n})$. Ex : `decomposition(84)` $\\to$ `[2, 2, 3, 7]`.',
              hint: 'Teste chaque diviseur `d` tant que `d * d <= n`, divise `n` tant que `n % d == 0`, puis n\'oublie pas `if n > 1: res.append(n)` !',
              fn: 'decomposition',
              starter: 'def decomposition(n):\n    # Écris le programme complet de factorisation en O(sqrt(n))\n    pass\n',
              solution: 'def decomposition(n):\n    res = []\n    d = 2\n    while d * d <= n:\n        while n % d == 0:\n            res.append(d)\n            n //= d\n        d += 1\n    if n > 1:\n        res.append(n)\n    return res\n',
              tests: [
                { code: 'decomposition(84)', expected: [2, 2, 3, 7] },
                { code: 'decomposition(17)', expected: [17] },
                { code: 'decomposition(64)', expected: [2, 2, 2, 2, 2, 2] },
                { code: 'decomposition(2 * 3 * 97)', expected: [2, 3, 97] }
              ],
              explain: 'Diviser `n` au fur et à mesure garantit que tout diviseur `d` trouvé est premier, et le reliquat `n > 1` final est premier.'
            },
            {
              type: 'code_mini', fullProgram: true,
              prompt: '**Programme complet 2/2** — Écris `inverse_mod(a, m)` qui renvoie l\'unique entier `u` dans `[0, m - 1]` tel que `(a * u) % m == 1`, ou `None` si `a` n\'est pas inversible modulo `m`, à l\'aide de l\'algorithme d\'Euclide étendu.',
              hint: 'Implémente une fonction auxiliaire `bezout(x, y)` renvoyant `(g, u, v)` tels que `x*u + y*v == g`, puis renvoie `u % m` si `g == 1` sinon `None`.',
              fn: 'inverse_mod',
              starter: 'def inverse_mod(a, m):\n    # Utilise Euclide étendu (Bézout)\n    pass\n',
              solution: 'def inverse_mod(a, m):\n    def bezout(x, y):\n        if y == 0:\n            return (x, 1, 0)\n        g, u1, v1 = bezout(y, x % y)\n        return (g, v1, u1 - (x // y) * v1)\n    g, u, _ = bezout(a, m)\n    if g != 1:\n        return None\n    return u % m\n',
              tests: [
                { code: 'inverse_mod(3, 11)', expected: 4 },
                { code: 'inverse_mod(7, 26)', expected: 15 },
                { code: 'inverse_mod(6, 9)', expected: null },
                { code: 'inverse_mod(17, 3120)', expected: 2753 }
              ],
              explain: 'Exemple réel RSA : `inverse_mod(17, 3120) == 2753` (l\'exemple historique du papier original de Rivest-Shamir-Adleman 1978 !).'
            }
          ]
        },
        {
          id: 'u13_boss', type: 'lesson', kind: 'boss', icon: 'trophy',
          title: 'Épreuve de l\'Unité 13', xp: 55,
          questions: [
            {
              type: 'code_mini', fullProgram: true,
              prompt: 'Écris `crible_somme(n)` qui utilise le crible d\'Ératosthène pour renvoyer la **somme** de tous les nombres premiers $\\le n$. Ex : `crible_somme(10)` $\\to 2 + 3 + 5 + 7 = 17$.',
              hint: 'Tableau booléen `prem = [True]*(n+1)`, `prem[0] = prem[1] = False`, raye à partir de `p*p` par pas `p`.',
              fn: 'crible_somme',
              starter: 'def crible_somme(n):\n    pass\n',
              solution: 'def crible_somme(n):\n    if n < 2:\n        return 0\n    prem = [True] * (n + 1)\n    prem[0] = prem[1] = False\n    p = 2\n    while p * p <= n:\n        if prem[p]:\n            for m in range(p * p, n + 1, p):\n                prem[m] = False\n        p += 1\n    return sum(i for i in range(2, n + 1) if prem[i])\n',
              tests: [
                { code: 'crible_somme(10)', expected: 17 },
                { code: 'crible_somme(1)', expected: 0 },
                { code: 'crible_somme(30)', expected: 129 },
                { code: 'crible_somme(100)', expected: 1060 }
              ],
              explain: 'Complexité quasi-linéaire $O(n \\log \\log n)$ — indispensable sur les grands cribles aux concours !'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 14 — ALGÈBRE LINÉAIRE, MATRICES & PIVOT DE GAUSS
    // =========================================================================
    {
      id: 'u14',
      num: 14,
      section: 5,
      sectionTitle: 'Section 5 · Algorithmique Avancée & Maths Appliquées',
      title: 'Algèbre Linéaire, Matrices & Pivot de Gauss',
      subtitle: 'Produit matriciel, exponentiation rapide M^n, systèmes triangulaires et pivot partiel.',
      color: '#2563EB',
      colorDark: '#1D4ED8',
      chapterId: 'ch11',
      mascotPose: 'code',
      nodes: [
        {
          id: 'u14_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Complexité Matricielle & Suites Récurrentes', xp: 30,
          questions: [
            {
              type: 'mcq',
              prompt: 'Quelle est la complexité du produit standard de deux matrices $A \\in \\mathcal{M}_{n,p}$ et $B \\in \\mathcal{M}_{p,q}$ ?',
              options: ['$O(n \\cdot p)$', '$O(n \\cdot p \\cdot q)$', '$O(n^2 + q^2)$', '$O(n \\log n)$'],
              answer: 1,
              explain: 'Chacun des $n \\cdot q$ coefficients résultants est un produit scalaire de longueur $p$, soit exactement $n \\cdot p \\cdot q$ multiplications.'
            },
            {
              type: 'mcq',
              prompt: 'Comment calculer le $n$-ième terme de Fibonacci $F_n$ modulo $m$ en **$O(\\log n)$** opérations ?',
              options: [
                'Par récursion naïve',
                'Par exponentiation rapide de la matrice $2 \\times 2$ `[[1, 1], [1, 0]]`',
                'Par tri fusion',
                'Avec une boucle `for` jusqu\'à $n$'
              ],
              answer: 1,
              explain: '$\\begin{pmatrix}1 & 1\\\\ 1 & 0\\end{pmatrix}^n = \\begin{pmatrix}F_{n+1} & F_n\\\\ F_n & F_{n-1}\\end{pmatrix}$ : l\'exponentiation rapide matricielle ne fait que $O(\\log n)$ produits $2 \\times 2$ !'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque opération d\'algèbre linéaire ($n \\times n$) à son coût :',
              pairs: [
                ['Trace ou somme de 2 matrices', 'O(n²)'],
                ['Résolution système triangulaire', 'O(n²)'],
                ['Produit matriciel classique', 'O(n³)'],
                ['Pivot de Gauss (résolution Ax=b)', 'O(n³)']
              ],
              explain: 'Une fois la matrice triangularisée (en $O(n^3)$), la remontée triangulaire ne coûte que $O(n^2)$ !'
            }
          ]
        },
        {
          id: 'u14_n2', type: 'lesson', kind: 'build', icon: 'puzzle',
          title: 'Opérations Élémentaires & Remontée', xp: 30,
          questions: [
            {
              type: 'tokens',
              prompt: 'Assemble la formule de remontée pour calculer `x[i]` dans un système triangulaire supérieur $U x = b$ :',
              answer: ['x[i] =', '(b[i] -', 'sum(U[i][j] * x[j] for j in range(i + 1, n))', ')', '/ U[i][i]'],
              distractors: ['range(0, i)', '* U[i][i]', '+ sum(...)'],
              explain: 'En remontant de `i = n - 1` vers `0`, tous les `x[j]` pour `j > i` sont déjà connus !'
            },
            {
              type: 'fill',
              prompt: 'Lors de l\'élimination de Gauss sur la colonne `k`, quel coefficient `fact` annule `A[i][k]` via $L_i \\leftarrow L_i - \\text{fact} \\cdot L_k$ ?',
              codeBefore: 'for i in range(k + 1, n):\n    fact = ',
              codeAfter: '\n    for j in range(k, n):\n        A[i][j] -= fact * A[k][j]',
              choices: ['A[i][k] / A[k][k]', 'A[k][k] / A[i][k]', 'A[i][k] * A[k][k]', 'A[i][i] / A[k][k]'],
              answer: 'A[i][k] / A[k][k]',
              explain: 'Avec `fact = A[i][k] / A[k][k]`, le nouveau `A[i][k]` vaut `A[i][k] - (A[i][k]/A[k][k])*A[k][k] = 0`.'
            }
          ]
        },
        {
          id: 'u14_chest', type: 'chest', icon: 'chest',
          title: 'Coffre de Gauss', xp: 35, gems: 35
        },
        {
          id: 'u14_n3', type: 'lesson', kind: 'bugs', icon: 'bug',
          title: 'Bugs de Pivot & Dimensions', xp: 35,
          questions: [
            {
              type: 'bug_spot',
              prompt: 'Clique sur la ligne qui modifie la mauvaise colonne du second membre `b` ou oublie de mettre à jour `b` lors de l\'échange de lignes :',
              lines: [
                'def echanger_lignes(A, b, i, j):',
                '    A[i], A[j] = A[j], A[i]',
                '    # Oups : b n\'est pas échangé !',
                '    return A, b'
              ],
              bugLine: 2,
              explain: 'Piège ultra-fréquent au Pivot de Gauss : toute opération sur les lignes de `A` (échange ou transvection) doit être appliquée **identiquement** au vecteur `b` !'
            },
            {
              type: 'mcq',
              prompt: 'Dans l\'échange de deux lignes $L_i \\leftrightarrow L_j$ ($i \\neq j$) d\'une matrice carrée, comment varie son déterminant $\\det(A)$ ?',
              options: [
                'Il est inchangé',
                'Il change de signe ($\\times (-1)$)',
                'Il est multiplié par $0$',
                'Il double'
              ],
              answer: 1,
              explain: 'Une transvection $L_i \\leftarrow L_i - \\lambda L_k$ conserve $\\det(A)$, mais chaque permutation de 2 lignes inverse le signe du déterminant !'
            }
          ]
        },
        {
          id: 'u14_prog', type: 'lesson', kind: 'code', icon: 'terminal', pureCode: true,
          title: '💻 Programme Complet : Produit & M^n Rapide', xp: 55,
          questions: [
            {
              type: 'code_mini', fullProgram: true,
              prompt: '**Programme complet 1/2** — Écris `produit_mat(A, B)` qui calcule et renvoie le produit matriciel $A \\times B$ pour deux matrices rectangulaires compatibles `A` ($n \\times p$) et `B` ($p \\times q$).',
              hint: 'Alloue `C = [[0] * q for _ in range(n)]` puis trois boucles `i`, `j`, `k` (ou `sum(A[i][k] * B[k][j] for k in range(p))`).',
              fn: 'produit_mat',
              starter: 'def produit_mat(A, B):\n    # Programme complet du produit matriciel A x B\n    pass\n',
              solution: 'def produit_mat(A, B):\n    n, p, q = len(A), len(B), len(B[0])\n    C = [[0] * q for _ in range(n)]\n    for i in range(n):\n        for j in range(q):\n            s = 0\n            for k in range(p):\n                s += A[i][k] * B[k][j]\n            C[i][j] = s\n    return C\n',
              tests: [
                { code: 'produit_mat([[1, 2], [3, 4]], [[5, 6], [7, 8]])', expected: [[19, 22], [43, 50]] },
                { code: 'produit_mat([[1, 2, 3]], [[4], [5], [6]])', expected: [[32]] },
                { code: 'produit_mat([[2, 0], [0, 3]], [[1, 4], [2, 5]])', expected: [[2, 8], [6, 15]] }
              ],
              explain: 'Brique fondamentale de tout calcul matriciel en CPGE ($O(npq)$).'
            },
            {
              type: 'code_mini', fullProgram: true,
              prompt: '**Programme complet 2/2** — Écris `fib_rapide_mod(n, mod)` qui calcule le $n$-ième nombre de Fibonacci modulo `mod` ($F_0=0, F_1=1$) en **$O(\\log n)$** par exponentiation rapide de matrice $2 \\times 2$ !',
              hint: 'Définis `mul(A, B)` modulo `mod` pour deux matrices 2×2, puis fais une exponentiation binaire itérative (`res = identité`, `base = [[1,1],[1,0]]`, `while n > 0`).',
              fn: 'fib_rapide_mod',
              starter: 'def fib_rapide_mod(n, mod):\n    # Exponentiation rapide matricielle 2x2 en O(log n)\n    pass\n',
              solution: 'def fib_rapide_mod(n, mod):\n    def mul(A, B):\n        return [\n            [(A[0][0]*B[0][0] + A[0][1]*B[1][0]) % mod, (A[0][0]*B[0][1] + A[0][1]*B[1][1]) % mod],\n            [(A[1][0]*B[0][0] + A[1][1]*B[1][0]) % mod, (A[1][0]*B[0][1] + A[1][1]*B[1][1]) % mod]\n        ]\n    res = [[1 % mod, 0], [0, 1 % mod]]\n    base = [[1 % mod, 1 % mod], [1 % mod, 0]]\n    k = n\n    while k > 0:\n        if k % 2 == 1:\n            res = mul(res, base)\n        base = mul(base, base)\n        k //= 2\n    return res[0][1]\n',
              tests: [
                { code: 'fib_rapide_mod(0, 1000)', expected: 0 },
                { code: 'fib_rapide_mod(10, 1000)', expected: 55 },
                { code: 'fib_rapide_mod(50, 1000000007)', expected: 586268941 },
                { code: 'fib_rapide_mod(1000, 10000)', expected: 8875 }
              ],
              explain: 'Calcule $F_{1000} \\bmod 10^4$ en seulement 10 multiplications $2 \\times 2$ — un grand classique X-ENS / Mines !'
            }
          ]
        },
        {
          id: 'u14_boss', type: 'lesson', kind: 'boss', icon: 'trophy',
          title: 'Épreuve de l\'Unité 14', xp: 55,
          questions: [
            {
              type: 'code_mini', fullProgram: true,
              prompt: 'Écris `resoudre_triang_sup(U, b)` qui résout le système triangulaire supérieur inversible $U x = b$ et renvoie la liste `[round(xi, 4) for xi in x]`.',
              hint: 'Alloue `x = [0.0] * n` et parcours `i` de `n - 1` à `0` en remontant.',
              fn: 'resoudre_triang_sup',
              starter: 'def resoudre_triang_sup(U, b):\n    pass\n',
              solution: 'def resoudre_triang_sup(U, b):\n    n = len(b)\n    x = [0.0] * n\n    for i in range(n - 1, -1, -1):\n        s = b[i]\n        for j in range(i + 1, n):\n            s -= U[i][j] * x[j]\n        x[i] = s / U[i][i]\n    return [round(v, 4) for v in x]\n',
              tests: [
                { code: 'resoudre_triang_sup([[2, 1], [0, 3]], [5, 6])', expected: [1.5, 2.0] },
                { code: 'resoudre_triang_sup([[1, 2, -1], [0, 4, 2], [0, 0, 5]], [3, 10, 10])', expected: [2.0, 1.5, 2.0] }
              ],
              explain: 'La remontée triangulaire tourne en $O(n^2)$ et conclut systématiquement tout algorithme de Pivot de Gauss ou décomposition LU.'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 15 — CHAÎNES AVANCÉES, FENÊTRE GLISSANTE & RECHERCHE DE MOTIFS
    // =========================================================================
    {
      id: 'u15',
      num: 15,
      section: 5,
      sectionTitle: 'Section 5 · Algorithmique Avancée & Maths Appliquées',
      title: 'Fenêtre Glissante & Recherche de Motifs',
      subtitle: 'Deux pointeurs O(n), compression RLE, KMP (bords) et empreintes Rabin-Karp.',
      color: '#0D9488',
      colorDark: '#0F766E',
      chapterId: 'ch5',
      mascotPose: 'magnify',
      nodes: [
        {
          id: 'u15_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Fenêtre Glissante & Recherche de Motif', xp: 30,
          questions: [
            {
              type: 'mcq',
              prompt: 'Quelle est la complexité au pire cas de la recherche naïve d\'un motif de longueur $m$ dans un texte de longueur $n$ (ex : `"aaa...ab"` dans `"aaa...a"`) ?',
              options: ['$O(n + m)$', '$O(n \\cdot m)$', '$O(n \\log m)$', '$O(m^2)$'],
              answer: 1,
              explain: 'À chaque position du texte, l\'algorithme naïf peut comparer jusqu\'à $m$ caractères avant d\'échouer au dernier → $O(n \\cdot m)$. KMP ou Boyer-Moore éliminent cette redondance !'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque algorithme sur chaînes à son principe clé :',
              pairs: [
                ['Fenêtre glissante (2 pointeurs)', 'Avance g et d de façon monotone → O(n)'],
                ['RLE (Run-Length Encoding)', 'Compresse les plages identiques : aaab → a3b1'],
                ['KMP (Knuth-Morris-Pratt)', 'Table des bords (préfixe=suffixe) → O(n+m)'],
                ['Rabin-Karp', 'Hachage déroulant (rolling hash) en O(1)/pas']
              ],
              explain: 'La technique des **deux pointeurs / fenêtre glissante** est l\'un des outils les plus rentables pour passer d\'un $O(n^2)$ naïf à un $O(n)$ optimal !'
            }
          ]
        },
        {
          id: 'u15_n2', type: 'lesson', kind: 'build', icon: 'puzzle',
          title: 'Invariants de Fenêtre Glissante', xp: 30,
          questions: [
            {
              type: 'fill',
              prompt: 'Pour trouver la plus longue sous-chaîne sans caractère répété, quand on voit `s[d]` déjà présent à l\'indice `dernier[s[d]]`, comment met-on à jour la borne gauche `g` ?',
              codeBefore: 'if c in dernier and dernier[c] >= g:\n    g = ',
              codeAfter: '\ndernier[c] = d',
              choices: ['dernier[c] + 1', 'dernier[c]', 'g + 1', 'd'],
              answer: 'dernier[c] + 1',
              explain: 'On fait sauter `g` juste **après** l\'ancienne occurrence de `c` (et seulement si `dernier[c] >= g` pour ne jamais faire reculer `g` !).'
            },
            {
              type: 'tokens',
              prompt: 'Dans un hachage polynomial $h(s) = \\sum s_i B^{m-1-i} \\bmod P$, que fait-on à chaque décalage d\'un caractère ?',
              answer: ['retirer', 'le caractère sortant,', 'multiplier par B,', 'ajouter le entrant'],
              distractors: ['recalculer toute la somme', 'trier la fenêtre'],
              explain: 'Le rolling hash met à jour l\'empreinte en **$O(1)$** par pas, donnant $O(n + m)$ en moyenne pour Rabin-Karp.'
            }
          ]
        },
        {
          id: 'u15_chest', type: 'chest', icon: 'chest',
          title: 'Coffre des Motifs', xp: 35, gems: 35
        },
        {
          id: 'u15_n3', type: 'lesson', kind: 'bugs', icon: 'bug',
          title: 'Piège de Recul de la Borne Gauche', xp: 35,
          questions: [
            {
              type: 'bug_spot',
              prompt: 'Clique sur la ligne qui permet à `g` de **reculer** (ex sur `"abba"` : quand on revoit le 2e `"a"`, `g` repasse de `2` à `1` !) :',
              lines: [
                'def ss_chaine_bug(s):',
                '    dernier, g, best = {}, 0, 0',
                '    for d, c in enumerate(s):',
                '        if c in dernier:',
                '            g = dernier[c] + 1',
                '        dernier[c] = d',
                '        best = max(best, d - g + 1)',
                '    return best'
              ],
              bugLine: 4,
              explain: 'Ligne 5 : il faut `g = max(g, dernier[c] + 1)` (ou vérifier `dernier[c] >= g`) afin que la borne gauche ne recule JAMAIS !'
            }
          ]
        },
        {
          id: 'u15_prog', type: 'lesson', kind: 'code', icon: 'terminal', pureCode: true,
          title: '💻 Programme Complet : RLE & Fenêtre O(n)', xp: 55,
          questions: [
            {
              type: 'code_mini', fullProgram: true,
              prompt: '**Programme complet 1/2** — Écris `compresser_rle(s)` qui compresse une chaîne `s` par plages (Run-Length Encoding) : `"aaabbc"` $\\to$ `"a3b2c1"`, `""` $\\to$ `""`.',
              hint: 'Parcours la chaîne en comptant les répétitions consécutives et ajoute `f"{char}{cnt}"` dans une liste, puis `"".join(res)` en $O(n)$.',
              fn: 'compresser_rle',
              starter: 'def compresser_rle(s):\n    pass\n',
              solution: 'def compresser_rle(s):\n    if not s:\n        return ""\n    res = []\n    cur, cnt = s[0], 1\n    for c in s[1:]:\n        if c == cur:\n            cnt += 1\n        else:\n            res.append(cur + str(cnt))\n            cur, cnt = c, 1\n    res.append(cur + str(cnt))\n    return "".join(res)\n',
              tests: [
                { code: 'compresser_rle("aaabbc")', expected: 'a3b2c1' },
                { code: 'compresser_rle("a")', expected: 'a1' },
                { code: 'compresser_rle("")', expected: '' },
                { code: 'compresser_rle("xxxxxyyy")', expected: 'x5y3' }
              ],
              explain: 'Une seule passe linéaire $O(n)$ + `"".join(res)` sans concaténation quadratique.'
            },
            {
              type: 'code_mini', fullProgram: true,
              prompt: '**Programme complet 2/2** — Écris `plus_longue_sans_doublon(s)` qui renvoie en **$O(n)$** la longueur maximale d\'une sous-chaîne contiguë de `s` dont tous les caractères sont distincts. Ex : `"abcabcbb"` $\\to$ `3`, `"abba"` $\\to$ `2`.',
              hint: 'Maintiens un dictionnaire `dernier[c] = indice` et une borne gauche `g` qui ne recule jamais (`g = max(g, dernier[c] + 1)`).',
              fn: 'plus_longue_sans_doublon',
              starter: 'def plus_longue_sans_doublon(s):\n    # Fenêtre glissante en O(n)\n    pass\n',
              solution: 'def plus_longue_sans_doublon(s):\n    dernier = {}\n    g = 0\n    best = 0\n    for d, c in enumerate(s):\n        if c in dernier and dernier[c] >= g:\n            g = dernier[c] + 1\n        dernier[c] = d\n        if d - g + 1 > best:\n            best = d - g + 1\n    return best\n',
              tests: [
                { code: 'plus_longue_sans_doublon("abcabcbb")', expected: 3 },
                { code: 'plus_longue_sans_doublon("abba")', expected: 2 },
                { code: 'plus_longue_sans_doublon("bbbbb")', expected: 1 },
                { code: 'plus_longue_sans_doublon("")', expected: 0 },
                { code: 'plus_longue_sans_doublon("pwwkew")', expected: 3 }
              ],
              explain: 'Incontournable des entretiens et écrits : chaque indice est traité en $O(1)$ → total $O(n)$ !'
            }
          ]
        },
        {
          id: 'u15_boss', type: 'lesson', kind: 'boss', icon: 'trophy',
          title: 'Épreuve de l\'Unité 15', xp: 55,
          questions: [
            {
              type: 'code_mini', fullProgram: true,
              prompt: 'Écris `table_bords_kmp(motif)` qui calcule en **$O(m)$** le tableau `pi` des longueurs des plus longs bords propres (préfixe propre = suffixe propre) de chaque préfixe `motif[:i+1]`. Ex : `"ababaca"` $\\to$ `[0, 0, 1, 2, 3, 0, 1]`.',
              hint: '`pi = [0] * m`, `k = 0`; pour `i` de `1` à `m-1` : `while k > 0 and motif[i] != motif[k]: k = pi[k - 1]`; si égal `k += 1`; `pi[i] = k`.',
              fn: 'table_bords_kmp',
              starter: 'def table_bords_kmp(motif):\n    pass\n',
              solution: 'def table_bords_kmp(motif):\n    m = len(motif)\n    pi = [0] * m\n    k = 0\n    for i in range(1, m):\n        while k > 0 and motif[i] != motif[k]:\n            k = pi[k - 1]\n        if motif[i] == motif[k]:\n            k += 1\n        pi[i] = k\n    return pi\n',
              tests: [
                { code: 'table_bords_kmp("ababaca")', expected: [0, 0, 1, 2, 3, 0, 1] },
                { code: 'table_bords_kmp("aaaa")', expected: [0, 1, 2, 3] },
                { code: 'table_bords_kmp("abc")', expected: [0, 0, 0] }
              ],
              explain: 'Cœur de l\'algorithme KMP ! Par analyse amortie (`k` augmente au plus $m$ fois et reste $\\ge 0$), la boucle `while` s\'exécute au plus $m$ fois au total → $O(m)$ !'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 16 — GÉOMÉTRIE ALGORITHMIQUE & ENVELOPPE CONVEXE
    // =========================================================================
    {
      id: 'u16',
      num: 16,
      section: 5,
      sectionTitle: 'Section 5 · Algorithmique Avancée & Maths Appliquées',
      title: 'Géométrie Algorithmique & Enveloppe Convexe',
      subtitle: 'Produit vectoriel 2D, aire de polygone (Shoelace) et enveloppe convexe en O(n log n).',
      color: '#059669',
      colorDark: '#047857',
      chapterId: 'ch7',
      mascotPose: 'happy',
      nodes: [
        {
          id: 'u16_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Produit Vectoriel 2D & Orientation', xp: 30,
          questions: [
            {
              type: 'mcq',
              prompt: 'Étant donnés 3 points $A, B, C$ du plan, que révèle le signe du déterminant $\\det(\\overrightarrow{AB}, \\overrightarrow{AC}) = (x_B - x_A)(y_C - y_A) - (y_B - y_A)(x_C - x_A)$ ?',
              options: [
                'La distance $AC$',
                'Si le trajet $A \\to B \\to C$ tourne à gauche ($> 0$), à droite ($< 0$) ou est aligné ($= 0$)',
                'L\'angle en degrés',
                'Si le triangle est rectangle'
              ],
              answer: 1,
              explain: 'Le produit vectoriel 2D est entièrement exact en **arithmétique entière** (zéro trigonométrie, zéro erreur flottante `atan2` !).'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque algorithme géométrique à sa complexité :',
              pairs: [
                ['Test d\'orientation de 3 points', 'O(1)'],
                ['Aire d\'un polygone simple (Shoelace)', 'O(n)'],
                ['Marche de Jarvis (h sommets sur env.)', 'O(n · h)'],
                ['Balayage de Graham / Andrew', 'O(n log n)']
              ],
              explain: 'L\'algorithme d\'Andrew (chaîne monotone) trie les points par $(x, y)$ puis construit les enveloppes inférieure et supérieure avec une pile en $O(n \\log n)$.'
            }
          ]
        },
        {
          id: 'u16_n2', type: 'lesson', kind: 'build', icon: 'puzzle',
          title: 'Formule du Lacet & Chaîne Monotone', xp: 30,
          questions: [
            {
              type: 'tokens',
              prompt: 'Dans l\'algorithme d\'Andrew, quand dépile-t-on le dernier point de la pile `env` avant d\'ajouter `p` ?',
              answer: ['while len(env) >= 2', 'and', 'cross(env[-2], env[-1], p) <= 0:', 'env.pop()'],
              distractors: ['cross(env[-2], env[-1], p) > 0:', 'env.append(p)', 'len(env) > 0'],
              explain: 'Un produit vectoriel $\\le 0$ signifie un virage à droite (ou alignement) : le point `env[-1]` est à l\'intérieur de l\'enveloppe convexe, on le retire !'
            },
            {
              type: 'mcq',
              prompt: 'Quelle formule exacte donne l\'aire d\'un polygone simple de sommets $(x_0, y_0), \\dots, (x_{n-1}, y_{n-1})$ ordonnés le long du contour ?',
              options: [
                '$\\frac{1}{2} \\left|\\sum_{i=0}^{n-1} (x_i y_{i+1} - x_{i+1} y_i)\\right|$ (indices mod $n$)',
                '$\\sum_{i=0}^{n-1} (x_i + y_i)$',
                '$\\max(x) \\cdot \\max(y)$',
                '$\\frac{1}{2} \\sum (x_i x_{i+1} + y_i y_{i+1})$'
              ],
              answer: 0,
              explain: 'C\'est la célèbre **formule du lacet (Shoelace / Green-Riemann discret)** en $O(n)$ !'
            }
          ]
        },
        {
          id: 'u16_chest', type: 'chest', icon: 'chest',
          title: 'Coffre Géométrique', xp: 35, gems: 35
        },
        {
          id: 'u16_n3', type: 'lesson', kind: 'bugs', icon: 'bug',
          title: 'Pièges Flottants en Géométrie', xp: 35,
          questions: [
            {
              type: 'bug_spot',
              prompt: 'Clique sur la ligne qui oublie de fermer le polygone (arête du dernier sommet vers le premier) dans la formule de l\'aire :',
              lines: [
                'def aire_bug(pts):',
                '    s = 0',
                '    for i in range(len(pts) - 1):',
                '        s += pts[i][0] * pts[i+1][1] - pts[i+1][0] * pts[i][1]',
                '    return abs(s) / 2'
              ],
              bugLine: 2,
              explain: 'Ligne 3 : il faut boucler sur `range(len(pts))` en utilisant `(i + 1) % len(pts)` pour inclure le segment reliant le dernier sommet au premier !'
            }
          ]
        },
        {
          id: 'u16_prog', type: 'lesson', kind: 'code', icon: 'terminal', pureCode: true,
          title: '💻 Programme Complet : Aire & Enveloppe Convexe', xp: 55,
          questions: [
            {
              type: 'code_mini', fullProgram: true,
              prompt: '**Programme complet 1/2** — Écris `aire_polygone(pts)` qui renvoie l\'aire exacte (flottant) d\'un polygone simple donné par sa liste de sommets `(x, y)` dans l\'ordre du contour.',
              hint: 'Somme `x_i * y_{(i+1)%n} - x_{(i+1)%n} * y_i` pour `i` de `0` à `n-1`, puis `abs(s) / 2`.',
              fn: 'aire_polygone',
              starter: 'def aire_polygone(pts):\n    pass\n',
              solution: 'def aire_polygone(pts):\n    n = len(pts)\n    if n < 3:\n        return 0.0\n    s = 0\n    for i in range(n):\n        x1, y1 = pts[i]\n        x2, y2 = pts[(i + 1) % n]\n        s += x1 * y2 - x2 * y1\n    return abs(s) / 2\n',
              tests: [
                { code: 'aire_polygone([(0, 0), (4, 0), (4, 3), (0, 3)])', expected: 12 },
                { code: 'aire_polygone([(0, 0), (4, 0), (0, 3)])', expected: 6 },
                { code: 'aire_polygone([(0, 0), (2, 0), (3, 2), (1, 2)])', expected: 4 }
              ],
              explain: 'Formule du lacet : exacte, rapide en $O(n)$, et valable même pour les polygones **non convexes** !'
            },
            {
              type: 'code_mini', fullProgram: true,
              prompt: '**Programme complet 2/2** — Écris `enveloppe_convexe_taille(pts)` (algorithme d\'Andrew en $O(n \\log n)$) qui renvoie le **nombre de sommets stricts** de l\'enveloppe convexe d\'un nuage de points `pts` (sans doublons). Ex : 4 coins d\'un carré + 2 points intérieurs $\\to$ `4`.',
              hint: 'Trie `pts = sorted(set(pts))`, construis `bas` et `haut` avec `while len(L) >= 2 and cross(L[-2], L[-1], p) <= 0: L.pop()`, puis fusionne `bas[:-1] + haut[:-1]`.',
              fn: 'enveloppe_convexe_taille',
              starter: 'def enveloppe_convexe_taille(pts):\n    # Algorithme de la chaîne monotone d\'Andrew\n    pass\n',
              solution: 'def enveloppe_convexe_taille(pts):\n    pts = sorted(set(pts))\n    if len(pts) <= 1:\n        return len(pts)\n    def cross(o, a, b):\n        return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])\n    bas = []\n    for p in pts:\n        while len(bas) >= 2 and cross(bas[-2], bas[-1], p) <= 0:\n            bas.pop()\n        bas.append(p)\n    haut = []\n    for p in reversed(pts):\n        while len(haut) >= 2 and cross(haut[-2], haut[-1], p) <= 0:\n            haut.pop()\n        haut.append(p)\n    return len(bas[:-1] + haut[:-1])\n',
              tests: [
                { code: 'enveloppe_convexe_taille([(0,0), (4,0), (4,4), (0,4), (2,2), (1,3)])', expected: 4 },
                { code: 'enveloppe_convexe_taille([(0,0), (1,1), (2,2), (3,3)])', expected: 2 },
                { code: 'enveloppe_convexe_taille([(0,0), (5,0), (2,4), (2,1)])', expected: 3 }
              ],
              explain: 'L\'algorithme d\'Andrew est plus simple, plus rapide et numériquement plus fiable que Graham Scan (pas d\'angles polaires) !'
            }
          ]
        },
        {
          id: 'u16_boss', type: 'lesson', kind: 'boss', icon: 'trophy',
          title: 'Épreuve de l\'Unité 16', xp: 55,
          questions: [
            {
              type: 'code_mini', fullProgram: true,
              prompt: 'Écris `dist_min_carre(pts)` qui renvoie le **carré** de la plus petite distance euclidienne entre deux points distincts de la liste `pts` ($|pts| \\ge 2$).',
              hint: 'Évite `math.sqrt` en comparant `(x1 - x2)**2 + (y1 - y2)**2` (arithmétique entière exacte !).',
              fn: 'dist_min_carre',
              starter: 'def dist_min_carre(pts):\n    pass\n',
              solution: 'def dist_min_carre(pts):\n    n = len(pts)\n    best = float("inf")\n    for i in range(n):\n        x1, y1 = pts[i]\n        for j in range(i + 1, n):\n            dx = x1 - pts[j][0]\n            dy = y1 - pts[j][1]\n            d2 = dx * dx + dy * dy\n            if d2 < best:\n                best = d2\n    return best\n',
              tests: [
                { code: 'dist_min_carre([(0, 0), (3, 4), (1, 1)])', expected: 2 },
                { code: 'dist_min_carre([(0, 0), (10, 0), (4, 0)])', expected: 16 }
              ],
              explain: 'En géométrie algorithmique, travailler sur les carrés des distances évite tout appel coûteux et imprécis à `sqrt`.'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 17 — UNION-FIND (DSU), TRIES & PILES MONOTONES
    // =========================================================================
    {
      id: 'u17',
      num: 17,
      section: 5,
      sectionTitle: 'Section 5 · Algorithmique Avancée & Maths Appliquées',
      title: 'Union-Find, Tries & Piles Monotones',
      subtitle: 'Compression de chemins O(α(n)), arbres préfixes et problèmes linéaires par pile monotone.',
      color: '#FF9600',
      colorDark: '#D97706',
      chapterId: 'ch9',
      mascotPose: 'think',
      nodes: [
        {
          id: 'u17_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Union-Find & Compression de Chemins', xp: 30,
          questions: [
            {
              type: 'mcq',
              prompt: 'Avec **union par rang** ET **compression de chemins**, quelle est la complexité amortie de `find(x)` et `union(x, y)` sur $n$ éléments ?',
              options: ['$O(n)$', '$O(\\log n)$', '$O(\\alpha(n))$ (quasi-$O(1)$, $\\alpha(n) \\le 4$ en pratique)', '$O(\\sqrt{n})$'],
              answer: 2,
              explain: '$\\alpha(n)$ est la réciproque de la fonction d\'Ackermann : pour tout $n$ de l\'univers observable, $\\alpha(n) \\le 4$ !'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque structure avancée à son cas d\'usage roi :',
              pairs: [
                ['Union-Find (DSU)', 'Composantes connexes dynamiques & Kruskal'],
                ['Trie (Arbre préfixe)', 'Autocomplétion & dictionnaire de mots en O(|mot|)'],
                ['Pile monotone', 'Prochain plus grand élément / Plus grand rectangle en O(n)'],
                ['File monotone (deque)', 'Maximum de chaque fenêtre glissante en O(n)']
              ],
              explain: 'Ces 4 structures transforment des sujets X-ENS / Mines redoutables en solutions courtes et élégantes en $O(n)$ !'
            }
          ]
        },
        {
          id: 'u17_n2', type: 'lesson', kind: 'build', icon: 'puzzle',
          title: 'Écrire find() avec Compression de Chemins', xp: 30,
          questions: [
            {
              type: 'tokens',
              prompt: 'Assemble la fonction `find(x)` récursive avec compression de chemins :',
              answer: ['if parent[x] != x:', 'parent[x] =', 'find(parent[x])', ';', 'return parent[x]'],
              distractors: ['parent[x] = x', 'return x', 'while parent[x] == x:'],
              explain: 'En rattachant directement `parent[x]` à la racine lors de la remontée, on aplatit l\'arbre pour tous les appels futurs !'
            }
          ]
        },
        {
          id: 'u17_chest', type: 'chest', icon: 'chest',
          title: 'Coffre des Structures Pro', xp: 35, gems: 35
        },
        {
          id: 'u17_n3', type: 'lesson', kind: 'bugs', icon: 'bug',
          title: 'Pièges Union-Find & Piles Monotones', xp: 35,
          questions: [
            {
              type: 'bug_spot',
              prompt: 'Clique sur la ligne qui casse l\'union en rattachant `x` au lieu de sa **racine** `rx` :',
              lines: [
                'def union_bug(parent, x, y):',
                '    rx, ry = find(parent, x), find(parent, y)',
                '    if rx != ry:',
                '        parent[x] = ry'
              ],
              bugLine: 3,
              explain: 'Ligne 4 : il faut relier les **représentants** (`parent[rx] = ry`), sinon tous les anciens ancêtres de `x` restent détachés dans une autre composante !'
            }
          ]
        },
        {
          id: 'u17_prog', type: 'lesson', kind: 'code', icon: 'terminal', pureCode: true,
          title: '💻 Programme Complet : Union-Find & Pile Monotone', xp: 60,
          questions: [
            {
              type: 'code_mini', fullProgram: true,
              prompt: '**Programme complet 1/2** — Écris `contient_cycle_uf(n, aretes)` qui utilise **Union-Find** sur les sommets `0..n-1` pour renvoyer `True` si le graphe non orienté défini par la liste `aretes = [(u, v), ...]` contient au moins un cycle, et `False` sinon.',
              hint: 'Initialise `parent = list(range(n))`. Pour chaque arête `(u, v)`, si `find(u) == find(v)` alors un cycle est formé (`return True`), sinon fusionne `parent[ru] = rv`.',
              fn: 'contient_cycle_uf',
              starter: 'def contient_cycle_uf(n, aretes):\n    # Programme complet Union-Find avec compression de chemins\n    pass\n',
              solution: 'def contient_cycle_uf(n, aretes):\n    parent = list(range(n))\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]\n            x = parent[x]\n        return x\n    for u, v in aretes:\n        ru, rv = find(u), find(v)\n        if ru == rv:\n            return True\n        parent[ru] = rv\n    return False\n',
              tests: [
                { code: 'contient_cycle_uf(4, [(0, 1), (1, 2), (2, 3)])', expected: false },
                { code: 'contient_cycle_uf(4, [(0, 1), (1, 2), (2, 0)])', expected: true },
                { code: 'contient_cycle_uf(5, [(0, 1), (2, 3), (3, 4), (4, 2)])', expected: true }
              ],
              explain: 'Union-Find détecte les cycles en $O(m \\cdot \\alpha(n))$ — c\'est exactement le test au cœur de l\'algorithme de Kruskal !'
            },
            {
              type: 'code_mini', fullProgram: true,
              prompt: '**Programme complet 2/2** — Classique X-ENS : écris `prochain_plus_grand(L)` en **$O(n)$** (pile monotone) renvoyant une liste `res` où `res[i]` est le premier élément strictement supérieur à `L[i]` situé à sa droite, ou `-1` s\'il n\'en existe pas. Ex : `[2, 1, 5, 3, 6]` $\\to$ `[5, 5, 6, 6, -1]`.',
              hint: 'Maintiens une pile d\'indices en attente d\'un plus grand élément : tant que `pile` non vide et `L[i] > L[pile[-1]]`, dépile `j` et pose `res[j] = L[i]`.',
              fn: 'prochain_plus_grand',
              starter: 'def prochain_plus_grand(L):\n    # Algorithme en O(n) avec pile monotone\n    pass\n',
              solution: 'def prochain_plus_grand(L):\n    res = [-1] * len(L)\n    pile = []\n    for i, x in enumerate(L):\n        while pile and L[pile[-1]] < x:\n            res[pile.pop()] = x\n        pile.append(i)\n    return res\n',
              tests: [
                { code: 'prochain_plus_grand([2, 1, 5, 3, 6])', expected: [5, 5, 6, 6, -1] },
                { code: 'prochain_plus_grand([5, 4, 3, 2])', expected: [-1, -1, -1, -1] },
                { code: 'prochain_plus_grand([1, 2, 3])', expected: [2, 3, -1] }
              ],
              explain: 'Chaque indice est empilé **une seule fois** et dépilé **au plus une fois** → complexité strictement $O(n)$ !'
            }
          ]
        },
        {
          id: 'u17_boss', type: 'lesson', kind: 'boss', icon: 'trophy',
          title: 'Épreuve de l\'Unité 17', xp: 60,
          questions: [
            {
              type: 'code_mini', fullProgram: true,
              prompt: 'Écris `max_fenetre_glissante(L, k)` qui renvoie la liste des maximums de chaque fenêtre contiguë de taille `k` en **$O(n)$** grâce à une `deque` monotone. Ex : `([1, 3, -1, -3, 5, 3, 6, 7], 3)` $\\to$ `[3, 3, 5, 5, 6, 7]`.',
              hint: 'Stocke des indices dans une `deque` décroissante en valeur : retire en tête les indices `<= i - k`, retire en queue ceux dont `L[q[-1]] <= L[i]`, puis `q[0]` est l\'indice du max !',
              fn: 'max_fenetre_glissante',
              starter: 'from collections import deque\ndef max_fenetre_glissante(L, k):\n    pass\n',
              solution: 'from collections import deque\ndef max_fenetre_glissante(L, k):\n    if not L or k <= 0:\n        return []\n    q = deque()\n    res = []\n    for i, x in enumerate(L):\n        while q and q[0] <= i - k:\n            q.popleft()\n        while q and L[q[-1]] <= x:\n            q.pop()\n        q.append(i)\n        if i >= k - 1:\n            res.append(L[q[0]])\n    return res\n',
              tests: [
                { code: 'max_fenetre_glissante([1, 3, -1, -3, 5, 3, 6, 7], 3)', expected: [3, 3, 5, 5, 6, 7] },
                { code: 'max_fenetre_glissante([9, 11], 2)', expected: [11] },
                { code: 'max_fenetre_glissante([4, 2, 1, 5], 1)', expected: [4, 2, 1, 5] }
              ],
              explain: 'Un chef-d\'œuvre d\'algorithmique linéaire $O(n)$ : la `deque` ne conserve que les candidats encore utiles !'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 18 — PROBABILITÉS, MONTE-CARLO & CHAÎNES DE MARKOV
    // =========================================================================
    {
      id: 'u18',
      num: 18,
      section: 5,
      sectionTitle: 'Section 5 · Algorithmique Avancée & Maths Appliquées',
      title: 'Probabilités, Monte-Carlo & Markov',
      subtitle: 'Convergence en 1/√N, simulation de lois, matrices stochastiques et états stationnaires.',
      color: '#EA580C',
      colorDark: '#C2410C',
      chapterId: 'ch11',
      mascotPose: 'wave',
      nodes: [
        {
          id: 'u18_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Vitesse de Monte-Carlo & Matrices Stochastiques', xp: 30,
          questions: [
            {
              type: 'mcq',
              prompt: 'Par le Théorème Central Limite, à quelle vitesse décroît l\'erreur d\'une estimation de Monte-Carlo en fonction du nombre $N$ de tirages ?',
              options: ['$O(1/N)$', '$O(1/\\sqrt{N})$', '$O(1/N^2)$', '$O(1/\\log N)$'],
              answer: 1,
              explain: 'Pour gagner **1 chiffre significatif** (diviser l\'erreur par 10) en Monte-Carlo, il faut multiplier le nombre de tirages $N$ par **100** !'
            },
            {
              type: 'mcq',
              prompt: 'Quelle propriété vérifie toute ligne d\'une matrice de transition $P$ d\'une chaîne de Markov finie ?',
              options: [
                'Ses coefficients sont positifs ou nuls et leur somme vaut `1`',
                'La matrice est symétrique',
                'Sa diagonale ne contient que des `1`',
                'Son déterminant vaut `1`'
              ],
              answer: 0,
              explain: '$P_{i,j} = \\mathbb{P}(X_{n+1} = j \\mid X_n = i) \\ge 0$ et $\\sum_j P_{i,j} = 1$ (matrice stochastique).'
            }
          ]
        },
        {
          id: 'u18_n2', type: 'lesson', kind: 'build', icon: 'puzzle',
          title: 'Distribution de Markov & Fisher-Yates', xp: 30,
          questions: [
            {
              type: 'tokens',
              prompt: 'Dans le mélange uniforme en place de Fisher-Yates, pour `i` de `n-1` à `1`, comment choisit-on `j` ?',
              answer: ['j =', 'random.randint(0, i)', ';', 'L[i], L[j] =', 'L[j], L[i]'],
              distractors: ['random.randint(0, n - 1)', 'L.sort()'],
              explain: 'Tirer `j` dans `[0, i]` produit exactement $n!$ trajectoires équiprobables (contrairement au tirage dans `[0, n-1]` qui donne $n^n$ issues, non divisible par $n!$ pour $n \\ge 3$ !).'
            }
          ]
        },
        {
          id: 'u18_chest', type: 'chest', icon: 'chest',
          title: 'Coffre Stochastique', xp: 35, gems: 35
        },
        {
          id: 'u18_n3', type: 'lesson', kind: 'bugs', icon: 'bug',
          title: 'Pièges de Simulation Aléatoire', xp: 35,
          questions: [
            {
              type: 'bug_spot',
              prompt: 'Clique sur la ligne qui rend ce mélange **NON uniforme** (biais de permutation) :',
              lines: [
                'import random',
                'def melanger_bug(L):',
                '    n = len(L)',
                '    for i in range(n):',
                '        j = random.randint(0, n - 1)',
                '        L[i], L[j] = L[j], L[i]',
                '    return L'
              ],
              bugLine: 4,
              explain: 'Ligne 5 : `randint(0, n - 1)` génère $n^n$ issues au lieu de $n!$ (biais prouvé pour $n = 3$ : $3^3 = 27$ n\'est pas divisible par $3! = 6$). Il faut `j = random.randint(i, n - 1)` !'
            }
          ]
        },
        {
          id: 'u18_prog', type: 'lesson', kind: 'code', icon: 'terminal', pureCode: true,
          title: '💻 Programme Complet : Chaîne de Markov & Stats', xp: 55,
          questions: [
            {
              type: 'code_mini', fullProgram: true,
              prompt: '**Programme complet 1/2** — Écris `markov_etape(pi0, P, k)` qui calcule la distribution de probabilité $\\pi_k = \\pi_0 P^k$ après `k` transitions d\'une chaîne de Markov de matrice `P`, avec chaque composante arrondie à 4 décimales (`round(..., 4)`).',
              hint: 'Itère `k` fois le produit vecteur-matrice : `suiv[j] = sum(pi[i] * P[i][j] for i in range(n))`.',
              fn: 'markov_etape',
              starter: 'def markov_etape(pi0, P, k):\n    # Calcule pi_k = pi0 * P^k\n    pass\n',
              solution: 'def markov_etape(pi0, P, k):\n    n = len(pi0)\n    pi = pi0[:]\n    for _ in range(k):\n        suiv = [0.0] * n\n        for j in range(n):\n            s = 0.0\n            for i in range(n):\n                s += pi[i] * P[i][j]\n            suiv[j] = s\n        pi = suiv\n    return [round(v, 4) for v in pi]\n',
              tests: [
                { code: 'markov_etape([1.0, 0.0], [[0.5, 0.5], [0.5, 0.5]], 1)', expected: [0.5, 0.5] },
                { code: 'markov_etape([1.0, 0.0], [[0.8, 0.2], [0.4, 0.6]], 2)', expected: [0.72, 0.28] },
                { code: 'markov_etape([1.0, 0.0], [[0.8, 0.2], [0.4, 0.6]], 0)', expected: [1.0, 0.0] }
              ],
              explain: 'Pour $P = [[0.8, 0.2], [0.4, 0.6]]$, la distribution converge exponentiellement vite vers la loi stationnaire `[2/3, 1/3]` !'
            },
            {
              type: 'code_mini', fullProgram: true,
              prompt: '**Programme complet 2/2** — Écris `esperance_variance(valeurs, probas)` qui renvoie le tuple `(round(E, 4), round(V, 4))` de l\'espérance $E[X]$ et de la variance $V(X) = E[(X - E[X])^2]$ d\'une variable aléatoire discrète.',
              hint: 'Calcule d\'abord `E = sum(x * p for x, p in zip(valeurs, probas))`, puis `V = sum(p * (x - E)**2 for x, p in zip(valeurs, probas))` (numériquement plus stable que $E[X^2] - E[X]^2$ !).',
              fn: 'esperance_variance',
              starter: 'def esperance_variance(valeurs, probas):\n    pass\n',
              solution: 'def esperance_variance(valeurs, probas):\n    E = sum(x * p for x, p in zip(valeurs, probas))\n    V = sum(p * (x - E) * (x - E) for x, p in zip(valeurs, probas))\n    return (round(E, 4), round(V, 4))\n',
              tests: [
                { code: 'esperance_variance([1, 2, 3, 4, 5, 6], [1/6]*6)', expected: { __tuple: [3.5, 2.9167] } },
                { code: 'esperance_variance([0, 1], [0.3, 0.7])', expected: { __tuple: [0.7, 0.21] } }
              ],
              explain: 'Calculer $\\sum p_i (x_i - E)^2$ évite l\'annulation catastrophique de $E[X^2] - E[X]^2$ sur des valeurs proches de grande moyenne !'
            }
          ]
        },
        {
          id: 'u18_boss', type: 'lesson', kind: 'boss', icon: 'trophy',
          title: 'Épreuve de l\'Unité 18', xp: 60,
          questions: [
            {
              type: 'code_mini', fullProgram: true,
              prompt: 'Écris `est_stochastique(M)` qui renvoie `True` si la matrice carrée `M` (non vide) est stochastique (tous coefficients $\\ge 0$ et somme de chaque ligne égale à `1` à $10^{-6}$ près).',
              hint: 'Vérifie `all(x >= -1e-9 for x in ligne)` et `abs(sum(ligne) - 1.0) < 1e-6` pour chaque ligne.',
              fn: 'est_stochastique',
              starter: 'def est_stochastique(M):\n    pass\n',
              solution: 'def est_stochastique(M):\n    if not M:\n        return False\n    n = len(M)\n    for ligne in M:\n        if len(ligne) != n:\n            return False\n        for x in ligne:\n            if x < -1e-9:\n                return False\n        if abs(sum(ligne) - 1.0) > 1e-6:\n            return False\n    return True\n',
              tests: [
                { code: 'est_stochastique([[0.2, 0.8], [0.5, 0.5]])', expected: true },
                { code: 'est_stochastique([[0.5, 0.6], [0.5, 0.5]])', expected: false },
                { code: 'est_stochastique([[1.2, -0.2], [0.5, 0.5]])', expected: false }
              ],
              explain: 'Ne jamais écrire `sum(ligne) == 1.0` en flottants : `0.1 + 0.2 + 0.7` peut dévier de $10^{-16}$ !'
            }
          ]
        }
      ]
    }
  ];
});

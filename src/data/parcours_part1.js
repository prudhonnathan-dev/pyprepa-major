// PyPrépa Major — Parcours Progressif Style Duolingo (Partie 1 : Unités 1 à 6)
// 6 Unités · 30 Leçons interactives + 6 Coffres · 6 types de questions (mcq, tokens, fill, pairs, bug_spot, code_mini)

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.PARCOURS_PART1 = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  return [
    // =========================================================================
    // UNITÉ 1 — PREMIERS PAS : VARIABLES, TYPES & OPÉRATEURS (NIVEAU 0)
    // =========================================================================
    {
      id: 'u1',
      num: 1,
      section: 1,
      sectionTitle: 'Section 1 · Fondations Python (Niveau 0 → Sup)',
      title: 'Variables, Types & Opérateurs',
      subtitle: 'Types natifs, division euclidienne, affectations et premiers programmes.',
      color: '#1CB0F6',
      colorDark: '#1899D6',
      chapterId: 'ch1',
      mascotPose: 'wave',
      nodes: [
        {
          id: 'u1_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Types natifs & Variables', xp: 20,
          questions: [
            {
              type: 'pairs',
              prompt: 'Associe chaque valeur Python à son type exact :',
              pairs: [
                ['42', 'int'],
                ['3.0', 'float'],
                ['True', 'bool'],
                ['"MPSI"', 'str']
              ],
              explain: 'En Python, `3.0` (avec un point) est un `float`, `True` (majuscule obligatoire) un `bool`, et tout texte entre guillemets un `str`.'
            },
            {
              type: 'mcq',
              prompt: 'Que renvoie `type(6 / 2)` en Python 3 ?',
              options: ["`<class 'int'>`", "`<class 'float'>`", "`<class 'bool'>`", "`ZeroDivisionError`"],
              answer: 1,
              explain: 'L\'opérateur `/` effectue **toujours** une division flottante en Python 3 : `6 / 2` vaut `3.0`, de type `float`.'
            },
            {
              type: 'tokens',
              prompt: 'Échange les valeurs des variables `a` et `b` en une seule ligne idiomatique Python :',
              answer: ['a, b', '=', 'b, a'],
              distractors: ['a = b', 'tmp = a', '=='],
              explain: 'L\'affectation multiple `a, b = b, a` évalue d\'abord le tuple `(b, a)` avant d\'affecter, sans variable temporaire !'
            },
            {
              type: 'fill',
              prompt: 'Complète pour convertir la chaîne `s = "2026"` en entier :',
              codeBefore: 's = "2026"\nannee = ',
              codeAfter: '(s) + 1',
              choices: ['int', 'str', 'float', 'bool'],
              answer: 'int',
              explain: '`int("2026")` convertit la chaîne en entier `2026`, ce qui permet d\'ajouter `1` sans `TypeError`.'
            }
          ]
        },
        {
          id: 'u1_n2', type: 'lesson', kind: 'build', icon: 'puzzle',
          title: 'Division Euclidienne & Puissances', xp: 20,
          questions: [
            {
              type: 'pairs',
              prompt: 'Associe chaque calcul arithmétique à sa valeur Python :',
              pairs: [
                ['17 // 5', '3'],
                ['17 % 5', '2'],
                ['2 ** 4', '16'],
                ['10 / 4', '2.5']
              ],
              explain: '`//` donne le quotient euclidien, `%` le reste, `**` la puissance et `/` le quotient flottant.'
            },
            {
              type: 'mcq',
              prompt: 'Qu\'affiche ce code ? (Attention aux nombres négatifs !)',
              code: 'print(-7 // 2, -7 % 2)',
              options: ['-3 -1', '-3 1', '-4 1', '-4 -1'],
              answer: 2,
              explain: 'En Python, `//` arrondit vers $-\\infty$ : $-7 = 2 \\cdot (-4) + 1$, donc `-7 // 2 == -4` et `-7 % 2 == 1`.'
            },
            {
              type: 'mcq',
              prompt: 'Quelle est la valeur de `2 ^ 3` en Python ?',
              options: ['8', '1', '6', 'SyntaxError'],
              answer: 1,
              explain: 'Piège classique ! `^` est le **XOR bit à bit** (`10 ^ 11 = 01` soit `1`). Pour la puissance, il faut écrire `2 ** 3`.'
            },
            {
              type: 'tokens',
              prompt: 'Écris l\'expression qui récupère le chiffre des dizaines d\'un entier positif `n` :',
              answer: ['(n // 10)', '%', '10'],
              distractors: ['n / 10', 'n % 100', '**'],
              explain: '`n // 10` supprime le chiffre des unités, puis `% 10` isole le nouveau dernier chiffre (les dizaines).'
            }
          ]
        },
        {
          id: 'u1_chest', type: 'chest', icon: 'chest',
          title: 'Coffre des Fondations', xp: 25, gems: 20
        },
        {
          id: 'u1_n3', type: 'lesson', kind: 'bugs', icon: 'bug',
          title: 'Pièges d\'Expressions & Syntaxe', xp: 25,
          questions: [
            {
              type: 'bug_spot',
              prompt: 'Clique sur la ligne qui provoque une `TypeError` à l\'exécution :',
              lines: [
                'nom = "Gauss"',
                'age = 19',
                'msg = nom + " a " + age + " ans"',
                'print(msg)'
              ],
              bugLine: 2,
              explain: 'Ligne 3 : on ne peut pas concaténer directement un `str` et un `int` avec `+`. Il faut `str(age)` ou une f-string `f"{nom} a {age} ans"`.'
            },
            {
              type: 'bug_spot',
              prompt: 'Clique sur la ligne contenant une erreur de priorité/opérateur pour calculer $2^{10}$ :',
              lines: [
                'base = 2',
                'exp = 10',
                'puissance = base ^ exp',
                'print(puissance)'
              ],
              bugLine: 2,
              explain: 'Ligne 3 : `base ^ exp` calcule le XOR binaire (`8`) au lieu de `base ** exp` (`1024`).'
            },
            {
              type: 'mcq',
              prompt: 'Que vaut `2 ** 3 ** 2` en Python ?',
              options: ['64', '512', '36', '128'],
              answer: 1,
              explain: 'L\'opérateur `**` est associatif **à droite** : `2 ** (3 ** 2) = 2 ** 9 = 512`, et non `(2 ** 3) ** 2 = 64`.'
            },
            {
              type: 'fill',
              prompt: 'Complète la f-string pour afficher `pi` avec 2 décimales (`3.14`) :',
              codeBefore: 'pi = 3.14159\ns = f"{pi:',
              codeAfter: '}"',
              choices: ['.2f', '2d', '.2s', '02'],
              answer: '.2f',
              explain: 'Le spécificateur `:.2f` formate un flottant avec exactement 2 chiffres après la virgule.'
            }
          ]
        },
        {
          id: 'u1_n4', type: 'lesson', kind: 'code', icon: 'code',
          title: 'Ton Premier Code Exécutable', xp: 30,
          questions: [
            {
              type: 'code_mini',
              prompt: 'Écris `minutes_en_hm(m)` qui convertit un nombre total de minutes `m` en un tuple `(heures, minutes_restantes)`. Ex : `minutes_en_hm(135)` $\\to$ `(2, 15)`.',
              fn: 'minutes_en_hm',
              starter: 'def minutes_en_hm(m):\n    # Utilise // et %\n    pass\n',
              solution: 'def minutes_en_hm(m):\n    return (m // 60, m % 60)\n',
              tests: [
                { code: 'minutes_en_hm(135)', expected: { __tuple: [2, 15] } },
                { code: 'minutes_en_hm(60)', expected: { __tuple: [1, 0] } },
                { code: 'minutes_en_hm(45)', expected: { __tuple: [0, 45] } },
                { code: 'minutes_en_hm(0)', expected: { __tuple: [0, 0] } }
              ],
              explain: '`m // 60` donne le nombre entier d\'heures et `m % 60` le reste en minutes (ou directement `divmod(m, 60)`).'
            },
            {
              type: 'code_mini',
              prompt: 'Écris `est_multiple(n, k)` qui renvoie `True` si l\'entier `n` est un multiple de l\'entier non nul `k`, et `False` sinon.',
              fn: 'est_multiple',
              starter: 'def est_multiple(n, k):\n    pass\n',
              solution: 'def est_multiple(n, k):\n    return n % k == 0\n',
              tests: [
                { code: 'est_multiple(12, 3)', expected: true },
                { code: 'est_multiple(14, 5)', expected: false },
                { code: 'est_multiple(0, 7)', expected: true },
                { code: 'est_multiple(-15, 5)', expected: true }
              ],
              explain: 'Un entier `n` est multiple de `k` ssi le reste euclidien `n % k` vaut `0`.'
            },
            {
              type: 'tokens',
              prompt: 'Construis la formule du discriminant $\\Delta = b^2 - 4ac$ en Python :',
              answer: ['delta =', 'b ** 2', '-', '4 * a * c'],
              distractors: ['b ^ 2', '4ac', 'delta =='],
              explain: 'En Python, la multiplication implicite `4ac` est interdite : il faut écrire `4 * a * c` et `b ** 2`.'
            }
          ]
        },
        {
          id: 'u1_boss', type: 'lesson', kind: 'boss', icon: 'trophy',
          title: 'Épreuve de l\'Unité 1', xp: 40,
          questions: [
            {
              type: 'mcq',
              prompt: 'Qu\'affiche ce programme ?',
              code: 'x = 5\ny = x\nx = 10\nprint(x, y)',
              options: ['10 10', '10 5', '5 5', '5 10'],
              answer: 1,
              explain: 'Les entiers sont **immuables** : réaffecter `x = 10` ne modifie pas la valeur référencée par `y` (qui reste `5`).'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque valeur à sa valeur booléenne `bool(x)` :',
              pairs: [
                ['bool(0)', 'False'],
                ['bool("")', 'False'],
                ['bool(-1)', 'True'],
                ['bool("0")', 'True']
              ],
              explain: 'Seuls `0`, `0.0`, `None`, `False` et les conteneurs vides (`""`, `[]`, `{}`) sont faux ; `"0"` est une chaîne non vide donc `True` !'
            },
            {
              type: 'bug_spot',
              prompt: 'Clique sur la ligne boguée qui empêche le calcul correct de la moyenne :',
              lines: [
                'def moyenne(a, b):',
                '    s = a + b',
                '    return a + b / 2',
                '# Fin'
              ],
              bugLine: 2,
              explain: 'Ligne 3 : `/` est prioritaire sur `+` ! `a + b / 2` calcule $a + \\frac{b}{2}$ au lieu de `(a + b) / 2`.'
            },
            {
              type: 'code_mini',
              prompt: 'Écris `somme_chiffres_3(n)` qui renvoie la somme des 3 chiffres d\'un entier `n` compris entre `100` et `999`. Ex : `somme_chiffres_3(472)` $\\to$ `13`.',
              fn: 'somme_chiffres_3',
              starter: 'def somme_chiffres_3(n):\n    pass\n',
              solution: 'def somme_chiffres_3(n):\n    return (n // 100) + ((n // 10) % 10) + (n % 10)\n',
              tests: [
                { code: 'somme_chiffres_3(472)', expected: 13 },
                { code: 'somme_chiffres_3(100)', expected: 1 },
                { code: 'somme_chiffres_3(999)', expected: 27 }
              ],
              explain: 'Centaines : `n // 100`, dizaines : `(n // 10) % 10`, unités : `n % 10`.'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 2 — LOGIQUE, CONDITIONS, BOUCLES & INVARIANTS
    // =========================================================================
    {
      id: 'u2',
      num: 2,
      section: 1,
      sectionTitle: 'Section 1 · Fondations Python (Niveau 0 → Sup)',
      title: 'Conditions, Boucles & Invariants',
      subtitle: 'Logique booléenne court-circuit, for/while, range et terminaison.',
      color: '#2563EB',
      colorDark: '#1D4ED8',
      chapterId: 'ch2',
      mascotPose: 'think',
      nodes: [
        {
          id: 'u2_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Booléens & Court-circuit', xp: 20,
          questions: [
            {
              type: 'mcq',
              prompt: 'Pourquoi `x != 0 and 10 / x > 2` ne lève PAS `ZeroDivisionError` lorsque `x = 0` ?',
              options: [
                'Python ignore les divisions par zéro dans les `if`',
                'L\'évaluation paresseuse (court-circuit) de `and` stoppe dès que `x != 0` est `False`',
                '`10 / 0` renvoie `float("inf")`',
                '`and` évalue de droite à gauche'
              ],
              answer: 1,
              explain: 'En Python, `A and B` n\'évalue `B` que si `A` est vrai (évaluation paresseuse / court-circuit) — réflexe vital en CPGE pour tester `i < len(L) and L[i] == x` !'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque loi de De Morgan ou propriété logique :',
              pairs: [
                ['not (A and B)', '(not A) or (not B)'],
                ['not (A or B)', '(not A) and (not B)'],
                ['0 <= x < 10', '0 <= x and x < 10'],
                ['not (x == 5)', 'x != 5']
              ],
              explain: 'Les lois de De Morgan et les comparaisons chaînées (`0 <= x < 10`) rendent les conditions limpides et évitent les bugs de négation.'
            },
            {
              type: 'fill',
              prompt: 'Complète la garde sécurisée pour éviter un `IndexError` :',
              codeBefore: 'while ',
              codeAfter: ' and T[i] < x:\n    i += 1',
              choices: ['i < len(T)', 'i <= len(T)', 'T[i] is not None', 'i != -1'],
              answer: 'i < len(T)',
              explain: 'Il faut toujours placer le test de borne `i < len(T)` **à gauche** du `and`, avant l\'accès `T[i]`.'
            },
            {
              type: 'tokens',
              prompt: 'Écris la condition d\'année bissextile : divisible par 400, OU (divisible par 4 et pas par 100) :',
              answer: ['(n % 400 == 0)', 'or', '(n % 4 == 0 and n % 100 != 0)'],
              distractors: ['and', '(n % 4 == 0 or n % 100 != 0)', 'n // 4 == 0'],
              explain: 'Une année est bissextile ssi elle est multiple de 400, ou multiple de 4 sans être multiple de 100.'
            }
          ]
        },
        {
          id: 'u2_n2', type: 'lesson', kind: 'build', icon: 'puzzle',
          title: 'Maîtriser range() & Boucles for', xp: 20,
          questions: [
            {
              type: 'pairs',
              prompt: 'Associe chaque `range(...)` à la liste d\'entiers générée :',
              pairs: [
                ['list(range(4))', '[0, 1, 2, 3]'],
                ['list(range(2, 6))', '[2, 3, 4, 5]'],
                ['list(range(0, 7, 2))', '[0, 2, 4, 6]'],
                ['list(range(5, 1, -1))', '[5, 4, 3, 2]']
              ],
              explain: 'Dans `range(debut, fin, pas)`, la borne `debut` est **incluse** et la borne `fin` est toujours **exclue**.'
            },
            {
              type: 'mcq',
              prompt: 'Combien d\'itérations effectue la boucle `for i in range(1, n):` pour `n = 10` ?',
              options: ['10', '9', '11', '8'],
              answer: 1,
              explain: '`range(1, 10)` parcourt $1, 2, \\dots, 9$, soit exactement $10 - 1 = 9$ valeurs.'
            },
            {
              type: 'tokens',
              prompt: 'Parcours les indices de la liste `L` du dernier (`len(L)-1`) jusqu\'à `0` inclus :',
              answer: ['for i in', 'range(', 'len(L) - 1,', '-1,', '-1)'],
              distractors: ['0,', 'len(L),', '+1)'],
              explain: 'Pour inclure `0` en décroissant, la borne de fin exclue doit être `-1` avec un pas de `-1` !'
            },
            {
              type: 'mcq',
              prompt: 'Qu\'affiche cette boucle imbriquée ?',
              code: 'c = 0\nfor i in range(4):\n    for j in range(i + 1, 4):\n        c += 1\nprint(c)',
              options: ['16', '10', '6', '12'],
              answer: 2,
              explain: 'Elle compte les paires $(i, j)$ avec $0 \\le i < j < 4$, soit $\\binom{4}{2} = \\frac{4 \\times 3}{2} = 6$.'
            }
          ]
        },
        {
          id: 'u2_chest', type: 'chest', icon: 'chest',
          title: 'Coffre des Boucles', xp: 25, gems: 20
        },
        {
          id: 'u2_n3', type: 'lesson', kind: 'bugs', icon: 'bug',
          title: 'Boucles Infinies & Variants', xp: 25,
          questions: [
            {
              type: 'bug_spot',
              prompt: 'Clique sur la ligne responsable d\'une boucle infinie pour `n = 5` :',
              lines: [
                'def somme_jusqua(n):',
                '    s, i = 0, 1',
                '    while i != n + 1:',
                '        s += i',
                '    return s'
              ],
              bugLine: 3,
              explain: 'Ligne 4 : `i` n\'est jamais incrémenté dans la boucle (`i += 1` manque), donc le variant `n + 1 - i` ne décroît jamais !'
            },
            {
              type: 'mcq',
              prompt: 'Quel est un **variant de boucle** valide pour prouver la terminaison de l\'algorithme d\'Euclide `while b != 0: a, b = b, a % b` (avec $a, b \\in \\mathbb{N}$) ?',
              options: [
                '$v = a - b$',
                '$v = b$',
                '$v = a \\times b$',
                '$v = a + 1$'
              ],
              answer: 1,
              explain: 'À chaque étape, $b\' = a \\bmod b$ vérifie $0 \\le b\' < b$ : donc $v = b$ est un entier naturel **strictement décroissant**.'
            },
            {
              type: 'bug_spot',
              prompt: 'Clique sur la ligne qui cause une erreur d\'une unité (off-by-one) pour calculer $n!$ :',
              lines: [
                'def fact(n):',
                '    res = 1',
                '    for k in range(1, n):',
                '        res *= k',
                '    return res'
              ],
              bugLine: 2,
              explain: 'Ligne 3 : `range(1, n)` s\'arrête à `n - 1` ! Pour multiplier jusqu\'à `n` inclus, il faut `range(1, n + 1)`.'
            },
            {
              type: 'fill',
              prompt: 'Complète l\'algorithme d\'Euclide pour calculer le PGCD de `a` et `b` :',
              codeBefore: 'def pgcd(a, b):\n    while b != 0:\n        ',
              codeAfter: '\n    return a',
              choices: ['a, b = b, a % b', 'a, b = a % b, b', 'a = b; b = a % b', 'b = a % b'],
              answer: 'a, b = b, a % b',
              explain: 'L\'affectation simultanée `a, b = b, a % b` évite d\'écraser `a` avant de calculer `a % b`.'
            }
          ]
        },
        {
          id: 'u2_n4', type: 'lesson', kind: 'code', icon: 'code',
          title: 'Accumulateurs & Suite de Syracuse', xp: 30,
          questions: [
            {
              type: 'code_mini',
              prompt: 'Écris `somme_impairs(n)` qui renvoie la somme des entiers impairs strictement inférieurs à `n` (pour `n >= 0`). Ex : `somme_impairs(6)` $\\to 1 + 3 + 5 = 9$.',
              fn: 'somme_impairs',
              starter: 'def somme_impairs(n):\n    pass\n',
              solution: 'def somme_impairs(n):\n    s = 0\n    for k in range(1, n, 2):\n        s += k\n    return s\n',
              tests: [
                { code: 'somme_impairs(6)', expected: 9 },
                { code: 'somme_impairs(1)', expected: 0 },
                { code: 'somme_impairs(10)', expected: 25 },
                { code: 'somme_impairs(0)', expected: 0 }
              ],
              explain: '`range(1, n, 2)` parcourt directement les impairs $< n$ en $O(n)$ (et mathématiquement $\\sum_{k=0}^{m-1}(2k+1) = m^2$ !).'
            },
            {
              type: 'code_mini',
              prompt: 'Écris `temps_vol_syracuse(n)` qui renvoie le nombre d\'étapes pour atteindre `1` depuis un entier `n >= 1` ($n \\to n//2$ si pair, $3n+1$ si impair). Ex : `temps_vol_syracuse(6)` $\\to$ `8`.',
              fn: 'temps_vol_syracuse',
              starter: 'def temps_vol_syracuse(n):\n    pass\n',
              solution: 'def temps_vol_syracuse(n):\n    etapes = 0\n    while n != 1:\n        if n % 2 == 0:\n            n //= 2\n        else:\n            n = 3 * n + 1\n        etapes += 1\n    return etapes\n',
              tests: [
                { code: 'temps_vol_syracuse(1)', expected: 0 },
                { code: 'temps_vol_syracuse(6)', expected: 8 },
                { code: 'temps_vol_syracuse(3)', expected: 7 }
              ],
              explain: 'Boucle `while n != 1:` avec division entière `//=` (jamais `/=` qui basculerait en flottant !).'
            }
          ]
        },
        {
          id: 'u2_boss', type: 'lesson', kind: 'boss', icon: 'trophy',
          title: 'Épreuve de l\'Unité 2', xp: 45,
          questions: [
            {
              type: 'mcq',
              prompt: 'Que renvoie ce code utilisant `break` et `else` sur une boucle `for` ?',
              code: 'for x in [2, 4, 6]:\n    if x % 2 == 1:\n        print("Impair")\n        break\nelse:\n    print("Tous pairs")',
              options: ['Impair', 'Tous pairs', 'Rien', 'SyntaxError'],
              answer: 1,
              explain: 'En Python, le bloc `else:` d\'une boucle `for`/`while` s\'exécute ssi la boucle se termine **sans** avoir exécuté `break`.'
            },
            {
              type: 'mcq',
              prompt: 'Dans `s = 0; for k in range(1, n+1): s += k`, quel est l\'invariant de boucle après l\'itération `k` ?',
              options: [
                '$s = k$',
                '$s = \\frac{k(k+1)}{2}$',
                '$s = \\frac{n(n+1)}{2}$',
                '$k > n$'
              ],
              answer: 1,
              explain: 'L\'invariant dépend du compteur courant $k$ : après l\'étape $k$, $s = \\sum_{j=1}^k j = \\frac{k(k+1)}{2}$. En sortie ($k = n$), on obtient bien $\\frac{n(n+1)}{2}$.'
            },
            {
              type: 'code_mini',
              prompt: 'Écris `est_premier(n)` qui teste en $O(\\sqrt{n})$ si un entier `n` est premier (`True`/`False`).',
              fn: 'est_premier',
              starter: 'def est_premier(n):\n    pass\n',
              solution: 'def est_premier(n):\n    if n < 2:\n        return False\n    d = 2\n    while d * d <= n:\n        if n % d == 0:\n            return False\n        d += 1\n    return True\n',
              tests: [
                { code: 'est_premier(1)', expected: false },
                { code: 'est_premier(2)', expected: true },
                { code: 'est_premier(29)', expected: true },
                { code: 'est_premier(49)', expected: false }
              ],
              explain: 'On teste `n < 2` puis les diviseurs jusqu\'à `d * d <= n` (évite les imprécisions de `sqrt`).'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 3 — FONCTIONS, PORTÉE & RÉCURSIVITÉ
    // =========================================================================
    {
      id: 'u3',
      num: 3,
      section: 1,
      sectionTitle: 'Section 1 · Fondations Python (Niveau 0 → Sup)',
      title: 'Fonctions, Portée & Récursivité',
      subtitle: 'return vs print, arguments mutables, cas de base et exponentiation rapide.',
      color: '#0284C7',
      colorDark: '#0369A1',
      chapterId: 'ch3',
      mascotPose: 'code',
      nodes: [
        {
          id: 'u3_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'return, Portée & Effets de bord', xp: 20,
          questions: [
            {
              type: 'mcq',
              prompt: 'Que vaut `x` après exécution de ce code ?',
              code: 'def double(n):\n    print(2 * n)\n\nx = double(5)',
              options: ['10', 'None', '5', 'NameError'],
              answer: 1,
              explain: 'Piège n°1 de début d\'année : `print` affiche à l\'écran mais ne renvoie rien ! Sans `return`, une fonction renvoie toujours `None`.'
            },
            {
              type: 'mcq',
              prompt: 'Qu\'affiche ce code ?',
              code: 'def ajout(v, L=[]):\n    L.append(v)\n    return L\n\nprint(ajout(1), ajout(2))',
              options: ['[1] [2]', '[1] [1, 2]', '[1, 2] [1, 2]', 'TypeError'],
              answer: 2,
              explain: 'La liste par défaut `L=[]` est créée **une seule fois** et partagée entre appels ! Et comme `ajout(1)` et `ajout(2)` sont évalués avant `print`, la même liste `[1, 2]` est affichée deux fois.'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque concept de fonction à sa définition :',
              pairs: [
                ['Paramètre par défaut sûr', 'L=None puis if L is None: L = []'],
                ['Variable locale', 'Existe uniquement dans la fonction'],
                ['return précoce', 'Quitte immédiatement la fonction'],
                ['Effet de bord', 'Modifie un objet mutable passé en argument']
              ],
              explain: 'Maîtriser la distinction entre valeur renvoyée et effet de bord est essentiel pour lire les sujets Centrale et Mines.'
            },
            {
              type: 'fill',
              prompt: 'Corrige l\'argument par défaut mutable :',
              codeBefore: 'def ajouter(x, L=None):\n    if ',
              codeAfter: ':\n        L = []\n    L.append(x)\n    return L',
              choices: ['L is None', 'L == []', 'not L', 'L = None'],
              answer: 'L is None',
              explain: 'Toujours tester `if L is None:` (avec `not L`, une liste vide volontairement passée serait remplacée !).'
            }
          ]
        },
        {
          id: 'u3_n2', type: 'lesson', kind: 'build', icon: 'puzzle',
          title: 'Anatomie de la Récursivité', xp: 25,
          questions: [
            {
              type: 'mcq',
              prompt: 'Combien d\'appels récursifs sont effectués pour `fib(5)` avec la version naïve `fib(n-1) + fib(n-2)` ?',
              options: ['5 appels', '9 appels', '15 appels', '25 appels'],
              answer: 2,
              explain: 'L\'arbre d\'appels de `fib` croît exponentiellement en $O(\\varphi^n)$ : $C(0)=C(1)=1$, $C(2)=3$, $C(3)=5$, $C(4)=9$, $C(5)=15$.'
            },
            {
              type: 'tokens',
              prompt: 'Construis la fonction récursive d\'exponentiation rapide pour `n` pair (`n > 0`) :',
              answer: ['demi =', 'puiss(a, n // 2)', ';', 'return', 'demi * demi'],
              distractors: ['puiss(a, n // 2) * puiss(a, n // 2)', 'puiss(a, n - 1)', 'a * a'],
              explain: '⚠️ Attention : écrire `puiss(a, n//2) * puiss(a, n//2)` fait **2 appels** et retombe en $O(n)$ ! Il faut stocker `demi` pour obtenir $O(\\log n)$.'
            },
            {
              type: 'fill',
              prompt: 'Complète le cas de base de la fonction récursive calculant la somme des éléments de `L` à partir de l\'indice `i` :',
              codeBefore: 'def somme_rec(L, i=0):\n    if ',
              codeAfter: ':\n        return 0\n    return L[i] + somme_rec(L, i + 1)',
              choices: ['i == len(L)', 'i == 0', 'L == 0', 'i > len(L)'],
              answer: 'i == len(L)',
              explain: 'Lorsque `i == len(L)`, il n\'y a plus d\'élément à sommer (somme vide = `0`).'
            },
            {
              type: 'mcq',
              prompt: 'Quelle exception lève Python lorsqu\'une fonction récursive oublie son cas de base ?',
              options: ['MemoryError', 'RecursionError', 'OverflowError', 'RuntimeWarning'],
              answer: 1,
              explain: 'Python protège la pile d\'appels (limite par défaut ≈ 1000 appels imbriqués) et lève `RecursionError`.'
            }
          ]
        },
        {
          id: 'u3_chest', type: 'chest', icon: 'chest',
          title: 'Coffre Récursif', xp: 25, gems: 25
        },
        {
          id: 'u3_n3', type: 'lesson', kind: 'bugs', icon: 'bug',
          title: 'Chasse aux Bugs Récursifs', xp: 25,
          questions: [
            {
              type: 'bug_spot',
              prompt: 'Clique sur la ligne qui détruit la complexité $O(\\log n)$ de cette exponentiation rapide :',
              lines: [
                'def exp_rapide(a, n):',
                '    if n == 0: return 1',
                '    if n % 2 == 0:',
                '        return exp_rapide(a, n // 2) * exp_rapide(a, n // 2)',
                '    return a * exp_rapide(a, n - 1)'
              ],
              bugLine: 3,
              explain: 'Ligne 4 : appeler deux fois `exp_rapide(a, n // 2)` donne $T(n) = 2T(n/2) + O(1) = O(n)$ au lieu de $O(\\log n)$ !'
            },
            {
              type: 'bug_spot',
              prompt: 'Clique sur la ligne qui fait renvoyer `None` au lieu du résultat :',
              lines: [
                'def pgcd_rec(a, b):',
                '    if b == 0:',
                '        return a',
                '    pgcd_rec(b, a % b)'
              ],
              bugLine: 3,
              explain: 'Ligne 4 : oubli classique du mot-clé `return` devant l\'appel récursif ! Il faut `return pgcd_rec(b, a % b)`.'
            },
            {
              type: 'mcq',
              prompt: 'Quelle est la complexité temporelle de `exp_rapide(a, n)` bien écrite (en nombre de multiplications) ?',
              options: ['$O(n)$', '$O(\\log n)$', '$O(\\sqrt{n})$', '$O(n \\log n)$'],
              answer: 1,
              explain: 'À chaque étape (ou toutes les 2 étapes), l\'exposant `n` est divisé par 2 : au plus $2 \\lfloor \\log_2 n \\rfloor$ multiplications.'
            }
          ]
        },
        {
          id: 'u3_n4', type: 'lesson', kind: 'code', icon: 'code',
          title: 'Code Récursif en Action', xp: 30,
          questions: [
            {
              type: 'code_mini',
              prompt: 'Écris `puiss_mod(a, n, m)` qui calcule $a^n \\bmod m$ par exponentiation rapide modulaire en $O(\\log n)$ (pour $n \\ge 0, m \\ge 1$).',
              fn: 'puiss_mod',
              starter: 'def puiss_mod(a, n, m):\n    pass\n',
              solution: 'def puiss_mod(a, n, m):\n    if n == 0:\n        return 1 % m\n    d = puiss_mod(a, n // 2, m)\n    d = (d * d) % m\n    if n % 2 == 1:\n        d = (d * a) % m\n    return d\n',
              tests: [
                { code: 'puiss_mod(2, 10, 1000)', expected: 24 },
                { code: 'puiss_mod(3, 0, 7)', expected: 1 },
                { code: 'puiss_mod(7, 13, 19)', expected: 7 },
                { code: 'puiss_mod(5, 1, 1)', expected: 0 }
              ],
              explain: 'On réduit modulo `m` à chaque multiplication (et `1 % m` gère même le cas limite `m == 1`).'
            },
            {
              type: 'code_mini',
              prompt: 'Écris `nb_chemins_grille(m, n)` récursive ou itérative calculant le nombre de chemins de $(0,0)$ à $(m,n)$ en allant uniquement à droite ou en bas ($\\binom{m+n}{m}$).',
              fn: 'nb_chemins_grille',
              starter: 'def nb_chemins_grille(m, n):\n    pass\n',
              solution: 'def nb_chemins_grille(m, n):\n    if m == 0 or n == 0:\n        return 1\n    return nb_chemins_grille(m - 1, n) + nb_chemins_grille(m, n - 1)\n',
              tests: [
                { code: 'nb_chemins_grille(0, 5)', expected: 1 },
                { code: 'nb_chemins_grille(2, 2)', expected: 6 },
                { code: 'nb_chemins_grille(3, 2)', expected: 10 }
              ],
              explain: 'Relation de Pascal : pour atteindre $(m, n)$, on vient soit de $(m-1, n)$, soit de $(m, n-1)$.'
            }
          ]
        },
        {
          id: 'u3_boss', type: 'lesson', kind: 'boss', icon: 'trophy',
          title: 'Épreuve de l\'Unité 3', xp: 45,
          questions: [
            {
              type: 'mcq',
              prompt: 'Pour les Tours de Hanoï à $n$ disques, quel est le nombre minimal de déplacements $H_n$ ?',
              options: ['$n^2$', '$2^n - 1$', '$2^{n-1}$', '$n!$'],
              answer: 1,
              explain: '$H_0 = 0$ et $H_n = 2 H_{n-1} + 1$, d\'où par récurrence immédiate $H_n = 2^n - 1$.'
            },
            {
              type: 'tokens',
              prompt: 'Écris une fonction anonyme `lambda` qui renvoie le second élément d\'un tuple `p` (clé de tri classique) :',
              answer: ['key =', 'lambda', 'p:', 'p[1]'],
              distractors: ['def', 'return', 'p(1)'],
              explain: '`sorted(L, key=lambda p: p[1])` trie selon la deuxième composante en $O(n \\log n)$.'
            },
            {
              type: 'code_mini',
              prompt: 'Écris `est_palindrome_rec(s)` qui teste récursivement si la chaîne `s` est un palindrome.',
              fn: 'est_palindrome_rec',
              starter: 'def est_palindrome_rec(s):\n    pass\n',
              solution: 'def est_palindrome_rec(s):\n    def aux(g, d):\n        if g >= d:\n            return True\n        if s[g] != s[d]:\n            return False\n        return aux(g + 1, d - 1)\n    return aux(0, len(s) - 1)\n',
              tests: [
                { code: 'est_palindrome_rec("kayak")', expected: true },
                { code: 'est_palindrome_rec("prepa")', expected: false },
                { code: 'est_palindrome_rec("")', expected: true },
                { code: 'est_palindrome_rec("abba")', expected: true }
              ],
              explain: 'En utilisant deux indices `g` et `d`, on évite les copies de tranches `s[1:-1]` et on reste en $O(n)$ au lieu de $O(n^2)$ !'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 4 — LISTES, SLICING, ALIASING & MATRICES (SECTION 2)
    // =========================================================================
    {
      id: 'u4',
      num: 4,
      section: 2,
      sectionTitle: 'Section 2 · Structures de Données & Complexité',
      title: 'Listes, Slicing, Aliasing & Matrices',
      subtitle: 'Mutabilité, copies profondes, compréhensions et opérations en O(1) vs O(n).',
      color: '#0D9488',
      colorDark: '#0F766E',
      chapterId: 'ch4',
      mascotPose: 'magnify',
      nodes: [
        {
          id: 'u4_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Slicing & Indices Négatifs', xp: 25,
          questions: [
            {
              type: 'pairs',
              prompt: 'Soit `L = [10, 20, 30, 40, 50]`. Associe chaque tranche à sa valeur :',
              pairs: [
                ['L[-1]', '50'],
                ['L[1:4]', '[20, 30, 40]'],
                ['L[::2]', '[10, 30, 50]'],
                ['L[::-1]', '[50, 40, 30, 20, 10]']
              ],
              explain: '`L[-1]` est le dernier élément, `L[::2]` prend un élément sur 2, et `L[::-1]` crée une copie inversée en $O(n)$.'
            },
            {
              type: 'mcq',
              prompt: 'Qu\'affiche ce code ?',
              code: 'A = [1, 2, 3]\nB = A\nB.append(4)\nprint(A)',
              options: ['[1, 2, 3]', '[1, 2, 3, 4]', 'None', 'TypeError'],
              answer: 1,
              explain: '`B = A` crée un **alias** : `A` et `B` pointent vers le même objet liste en mémoire ! Pour copier, il faut `B = A[:]` ou `A.copy()`.'
            },
            {
              type: 'mcq',
              prompt: 'Que vaut `L` après `L = [3, 1, 2]; L = L.sort()` ?',
              options: ['[1, 2, 3]', '[3, 1, 2]', 'None', 'TypeError'],
              answer: 2,
              explain: '`.sort()` trie **en place** et renvoie toujours `None` ! Écrire `L = L.sort()` détruit votre liste.'
            },
            {
              type: 'tokens',
              prompt: 'Crée une matrice $n \\times m$ remplie de zéros SANS aliasing :',
              answer: ['M =', '[[0] * m', 'for _ in', 'range(n)]'],
              distractors: ['[[0] * m] * n', 'for i in m', 'range(m)'],
              explain: 'La compréhension crée `n` nouvelles listes indépendantes de `m` zéros (les `0` sont immuables donc `[0] * m` est sûr).'
            }
          ]
        },
        {
          id: 'u4_n2', type: 'lesson', kind: 'build', icon: 'puzzle',
          title: 'Compréhensions & Matrices 2D', xp: 25,
          questions: [
            {
              type: 'tokens',
              prompt: 'Construis la transposée d\'une matrice `M` de taille $n \\times p$ en compréhension :',
              answer: ['[[M[i][j]', 'for i in range(n)]', 'for j in range(p)]'],
              distractors: ['[[M[j][i]', 'for j in range(n)]', 'for i in range(p)]'],
              explain: 'La transposée a `p` lignes (boucle externe `j`) et `n` colonnes (boucle interne `i`), avec le coefficient `M[i][j]`.'
            },
            {
              type: 'fill',
              prompt: 'Complète la copie **profonde** d\'une matrice 2D `M` :',
              codeBefore: 'copie = [',
              codeAfter: ' for ligne in M]',
              choices: ['ligne[:]', 'ligne', '[ligne]', 'M[:]'],
              answer: 'ligne[:]',
              explain: '`ligne[:]` copie chaque sous-liste séparément ; `[ligne for ligne in M]` ne ferait qu\'une copie superficielle !'
            },
            {
              type: 'mcq',
              prompt: 'Quelle est la complexité de `L.pop(0)` par rapport à `L.pop()` sur une liste de taille $n$ ?',
              options: [
                '$O(1)$ et $O(1)$',
                '$O(n)$ et $O(1)$',
                '$O(1)$ et $O(n)$',
                '$O(\\log n)$ et $O(1)$'
              ],
              answer: 1,
              explain: '`L.pop()` retire en fin de tableau ($O(1)$), mais `L.pop(0)` doit décaler les $n-1$ éléments restants ($O(n)$).'
            }
          ]
        },
        {
          id: 'u4_chest', type: 'chest', icon: 'chest',
          title: 'Coffre Matriciel', xp: 30, gems: 25
        },
        {
          id: 'u4_n3', type: 'lesson', kind: 'bugs', icon: 'bug',
          title: 'Pièges d\'Aliasing & Mutation', xp: 30,
          questions: [
            {
              type: 'bug_spot',
              prompt: 'Clique sur la ligne qui crée une matrice boguée où toutes les lignes sont identiques :',
              lines: [
                'def identite(n):',
                '    I = [[0] * n] * n',
                '    for i in range(n):',
                '        I[i][i] = 1',
                '    return I'
              ],
              bugLine: 1,
              explain: 'Ligne 2 : `[[0] * n] * n` partage la même ligne en mémoire, donc `identite(3)` renvoie une matrice remplie uniquement de `1` !'
            },
            {
              type: 'bug_spot',
              prompt: 'Clique sur la ligne boguée qui saute des éléments lors de la suppression des zéros :',
              lines: [
                'def enlever_zeros(L):',
                '    for x in L:',
                '        if x == 0:',
                '            L.remove(x)',
                '    return L'
              ],
              bugLine: 3,
              explain: 'Ligne 4 : modifier une liste en la parcourant avec `for x in L` décale les indices et saute les zéros consécutifs (`[0, 0]` → `[0]`). Préférer `[x for x in L if x != 0]`.'
            },
            {
              type: 'mcq',
              prompt: 'Qu\'affiche `A = [[1], [2]]; B = A[:]; B[0].append(9); print(A)` ?',
              options: ['[[1], [2]]', '[[1, 9], [2]]', '[[1, 9], [2, 9]]', 'TypeError'],
              answer: 1,
              explain: '`A[:]` est une copie **superficielle** : `A` et `B` sont deux listes distinctes, mais `B[0]` et `A[0]` référencent encore la **même** sous-liste `[1]` !'
            }
          ]
        },
        {
          id: 'u4_n4', type: 'lesson', kind: 'code', icon: 'code',
          title: 'Manipuler Listes & Matrices', xp: 35,
          questions: [
            {
              type: 'code_mini',
              prompt: 'Écris `trace(M)` qui renvoie la trace (somme des éléments diagonaux $M_{i,i}$) d\'une matrice carrée `M`.',
              fn: 'trace',
              starter: 'def trace(M):\n    pass\n',
              solution: 'def trace(M):\n    return sum(M[i][i] for i in range(len(M)))\n',
              tests: [
                { code: 'trace([[1, 2], [3, 4]])', expected: 5 },
                { code: 'trace([[5]])', expected: 5 },
                { code: 'trace([[1, 0, 0], [0, -2, 0], [0, 0, 7]])', expected: 6 }
              ],
              explain: 'La trace est $\\sum_{i=0}^{n-1} M_{i,i}$, calculée en $O(n)$ temps et $O(1)$ espace auxiliaire.'
            },
            {
              type: 'code_mini',
              prompt: 'Écris `rotation_droite(L, k)` qui renvoie une nouvelle liste décalée circulairement de `k` positions vers la droite (ex : `[1,2,3,4,5], k=2` $\\to$ `[4,5,1,2,3]`).',
              fn: 'rotation_droite',
              starter: 'def rotation_droite(L, k):\n    pass\n',
              solution: 'def rotation_droite(L, k):\n    if not L:\n        return []\n    k %= len(L)\n    return L[-k:] + L[:-k] if k else L[:]\n',
              tests: [
                { code: 'rotation_droite([1, 2, 3, 4, 5], 2)', expected: [4, 5, 1, 2, 3] },
                { code: 'rotation_droite([1, 2, 3], 3)', expected: [1, 2, 3] },
                { code: 'rotation_droite([1, 2, 3], 7)', expected: [3, 1, 2] },
                { code: 'rotation_droite([], 4)', expected: [] }
              ],
              explain: 'Toujours réduire `k %= len(L)` et traiter les cas limites `L == []` et `k == 0` (`L[-0:]` vaudrait `L[0:]` !).'
            }
          ]
        },
        {
          id: 'u4_boss', type: 'lesson', kind: 'boss', icon: 'trophy',
          title: 'Épreuve de l\'Unité 4', xp: 45,
          questions: [
            {
              type: 'pairs',
              prompt: 'Associe chaque opération sur liste (taille $n$) à sa complexité :',
              pairs: [
                ['L[i]', 'O(1)'],
                ['L.append(x)', 'O(1) amorti'],
                ['x in L', 'O(n)'],
                ['L.insert(0, x)', 'O(n)']
              ],
              explain: 'L\'accès par indice et `append` en fin sont en $O(1)$, tandis que la recherche linéaire et l\'insertion en tête sont en $O(n)$.'
            },
            {
              type: 'code_mini',
              prompt: 'Écris `est_symetrique(M)` qui renvoie `True` si la matrice carrée `M` vérifie $M_{i,j} = M_{j,i}$ pour tous $i, j$.',
              fn: 'est_symetrique',
              starter: 'def est_symetrique(M):\n    pass\n',
              solution: 'def est_symetrique(M):\n    n = len(M)\n    for i in range(n):\n        for j in range(i + 1, n):\n            if M[i][j] != M[j][i]:\n                return False\n    return True\n',
              tests: [
                { code: 'est_symetrique([[1, 2], [2, 5]])', expected: true },
                { code: 'est_symetrique([[1, 2], [3, 5]])', expected: false },
                { code: 'est_symetrique([[7]])', expected: true }
              ],
              explain: 'Il suffit de parcourir le triangle supérieur strict `j in range(i + 1, n)` : moitié moins de tests !'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 5 — CHAÎNES, TUPLES, DICTIONNAIRES & HACHAGE O(1)
    // =========================================================================
    {
      id: 'u5',
      num: 5,
      section: 2,
      sectionTitle: 'Section 2 · Structures de Données & Complexité',
      title: 'Chaînes, Dictionnaires & Ensembles',
      subtitle: 'Hachage O(1), tables de fréquences, tuples immuables et pièges sur str.',
      color: '#059669',
      colorDark: '#047857',
      chapterId: 'ch5',
      mascotPose: 'happy',
      nodes: [
        {
          id: 'u5_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Dictionnaires, Sets & Hachage', xp: 25,
          questions: [
            {
              type: 'mcq',
              prompt: 'Laquelle de ces clés est **INTERDITE** dans un dictionnaire Python (`TypeError: unhashable type`) ?',
              options: ['(1, 2)', '"clé"', '[1, 2]', '42'],
              answer: 2,
              explain: 'Une liste `[1, 2]` est **mutable** donc non hachable ! Utilisez un `tuple` `(1, 2)` pour stocker des coordonnées dans un `dict` ou un `set`.'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque idiome Python à son effet :',
              pairs: [
                ['d.get(k, 0)', 'Renvoie d[k] ou 0 si absent'],
                ['set(L)', 'Supprime les doublons en O(n)'],
                ['"".join(mots)', 'Concatène des str en O(n)'],
                ['d.items()', 'Itère sur les couples (clé, valeur)']
              ],
              explain: '`d.get(k, 0)` évite `KeyError` ; `"".join(...)` évite la concaténation quadratique `+=`.'
            },
            {
              type: 'fill',
              prompt: 'Complète le compteur de fréquences en 1 ligne dans la boucle :',
              codeBefore: 'freq = {}\nfor c in texte:\n    freq[c] = ',
              codeAfter: ' + 1',
              choices: ['freq.get(c, 0)', 'freq[c]', 'freq.pop(c)', 'len(freq)'],
              answer: 'freq.get(c, 0)',
              explain: '`freq.get(c, 0) + 1` initialise proprement à 1 la première occurrence sans avoir besoin de `if c in freq:`.'
            },
            {
              type: 'mcq',
              prompt: 'Pourquoi `x in mon_set` est-il immensément plus rapide que `x in ma_liste` pour $n = 10^6$ ?',
              options: [
                'Le set trie automatiquement ses éléments',
                'Le set utilise une table de hachage : recherche en $O(1)$ en moyenne vs $O(n)$ pour une liste',
                'Le set stocke moins de bits',
                'La liste n\'est pas indexée'
              ],
              answer: 1,
              explain: 'Passer d\'une liste à un `set`/`dict` transforme souvent un algorithme quadratique $O(n^2)$ en linéaire $O(n)$ — astuce majeure aux concours !'
            }
          ]
        },
        {
          id: 'u5_n2', type: 'lesson', kind: 'build', icon: 'puzzle',
          title: 'Chaînes, ASCII & Manipulation', xp: 25,
          questions: [
            {
              type: 'pairs',
              prompt: 'Associe chaque appel sur chaîne à son résultat :',
              pairs: [
                ['ord("A")', '65'],
                ['chr(97)', '"a"'],
                ['"a,b,c".split(",")', '["a", "b", "c"]'],
                ['"-".join(["X", "ENS"])', '"X-ENS"']
              ],
              explain: '`ord` et `chr` sont les fonctions réciproques entre caractère et code Unicode/ASCII.'
            },
            {
              type: 'tokens',
              prompt: 'Décale une lettre minuscule `c` de `k` rangs dans l\'alphabet (chiffre de César) :',
              answer: ['chr(', 'ord("a") +', '(ord(c) - ord("a") + k)', '% 26', ')'],
              distractors: ['% 25', 'ord("A") +', 'ord('],
              explain: 'On ramène `c` dans `[0..25]` par `ord(c) - ord("a")`, on ajoute `k` modulo 26, puis on reconvertit avec `chr`.'
            },
            {
              type: 'mcq',
              prompt: 'Que crée l\'expression `s = {}` en Python ?',
              options: ['Un ensemble (set) vide', 'Un dictionnaire (dict) vide', 'Un tuple vide', 'Une erreur'],
              answer: 1,
              explain: '`{}` est toujours un **dictionnaire vide** ! Pour un ensemble vide, il faut obligatoirement écrire `set()`.'
            }
          ]
        },
        {
          id: 'u5_chest', type: 'chest', icon: 'chest',
          title: 'Coffre du Hachage', xp: 30, gems: 25
        },
        {
          id: 'u5_n3', type: 'lesson', kind: 'bugs', icon: 'bug',
          title: 'Pièges str & Dictionnaires', xp: 30,
          questions: [
            {
              type: 'bug_spot',
              prompt: 'Clique sur la ligne qui lève `TypeError` car les chaînes `str` sont immuables :',
              lines: [
                'def maj_premiere(s):',
                '    if not s: return s',
                '    s[0] = s[0].upper()',
                '    return s'
              ],
              bugLine: 2,
              explain: 'Ligne 3 : une `str` est **immuable**, on ne peut pas assigner `s[0] = ...`. Il faut construire `s[0].upper() + s[1:]`.'
            },
            {
              type: 'bug_spot',
              prompt: 'Clique sur la ligne qui cause une complexité $O(n^2)$ au lieu de $O(n)$ :',
              lines: [
                'def repeter(mots):',
                '    res = ""',
                '    for m in mots:',
                '        res = res + m',
                '    return res'
              ],
              bugLine: 3,
              explain: 'Ligne 4 : concaténer une `str` dans une boucle recopie toute la chaîne à chaque itération ($1 + 2 + \\dots + n = O(n^2)$). Utiliser `"".join(mots)` !'
            },
            {
              type: 'mcq',
              prompt: 'Quel est le type de `(42)` vs `(42,)` en Python ?',
              options: [
                'Tous deux sont des `tuple`',
                '`int` et `tuple`',
                '`tuple` et `SyntaxError`',
                '`int` et `list`'
              ],
              answer: 1,
              explain: 'Un tuple à un seul élément (singleton) exige une **virgule finale** : `(42,)` est un tuple, alors que `(42)` est juste l\'entier `42` entre parenthèses !'
            }
          ]
        },
        {
          id: 'u5_n4', type: 'lesson', kind: 'code', icon: 'code',
          title: 'Two-Sum & Anagrammes en O(n)', xp: 35,
          questions: [
            {
              type: 'code_mini',
              prompt: 'Écris `sont_anagrammes(s1, s2)` qui renvoie `True` si `s1` et `s2` sont des anagrammes exactes (en $O(n)$ via dictionnaire ou tri).',
              fn: 'sont_anagrammes',
              starter: 'def sont_anagrammes(s1, s2):\n    pass\n',
              solution: 'def sont_anagrammes(s1, s2):\n    if len(s1) != len(s2):\n        return False\n    d = {}\n    for c in s1:\n        d[c] = d.get(c, 0) + 1\n    for c in s2:\n        d[c] = d.get(c, 0) - 1\n        if d[c] < 0:\n            return False\n    return True\n',
              tests: [
                { code: 'sont_anagrammes("chien", "niche")', expected: true },
                { code: 'sont_anagrammes("aabb", "abbb")', expected: false },
                { code: 'sont_anagrammes("", "")', expected: true },
                { code: 'sont_anagrammes("abc", "ab")', expected: false }
              ],
              explain: 'Compter les fréquences dans un dictionnaire résout le problème en $O(n)$ optimal (contre $O(n \\log n)$ avec `sorted`).'
            },
            {
              type: 'code_mini',
              prompt: 'Classique concours : écris `deux_somme(L, cible)` qui renvoie `True` s\'il existe $i < j$ tels que `L[i] + L[j] == cible`, en **$O(n)$** grâce à un `set`.',
              fn: 'deux_somme',
              starter: 'def deux_somme(L, cible):\n    pass\n',
              solution: 'def deux_somme(L, cible):\n    vus = set()\n    for x in L:\n        if cible - x in vus:\n            return True\n        vus.add(x)\n    return False\n',
              tests: [
                { code: 'deux_somme([2, 7, 11, 15], 9)', expected: true },
                { code: 'deux_somme([3, 3], 6)', expected: true },
                { code: 'deux_somme([3, 1, 4], 6)', expected: false },
                { code: 'deux_somme([], 0)', expected: false }
              ],
              explain: 'Tester `cible - x in vus` AVANT d\'ajouter `x` garantit $i < j$ (un élément ne s\'associe pas avec lui-même) en $O(n)$ !'
            }
          ]
        },
        {
          id: 'u5_boss', type: 'lesson', kind: 'boss', icon: 'trophy',
          title: 'Épreuve de l\'Unité 5', xp: 45,
          questions: [
            {
              type: 'mcq',
              prompt: 'Quelle est la complexité moyenne de `len(set(L)) < len(L)` pour détecter un doublon dans une liste de taille $n$ ?',
              options: ['$O(1)$', '$O(\\log n)$', '$O(n)$', '$O(n^2)$'],
              answer: 2,
              explain: 'Construire `set(L)` insère $n$ éléments en $O(1)$ moyen chacun, soit $O(n)$ au total.'
            },
            {
              type: 'code_mini',
              prompt: 'Écris `premier_unique(s)` qui renvoie le premier caractère de `s` n\'apparaissant qu\'une seule fois, ou `None` s\'il n\'en existe pas.',
              fn: 'premier_unique',
              starter: 'def premier_unique(s):\n    pass\n',
              solution: 'def premier_unique(s):\n    c = {}\n    for ch in s:\n        c[ch] = c.get(ch, 0) + 1\n    for ch in s:\n        if c[ch] == 1:\n            return ch\n    return None\n',
              tests: [
                { code: 'premier_unique("concours")', expected: 'n' },
                { code: 'premier_unique("aabb")', expected: null },
                { code: 'premier_unique("python")', expected: 'p' }
              ],
              explain: 'Deux passes linéaires $O(n)$ : la première compte les occurrences, la seconde trouve le premier caractère de fréquence 1.'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 6 — COMPLEXITÉ, DICHOTOMIE & TRIS CLASSIQUES
    // =========================================================================
    {
      id: 'u6',
      num: 6,
      section: 2,
      sectionTitle: 'Section 2 · Structures de Données & Complexité',
      title: 'Complexité, Dichotomie & Tris',
      subtitle: 'Notation O(·), recherche dichotomique infaillible et tris O(n²) vs O(n log n).',
      color: '#FF9600',
      colorDark: '#E07B00',
      chapterId: 'ch6',
      mascotPose: 'trophy',
      nodes: [
        {
          id: 'u6_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Ordres de Grandeur & Comparaisons', xp: 25,
          questions: [
            {
              type: 'pairs',
              prompt: 'Associe chaque algorithme à sa complexité au **pire cas** :',
              pairs: [
                ['Dichotomie', 'O(log n)'],
                ['Tri par insertion', 'O(n²)'],
                ['Tri fusion', 'O(n log n)'],
                ['Tri rapide (pivot fixe)', 'O(n²)']
              ],
              explain: 'Le tri fusion garantit $O(n \\log n)$ même au pire cas, alors que le tri rapide dégénère en $O(n^2)$ sur un tableau déjà trié si le pivot est mal choisi.'
            },
            {
              type: 'mcq',
              prompt: 'Quelle est la complexité de cette boucle ?',
              code: 'i = 1\nwhile i < n:\n    i *= 2',
              options: ['$O(1)$', '$O(\\log n)$', '$O(\\sqrt{n})$', '$O(n)$'],
              answer: 1,
              explain: 'Après $k$ itérations, $i = 2^k$. La boucle s\'arrête dès que $2^k \\ge n$, soit $k = \\lceil \\log_2 n \\rceil = O(\\log n)$.'
            },
            {
              type: 'mcq',
              prompt: 'Quelle est la borne inférieure théorique du nombre de comparaisons pour tout tri général par comparaisons de $n$ éléments ?',
              options: ['$\\Omega(n)$', '$\\Omega(n \\log n)$', '$\\Omega(n^2)$', '$\\Omega(\\log n)$'],
              answer: 1,
              explain: 'Il y a $n!$ permutations possibles ; un arbre de décision binaire de hauteur $h$ a au plus $2^h$ feuilles, donc $h \\ge \\log_2(n!) \\sim n \\log_2 n$ (Stirling).'
            },
            {
              type: 'fill',
              prompt: 'Quel algorithme de tri quadratique est **stable** et s\'exécute en **$O(n)$** sur un tableau déjà trié ?',
              codeBefore: '# Tri stable, en place, O(n) meilleur cas :\n# Réponse : Tri par ',
              codeAfter: '',
              choices: ['insertion', 'sélection', 'tas', 'bulles naïf'],
              answer: 'insertion',
              explain: 'Le tri par insertion ne fait qu\'une comparaison par élément si le tableau est déjà trié ($O(n)$) et préserve l\'ordre relatif des égaux (stable).'
            }
          ]
        },
        {
          id: 'u6_n2', type: 'lesson', kind: 'build', icon: 'puzzle',
          title: 'Dichotomie Sans Aucun Bug', xp: 25,
          questions: [
            {
              type: 'fill',
              prompt: 'Complète la condition de la recherche dichotomique sur l\'intervalle fermé $[g, d]$ :',
              codeBefore: 'def dicho(T, x):\n    g, d = 0, len(T) - 1\n    while ',
              codeAfter: ':\n        m = (g + d) // 2\n        if T[m] == x: return m\n        elif T[m] < x: g = m + 1\n        else: d = m - 1\n    return -1',
              choices: ['g <= d', 'g < d', 'g != d', 'm >= 0'],
              answer: 'g <= d',
              explain: 'L\'intervalle $[g, d]$ est non vide tant que `g <= d`. Avec `g < d`, on raterait l\'unique élément restant quand `g == d` !'
            },
            {
              type: 'tokens',
              prompt: 'Assemble la mise à jour des bornes lorsque `T[m] < x` dans la dichotomie :',
              answer: ['if T[m] < x:', 'g =', 'm + 1', 'else:', 'd =', 'm - 1'],
              distractors: ['g = m', 'd = m', 'g = m - 1'],
              explain: 'Comme `T[m] != x`, on exclut strictement `m` (`g = m + 1` ou `d = m - 1`) : cela garantit la décroissance stricte du variant `d - g` !'
            },
            {
              type: 'mcq',
              prompt: 'Combien de comparaisons au maximum effectue une dichotomie dans un tableau trié de $1\\,000\\,000$ éléments ?',
              options: ['Environ 10', 'Environ 20', 'Environ 1000', 'Environ 500 000'],
              answer: 1,
              explain: '$2^{20} = 1\\,048\\,576 > 10^6$, donc au maximum **20** étapes suffisent !'
            }
          ]
        },
        {
          id: 'u6_chest', type: 'chest', icon: 'chest',
          title: 'Coffre de la Complexité', xp: 30, gems: 30
        },
        {
          id: 'u6_n3', type: 'lesson', kind: 'bugs', icon: 'bug',
          title: 'Pièges de Dichotomie & Tris', xp: 30,
          questions: [
            {
              type: 'bug_spot',
              prompt: 'Clique sur la ligne qui peut provoquer une **boucle infinie** dans cette dichotomie :',
              lines: [
                'def dicho_bug(T, x):',
                '    g, d = 0, len(T) - 1',
                '    while g <= d:',
                '        m = (g + d) // 2',
                '        if T[m] == x: return m',
                '        elif T[m] < x: g = m',
                '        else: d = m - 1',
                '    return -1'
              ],
              bugLine: 5,
              explain: 'Ligne 6 : si `g == d` (donc `m == g`) et `T[m] < x`, poser `g = m` ne fait pas progresser `g` → boucle infinie ! Il faut `g = m + 1`.'
            },
            {
              type: 'bug_spot',
              prompt: 'Clique sur la ligne qui ruine la complexité $O(\\log n)$ en $O(n)$ :',
              lines: [
                'def dicho_rec(T, x):',
                '    if not T: return False',
                '    m = len(T) // 2',
                '    if T[m] == x: return True',
                '    if T[m] < x: return dicho_rec(T[m+1:], x)',
                '    return dicho_rec(T[:m], x)'
              ],
              bugLine: 4,
              explain: 'Lignes 5-6 : les tranches `T[m+1:]` et `T[:m]` copient la moitié de la liste en $O(n/2)$ ! $T(n) = T(n/2) + O(n) = O(n)$. Passer des indices `(g, d)` !'
            },
            {
              type: 'mcq',
              prompt: 'Dans le tri fusion, quelle est la complexité en **espace** auxiliaire de l\'implémentation standard sur tableaux ?',
              options: ['$O(1)$', '$O(\\log n)$', '$O(n)$', '$O(n \\log n)$'],
              answer: 2,
              explain: 'La fusion de deux sous-tableaux triés alloue un tableau temporaire de taille proportionnelle à $n$, donc $O(n)$ en mémoire.'
            }
          ]
        },
        {
          id: 'u6_n4', type: 'lesson', kind: 'code', icon: 'code',
          title: 'Implémenter Dichotomie & Fusion', xp: 35,
          questions: [
            {
              type: 'code_mini',
              prompt: 'Écris `premiere_occurrence(T, x)` qui renvoie le **plus petit indice** `i` tel que `T[i] == x` dans un tableau trié `T` (avec doublons possibles), ou `-1` si absent, en $O(\\log n)$.',
              fn: 'premiere_occurrence',
              starter: 'def premiere_occurrence(T, x):\n    pass\n',
              solution: 'def premiere_occurrence(T, x):\n    g, d, res = 0, len(T) - 1, -1\n    while g <= d:\n        m = (g + d) // 2\n        if T[m] == x:\n            res = m\n            d = m - 1\n        elif T[m] < x:\n            g = m + 1\n        else:\n            d = m - 1\n    return res\n',
              tests: [
                { code: 'premiere_occurrence([1, 2, 2, 2, 5], 2)', expected: 1 },
                { code: 'premiere_occurrence([2, 2, 2], 2)', expected: 0 },
                { code: 'premiere_occurrence([1, 3, 5], 2)', expected: -1 },
                { code: 'premiere_occurrence([], 1)', expected: -1 }
              ],
              explain: 'Dès qu\'on trouve `T[m] == x`, on mémorise `res = m` et on continue à chercher **à gauche** (`d = m - 1`) !'
            },
            {
              type: 'code_mini',
              prompt: 'Écris `fusion(A, B)` qui fusionne deux listes triées `A` et `B` en une seule liste triée en $O(|A| + |B|)$ sans utiliser `sort`.',
              fn: 'fusion',
              starter: 'def fusion(A, B):\n    pass\n',
              solution: 'def fusion(A, B):\n    res, i, j = [], 0, 0\n    while i < len(A) and j < len(B):\n        if A[i] <= B[j]:\n            res.append(A[i]); i += 1\n        else:\n            res.append(B[j]); j += 1\n    res.extend(A[i:])\n    res.extend(B[j:])\n    return res\n',
              tests: [
                { code: 'fusion([1, 4, 7], [2, 3, 8])', expected: [1, 2, 3, 4, 7, 8] },
                { code: 'fusion([], [1, 2])', expected: [1, 2] },
                { code: 'fusion([1, 2], [1, 2])', expected: [1, 1, 2, 2] }
              ],
              explain: 'Deux pointeurs `i` et `j` avancent de façon monotone : chaque élément est copié exactement une fois ($O(|A|+|B|)$). Utiliser `<=` assure la stabilité !'
            }
          ]
        },
        {
          id: 'u6_boss', type: 'lesson', kind: 'boss', icon: 'trophy',
          title: 'Épreuve de l\'Unité 6', xp: 50,
          questions: [
            {
              type: 'mcq',
              prompt: 'Quelle est la complexité de `T(n) = 2 T(n/2) + O(n)` (Théorème Maître) ?',
              options: ['$O(n)$', '$O(n \\log n)$', '$O(n^2)$', '$O(\\log n)$'],
              answer: 1,
              explain: 'Cas critique $a = 2, b = 2, d = 1 \\implies a = b^d$, donc $T(n) = O(n \\log n)$ (Tri Fusion).'
            },
            {
              type: 'code_mini',
              prompt: 'Écris `racine_entiere(n)` qui renvoie $\\lfloor \\sqrt{n} \\rfloor$ par dichotomie en $O(\\log n)$ (sans utiliser `math.sqrt` ni `** 0.5`).',
              fn: 'racine_entiere',
              starter: 'def racine_entiere(n):\n    pass\n',
              solution: 'def racine_entiere(n):\n    g, d, ans = 0, n, 0\n    while g <= d:\n        m = (g + d) // 2\n        if m * m <= n:\n            ans = m\n            g = m + 1\n        else:\n            d = m - 1\n    return ans\n',
              tests: [
                { code: 'racine_entiere(0)', expected: 0 },
                { code: 'racine_entiere(1)', expected: 1 },
                { code: 'racine_entiere(15)', expected: 3 },
                { code: 'racine_entiere(16)', expected: 4 },
                { code: 'racine_entiere(1000000)', expected: 1000 }
              ],
              explain: 'Dichotomie sur l\'espace des réponses $[0, n]$ — une technique reine aux concours Mines-Ponts et X-ENS !'
            }
          ]
        }
      ]
    }
  ];
});

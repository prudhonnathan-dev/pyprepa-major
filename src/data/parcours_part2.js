// PyPrépa Major — Parcours Progressif Style Duolingo (Partie 2 : Unités 7 à 12)
// Algorithmique Avancée, DP, Arbres/Tas, Graphes, Calcul Numérique, SQL & Stratégie Major X-ENS

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.PARCOURS_PART2 = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  return [
    // =========================================================================
    // UNITÉ 7 — DIVISER POUR RÉGNER, GLOUTONS & BACKTRACKING (SECTION 3)
    // =========================================================================
    {
      id: 'u7',
      num: 7,
      section: 3,
      sectionTitle: 'Section 3 · Algorithmique Avancée CPGE (Spé / Étoile)',
      title: 'Diviser pour Régner, Gloutons & Backtracking',
      subtitle: 'Stratégies optimales, contre-exemples gloutons et retour sur trace.',
      color: '#EA580C',
      colorDark: '#C2410C',
      chapterId: 'ch7',
      mascotPose: 'think',
      nodes: [
        {
          id: 'u7_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Algorithmes Gloutons & Contre-exemples', xp: 25,
          questions: [
            {
              type: 'mcq',
              prompt: 'Pour le problème de sélection d\'un nombre maximal d\'intervalles compatibles (sans chevauchement), selon quel critère l\'algorithme glouton est-il **toujours optimal** ?',
              options: [
                'Par date de début croissante',
                'Par durée croissante',
                'Par date de fin croissante',
                'Par nombre de conflits croissant'
              ],
              answer: 2,
              explain: 'Trier par **date de fin croissante** laisse le maximum d\'espace libre à droite : c\'est le seul critère prouvé optimal par argument d\'échange !'
            },
            {
              type: 'mcq',
              prompt: 'Avec le système de pièces `{1, 3, 4}` pour rendre `6`, que donne l\'algorithme glouton vs l\'optimal ?',
              options: [
                'Glouton : 2 pièces (3+3) · Optimal : 2 pièces',
                'Glouton : 3 pièces (4+1+1) · Optimal : 2 pièces (3+3)',
                'Glouton : 4 pièces · Optimal : 3 pièces',
                'Glouton échoue à rendre 6'
              ],
              answer: 1,
              explain: 'Contre-exemple célèbre des oraux CPGE : un système non canonique comme `{1, 3, 4}` met en défaut le glouton et exige la Programmation Dynamique !'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque paradigme algorithmique à son exemple emblématique :',
              pairs: [
                ['Diviser pour régner', 'Tri fusion & Karatsuba'],
                ['Glouton optimal', 'Huffman & Kruskal'],
                ['Backtracking', 'N-Reines & Sudoku'],
                ['Programmation Dynamique', 'Sac à dos 0/1 & LCS']
              ],
              explain: 'Savoir identifier immédiatement le bon paradigme devant un énoncé de concours fait gagner 20 minutes.'
            }
          ]
        },
        {
          id: 'u7_n2', type: 'lesson', kind: 'build', icon: 'puzzle',
          title: 'Schéma du Backtracking', xp: 25,
          questions: [
            {
              type: 'tokens',
              prompt: 'Assemble les 3 étapes fondamentales dans la boucle d\'un algorithme de retour sur trace (backtracking) :',
              answer: ['choix.append(c)', ';', 'explorer(k + 1)', ';', 'choix.pop()'],
              distractors: ['choix.clear()', 'return choix', 'explorer(k - 1)'],
              explain: 'Toujours : 1) Poser un choix (`append`), 2) Explorer récursivement (`k + 1`), 3) **Défaire** le choix (`pop`) en remontant !'
            },
            {
              type: 'fill',
              prompt: 'Dans le problème des N-Reines, quelle condition teste que deux reines en `(r1, c1)` et `(r2, c2)` sont sur la même **diagonale** ?',
              codeBefore: 'meme_diag = ',
              codeAfter: '',
              choices: ['abs(r1 - r2) == abs(c1 - c2)', 'r1 + r2 == c1 + c2', 'r1 * c2 == r2 * c1', 'r1 - c1 == r2 + c2'],
              answer: 'abs(r1 - r2) == abs(c1 - c2)',
              explain: 'Deux cases partagent une diagonale ssi $|r_1 - r_2| = |c_1 - c_2|$ (équivalent à $r_1 - c_1 = r_2 - c_2$ ou $r_1 + c_1 = r_2 + c_2$).'
            },
            {
              type: 'mcq',
              prompt: 'Pourquoi la multiplication de Karatsuba $T(n) = 3 T(n/2) + O(n)$ bat-elle l\'algorithme scolaire $O(n^2)$ ?',
              options: [
                'Car $3 < 4$, donc $T(n) = O(n^{\\log_2 3}) \\approx O(n^{1.585})$',
                'Car elle tourne en $O(n \\log n)$',
                'Car elle supprime toutes les additions',
                'Car elle ne marche qu\'en base 2'
              ],
              answer: 0,
              explain: 'En remplaçant 4 produits de demi-taille par seulement 3 grâce à $(a+b)(c+d) - ac - bd$, l\'exposant chute de $\\log_2 4 = 2$ à $\\log_2 3 \\approx 1.585$ !'
            }
          ]
        },
        {
          id: 'u7_chest', type: 'chest', icon: 'chest',
          title: 'Coffre du Stratège', xp: 30, gems: 30
        },
        {
          id: 'u7_n3', type: 'lesson', kind: 'bugs', icon: 'bug',
          title: 'Bugs de Backtracking & Copie', xp: 30,
          questions: [
            {
              type: 'bug_spot',
              prompt: 'Clique sur la ligne qui fait que `res` ne contiendra que des listes **vides** à la fin du backtracking !',
              lines: [
                'def sous_ensembles(L):',
                '    res, cur = [], []',
                '    def aux(i):',
                '        if i == len(L):',
                '            res.append(cur)',
                '            return',
                '        aux(i + 1)',
                '        cur.append(L[i]); aux(i + 1); cur.pop()',
                '    aux(0); return res'
              ],
              bugLine: 4,
              explain: 'Ligne 5 : `res.append(cur)` ajoute une **référence** vers `cur` qui sera vidée par les `cur.pop()` ! Il faut copier : `res.append(cur[:])` !'
            },
            {
              type: 'mcq',
              prompt: 'Combien de sous-ensembles possède un ensemble de $n$ éléments ?',
              options: ['$n^2$', '$2^n$', '$n!$', '$2n$'],
              answer: 1,
              explain: 'Pour chaque élément, on a 2 choix (prendre ou laisser) : exactement $2^n$ sous-ensembles.'
            },
            {
              type: 'fill',
              prompt: 'Corrige la sauvegarde d\'une solution courante `cur` en backtracking pour éviter l\'aliasing :',
              codeBefore: 'if i == len(L):\n    res.append(',
              codeAfter: ')\n    return',
              choices: ['cur[:]', 'cur', 'len(cur)', 'cur.pop()'],
              answer: 'cur[:]',
              explain: '`cur[:]` (ou `list(cur)`) crée un cliché indépendant de `cur` au moment où la feuille est atteinte.'
            }
          ]
        },
        {
          id: 'u7_n4', type: 'lesson', kind: 'code', icon: 'code',
          title: 'Ordonnancement Glouton', xp: 35,
          questions: [
            {
              type: 'tokens',
              prompt: 'Trie une liste d\'intervalles `(debut, fin)` selon la date de fin croissante :',
              answer: ['sorted(L,', 'key =', 'lambda x:', 'x[1])'],
              distractors: ['x[0])', 'reverse=True', 'L.sort(1)'],
              explain: 'L\'algorithme glouton d\'ordonnancement d\'intervalles trie impérativement par `x[1]` (date de fin).'
            },
            {
              type: 'code_mini',
              prompt: 'Écris `max_intervalles(L)` où `L` est une liste de couples `(debut, fin)` ($\\text{debut} \\le \\text{fin}$). Renvoie le nombre **maximal** d\'intervalles deux à deux disjoints (compatibles si `debut >= fin_prec`).',
              fn: 'max_intervalles',
              starter: 'def max_intervalles(L):\n    # Indice : trier par date de fin !\n    pass\n',
              solution: 'def max_intervalles(L):\n    if not L:\n        return 0\n    trie = sorted(L, key=lambda x: x[1])\n    cnt = 0\n    fin_cour = float("-inf")\n    for d, f in trie:\n        if d >= fin_cour:\n            cnt += 1\n            fin_cour = f\n    return cnt\n',
              tests: [
                { code: 'max_intervalles([(0, 10), (1, 3), (3, 5), (6, 8)])', expected: 3 },
                { code: 'max_intervalles([(1, 4), (2, 5), (3, 6)])', expected: 1 },
                { code: 'max_intervalles([])', expected: 0 }
              ],
              explain: 'Complexité $O(n \\log n)$ (tri par `x[1]`), puis une seule passe gloutonne $O(n)$ — classique absolu des écrits !'
            }
          ]
        },
        {
          id: 'u7_boss', type: 'lesson', kind: 'boss', icon: 'trophy',
          title: 'Épreuve de l\'Unité 7', xp: 50,
          questions: [
            {
              type: 'mcq',
              prompt: 'Quel codage binaire sans préfixe est construit par un algorithme glouton utilisant un tas min des fréquences ?',
              options: ['Codage de Gray', 'Codage de Huffman', 'Codage LZW', 'Codage de Hamming'],
              answer: 1,
              explain: 'Huffman fusionne itérativement les deux arbres de plus petite fréquence via un tas min en $O(n \\log n)$.'
            },
            {
              type: 'mcq',
              prompt: 'Pour quel problème l\'algorithme glouton est-il **INCORRECT** en général ?',
              options: [
                'Arbre couvrant de poids minimal (Kruskal)',
                'Sélection d\'intervalles triés par fin croissante',
                'Sac à dos 0/1 (objets indivisibles)',
                'Arbre de codage de Huffman'
              ],
              answer: 2,
              explain: 'Le sac à dos *fractionnaire* est glouton (ratio valeur/poids), mais le sac à dos **0/1** (entier) exige la Programmation Dynamique !'
            },
            {
              type: 'code_mini',
              prompt: 'Écris `somme_max_sous_tab(L)` (algorithme de Kadane en $O(n)$) renvoyant la somme maximale d\'une tranche contiguë non vide de `L`. Ex : `[-2, 1, -3, 4, -1, 2, 1, -5, 4]` $\\to$ `6`.',
              fn: 'somme_max_sous_tab',
              starter: 'def somme_max_sous_tab(L):\n    pass\n',
              solution: 'def somme_max_sous_tab(L):\n    meilleur = cur = L[0]\n    for x in L[1:]:\n        cur = max(x, cur + x)\n        if cur > meilleur:\n            meilleur = cur\n    return meilleur\n',
              tests: [
                { code: 'somme_max_sous_tab([-2, 1, -3, 4, -1, 2, 1, -5, 4])', expected: 6 },
                { code: 'somme_max_sous_tab([-5, -2, -8])', expected: -2 },
                { code: 'somme_max_sous_tab([7])', expected: 7 }
              ],
              explain: 'Initialiser à `L[0]` (et non `0`!) permet de gérer correctement les tableaux entièrement négatifs.'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 8 — PROGRAMMATION DYNAMIQUE & MÉMOÏSATION
    // =========================================================================
    {
      id: 'u8',
      num: 8,
      section: 3,
      sectionTitle: 'Section 3 · Algorithmique Avancée CPGE (Spé / Étoile)',
      title: 'Programmation Dynamique & Mémoïsation',
      subtitle: 'Sous-structure optimale, chevauchement, Sac à dos 0/1, LCS et Levenshtein.',
      color: '#FF4B4B',
      colorDark: '#D93636',
      chapterId: 'ch8',
      mascotPose: 'code',
      nodes: [
        {
          id: 'u8_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Les 2 Piliers de la DP', xp: 25,
          questions: [
            {
              type: 'mcq',
              prompt: 'Quelles sont les deux propriétés justifiant l\'utilisation de la Programmation Dynamique ?',
              options: [
                'Graphe planaire et poids positifs',
                'Sous-structure optimale et chevauchement des sous-problèmes',
                'Tableau trié et taille puissance de 2',
                'Fonction strictement monotone et convexe'
              ],
              answer: 1,
              explain: 'Sans **chevauchement** des sous-problèmes, c\'est du Diviser pour Régner ; avec chevauchement, on mémorise chaque sous-problème pour ne le résoudre qu\'une seule fois !'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque approche DP à sa caractéristique :',
              pairs: [
                ['Top-Down', 'Récursion + @lru_cache / dict'],
                ['Bottom-Up', 'Remplissage itératif de table'],
                ['Sac à dos 0/1', 'Complexité O(n · W) pseudo-polyn.'],
                ['LCS (plus longue ss-séquence)', 'Complexité O(|u| · |v|)']
              ],
              explain: 'Le sac à dos 0/1 est **pseudo-polynomial** : $O(n \\cdot W)$ est exponentiel en la taille binaire $\\log_2 W$ de la capacité $W$ !'
            },
            {
              type: 'fill',
              prompt: 'Complète la récurrence du Sac à Dos 0/1 lorsqu\'on peut prendre l\'objet `i` de poids `p` et valeur `v` (`w >= p`) :',
              codeBefore: 'dp[i][w] = max(dp[i - 1][w], ',
              codeAfter: ')',
              choices: ['v + dp[i - 1][w - p]', 'v + dp[i][w - p]', 'p + dp[i - 1][w - v]', 'dp[i - 1][w - 1]'],
              answer: 'v + dp[i - 1][w - p]',
              explain: 'Dans le sac à dos **0/1** (chaque objet au plus une fois), si on prend l\'objet `i`, on passe à `i - 1` avec capacité restante `w - p` !'
            }
          ]
        },
        {
          id: 'u8_n2', type: 'lesson', kind: 'build', icon: 'puzzle',
          title: 'Récurrences Classiques (LCS & Monnaie)', xp: 30,
          questions: [
            {
              type: 'tokens',
              prompt: 'Construis la transition de la Plus Longue Sous-Séquence Commune (`LCS`) lorsque `u[i-1] == v[j-1]` :',
              answer: ['dp[i][j] =', '1 +', 'dp[i - 1][j - 1]'],
              distractors: ['max(dp[i - 1][j], dp[i][j - 1])', 'dp[i][j - 1]', '0'],
              explain: 'Quand les caractères coïncident, on étend la LCS précédente : `1 + dp[i-1][j-1]`. Sinon on prend `max(dp[i-1][j], dp[i][j-1])`.'
            },
            {
              type: 'mcq',
              prompt: 'Pour optimiser l\'espace du Sac à Dos 0/1 en un tableau 1D `dp[0..W]`, dans quel sens faut-il parcourir la capacité `w` ?',
              options: [
                'Croissant : `for w in range(p, W + 1)`',
                'Décroissant : `for w in range(W, p - 1, -1)`',
                'L\'ordre n\'a aucune importance',
                'Uniquement les indices pairs'
              ],
              answer: 1,
              explain: 'En sens **décroissant**, `dp[w - p]` contient encore la valeur de la ligne précédente `i - 1` (chaque objet pris au plus une fois). En sens croissant, on résout le sac à dos *illimité* !'
            },
            {
              type: 'fill',
              prompt: 'Complète le décorateur standard Python pour activer la mémoïsation Top-Down :',
              codeBefore: 'from functools import lru_cache\n',
              codeAfter: '\ndef f(i, j):\n    ...',
              choices: ['@lru_cache', '@memoize', '@static', '@cache_dp'],
              answer: '@lru_cache',
              explain: '`@lru_cache` (ou `@lru_cache(maxsize=None)`) mémorise automatiquement les résultats en fonction du tuple d\'arguments hachables.'
            }
          ]
        },
        {
          id: 'u8_chest', type: 'chest', icon: 'chest',
          title: 'Coffre Dynamique', xp: 35, gems: 30
        },
        {
          id: 'u8_n3', type: 'lesson', kind: 'bugs', icon: 'bug',
          title: 'Pièges DP en Concours', xp: 30,
          questions: [
            {
              type: 'bug_spot',
              prompt: 'Clique sur la ligne qui réutilise plusieurs fois le même objet dans un Sac à Dos **0/1** en 1D :',
              lines: [
                'def sac_a_dos(objets, W):',
                '    dp = [0] * (W + 1)',
                '    for p, v in objets:',
                '        for w in range(p, W + 1):',
                '            dp[w] = max(dp[w], dp[w - p] + v)',
                '    return dp[W]'
              ],
              bugLine: 3,
              explain: 'Ligne 4 : `range(p, W + 1)` parcourt `w` en ordre croissant, donc un objet peut être réutilisé plusieurs fois ! Il faut `range(W, p - 1, -1)`.'
            },
            {
              type: 'mcq',
              prompt: 'Pourquoi `@lru_cache` échoue-t-il avec `TypeError` si on passe une **liste** Python `L` comme argument de la fonction mémoïsée ?',
              options: [
                'Les listes sont trop lentes',
                'Les clés du cache doivent être hachables, et une `list` est mutable (non hachable)',
                '`@lru_cache` n\'accepte que des entiers',
                'Il faut trier la liste avant'
              ],
              answer: 1,
              explain: 'Passez des **indices** `(i, j)` (ou un `tuple`) en paramètres de la fonction mémoïsée, jamais une `list` !'
            },
            {
              type: 'mcq',
              prompt: 'Dans la distance d\'édition de Levenshtein entre deux mots de longueurs $n$ et $m$, quelles sont les 3 opérations élémentaires de coût 1 ?',
              options: [
                'Tri, fusion, échange',
                'Insertion, suppression, substitution d\'un caractère',
                'Copie, collage, inversion',
                'Décalage, rotation, hachage'
              ],
              answer: 1,
              explain: 'Levenshtein calcule le minimum d\'insertions, suppressions et substitutions en $O(n \\cdot m)$.'
            }
          ]
        },
        {
          id: 'u8_n4', type: 'lesson', kind: 'code', icon: 'code',
          title: 'Coder DP : Escalier & Rendu de Monnaie', xp: 40,
          questions: [
            {
              type: 'mcq',
              prompt: 'De combien de façons peut-on gravir un escalier de `n = 5` marches en montant 1 ou 2 marches à la fois ?',
              options: ['5', '8', '10', '13'],
              answer: 1,
              explain: '$u_0 = 1, u_1 = 1, u_2 = 2, u_3 = 3, u_4 = 5, u_5 = 8$ (suite de Fibonacci !).'
            },
            {
              type: 'code_mini',
              prompt: 'Écris `rendu_monnaie_min(pieces, S)` par Programmation Dynamique renvoyant le nombre **minimal** de pièces pour faire la somme `S` (ou `-1` si impossible). Ex : `([1, 3, 4], 6)` $\\to$ `2`.',
              fn: 'rendu_monnaie_min',
              starter: 'def rendu_monnaie_min(pieces, S):\n    pass\n',
              solution: 'def rendu_monnaie_min(pieces, S):\n    INF = S + 1\n    dp = [INF] * (S + 1)\n    dp[0] = 0\n    for s in range(1, S + 1):\n        for p in pieces:\n            if p <= s and dp[s - p] + 1 < dp[s]:\n                dp[s] = dp[s - p] + 1\n    return dp[S] if dp[S] <= S else -1\n',
              tests: [
                { code: 'rendu_monnaie_min([1, 3, 4], 6)', expected: 2 },
                { code: 'rendu_monnaie_min([2, 5], 3)', expected: -1 },
                { code: 'rendu_monnaie_min([1, 5, 10], 0)', expected: 0 },
                { code: 'rendu_monnaie_min([2, 3, 7], 12)', expected: 3 }
              ],
              explain: 'Table `dp[0..S]` initialisée à l\'infini (`S + 1`) avec `dp[0] = 0`, transition $O(|P| \\cdot S)$.'
            }
          ]
        },
        {
          id: 'u8_boss', type: 'lesson', kind: 'boss', icon: 'trophy',
          title: 'Épreuve de l\'Unité 8', xp: 50,
          questions: [
            {
              type: 'fill',
              prompt: 'Complète la récurrence de la **Plus Longue Sous-Séquence Strictement Croissante (LIS)** en $O(n^2)$ :',
              codeBefore: 'for j in range(i):\n    if L[j] < L[i]:\n        dp[i] = ',
              codeAfter: '',
              choices: ['max(dp[i], dp[j] + 1)', 'dp[j] + 1', 'min(dp[i], dp[j])', 'dp[i] + dp[j]'],
              answer: 'max(dp[i], dp[j] + 1)',
              explain: '`dp[i]` vaut le maximum de `dp[j] + 1` sur tous les prédécesseurs `j < i` vérifiant `L[j] < L[i]`.'
            },
            {
              type: 'code_mini',
              prompt: 'Écris `lcs_longueur(u, v)` calculant la longueur de la plus longue sous-séquence commune aux chaînes `u` et `v` en $O(|u|\\cdot|v|)$. Ex : `("ABCBDAB", "BDCABA")` $\\to$ `4`.',
              fn: 'lcs_longueur',
              starter: 'def lcs_longueur(u, v):\n    pass\n',
              solution: 'def lcs_longueur(u, v):\n    n, m = len(u), len(v)\n    dp = [[0] * (m + 1) for _ in range(n + 1)]\n    for i in range(1, n + 1):\n        for j in range(1, m + 1):\n            if u[i - 1] == v[j - 1]:\n                dp[i][j] = 1 + dp[i - 1][j - 1]\n            else:\n                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])\n    return dp[n][m]\n',
              tests: [
                { code: 'lcs_longueur("ABCBDAB", "BDCABA")', expected: 4 },
                { code: 'lcs_longueur("PYTHON", "PYPREPA")', expected: 2 },
                { code: 'lcs_longueur("", "ABC")', expected: 0 }
              ],
              explain: 'Table `(n+1) x (m+1)` sans aliasing ! Un des algorithmes DP les plus fréquents aux concours.'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 9 — PILES, FILES, ARBRES BINAIRES, ABR & TAS
    // =========================================================================
    {
      id: 'u9',
      num: 9,
      section: 3,
      sectionTitle: 'Section 3 · Algorithmique Avancée CPGE (Spé / Étoile)',
      title: 'Piles, Files, Arbres & Tas Binaires',
      subtitle: 'LIFO/FIFO, parcours préfixe/infixe/suffixe, ABR et files de priorité heapq.',
      color: '#1D4ED8',
      colorDark: '#1E40AF',
      chapterId: 'ch9',
      mascotPose: 'magnify',
      nodes: [
        {
          id: 'u9_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Piles, Files & Parcours d\'Arbres', xp: 25,
          questions: [
            {
              type: 'pairs',
              prompt: 'Associe chaque structure/parcours à sa propriété clé :',
              pairs: [
                ['Pile (LIFO)', 'append() & pop() en O(1)'],
                ['File (FIFO)', 'deque.append() & popleft() en O(1)'],
                ['Parcours INFIXE d\'un ABR', 'Visite les clés en ordre CROISSANT'],
                ['Tas binaire min (heapq)', 'Racine = minimum en O(1), pop O(log n)']
              ],
              explain: 'Le parcours infixe (Gauche → Racine → Droite) d\'un ABR produit toujours une liste triée !'
            },
            {
              type: 'mcq',
              prompt: 'Pour un arbre binaire non vide de taille $n$ (nombre de nœuds) et de hauteur $h$ (racine à hauteur 0), quel encadrement est toujours vrai ?',
              options: [
                '$h + 1 \\le n \\le 2^{h+1} - 1$',
                '$2^h \\le n \\le h^2$',
                '$n = 2h + 1$',
                '$h \\ge n$'
              ],
              answer: 0,
              explain: 'Un arbre filiforme (peigne) a $n = h + 1$ nœuds ; un arbre binaire parfait en a $1 + 2 + \\dots + 2^h = 2^{h+1} - 1$.'
            },
            {
              type: 'mcq',
              prompt: 'Dans un tas binaire stocké dans un tableau `T` (racine à l\'indice `0`), quels sont les indices des enfants gauche et droit du nœud d\'indice `i` ?',
              options: [
                '`i + 1` et `i + 2`',
                '`2 * i` et `2 * i + 1`',
                '`2 * i + 1` et `2 * i + 2`',
                '`i // 2` et `i // 2 + 1`'
              ],
              answer: 2,
              explain: 'En indexation 0-based (comme `heapq`), les enfants de `i` sont en `2*i + 1` et `2*i + 2`, et son parent en `(i - 1) // 2`.'
            }
          ]
        },
        {
          id: 'u9_n2', type: 'lesson', kind: 'build', icon: 'puzzle',
          title: 'Utiliser deque & heapq comme un Pro', xp: 25,
          questions: [
            {
              type: 'tokens',
              prompt: 'Comment simuler un **tas MAX** en Python sachant que `heapq` est uniquement un tas MIN ?',
              answer: ['heapq.heappush(tas,', '-x)', ';', 'maxi =', '-heapq.heappop(tas)'],
              distractors: ['heapq.maxpop(tas)', '+x)', 'tas.sort()'],
              explain: 'Astuce incontournable en concours : stocker les **opposés** `-x` dans `heapq`, puis ré-inverser le signe au `heappop` !'
            },
            {
              type: 'fill',
              prompt: 'Complète la récursion calculant la hauteur d\'un arbre représenté par `(val, gauche, droit)` (`None` pour vide, hauteur vide = `-1`) :',
              codeBefore: 'def hauteur(A):\n    if A is None: return -1\n    return 1 + ',
              codeAfter: '',
              choices: ['max(hauteur(A[1]), hauteur(A[2]))', 'hauteur(A[1]) + hauteur(A[2])', 'min(hauteur(A[1]), hauteur(A[2]))', 'len(A)'],
              answer: 'max(hauteur(A[1]), hauteur(A[2]))',
              explain: 'La hauteur d\'un nœud est `1 + max(hauteur(gauche), hauteur(droit))` ; la *taille* utilise `+` au lieu de `max`.'
            }
          ]
        },
        {
          id: 'u9_chest', type: 'chest', icon: 'chest',
          title: 'Coffre des Arbres', xp: 35, gems: 30
        },
        {
          id: 'u9_n3', type: 'lesson', kind: 'bugs', icon: 'bug',
          title: 'Pièges ABR & Parenthésage', xp: 30,
          questions: [
            {
              type: 'bug_spot',
              prompt: 'Clique sur la ligne qui rend cette vérification d\'ABR **FAUSSE** sur l\'arbre `(10, (5, None, (12, None, None)), None)` :',
              lines: [
                'def est_abr_bug(A):',
                '    if A is None: return True',
                '    v, g, d = A',
                '    if g and g[0] > v: return False',
                '    if d and d[0] < v: return False',
                '    return est_abr_bug(g) and est_abr_bug(d)'
              ],
              bugLine: 3,
              explain: 'Piège classique d\'oral X-ENS ! Tester uniquement les enfants directs ne vérifie pas que **tout** le sous-arbre gauche est $\\le v$ (`12` est sous `5`, donc à gauche de `10`!). Il faut propager des bornes `(mini, maxi)` !'
            },
            {
              type: 'mcq',
              prompt: 'Quelle est la complexité de `heapq.heapify(L)` sur une liste de $n$ éléments ?',
              options: ['$O(n)$', '$O(n \\log n)$', '$O(\\log n)$', '$O(n^2)$'],
              answer: 0,
              explain: 'Par tamisage descendant (Floyd), la majorité des nœuds sont proches des feuilles : $\\sum_{h=0}^{\\log n} \\frac{n}{2^{h+1}} \\cdot h = O(n)$ !'
            }
          ]
        },
        {
          id: 'u9_n4', type: 'lesson', kind: 'code', icon: 'code',
          title: 'Pile & Parenthésage Bien Formé', xp: 35,
          questions: [
            {
              type: 'code_mini',
              prompt: 'Écris `bien_parenthesee(s)` vérifiant à l\'aide d\'une **pile** si une chaîne contenant `()[]{}` est bien parenthésée.',
              fn: 'bien_parenthesee',
              starter: 'def bien_parenthesee(s):\n    pass\n',
              solution: 'def bien_parenthesee(s):\n    pile = []\n    corresp = {")": "(", "]": "[", "}": "{"}\n    for c in s:\n        if c in "([{":\n            pile.append(c)\n        elif c in corresp:\n            if not pile or pile.pop() != corresp[c]:\n                return False\n    return len(pile) == 0\n',
              tests: [
                { code: 'bien_parenthesee("([{}])")', expected: true },
                { code: 'bien_parenthesee("([)]")', expected: false },
                { code: 'bien_parenthesee("((()")', expected: false },
                { code: 'bien_parenthesee(")")', expected: false },
                { code: 'bien_parenthesee("")', expected: true }
              ],
              explain: 'Ne jamais oublier les 2 pièges : pile vide avant `pop()` (cas `")"`) et pile non vide à la fin (cas `"(("`) !'
            }
          ]
        },
        {
          id: 'u9_boss', type: 'lesson', kind: 'boss', icon: 'trophy',
          title: 'Épreuve de l\'Unité 9', xp: 50,
          questions: [
            {
              type: 'code_mini',
              prompt: 'Écris `k_plus_petits(L, k)` qui renvoie la liste triée des `k` plus petits éléments de `L` à l\'aide de `heapq`.',
              fn: 'k_plus_petits',
              starter: 'import heapq\ndef k_plus_petits(L, k):\n    pass\n',
              solution: 'import heapq\ndef k_plus_petits(L, k):\n    tas = L[:]\n    heapq.heapify(tas)\n    return [heapq.heappop(tas) for _ in range(min(k, len(tas)))]\n',
              tests: [
                { code: 'k_plus_petits([9, 1, 5, 3, 7, 2], 3)', expected: [1, 2, 3] },
                { code: 'k_plus_petits([4, 2], 5)', expected: [2, 4] },
                { code: 'k_plus_petits([8, 3, 1], 0)', expected: [] }
              ],
              explain: '`heapify` en $O(n)$ + $k$ extractions en $O(k \\log n)$ : optimal dès que $k \\ll n$ !'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 10 — GRAPHES : BFS, DFS, DIJKSTRA, KRUSKAL & DAG (SECTION 4)
    // =========================================================================
    {
      id: 'u10',
      num: 10,
      section: 4,
      sectionTitle: 'Section 4 · Maîtrise Concours (Mines · Centrale · X-ENS)',
      title: 'Graphes, Plus Courts Chemins & ACPM',
      subtitle: 'BFS/DFS, Dijkstra avec tas, Bellman-Ford, Kruskal Union-Find & tri topologique.',
      color: '#0891B2',
      colorDark: '#0E7490',
      chapterId: 'ch10',
      mascotPose: 'wave',
      nodes: [
        {
          id: 'u10_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'BFS, DFS & Choix d\'Algorithme', xp: 30,
          questions: [
            {
              type: 'pairs',
              prompt: 'Associe chaque problème de graphe à l\'algorithme optimal :',
              pairs: [
                ['Plus court chemin non pondéré', 'BFS avec deque — O(n + m)'],
                ['Plus court chemin poids >= 0', 'Dijkstra avec heapq — O((n+m) log n)'],
                ['Poids négatifs possibles', 'Bellman-Ford — O(n · m)'],
                ['Arbre couvrant poids min', 'Kruskal / Prim — O(m log n)']
              ],
              explain: 'C\'est LE tableau de décision à avoir gravé dans la tête le jour du concours !'
            },
            {
              type: 'mcq',
              prompt: 'Un graphe orienté admet un **tri topologique** si et seulement si :',
              options: [
                'Il est connexe',
                'Il est acyclique (DAG)',
                'Ses arêtes sont de poids positifs',
                'Il est complet'
              ],
              answer: 1,
              explain: 'Un cycle $u_1 \\to u_2 \\to \\dots \\to u_1$ rend impossible tout ordre linéaire respectant les arcs. L\'algorithme de Kahn ou un DFS en 3 couleurs détecte les cycles en $O(n + m)$.'
            },
            {
              type: 'mcq',
              prompt: 'Pourquoi la représentation par **listes d\'adjacence** est-elle préférée à la **matrice d\'adjacence** sur les graphes creux ($m = O(n)$) ?',
              options: [
                'Elle occupe $O(n + m)$ en mémoire au lieu de $O(n^2)$ et rend BFS/DFS en $O(n + m)$',
                'Elle permet de tester une arête $(u,v)$ en $O(1)$',
                'Les matrices ne gèrent pas les graphes orientés',
                'Python ne supporte pas les matrices'
              ],
              answer: 0,
              explain: 'Pour $n = 10^5$ sommets et $m = 2\\cdot 10^5$ arêtes, une matrice $n \\times n$ demanderait $10^{10}$ cases (impossible en RAM) !'
            }
          ]
        },
        {
          id: 'u10_n2', type: 'lesson', kind: 'build', icon: 'puzzle',
          title: 'Relâchement de Dijkstra & BFS', xp: 30,
          questions: [
            {
              type: 'tokens',
              prompt: 'Assemble la garde « lazy deletion » juste après `d, u = heapq.heappop(tas)` dans Dijkstra :',
              answer: ['if d >', 'dist[u]:', 'continue'],
              distractors: ['if d <', 'break', 'return dist'],
              explain: 'Comme `heapq` ne propose pas `decrease_key`, on empile les meilleures distances et on ignore les entrées obsolètes avec `if d > dist[u]: continue` !'
            },
            {
              type: 'fill',
              prompt: 'Complète l\'étape de relâchement d\'une arête `(u, v)` de poids `w` dans Dijkstra :',
              codeBefore: 'if d + w < dist.get(v, float("inf")):\n    dist[v] = d + w\n    ',
              codeAfter: '',
              choices: ['heapq.heappush(tas, (d + w, v))', 'heapq.heappush(tas, (v, d + w))', 'tas.append((d + w, v))', 'dist[u] = d + w'],
              answer: 'heapq.heappush(tas, (d + w, v))',
              explain: 'Dans le tuple `(priorite, sommet)`, la distance `d + w` doit impérativement être en **première** position pour que `heapq` trie sur la distance !'
            }
          ]
        },
        {
          id: 'u10_chest', type: 'chest', icon: 'chest',
          title: 'Coffre des Graphes', xp: 35, gems: 35
        },
        {
          id: 'u10_n3', type: 'lesson', kind: 'bugs', icon: 'bug',
          title: 'Pièges BFS & Dijkstra', xp: 35,
          questions: [
            {
              type: 'bug_spot',
              prompt: 'Clique sur la ligne qui dégrade ce BFS de $O(n+m)$ en $O(n^2)$ :',
              lines: [
                'def bfs(G, dep):',
                '    vus, file = {dep}, [dep]',
                '    while file:',
                '        u = file.pop(0)',
                '        for v in G[u]:',
                '            if v not in vus:',
                '                vus.add(v); file.append(v)',
                '    return vus'
              ],
              bugLine: 3,
              explain: 'Ligne 4 : `list.pop(0)` coûte $O(n)$ ! Utiliser `collections.deque` et `file.popleft()` en $O(1)$.'
            },
            {
              type: 'mcq',
              prompt: 'Combien de fois au maximum peut-on exécuter la boucle principale de Bellman-Ford pour détecter un **circuit absorbant** (cycle de poids total strictement négatif) sur un graphe à $n$ sommets ?',
              options: [
                'Une seule passe suffit',
                '$n - 1$ passes de relâchement, puis une $n$-ième passe : si une distance diminue encore, il y a un circuit absorbant',
                '$\\log n$ passes',
                'Bellman-Ford ne détecte pas les cycles négatifs'
              ],
              answer: 1,
              explain: 'Un plus court chemin élémentaire a au plus $n - 1$ arêtes ; si la $n$-ième passe améliore encore une distance, c\'est la preuve d\'un cycle négatif !'
            }
          ]
        },
        {
          id: 'u10_n4', type: 'lesson', kind: 'code', icon: 'code',
          title: 'Distances BFS & Composantes Connexes', xp: 40,
          questions: [
            {
              type: 'code_mini',
              prompt: 'Écris `distance_bfs(G, dep, arr)` qui renvoie la longueur (en nombre d\'arêtes) du plus court chemin de `dep` à `arr` dans le graphe `G` (dict de listes d\'adjacence), ou `-1` si inatteignable.',
              fn: 'distance_bfs',
              starter: 'from collections import deque\ndef distance_bfs(G, dep, arr):\n    pass\n',
              solution: 'from collections import deque\ndef distance_bfs(G, dep, arr):\n    if dep == arr:\n        return 0\n    dist = {dep: 0}\n    q = deque([dep])\n    while q:\n        u = q.popleft()\n        for v in G.get(u, []):\n            if v not in dist:\n                dist[v] = dist[u] + 1\n                if v == arr:\n                    return dist[v]\n                q.append(v)\n    return -1\n',
              tests: [
                { code: 'distance_bfs({0:[1,2], 1:[3], 2:[3], 3:[4], 4:[]}, 0, 4)', expected: 3 },
                { code: 'distance_bfs({0:[1], 1:[0], 2:[]}, 0, 2)', expected: -1 },
                { code: 'distance_bfs({0:[1], 1:[]}, 0, 0)', expected: 0 }
              ],
              explain: 'Le BFS visite les sommets par distance croissante : la première fois qu\'on découvre `arr`, sa distance est garantie minimale !'
            }
          ]
        },
        {
          id: 'u10_boss', type: 'lesson', kind: 'boss', icon: 'trophy',
          title: 'Épreuve de l\'Unité 10', xp: 55,
          questions: [
            {
              type: 'code_mini',
              prompt: 'Écris `nb_composantes(G)` qui renvoie le nombre de composantes connexes d\'un graphe non orienté `G` (dict `sommet -> liste de voisins`).',
              fn: 'nb_composantes',
              starter: 'def nb_composantes(G):\n    pass\n',
              solution: 'def nb_composantes(G):\n    vus = set()\n    comp = 0\n    for s in G:\n        if s not in vus:\n            comp += 1\n            pile = [s]\n            vus.add(s)\n            while pile:\n                u = pile.pop()\n                for v in G[u]:\n                    if v not in vus:\n                        vus.add(v)\n                        pile.append(v)\n    return comp\n',
              tests: [
                { code: 'nb_composantes({0:[1], 1:[0], 2:[3], 3:[2], 4:[]})', expected: 3 },
                { code: 'nb_composantes({0:[1,2], 1:[0,2], 2:[0,1]})', expected: 1 },
                { code: 'nb_composantes({})', expected: 0 }
              ],
              explain: 'Un DFS itératif par composante garantit $O(n + m)$ sans jamais risquer `RecursionError` sur un graphe de $10^4$ sommets !'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 11 — CALCUL NUMÉRIQUE, FLOTTANTS IEEE-754, GAUSS & EDO
    // =========================================================================
    {
      id: 'u11',
      num: 11,
      section: 4,
      sectionTitle: 'Section 4 · Maîtrise Concours (Mines · Centrale · X-ENS)',
      title: 'Calcul Numérique, IEEE-754 & EDO',
      subtitle: 'Représentation flottante, Newton, intégration, Pivot de Gauss et Euler/RK4.',
      color: '#3B82F6',
      colorDark: '#2563EB',
      chapterId: 'ch11',
      mascotPose: 'code',
      nodes: [
        {
          id: 'u11_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'Flottants IEEE-754 & Erreurs d\'Arrondi', xp: 30,
          questions: [
            {
              type: 'mcq',
              prompt: 'En Python (flottants IEEE-754 double précision 64 bits), que vaut `0.1 + 0.2 == 0.3` ?',
              options: ['True', 'False', 'None', 'PrecisionError'],
              answer: 1,
              explain: '$0.1 = \\frac{1}{10}$ a un développement binaire périodique infini : l\'arrondi fait que `0.1 + 0.2 == 0.30000000000000004 != 0.3`. Toujours comparer avec `abs(a - b) < eps` !'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque méthode numérique à son ordre de convergence global en fonction du pas $h$ :',
              pairs: [
                ['Rectangles / Euler explicite', 'Ordre 1 : O(h)'],
                ['Trapèzes / Point milieu', 'Ordre 2 : O(h²)'],
                ['Simpson / RK4', 'Ordre 4 : O(h⁴)'],
                ['Pivot de Gauss (n×n)', 'Coût O(n³) opérations']
              ],
              explain: 'Diviser le pas $h$ par 10 divise l\'erreur d\'Euler par 10, celle des trapèzes par 100, et celle de RK4 / Simpson par **10 000** !'
            },
            {
              type: 'mcq',
              prompt: 'Pourquoi utilise-t-on le **pivot partiel** (choisir le plus grand $|A_{k,i}|$ en valeur absolue dans la colonne) lors du Pivot de Gauss ?',
              options: [
                'Pour réduire la complexité à $O(n^2)$',
                'Pour éviter la division par zéro et limiter l\'amplification des erreurs d\'arrondi flottants',
                'Car les matrices CPGE sont toujours symétriques',
                'Pour trier les solutions'
              ],
              answer: 1,
              explain: 'Diviser par un pivot minuscule ($10^{-15}$) détruit toute la précision numérique (catastrophic cancellation) ; le pivot partiel stabilise l\'algorithme.'
            }
          ]
        },
        {
          id: 'u11_n2', type: 'lesson', kind: 'build', icon: 'puzzle',
          title: 'Newton-Raphson & Schéma d\'Euler', xp: 30,
          questions: [
            {
              type: 'tokens',
              prompt: 'Assemble la formule d\'itération de Newton-Raphson pour résoudre $f(x) = 0$ :',
              answer: ['x =', 'x -', 'f(x)', '/', 'df(x)'],
              distractors: ['x +', 'df(x) / f(x)', 'f(x) * df(x)'],
              explain: 'On intercepte la tangente en $x_n$ avec l\'axe des abscisses : $x_{n+1} = x_n - \\frac{f(x_n)}{f\'(x_n)}$ (convergence quadratique !).'
            },
            {
              type: 'fill',
              prompt: 'Complète un pas de la méthode d\'Euler explicite pour l\'EDO $y\'(t) = F(t, y(t))$ avec pas $h$ :',
              codeBefore: 'for _ in range(n):\n    y = ',
              codeAfter: '\n    t += h',
              choices: ['y + h * F(t, y)', 'y + F(t, y) / h', 'h * F(t, y)', 'y - h * F(t, y)'],
              answer: 'y + h * F(t, y)',
              explain: 'Approximation de Taylor à l\'ordre 1 : $y(t + h) \\approx y(t) + h \\cdot y\'(t) = y(t) + h \\cdot F(t, y(t))$.'
            }
          ]
        },
        {
          id: 'u11_chest', type: 'chest', icon: 'chest',
          title: 'Coffre Numérique', xp: 35, gems: 35
        },
        {
          id: 'u11_n3', type: 'lesson', kind: 'bugs', icon: 'bug',
          title: 'Pièges Flottants & EDO', xp: 35,
          questions: [
            {
              type: 'bug_spot',
              prompt: 'Clique sur la ligne qui met à jour `t` AVANT de calculer `F(t, y)` dans Euler explicite (faussant le schéma) :',
              lines: [
                'def euler_bug(F, t0, y0, t1, n):',
                '    h = (t1 - t0) / n',
                '    t, y = t0, y0',
                '    for _ in range(n):',
                '        t += h',
                '        y += h * F(t, y)',
                '    return y'
              ],
              bugLine: 4,
              explain: 'Ligne 5 : il faut calculer `F(t, y)` avec le `t` courant **avant** d\'avancer `t += h` !'
            },
            {
              type: 'mcq',
              prompt: 'Que vaut `1.0 + 1e-16 == 1.0` en flottants IEEE-754 64 bits ?',
              options: ['False', 'True', 'OverflowError', '1e-16'],
              answer: 1,
              explain: 'L\'epsilon machine en double précision 64 bits (52 bits de mantisse) vaut $\\varepsilon = 2^{-52} \\approx 2.22 \\times 10^{-16}$ : `1e-16` est absorbé par l\'arrondi !'
            }
          ]
        },
        {
          id: 'u11_n4', type: 'lesson', kind: 'code', icon: 'code',
          title: 'Méthode des Trapèzes & Horner', xp: 40,
          questions: [
            {
              type: 'code_mini',
              prompt: 'Écris `horner(P, x)` évaluant le polynôme $P(x) = \\sum_{k=0}^d P[k] x^k$ (où `P[k]` est le coeff de $x^k$) en **$O(d)$** additions et multiplications.',
              fn: 'horner',
              starter: 'def horner(P, x):\n    # P[0] + P[1]*x + ... + P[d]*x^d\n    pass\n',
              solution: 'def horner(P, x):\n    res = 0\n    for c in reversed(P):\n        res = res * x + c\n    return res\n',
              tests: [
                { code: 'horner([1, 2, 3], 2)', expected: 17 },
                { code: 'horner([5], 10)', expected: 5 },
                { code: 'horner([], 3)', expected: 0 },
                { code: 'horner([1, -1, 1], -2)', expected: 7 }
              ],
              explain: 'Schéma de Horner : $(((a_d x + a_{d-1})x + \\dots)x + a_0)$ — seulement $d$ multiplications au lieu de $O(d^2)$ !'
            }
          ]
        },
        {
          id: 'u11_boss', type: 'lesson', kind: 'boss', icon: 'trophy',
          title: 'Épreuve de l\'Unité 11', xp: 55,
          questions: [
            {
              type: 'code_mini',
              prompt: 'Écris `trapezes(f, a, b, n)` approchant $\\int_a^b f(t)\\,dt$ par la méthode des trapèzes à `n` subdivisions, arrondi à 4 décimales (`round(..., 4)`).',
              fn: 'trapezes',
              starter: 'def trapezes(f, a, b, n):\n    pass\n',
              solution: 'def trapezes(f, a, b, n):\n    h = (b - a) / n\n    s = 0.5 * (f(a) + f(b))\n    for k in range(1, n):\n        s += f(a + k * h)\n    return round(h * s, 4)\n',
              tests: [
                { code: 'trapezes(lambda x: x, 0, 2, 10)', expected: 2 },
                { code: 'trapezes(lambda x: x * x, 0, 1, 100)', expected: 0.3334 },
                { code: 'trapezes(lambda x: 3, 1, 5, 4)', expected: 12 }
              ],
              explain: 'La méthode des trapèzes est exacte sur les fonctions affines et d\'ordre $O(h^2)$ sur les fonctions $C^2$.'
            }
          ]
        }
      ]
    },

    // =========================================================================
    // UNITÉ 12 — SQL, PREUVES D'ALGORITHMES & STRATÉGIE MAJOR X-ENS
    // =========================================================================
    {
      id: 'u12',
      num: 12,
      section: 4,
      sectionTitle: 'Section 4 · Maîtrise Concours (Mines · Centrale · X-ENS)',
      title: 'SQL, Preuves & Stratégie Major X-ENS',
      subtitle: 'Requêtes SQL CPGE, terminaison/invariants rigoureux et synthèse concours.',
      color: '#1CB0F6',
      colorDark: '#1899D6',
      chapterId: 'ch12',
      mascotPose: 'trophy',
      nodes: [
        {
          id: 'u12_n1', type: 'lesson', kind: 'concept', icon: 'star',
          title: 'SQL CPGE : WHERE vs HAVING & Jointures', xp: 30,
          questions: [
            {
              type: 'mcq',
              prompt: 'En SQL, quelle clause permet de filtrer les groupes **APRÈS** un `GROUP BY` à l\'aide d\'un agrégat comme `COUNT(*) >= 5` ?',
              options: ['WHERE', 'HAVING', 'ORDER BY', 'DISTINCT'],
              answer: 1,
              explain: '`WHERE` s\'exécute **avant** le `GROUP BY` (sur les lignes brutes, agrégats interdits) ; `HAVING` filtre **après** le regroupement !'
            },
            {
              type: 'mcq',
              prompt: 'Comment tester en SQL qu\'un attribut `note` est manquant (`NULL`) ?',
              options: ['note = NULL', 'note == NULL', 'note IS NULL', 'note != 0'],
              answer: 2,
              explain: 'En logique ternaire SQL, `NULL = NULL` vaut `UNKNOWN` (jamais `TRUE`). Il faut obligatoirement écrire `IS NULL` ou `IS NOT NULL` !'
            },
            {
              type: 'pairs',
              prompt: 'Associe chaque clause SQL à son rôle exact :',
              pairs: [
                ['SELECT DISTINCT', 'Élimine les doublons du résultat'],
                ['JOIN ... ON', 'Relie 2 tables via clé primaire / étrangère'],
                ['GROUP BY', 'Regroupe les lignes par attribut commun'],
                ['COUNT(col)', 'Compte les valeurs NON NULL de col']
              ],
              explain: 'Ces 4 réflexes couvrent la majorité des points SQL de l\'épreuve commune ITC.'
            }
          ]
        },
        {
          id: 'u12_n2', type: 'lesson', kind: 'build', icon: 'puzzle',
          title: 'Construire une Requête SQL Concours', xp: 30,
          questions: [
            {
              type: 'tokens',
              prompt: 'Assemble la requête SQL renvoyant les filières ayant une moyenne de note $\\ge 14$ :',
              answer: ['SELECT filiere', 'FROM Notes', 'GROUP BY filiere', 'HAVING AVG(note) >= 14'],
              distractors: ['WHERE AVG(note) >= 14', 'ORDER BY AVG(note)', 'DISTINCT filiere'],
              explain: 'Ordre syntaxique obligatoire : `SELECT` → `FROM` → `WHERE` → `GROUP BY` → `HAVING` → `ORDER BY` !'
            },
            {
              type: 'fill',
              prompt: 'Complète l\'auto-jointure listant chaque paire distincte d\'élèves d\'une même classe **sans doublon symétrique `(A,B)/(B,A)`** :',
              codeBefore: 'SELECT e1.nom, e2.nom FROM Eleves e1 JOIN Eleves e2\nON e1.classe = e2.classe AND ',
              codeAfter: '',
              choices: ['e1.id < e2.id', 'e1.id != e2.id', 'e1.id = e2.id', 'e1.nom IS NOT NULL'],
              answer: 'e1.id < e2.id',
              explain: 'Utiliser `<` (strict) au lieu de `!=` élimine à la fois les couples `(A, A)` ET les doublons symétriques `(B, A)` !'
            }
          ]
        },
        {
          id: 'u12_chest', type: 'chest', icon: 'chest',
          title: 'Coffre du Major', xp: 40, gems: 50
        },
        {
          id: 'u12_n3', type: 'lesson', kind: 'bugs', icon: 'bug',
          title: 'Preuves, Invariants & Pièges d\'Oral', xp: 35,
          questions: [
            {
              type: 'mcq',
              prompt: 'Pour prouver rigoureusement la **terminaison** d\'une boucle `while`, que faut-il exhiber ?',
              options: [
                'Une fonction croissante bornée',
                'Un variant entier naturel ($\\in \\mathbb{N}$) qui décroît strictement à chaque itération',
                'Une complexité en $O(n)$',
                'Un test sur 10 exemples'
              ],
              answer: 1,
              explain: 'Toute suite strictement décroissante d\'entiers naturels est finie — c\'est la rédaction canonique attendue par tous les jurys CPGE.'
            },
            {
              type: 'bug_spot',
              prompt: 'Clique sur la ligne boguée dans cette implémentation du crible d\'Ératosthène (qui marque `0` et `1` comme premiers) :',
              lines: [
                'def crible_bug(n):',
                '    p = [True] * (n + 1)',
                '    for i in range(2, int(n**0.5) + 1):',
                '        if p[i]:',
                '            for m in range(i * i, n + 1, i):',
                '                p[m] = False',
                '    return [k for k in range(n + 1) if p[k]]'
              ],
              bugLine: 1,
              explain: 'Ligne 2 : `p[0]` et `p[1]` sont restés à `True` ! Il faut initialiser `p[0] = p[1] = False` (ou filtrer à partir de `range(2, n + 1)`).'
            }
          ]
        },
        {
          id: 'u12_n4', type: 'lesson', kind: 'code', icon: 'code',
          title: 'Défi Synthèse : Boyer-Moore & Fusion', xp: 45,
          questions: [
            {
              type: 'code_mini',
              prompt: 'Classique X-ENS : écris `element_majoritaire(L)` qui trouve en **$O(n)$ temps et $O(1)$ espace** l\'élément apparaissant strictement plus de `len(L) // 2` fois dans la liste non vide `L` (garanti d\'exister).',
              fn: 'element_majoritaire',
              starter: 'def element_majoritaire(L):\n    # Algorithme de vote de Boyer-Moore !\n    pass\n',
              solution: 'def element_majoritaire(L):\n    cand, cnt = None, 0\n    for x in L:\n        if cnt == 0:\n            cand = x\n        cnt += 1 if x == cand else -1\n    return cand\n',
              tests: [
                { code: 'element_majoritaire([2, 2, 1, 1, 1, 2, 2])', expected: 2 },
                { code: 'element_majoritaire([3, 3, 4])', expected: 3 },
                { code: 'element_majoritaire([9])', expected: 9 }
              ],
              explain: 'L\'algorithme de Boyer-Moore élimine par paires des éléments distincts : l\'élément strictement majoritaire survit toujours !'
            }
          ]
        },
        {
          id: 'u12_boss', type: 'lesson', kind: 'boss', icon: 'trophy',
          title: '👑 GRAND BOSS MAJOR X-ENS', xp: 80,
          questions: [
            {
              type: 'pairs',
              prompt: 'Sprint Final Major — Associe chaque problème à sa complexité optimale :',
              pairs: [
                ['Boyer-Moore (majoritaire)', 'O(n) temps, O(1) espace'],
                ['Dijkstra avec heapq', 'O((n + m) log n)'],
                ['Crible d\'Ératosthène', 'O(n log log n)'],
                ['Exponentiation matricielle Fib(n)', 'O(log n)']
              ],
              explain: 'Maîtriser ces 4 résultats de référence place immédiatement votre copie dans le top 5% national !'
            },
            {
              type: 'code_mini',
              prompt: 'Épreuve Finale X-ENS : écris `fusion_intervalles(L)` qui fusionne tous les intervalles `[a, b]` qui se chevauchent (ou se touchent) et renvoie la liste triée des intervalles fusionnés. Ex : `[[1,3],[2,6],[8,10]]` $\\to$ `[[1,6],[8,10]]`.',
              fn: 'fusion_intervalles',
              starter: 'def fusion_intervalles(L):\n    pass\n',
              solution: 'def fusion_intervalles(L):\n    if not L:\n        return []\n    trie = sorted(L)\n    res = [[trie[0][0], trie[0][1]]]\n    for a, b in trie[1:]:\n        if a <= res[-1][1]:\n            if b > res[-1][1]:\n                res[-1][1] = b\n        else:\n            res.append([a, b])\n    return res\n',
              tests: [
                { code: 'fusion_intervalles([[1, 3], [2, 6], [8, 10], [15, 18]])', expected: [[1, 6], [8, 10], [15, 18]] },
                { code: 'fusion_intervalles([[1, 4], [4, 5]])', expected: [[1, 5]] },
                { code: 'fusion_intervalles([[5, 7], [1, 3], [2, 6]])', expected: [[1, 7]] },
                { code: 'fusion_intervalles([])', expected: [] }
              ],
              explain: 'Tri initial en $O(n \\log n)$ sur la borne gauche, puis fusion linéaire $O(n)$ sans muter l\'entrée `L` — propreté niveau Major !'
            }
          ]
        }
      ]
    }
  ];
});

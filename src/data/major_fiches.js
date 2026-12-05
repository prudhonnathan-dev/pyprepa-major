// PyPrépa Major — Fiches de Référence Major CPGE, Complexités, Preuves, SQL & Pièges Concours

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.MAJOR_FICHES = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  return {
    // 1. Tableaux de complexités & structures Python CPGE
    complexities: [
      {
        category: 'Structures Python',
        color: '#1CB0F6',
        rows: [
          { op: 'L[i] (accès / modif par indice)', avg: '$O(1)$', worst: '$O(1)$', note: 'Tableau dynamique contigu en mémoire' },
          { op: 'L.append(x) / L.pop()', avg: '$O(1)$ amorti', worst: '$O(n)$', note: 'Réallocation géométrique occasionnelle' },
          { op: 'L.pop(0) / L.insert(0, x)', avg: '$O(n)$', worst: '$O(n)$', note: '⚠️ PIÈGE : décale tous les éléments → utiliser deque !' },
          { op: 'x in L (recherche dans liste)', avg: '$O(n)$', worst: '$O(n)$', note: 'Parcours séquentiel (linéaire)' },
          { op: 'L[a:b] (tranche / copie L[:])', avg: '$O(b - a)$', worst: '$O(n)$', note: 'Alloue une nouvelle liste de taille $b-a$' },
          { op: 'x in D / D[k] / x in S (dict/set)', avg: '$O(1)$', worst: '$O(n)$', note: 'Table de hachage (clé immuable requise)' },
          { op: 'deque.appendleft / popleft', avg: '$O(1)$', worst: '$O(1)$', note: 'File FIFO idéale pour BFS !' },
          { op: 'heapq.heappush / heappop', avg: '$O(\\log n)$', worst: '$O(\\log n)$', note: 'Tas binaire min — utilisé par Dijkstra & Prim' },
          { op: 'heapq.heapify(L)', avg: '$O(n)$', worst: '$O(n)$', note: 'Linéaire (et non $O(n \\log n)$), classique oral X !' },
          { op: 's += c en boucle (str)', avg: '$O(n^2)$ total', worst: '$O(n^2)$', note: 'str immuable → utiliser "".join(liste) en $O(n)$' }
        ]
      },
      {
        category: 'Algorithmes de Tri & Recherche',
        color: '#2563EB',
        rows: [
          { op: 'Recherche dichotomique', avg: '$O(\\log n)$', worst: '$O(\\log n)$', note: 'Exige un tableau trié, espace $O(1)$' },
          { op: 'Tri par insertion', avg: '$O(n^2)$', worst: '$O(n^2)$', note: 'Stable, en place, $O(n)$ si déjà presque trié !' },
          { op: 'Tri par sélection', avg: '$O(n^2)$', worst: '$O(n^2)$', note: 'En place, NON stable, toujours $\\frac{n(n-1)}{2}$ comp.' },
          { op: 'Tri fusion (Merge Sort)', avg: '$O(n \\log n)$', worst: '$O(n \\log n)$', note: 'Stable, mais espace auxiliaire $O(n)$' },
          { op: 'Tri rapide (Quicksort)', avg: '$O(n \\log n)$', worst: '$O(n^2)$', note: 'En place ($O(\\log n)$ pile), pire cas si pivot extrême' },
          { op: 'Tri par tas (Heapsort)', avg: '$O(n \\log n)$', worst: '$O(n \\log n)$', note: 'En place $O(1)$ mais non stable' },
          { op: 'Tri comptage / Radix', avg: '$O(n + k)$', worst: '$O(n + k)$', note: 'Hors modèle de comparaison (entiers bornés par $k$)' },
          { op: 'sorted(L) / L.sort() (Timsort)', avg: '$O(n \\log n)$', worst: '$O(n \\log n)$', note: 'Hybride fusion + insertion, stable, $O(n)$ si trié' }
        ]
      },
      {
        category: 'Graphes & Arbres ($n = |S|$, $m = |A|$)',
        color: '#0D9488',
        rows: [
          { op: 'Parcours BFS / DFS (listes d\'adj.)', avg: '$O(n + m)$', worst: '$O(n + m)$', note: 'Chaque sommet & arête visité au plus une fois' },
          { op: 'Parcours BFS / DFS (matrice d\'adj.)', avg: '$O(n^2)$', worst: '$O(n^2)$', note: 'Coûteux sur les graphes creux ($m \\ll n^2$)' },
          { op: 'Dijkstra avec tas binaire (heapq)', avg: '$O((n + m) \\log n)$', worst: '$O((n + m) \\log n)$', note: 'Exige des poids **positifs ou nuls** ($w \\ge 0$)' },
          { op: 'Bellman-Ford', avg: '$O(n \\cdot m)$', worst: '$O(n \\cdot m)$', note: 'Gère poids négatifs & détecte circuits absorbants' },
          { op: 'Floyd-Warshall (toutes paires)', avg: '$O(n^3)$', worst: '$O(n^3)$', note: 'Espace $O(n^2)$, matrice de distances' },
          { op: 'Kruskal (ACPM + Union-Find)', avg: '$O(m \\log m)$', worst: '$O(m \\log m)$', note: 'Dominé par le tri des arêtes, $\\alpha(n) \\approx O(1)$' },
          { op: 'Tri topologique (Kahn / DFS)', avg: '$O(n + m)$', worst: '$O(n + m)$', note: 'Existe ssi le graphe orienté est acyclique (DAG)' },
          { op: 'Recherche / Insertion dans ABR', avg: '$O(\\log n)$', worst: '$O(n)$', note: 'Dégénère en peigne $O(n)$ si non équilibré (AVL/RN)' }
        ]
      },
      {
        category: 'Calcul Numérique & Arithmétique',
        color: '#FF9600',
        rows: [
          { op: 'Exponentiation rapide $a^n$', avg: '$O(\\log n)$', worst: '$O(\\log n)$', note: 'Multiplications (attention taille des grands entiers !)' },
          { op: 'Algorithme d\'Euclide $\\text{pgcd}(a,b)$', avg: '$O(\\log(\\min(a,b)))$', worst: '$O(\\log b)$', note: 'Pire cas atteint sur 2 termes consécutifs de Fibonacci' },
          { op: 'Crible d\'Ératosthène jusqu\'à $n$', avg: '$O(n \\log \\log n)$', worst: '$O(n \\log \\log n)$', note: 'Espace $O(n)$, démarrer les multiples à $p^2$' },
          { op: 'Pivot de Gauss ($n \\times n$)', avg: '$O(n^3)$', worst: '$O(n^3)$', note: '$\\sim \\frac{2}{3} n^3$ opérations flottantes, pivot partiel recommandé' },
          { op: 'Méthode de Newton-Raphson', avg: 'Quadratique', worst: 'Diverge possible', note: 'Le nombre de décimales exactes double à chaque pas' },
          { op: 'Méthode d\'Euler / RK4 ($N$ pas)', avg: '$O(N)$', worst: '$O(N)$', note: 'Erreur globale : Euler $O(h)$, RK4 $O(h^4)$' }
        ]
      }
    ],

    // 2. Méthodes de Preuve : Terminaison, Correction & Complexité (Le sésame du 18+/20!)
    proofs: [
      {
        title: '1. Prouver la TERMINAISON (Variant de boucle)',
        badge: 'Indispensable Écrit & Oral',
        color: '#1CB0F6',
        steps: [
          'Exhiber une quantité entière $v \\in \\mathbb{N}$ appelée **variant de boucle** (ex : `d - g` dans une dichotomie, `n - i` dans un `while`, ou `b` dans Euclide).',
          'Montrer que $v$ est **entier et toujours positif ou nul** ($v \\in \\mathbb{N}$) tant que la condition de boucle est vraie.',
          'Montrer que $v$ **décroît strictement** ($v_{k+1} < v_k$, soit au moins $-1$) à chaque itération.',
          'Conclusion rigoureuse : *« Toute suite strictement décroissante d\'entiers naturels est finie, donc la boucle termine. »*'
        ],
        example: `# Exemple type : Dichotomie sur T trié
# Variant : v = d - g + 1 (entier >= 0)
# Si T[m] < x : g devient m + 1, donc v' = d - m <= (d - g)//2 < v
# Si T[m] > x : d devient m - 1, donc v' = m - g <= (d - g)//2 < v
# => v décroît strictement dans N : terminaison garantie en <= floor(log2(n)) + 1 pas !`
      },
      {
        title: '2. Prouver la CORRECTION (Invariant de boucle)',
        badge: 'Barème X-ENS / Mines',
        color: '#059669',
        steps: [
          'Énoncer précisément une propriété $I(k)$ dépendant des variables de la boucle après $k$ itérations.',
          '**Initialisation** : vérifier que $I(0)$ est vraie juste avant d\'entrer dans la boucle.',
          '**Hérédité (Conservation)** : supposer $I(k)$ vraie + condition de boucle vraie, et démontrer que $I(k+1)$ reste vraie en fin d\'itération.',
          '**Conclusion (Sortie)** : combiner $I(k_{\\text{final}})$ avec la **négation** de la condition de boucle pour déduire exactement la post-condition attendue !'
        ],
        example: `# Exemple type : Exponentiation rapide (a**n)
# Variables : res = 1, base = a, exp = n
# Invariant I : res * (base ** exp) == a ** n  ET  exp >= 0
# Init : 1 * (a ** n) == a ** n (Vrai)
# Conservation :
#   - Si exp impair : (res * base) * (base**2)**((exp-1)//2) = res * base**exp
#   - Si exp pair   : res * (base**2)**(exp//2) = res * base**exp
# Sortie : exp == 0 => res * (base**0) == a**n => res == a**n. CQFD !`
      },
      {
        title: '3. Prouver la COMPLEXITÉ (Récurrences & Théorème Maître)',
        badge: 'Réflexe Rapidité',
        color: '#FF9600',
        steps: [
          'Compter les opérations élémentaires en fonction de la **taille de l\'entrée** $n$ (attention : pour un entier $N$, la taille binaire est $\\log_2 N$ !).',
          'Pour les algorithmes récursifs $T(n) = a \\cdot T(n/b) + O(n^d)$, appliquer le **Théorème Maître** (en le redémontrant rapidement par arbre d\'appels si exigé) :',
          '• Si $a < b^d$ : $T(n) = O(n^d)$ (ex : recherche rapide $T(n) = T(n/2) + O(n) \\implies O(n)$).',
          '• Si $a = b^d$ : $T(n) = O(n^d \\log n)$ (ex : Tri Fusion $T(n) = 2T(n/2) + O(n) \\implies O(n \\log n)$).',
          '• Si $a > b^d$ : $T(n) = O(n^{\\log_b a})$ (ex : Karatsuba $3T(n/2) + O(n) \\implies O(n^{\\log_2 3}) \\approx O(n^{1.585})$).'
        ],
        example: `# Sommes classiques à dégainer instantanément :
# • sum(k=1..n) k       = n(n+1)/2      = O(n^2)   -> doubles boucles triangulaires
# • sum(k=0..log n) 2^k = 2n - 1        = O(n)     -> construction de tas (heapify)
# • sum(k=1..n) 1/k     ~ ln(n)         = O(log n) -> crible / quicksort moyen
# • log(n!)             ~ n log n       = O(n log n) -> borne inférieure des tris par comparaison`
      },
      {
        title: '4. Prouver un Algorithme GLOUTON (Argument d\'échange)',
        badge: 'Classique Mines & Centrale',
        color: '#FF4B4B',
        steps: [
          'Un algorithme glouton n\'est **PAS toujours optimal** (contre-exemple célèbre : rendu de monnaie avec système `{1, 3, 4}` pour rendre `6` → glouton donne `4+1+1` alors que `3+3` est optimal !).',
          'Pour prouver l\'optimalité (ex : ordonnancement d\'intervalles triés par date de fin croissante, Huffman, Kruskal) :',
          '**Méthode d\'échange** : prendre une solution optimale $S^*$ qui coïncide avec la solution gloutonne $G$ sur les $k$ premiers choix, et montrer qu\'on peut remplacer le $(k+1)$-ième choix de $S^*$ par celui de $G$ **sans dégrader le coût**.',
          'Par récurrence, on transforme $S^*$ en $G$ : donc $G$ est optimale !'
        ],
        example: `# Ordonnancement d'intervalles : trier par FIN croissante (et non par début ou durée !)
# Contre-exemple tri par début : [0, 100], [1, 2], [3, 4] -> choisit [0, 100] (1 seul !)
# Contre-exemple tri par durée : [0, 5], [4, 7], [6, 11] -> choisit [4, 7] (bloque les 2 autres !)`
      }
    ],

    // 3. Mémo SQL CPGE (20-25% de l'épreuve ITC !)
    sqlGuide: [
      {
        title: 'Ordre d\'écriture vs Ordre d\'EXÉCUTION SQL',
        color: '#1CB0F6',
        content: 'Le piège n°1 en SQL est de confondre `WHERE` et `HAVING` : `WHERE` filtre les **lignes avant regroupement**, tandis que `HAVING` filtre les **groupes après `GROUP BY`** !',
        code: `-- Ordre d'exécution réel par le SGBD :
-- 1. FROM / JOIN    (produit cartésien & jointures)
-- 2. WHERE          (filtre les lignes brutes - pas d'agrégat ici !)
-- 3. GROUP BY       (regroupe par attribut)
-- 4. HAVING         (filtre les groupes - COUNT/AVG/SUM autorisés !)
-- 5. SELECT         (projection + DISTINCT)
-- 6. ORDER BY / LIMIT

SELECT filiere, AVG(note) AS moy
FROM Candidats AS c
JOIN Notes AS n ON c.id = n.id_cand
WHERE n.epreuve = 'Informatique'
GROUP BY filiere
HAVING COUNT(*) >= 10 AND AVG(note) >= 14.0
ORDER BY moy DESC
LIMIT 5;`
      },
      {
        title: 'Jointures, Opérations Ensemblistes & Anti-Jointure',
        color: '#2563EB',
        content: 'Savoir exprimer *"tous ceux qui n\'ont PAS..."* (anti-jointure) et *"tous ceux qui ont TOUS les..."* (division relationnelle) vaut de l\'or aux concours Mines-Ponts et Centrale.',
        code: `-- 1. Éléments de A absents de B (EXCEPT ou NOT IN / LEFT JOIN IS NULL)
SELECT nom FROM Etudiants
WHERE id NOT IN (SELECT id_etu FROM Absences);

-- 2. Intersections & Unions (même schéma requis)
SELECT id FROM Admis_Mines
INTERSECT
SELECT id FROM Admis_Centrale;

-- 3. Auto-jointure (comparer 2 lignes d'une même table, éviter doublons avec <)
SELECT e1.nom, e2.nom
FROM Eleves AS e1
JOIN Eleves AS e2 ON e1.classe = e2.classe AND e1.id < e2.id;`
      },
      {
        title: 'Pièges classiques SQL aux concours',
        color: '#FF4B4B',
        content: '<ul><li><code>NULL = NULL</code> s\'évalue à <strong>UNKNOWN</strong> (faux) : toujours écrire <code>IS NULL</code> ou <code>IS NOT NULL</code> !</li><li><code>COUNT(*)</code> compte toutes les lignes (y compris <code>NULL</code>), alors que <code>COUNT(col)</code> ignore les <code>NULL</code>.</li><li>Dans un <code>GROUP BY a</code>, toute colonne du <code>SELECT</code> doit être soit <code>a</code>, soit dans une fonction d\'agrégation (<code>MIN, MAX, SUM, AVG, COUNT</code>).</li><li><code>DISTINCT</code> supprime les doublons ; sans <code>DISTINCT</code>, SQL manipule des multi-ensembles (bags).</li></ul>',
        code: `-- Compter le nombre de villes DISTINCTES ayant au moins un lycée
SELECT COUNT(DISTINCT ville) AS nb_villes
FROM Lycees
WHERE code_postal IS NOT NULL;`
      }
    ],

    // 4. Top 15 Pièges Mortels aux Concours (❌ vs ✅)
    traps: [
      {
        num: 1, title: 'Matrice par multiplication [[0]*n]*n (Aliasing)',
        bad: 'M = [[0] * n] * n\nM[0][0] = 1  # Modifie TOUTES les lignes !',
        good: 'M = [[0] * n for _ in range(n)]\nM[0][0] = 1  # N listes indépendantes',
        why: '`* n` duplique $n$ fois la **même référence** mémoire vers la sous-liste unique.'
      },
      {
        num: 2, title: 'Comparaison exacte de flottants == (IEEE-754)',
        bad: 'if 0.1 + 0.2 == 0.3:  # False en binaire !',
        good: 'if abs((0.1 + 0.2) - 0.3) < 1e-9:',
        why: '$0.1$ n\'a pas d\'écriture binaire finie : `0.1 + 0.2 == 0.30000000000000004`.'
      },
      {
        num: 3, title: 'Modifier une liste pendant qu\'on la parcourt',
        bad: 'for x in L:\n    if x < 0: L.remove(x)  # Saute des éléments !',
        good: 'L = [x for x in L if x >= 0]',
        why: 'Supprimer un élément décale les indices suivants : l\'itérateur interne saute l\'élément d\'après.'
      },
      {
        num: 4, title: 'Argument par défaut mutable def f(L=[])',
        bad: 'def ajout(x, L=[]):\n    L.append(x); return L  # L persiste !',
        good: 'def ajout(x, L=None):\n    if L is None: L = []\n    L.append(x); return L',
        why: 'La valeur par défaut est évaluée **une seule fois** à la définition de `def`, pas à chaque appel.'
      },
      {
        num: 5, title: 'File BFS implémentée avec list.pop(0)',
        bad: 'u = file.pop(0)  # O(n) à chaque sommet -> BFS en O(n²) !',
        good: 'from collections import deque\nfile = deque([s]); u = file.popleft()  # O(1) !',
        why: 'En CPGE, utiliser `pop(0)` dans un BFS ruine la complexité $O(n+m)$ et coûte des points.'
      },
      {
        num: 6, title: 'Oublier de marquer un sommet AVANT de l\'enfiler (BFS)',
        bad: 'while q:\n    u = q.popleft(); vus.add(u)\n    for v in G[u]:\n        if v not in vus: q.append(v)  # Doublons !',
        good: 'vus = {dep}\nwhile q:\n    u = q.popleft()\n    for v in G[u]:\n        if v not in vus:\n            vus.add(v); q.append(v)',
        why: 'Si on marque au dépilage, un même sommet est enfilé plusieurs fois → explosion sur graphes denses.'
      },
      {
        num: 7, title: 'Concaténation de str += dans une boucle',
        bad: 's = ""\nfor c in L: s += c  # O(n²) copies !',
        good: 's = "".join(L)  # O(n) optimal',
        why: 'Les chaînes `str` sont immuables : chaque `+=` recopie toute la chaîne existante.'
      },
      {
        num: 8, title: 'Slicing L[a:b] à l\'intérieur d\'une récursion',
        bad: 'def dicho(T, x):\n    m = len(T)//2\n    return dicho(T[:m], x)  # Copie O(n) -> Total O(n) !',
        good: 'def dicho(T, x, g, d):  # Indices uniquement -> O(log n) !',
        why: 'Couper une liste coûte $O(n/2)$ : $T(n) = T(n/2) + O(n) = O(n)$ au lieu de $O(\\log n)$ !'
      },
      {
        num: 9, title: 'Division entière négative // vs troncature',
        bad: '-7 // 2  # Donne -4, PAS -3 !',
        good: 'int(-7 / 2)  # Troncature vers 0 => -3',
        why: 'En Python, `//` arrondit vers $-\\infty$ (division euclidienne à reste positif si $b > 0$).'
      },
      {
        num: 10, title: 'Confondre = (affectation), == (égalité) et is (identité)',
        bad: 'if a is 1000:  # Faux pour grands entiers !',
        good: 'if a == 1000:  # Réserver `is` à None/True/False',
        why: '`is` teste l\'adresse mémoire (`id(a) == id(b)`), pas la valeur mathématique.'
      },
      {
        num: 11, title: 'Clé de dictionnaire ou élément de set mutable',
        bad: 'vus = set(); vus.add([0, 0])  # TypeError: unhashable list!',
        good: 'vus = set(); vus.add((0, 0))  # Utiliser un tuple !',
        why: 'Seuls les objets **immuables** (`int`, `str`, `tuple` d\'immuables) sont hachables.'
      },
      {
        num: 12, title: 'Oublier la copie superficielle vs profonde',
        bad: 'B = A[:]  # Si A est une matrice 2D, B[0] est le MÊME objet que A[0] !',
        good: 'B = [ligne[:] for ligne in A]  # Copie profonde 2D',
        why: '`A[:]` ou `A.copy()` ne copie que le premier niveau de références.'
      },
      {
        num: 13, title: 'Confusion ^ (XOR bit à bit) vs ** (puissance)',
        bad: '2 ^ 10  # Donne 8 (XOR), pas 1024 !',
        good: '2 ** 10  # Donne 1024',
        why: 'Classique de la copie écrite sous stress : `^` est le OU exclusif binaire en Python.'
      },
      {
        num: 14, title: 'Appeler L = L.sort() ou L = L.append(x)',
        bad: 'L = L.sort()  # L devient None !',
        good: 'L.sort()      # Trie en place (renvoie None)\nL2 = sorted(L) # Renvoie une nouvelle liste',
        why: 'Les méthodes mutatrices en place (`sort`, `append`, `reverse`, `extend`) renvoient toujours `None`.'
      },
      {
        num: 15, title: 'Dijkstra sur graphe avec arêtes de poids négatif',
        bad: 'dijkstra(G_poids_negatifs, s)  # Résultat FAUX !',
        good: 'bellman_ford(G_poids_negatifs, s)  # O(n*m) exact',
        why: 'L\'invariant glouton de Dijkstra suppose qu\'ajouter une arête ne peut jamais raccourcir un chemin.'
      }
    ],

    // 5. Ligues CPGE (style Duolingo Leagues)
    leagues: [
      { id: 'bronze', name: 'Ligue Sup · Bizuth', minXp: 0, color: '#0284C7', icon: '🛡️', desc: 'Les fondations Python CPGE' },
      { id: 'silver', name: 'Ligue Sup · Motivé', minXp: 150, color: '#0D9488', icon: '⚔️', desc: 'Boucles, listes et récursivité maîtrisées' },
      { id: 'gold', name: 'Ligue Spé · Confirmé', minXp: 400, color: '#FF9600', icon: '🏅', desc: 'Complexité, tris et graphes solides' },
      { id: 'sapphire', name: 'Ligue Classe Étoile ★', minXp: 850, color: '#1CB0F6', icon: '💎', desc: 'Programmation dynamique & algorithmique fine' },
      { id: 'ruby', name: 'Ligue Mines / Centrale', minXp: 1500, color: '#FF4B4B', icon: '🔥', desc: 'Niveau grand admissible aux concours' },
      { id: 'diamond', name: 'Ligue Diamant · Major X-ENS', minXp: 2600, color: '#2563EB', icon: '👑', desc: 'Élite absolue en informatique CPGE' }
    ]
  };
});

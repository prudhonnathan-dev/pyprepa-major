// PyPrépa Major — Cours Complet Python CPGE (Niveau 0 à Expert)
// 12 Chapitres complets + 36 exercices d'application intégrés et corrigés automatiquement.

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.COURSE_DATA = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  return [
    // =========================================================================
    // CHAPITRE 1 — NIVEAU 0
    // =========================================================================
    {
      id: 'ch1',
      num: 1,
      title: 'Variables, Types & Expressions',
      subtitle: 'Démarrer de zéro et comprendre la mémoire Python',
      level: 'Niveau 0 · Débutant',
      levelNum: 0,
      color: '#2563eb',
      duration: '25 min',
      objectives: [
        'Comprendre l\'affectation et les types fondamentaux (int, float, bool, str, None)',
        'Maîtriser la division euclidienne (// et %) vs division flottante (/)',
        'Éviter le piège des nombres flottants IEEE 754 aux concours'
      ],
      sections: [
        {
          title: '1.1 Affectation et types de base',
          content: `En Python, une <strong>variable</strong> est une étiquette qui pointe vers un objet stocké en mémoire. Contrairement à C ou OCaml, le typage est <strong>dynamique</strong> : on n'a pas besoin de déclarer le type avant d'affecter une valeur.
          <div class="lesson-grid">
            <div class="mini-pill-card"><code>int</code><span>Entiers de précision arbitraire (ex : <code>42</code>, <code>-7</code>, <code>2**100</code>)</span></div>
            <div class="mini-pill-card"><code>float</code><span>Nombres à virgule flottante IEEE 754 (ex : <code>3.14</code>, <code>1e-6</code>)</span></div>
            <div class="mini-pill-card"><code>bool</code><span>Booléens : <code>True</code> ou <code>False</code> (avec majuscule !)</span></div>
            <div class="mini-pill-card"><code>str</code><span>Chaînes de caractères immuables (ex : <code>"CPGE"</code>, <code>'Python'</code>)</span></div>
          </div>`,
          code: `n = 17               # int (entier)
pi_approx = 3.14159  # float (flottant)
est_admis = True     # bool (booléen)
filiere = "MPSI"     # str (chaîne de caractères)

# Affectation multiple (échange en une ligne sans variable temporaire !)
a, b = 3, 8
a, b = b, a
print(f"a = {a}, b = {b}, filière = {filiere}")`
        },
        {
          title: '1.2 Opérateurs arithmétiques : le trio /, //, %',
          content: `C'est une source classique d'erreurs en début d'année :
          <ul>
            <li><code>a / b</code> renvoie <strong>toujours un <code>float</code></strong> (même <code>6 / 2</code> donne <code>3.0</code>).</li>
            <li><code>a // b</code> donne le <strong>quotient de la division euclidienne</strong> (arrondi vers $-\\infty$ : <code>-7 // 2 == -4</code>).</li>
            <li><code>a % b</code> donne le <strong>reste modulo</strong>, vérifiant toujours $a = b \\cdot (a // b) + (a \\% b)$.</li>
            <li><code>a ** b</code> calcule la puissance $a^b$ (attention : <code>^</code> est le OU exclusif binaire XOR, PAS la puissance !).</li>
          </ul>`,
          code: `print("7 / 2  =", 7 / 2)    # 3.5 (flottant)
print("7 // 2 =", 7 // 2)   # 3   (quotient entier)
print("7 % 2  =", 7 % 2)    # 1   (reste)
print("2 ** 10 =", 2 ** 10) # 1024 (puissance)`
        },
        {
          title: '1.3 Le piège mortel des flottants (IEEE 754)',
          content: `Les <code>float</code> sont codés en binaire sur 64 bits (norme IEEE 754 : 1 bit de signe, 11 bits d'exposant, 52 bits de mantisse). Or $0,1$ n'a pas d'écriture binaire finie ($0,1_{10} = 0,0001100110011\\dots_2$). Ainsi, en Python, <code>0.1 + 0.2 == 0.3</code> vaut <strong><code>False</code></strong> !`,
          callout: {
            kind: 'warning',
            title: 'Réflexe Concours (Mines / Centrale / CCINP)',
            text: 'Ne testez JAMAIS l\'égalité exacte <code>x == y</code> entre deux flottants issus de calculs. Testez toujours <code>abs(x - y) < 1e-9</code> (ou <code>math.isclose(x, y)</code>).'
          },
          code: `print(0.1 + 0.2)                  # 0.30000000000000004
print(0.1 + 0.2 == 0.3)           # False !
print(abs((0.1 + 0.2) - 0.3) < 1e-9)  # True !`
        }
      ],
      exercises: [
        {
          id: 'c1_e1',
          title: 'Conversion de durée (heures, minutes, secondes)',
          difficulty: 1,
          fn: 'convertir_duree',
          statement: 'Écrire une fonction `convertir_duree(secondes)` qui prend un entier positif ou nul `secondes` et renvoie un tuple `(h, m, s)` représentant cette durée en heures, minutes (0 à 59) et secondes (0 à 59).',
          starter: 'def convertir_duree(secondes):\n    # Utilisez // et %\n    pass\n',
          hint: 'Une heure contient 3600 secondes : `h = secondes // 3600`, puis travaillez sur le reste `secondes % 3600`.',
          solution: 'def convertir_duree(secondes):\n    h = secondes // 3600\n    reste = secondes % 3600\n    m = reste // 60\n    s = reste % 60\n    return (h, m, s)\n',
          tests: [
            { args: [3661], expected: { __tuple: [1, 1, 1] } },
            { args: [0], expected: { __tuple: [0, 0, 0] } },
            { args: [7325], expected: { __tuple: [2, 2, 5] } },
            { args: [59], expected: { __tuple: [0, 0, 59] }, hidden: true },
            { args: [86399], expected: { __tuple: [23, 59, 59] }, hidden: true }
          ]
        },
        {
          id: 'c1_e2',
          title: 'Somme des chiffres d\'un entier à 3 chiffres',
          difficulty: 1,
          fn: 'somme_3_chiffres',
          statement: 'Écrire une fonction `somme_3_chiffres(n)` qui prend un entier `n` entre 100 et 999 et renvoie la somme de ses trois chiffres uniquement avec des opérations arithmétiques (`//` et `%`).',
          starter: 'def somme_3_chiffres(n):\n    pass\n',
          hint: 'Centaines : `n // 100`, dizaines : `(n // 10) % 10`, unités : `n % 10`.',
          solution: 'def somme_3_chiffres(n):\n    c = n // 100\n    d = (n // 10) % 10\n    u = n % 10\n    return c + d + u\n',
          tests: [
            { args: [123], expected: 6 },
            { args: [999], expected: 27 },
            { args: [405], expected: 9 },
            { args: [100], expected: 1, hidden: true }
          ]
        },
        {
          id: 'c1_e3',
          title: 'Distance euclidienne & égalité flottante',
          difficulty: 1,
          fn: 'est_triangle_rectangle',
          statement: 'Écrire `est_triangle_rectangle(a, b, c)` qui renvoie `True` si les trois longueurs positives `a, b, c` (dans un ordre quelconque) forment un triangle rectangle à $10^{-6}$ près (attention aux flottants !), et `False` sinon.',
          starter: 'def est_triangle_rectangle(a, b, c):\n    # Attention : l\'hypoténuse peut être a, b ou c !\n    pass\n',
          hint: 'Triez les trois côtés avec `x, y, z = sorted([a, b, c])` puis comparez `abs(x*x + y*y - z*z) < 1e-6` (et vérifiez `x > 0`).',
          solution: 'def est_triangle_rectangle(a, b, c):\n    x, y, z = sorted([a, b, c])\n    return x > 0 and abs(x * x + y * y - z * z) < 1e-6\n',
          tests: [
            { args: [3, 4, 5], expected: true },
            { args: [5, 3, 4], expected: true },
            { args: [1, 1, Math.SQRT2], expected: true },
            { args: [2, 3, 4], expected: false },
            { args: [0.3, 0.4, 0.5], expected: true, hidden: true }
          ]
        }
      ]
    },

    // =========================================================================
    // CHAPITRE 2 — NIVEAU 0
    // =========================================================================
    {
      id: 'ch2',
      num: 2,
      title: 'Conditions & Boucles (if, for, while)',
      subtitle: 'Structurer la logique et automatiser les répétitions',
      level: 'Niveau 0 · Débutant',
      levelNum: 0,
      color: '#059669',
      duration: '30 min',
      objectives: [
        'Écrire des conditions claires avec if / elif / else et des opérateurs booléens',
        'Choisir entre une boucle bornée (for) et non bornée (while)',
        'Maîtriser les schémas d\'accumulateur (somme, produit, compteur, maximum)'
      ],
      sections: [
        {
          title: '2.1 Conditions et évaluation paresseuse',
          content: `En Python, les blocs sont délimités par les <strong>deux-points <code>:</code></strong> suivis d'une <strong>indentation de 4 espaces</strong>.
          Les opérateurs logiques <code>and</code> et <code>or</code> sont <strong>paresseux</strong> (court-circuit) : dans <code>n != 0 and 10 / n > 2</code>, si <code>n == 0</code>, Python n'évalue pas <code>10 / n</code> et évite ainsi la division par zéro !
          On peut aussi chaîner les comparaisons mathématiquement : <code>0 <= i < n</code>.`,
          code: `note = 16.5
if note >= 16:
    mention = "Très Bien"
elif note >= 14:
    mention = "Bien"
elif note >= 12:
    mention = "Assez Bien"
else:
    mention = "Admis"
print(mention)`
        },
        {
          title: '2.2 Boucle for et fonction range()',
          content: `La boucle <code>for</code> est idéale lorsque le nombre d'itérations est connu à l'avance.
          <ul>
            <li><code>range(n)</code> parcourt les entiers $0, 1, \\dots, n - 1$ (soit exactement $n$ valeurs ; <strong>$n$ est exclu !</strong>).</li>
            <li><code>range(a, b)</code> parcourt $a, a+1, \\dots, b - 1$.</li>
            <li><code>range(a, b, pas)</code> avance par sauts de <code>pas</code> (ex. <code>range(10, 0, -1)</code> compte à rebours).</li>
          </ul>`,
          code: `# Calcul de la somme des carrés de 1 à 10
s = 0
for k in range(1, 11):
    s += k * k
print("Somme des carrés =", s)  # 385`
        },
        {
          title: '2.3 Boucle while et risque de boucle infinie',
          content: `On utilise <code>while condition:</code> lorsque le nombre de tours n'est pas connu à l'avance (ex. recherche de seuil d'une suite convergente, suite de Syracuse, algorithme d'Euclide).`,
          callout: {
            kind: 'tip',
            title: 'Règle d\'or de la boucle while',
            text: 'Avant d\'exécuter une boucle <code>while</code>, posez-vous toujours deux questions : (1) Les variables de la condition sont-elles initialisées avant ? (2) Est-ce que la boucle modifie au moins une variable pour finir par rendre la condition fausse ?'
          },
          code: `# Plus petit entier n tel que 2**n >= 1000
n = 0
puissance = 1
while puissance < 1000:
    puissance *= 2
    n += 1
print(f"2^{n} = {puissance}")`
        }
      ],
      exercises: [
        {
          id: 'c2_e1',
          title: 'Année bissextile (logique booléenne)',
          difficulty: 1,
          fn: 'est_bissextile',
          statement: 'Une année est bissextile si elle est divisible par 4, sauf les années séculaires (divisibles par 100) qui ne le sont pas, à l\'exception de celles divisibles par 400 qui le sont. Écrire `est_bissextile(annee)` renvoyant un booléen.',
          starter: 'def est_bissextile(annee):\n    pass\n',
          hint: 'Traduisez directement : `(annee % 4 == 0 and annee % 100 != 0) or (annee % 400 == 0)`.',
          solution: 'def est_bissextile(annee):\n    return (annee % 4 == 0 and annee % 100 != 0) or (annee % 400 == 0)\n',
          tests: [
            { args: [2024], expected: true },
            { args: [1900], expected: false },
            { args: [2000], expected: true },
            { args: [2023], expected: false },
            { args: [2400], expected: true, hidden: true }
          ]
        },
        {
          id: 'c2_e2',
          title: 'Temps de vol de Syracuse',
          difficulty: 1,
          fn: 'temps_de_vol',
          statement: 'La suite de Syracuse part d\'un entier $u_0 \\ge 1$ : si $u_k$ est pair, $u_{k+1} = u_k // 2$, sinon $u_{k+1} = 3 u_k + 1$. Écrire `temps_de_vol(n)` renvoyant le plus petit entier $k \\ge 0$ tel que $u_k = 1$.',
          starter: 'def temps_de_vol(n):\n    # Tant que n != 1, appliquez la règle et comptez les étapes\n    pass\n',
          hint: 'Initialisez `k = 0`, puis `while n != 1:` mettez à jour `n` selon `n % 2 == 0` et incrémentez `k += 1`.',
          solution: 'def temps_de_vol(n):\n    k = 0\n    while n != 1:\n        if n % 2 == 0:\n            n //= 2\n        else:\n            n = 3 * n + 1\n        k += 1\n    return k\n',
          tests: [
            { args: [1], expected: 0 },
            { args: [6], expected: 8 },
            { args: [7], expected: 16 },
            { args: [27], expected: 111, hidden: true }
          ]
        },
        {
          id: 'c2_e3',
          title: 'Seuil de la série harmonique',
          difficulty: 1,
          fn: 'seuil_harmonique',
          statement: 'La série harmonique $H_n = \\sum_{k=1}^{n} \\frac{1}{k}$ diverge lentement vers $+\\infty$. Écrire `seuil_harmonique(M)` renvoyant le plus petit entier $n \\ge 1$ tel que $H_n \\ge M$ (pour $M > 0$).',
          starter: 'def seuil_harmonique(M):\n    pass\n',
          hint: 'Initialisez `s = 0.0` et `n = 0`. Tant que `s < M`, incrémentez `n += 1` puis ajoutez `1 / n` à `s`.',
          solution: 'def seuil_harmonique(M):\n    s = 0.0\n    n = 0\n    while s < M:\n        n += 1\n        s += 1 / n\n    return n\n',
          tests: [
            { args: [1], expected: 1 },
            { args: [2], expected: 4 },
            { args: [3], expected: 11 },
            { args: [5], expected: 83, hidden: true }
          ]
        }
      ]
    },

    // =========================================================================
    // CHAPITRE 3 — NIVEAU 1
    // =========================================================================
    {
      id: 'ch3',
      num: 3,
      title: 'Fonctions, Portée & Modularité',
      subtitle: 'Découper un problème proprement comme dans une copie de concours',
      level: 'Niveau 1 · Fondamentaux',
      levelNum: 1,
      color: '#0d9488',
      duration: '30 min',
      objectives: [
        'Distinguer rigoureusement return (renvoyer une valeur) et print (afficher)',
        'Comprendre la portée des variables (locale vs globale) et la pile d\'appels',
        'Utiliser les fonctions d\'ordre supérieur et les fonctions lambda'
      ],
      sections: [
        {
          title: '3.1 return vs print : la règle n°1 aux concours',
          content: `Une fonction qui utilise <code>print(...)</code> sans <code>return</code> renvoie implicitement <strong><code>None</code></strong> : son résultat est perdu et ne peut pas être réutilisé dans un autre calcul ! Aux concours, sauf mention explicite « afficher », toute fonction doit <strong>renvoyer</strong> son résultat avec <code>return</code>. De plus, dès que Python exécute <code>return</code>, il <strong>quitte immédiatement la fonction</strong> (utile pour sortir tôt d'une boucle).`,
          code: `def est_premier(n: int) -> bool:
    """Renvoie True si n est premier, False sinon."""
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False   # Sortie anticipée dès qu'un diviseur est trouvé !
        d += 1
    return True

print([k for k in range(2, 25) if est_premier(k)])`
        },
        {
          title: '3.2 Portée des variables & piège des arguments par défaut mutables',
          content: `Toute variable affectée à l'intérieur d'une fonction est <strong>locale</strong> : elle disparaît à la fin de l'appel.
          Évitez <code>global</code> dans vos copies (très mal vu des jurys) : passez plutôt les données en paramètres et renvoyez les résultats.`,
          callout: {
            kind: 'warning',
            title: 'Piège célèbre : def f(x, L=[]):',
            text: 'En Python, la valeur par défaut <code>L=[]</code> est créée UNE SEULE FOIS lors de la définition de la fonction, pas à chaque appel ! Utilisez toujours <code>def f(x, L=None):</code> suivi de <code>if L is None: L = []</code>.'
          },
          code: `# Fonctions anonymes (lambda) — très pratiques pour sorted/min/max
etudiants = [("Alice", 17), ("Bob", 14), ("Chloé", 19)]
classement = sorted(etudiants, key=lambda e: e[1], reverse=True)
print(classement)`
        }
      ],
      exercises: [
        {
          id: 'c3_e1',
          title: 'Test de primalité rapide en O(√n)',
          difficulty: 1,
          fn: 'est_premier',
          statement: 'Écrire une fonction `est_premier(n)` qui renvoie `True` si l\'entier `n` est premier et `False` sinon, en ne testant les diviseurs que jusqu\'à $\\sqrt{n}$.',
          starter: 'def est_premier(n):\n    pass\n',
          hint: 'Traitez `n < 2` (-> `False`), `n == 2` (-> `True`), `n % 2 == 0` (-> `False`), puis testez les diviseurs impairs `d` tant que `d * d <= n`.',
          solution: 'def est_premier(n):\n    if n < 2:\n        return False\n    if n == 2:\n        return True\n    if n % 2 == 0:\n        return False\n    d = 3\n    while d * d <= n:\n        if n % d == 0:\n            return False\n        d += 2\n    return True\n',
          tests: [
            { args: [0], expected: false },
            { args: [1], expected: false },
            { args: [2], expected: true },
            { args: [97], expected: true },
            { args: [100], expected: false },
            { args: [7919], expected: true, hidden: true },
            { args: [7921], expected: false, hidden: true }
          ]
        },
        {
          id: 'c3_e2',
          title: 'Méthode de Héron pour √a',
          difficulty: 1,
          fn: 'heron',
          tol: 1e-6,
          statement: 'Pour approcher $\\sqrt{a}$ ($a > 0$), la suite de Héron part de $u_0 = a$ et pose $u_{n+1} = \\frac{1}{2}(u_n + \\frac{a}{u_n})$. Écrire `heron(a, eps)` qui itère tant que $|u_{n+1} - u_n| > \\text{eps}$ et renvoie la valeur finale.',
          starter: 'def heron(a, eps=1e-8):\n    pass\n',
          hint: 'Calculez `suiv = 0.5 * (u + a / u)` et bouclez tant que `abs(suiv - u) > eps`.',
          solution: 'def heron(a, eps=1e-8):\n    if a == 0:\n        return 0.0\n    u = float(a)\n    while True:\n        suiv = 0.5 * (u + a / u)\n        if abs(suiv - u) <= eps:\n            return suiv\n        u = suiv\n',
          tests: [
            { args: [2, 1e-8], expected: Math.SQRT2 },
            { args: [9, 1e-8], expected: 3.0 },
            { args: [25, 1e-8], expected: 5.0 },
            { args: [0.25, 1e-8], expected: 0.5, hidden: true }
          ]
        },
        {
          id: 'c3_e3',
          title: 'Fonction d\'ordre supérieur : appliquer n fois',
          difficulty: 2,
          fn: 'iterer_fonction',
          statement: 'Écrire une fonction `iterer_fonction(f, x, n)` qui renvoie $f^{(n)}(x) = \\underbrace{f(f(\\dots f}_{n \\text{ fois}}(x)\\dots))$ (et simplement `x` si `n == 0`).',
          starter: 'def iterer_fonction(f, x, n):\n    pass\n',
          hint: 'Partez de `res = x` et dans une boucle `for _ in range(n):`, posez `res = f(res)`.',
          solution: 'def iterer_fonction(f, x, n):\n    res = x\n    for _ in range(n):\n        res = f(res)\n    return res\n',
          tests: [
            { code: 'iterer_fonction(lambda x: x + 2, 3, 5)', expected: 13 },
            { code: 'iterer_fonction(lambda x: x * 2, 1, 10)', expected: 1024 },
            { code: 'iterer_fonction(lambda x: x * x, 2, 0)', expected: 2 },
            { code: 'iterer_fonction(lambda x: 3 * x + 1 if x % 2 else x // 2, 6, 4)', expected: 16, hidden: true }
          ]
        }
      ]
    },

    // =========================================================================
    // CHAPITRE 4 — NIVEAU 1
    // =========================================================================
    {
      id: 'ch4',
      num: 4,
      title: 'Listes, Tuples, Chaînes & Compréhensions',
      subtitle: 'Maîtriser les séquences, le slicing et l\'aliasing mémoire',
      level: 'Niveau 1 · Fondamentaux',
      levelNum: 1,
      color: '#0284c7',
      duration: '35 min',
      objectives: [
        'Manipuler slicing, indexation négative et compréhensions de listes',
        'Comprendre l\'aliasing et éviter le piège [[0]*n]*n pour les matrices',
        'Connaître la complexité exacte des méthodes de list (append vs pop(0))'
      ],
      sections: [
        {
          title: '4.1 Indexation, slicing et mutabilité',
          content: `Une <code>list</code> est <strong>mutable</strong> (modifiable en place), alors qu'un <code>tuple</code> et une <code>str</code> sont <strong>immuables</strong>.
          Le <strong>slicing</strong> <code>s[debut:fin:pas]</code> crée toujours une <strong>nouvelle copie</strong> : <code>L[::-1]</code> inverse la séquence, <code>L[:]</code> crée une copie superficielle.`,
          code: `L = [10, 20, 30, 40, 50]
print("Dernier :", L[-1])        # 50
print("Tranche :", L[1:4])       # [20, 30, 40]
print("Inversée :", L[::-1])     # [50, 40, 30, 20, 10]

# Compréhension avec filtre :
carres_pairs = [x * x for x in range(10) if x % 2 == 0]
print(carres_pairs)`
        },
        {
          title: '4.2 Aliasing & le piège [[0] * n] * n',
          content: `Lorsque vous écrivez <code>B = A</code> pour une liste, <code>A</code> et <code>B</code> pointent vers <strong>le même tableau en mémoire</strong> : modifier <code>B[0]</code> modifie aussi <code>A[0]</code> !
          C'est la cause du bug le plus célèbre en prépa lors de la création d'une matrice : <code>M = [[0] * 3] * 3</code> duplique 3 fois la <strong>même référence de ligne</strong> !`,
          callout: {
            kind: 'warning',
            title: 'Comment créer une matrice n × p proprement',
            text: 'Écrivez TOUJOURS <code>M = [[0] * p for _ in range(n)]</code> afin de créer <code>n</code> listes indépendantes en mémoire !'
          },
          code: `# MAUVAIS : M = [[0] * 3] * 3  -> modifier M[0][0] modifie toutes les lignes !
# BON :
M = [[0] * 3 for _ in range(3)]
M[0][0] = 9
print(M)  # [[9, 0, 0], [0, 0, 0], [0, 0, 0]]`
        },
        {
          title: '4.3 Complexités cachées des opérations sur list',
          content: `<table class="lesson-table">
            <thead><tr><th>Opération</th><th>Complexité</th><th>Remarque Concours</th></tr></thead>
            <tbody>
              <tr><td><code>L[i]</code>, <code>len(L)</code>, <code>L.append(x)</code>, <code>L.pop()</code></td><td><strong>O(1)</strong></td><td>Accès direct & fin de tableau dynamique</td></tr>
              <tr><td><code>L.pop(0)</code>, <code>L.insert(0, x)</code>, <code>x in L</code></td><td><strong>O(n)</strong></td><td>Décalage de tous les éléments ! Utilisez <code>deque</code> ou <code>set</code></td></tr>
              <tr><td><code>L[a:b]</code>, <code>L.copy()</code>, <code>L1 + L2</code></td><td><strong>O(k)</strong></td><td>Crée un nouveau tableau (coûteux dans une boucle !)</td></tr>
              <tr><td><code>L.sort()</code> / <code>sorted(L)</code></td><td><strong>O(n log n)</strong></td><td>Timsort : stable et adaptatif</td></tr>
            </tbody>
          </table>`
        }
      ],
      exercises: [
        {
          id: 'c4_e1',
          title: 'Matrice identité sans aliasing',
          difficulty: 1,
          fn: 'matrice_identite',
          statement: 'Écrire `matrice_identite(n)` qui renvoie la matrice identité de taille $n \\times n$ (liste de $n$ listes indépendantes avec des `1` sur la diagonale et des `0` ailleurs).',
          starter: 'def matrice_identite(n):\n    pass\n',
          hint: 'Utilisez une compréhension : `[[1 if i == j else 0 for j in range(n)] for i in range(n)]`.',
          solution: 'def matrice_identite(n):\n    return [[1 if i == j else 0 for j in range(n)] for i in range(n)]\n',
          tests: [
            { args: [1], expected: [[1]] },
            { args: [3], expected: [[1, 0, 0], [0, 1, 0], [0, 0, 1]] },
            { args: [0], expected: [] },
            {
              args: [2],
              expected: [[1, 0], [0, 1]],
              check: (got, args, out, { pyEq }) => {
                if (!pyEq(got, [[1, 0], [0, 1]])) return false;
                got[0][1] = 99;
                return got[1][1] === 1;
              },
              hidden: true
            }
          ]
        },
        {
          id: 'c4_e2',
          title: 'Détecteur de palindrome robuste',
          difficulty: 1,
          fn: 'est_palindrome',
          statement: 'Écrire `est_palindrome(texte)` qui renvoie `True` si `texte` est un palindrome en ignorant la casse (majuscules/minuscules) et les espaces, et `False` sinon. Exemple : `"Esope reste ici et se repose"` → `True`.',
          starter: 'def est_palindrome(texte):\n    pass\n',
          hint: 'Nettoyez la chaîne avec `s = texte.replace(" ", "").lower()`, puis comparez `s == s[::-1]`.',
          solution: 'def est_palindrome(texte):\n    s = texte.replace(" ", "").lower()\n    return s == s[::-1]\n',
          tests: [
            { args: ['Kayak'], expected: true },
            { args: ['Esope reste ici et se repose'], expected: true },
            { args: ['Python'], expected: false },
            { args: [''], expected: true, hidden: true }
          ]
        },
        {
          id: 'c4_e3',
          title: 'Moyenne mobile sur fenêtre k',
          difficulty: 2,
          fn: 'moyenne_mobile',
          tol: 1e-6,
          statement: 'Étant donné une liste de nombres `L` et un entier `k >= 1` (`k <= len(L)`), renvoyer la liste des moyennes de chaque sous-liste contiguë de longueur `k` (longueur attendue : `len(L) - k + 1`).',
          starter: 'def moyenne_mobile(L, k):\n    pass\n',
          hint: 'Pour aller en $O(n)$, maintenez la somme de la fenêtre courante : quand la fenêtre avance, ajoutez `L[i]` et retirez `L[i - k]`.',
          solution: 'def moyenne_mobile(L, k):\n    if k <= 0 or k > len(L):\n        return []\n    s = sum(L[:k])\n    res = [s / k]\n    for i in range(k, len(L)):\n        s += L[i] - L[i - k]\n        res.append(s / k)\n    return res\n',
          tests: [
            { args: [[1, 2, 3, 4, 5], 3], expected: [2.0, 3.0, 4.0] },
            { args: [[10, 20, 30], 1], expected: [10.0, 20.0, 30.0] },
            { args: [[4, 8, 6, 2], 2], expected: [6.0, 7.0, 4.0] },
            { args: [[5, 5, 5, 5], 4], expected: [5.0], hidden: true }
          ]
        }
      ]
    },

    // =========================================================================
    // CHAPITRE 5 — NIVEAU 2
    // =========================================================================
    {
      id: 'ch5',
      num: 5,
      title: 'Dictionnaires, Ensembles & Hachage',
      subtitle: 'L\'arme secrète pour passer de O(n²) à O(n) aux concours',
      level: 'Niveau 2 · Intermédiaire',
      levelNum: 2,
      color: '#d97706',
      duration: '35 min',
      objectives: [
        'Comprendre le hachage et le coût O(1) amorti des dict et set',
        'Savoir quelles clés sont hachables (tuple oui, list non)',
        'Remplacer une double boucle O(n²) par un dictionnaire O(n)'
      ],
      sections: [
        {
          title: '5.1 Pourquoi dict et set sont si rapides ?',
          content: `Un dictionnaire (<code>dict</code>) et un ensemble (<code>set</code>) reposent sur une <strong>table de hachage</strong> : une fonction de hachage transforme directement la clé en un indice du tableau interne. Résultat : tester <code>x in ensemble</code> ou lire <code>d[cle]</code> prend un temps <strong>constant $O(1)$ en moyenne</strong>, contre $O(n)$ pour une liste !`,
          callout: {
            kind: 'tip',
            title: 'Astuce Major — Comptage idiomatique',
            text: 'Pour compter les occurrences, utilisez <code>d[x] = d.get(x, 0) + 1</code> : propre, lisible et sans <code>KeyError</code>.'
          },
          code: `mots = ["alpha", "beta", "alpha", "gamma", "alpha", "beta"]
freq = {}
for m in mots:
    freq[m] = freq.get(m, 0) + 1
print(freq)

# Opérations ensemblistes :
A, B = {1, 2, 3, 4}, {3, 4, 5, 6}
print("Union:", A | B, "Intersection:", A & B, "Différence:", A - B)`
        },
        {
          title: '5.2 Clés hachables : tuple vs list',
          content: `Une clé de dictionnaire (ou un élément de <code>set</code>) doit être <strong>immuable</strong> afin que sa valeur de hachage ne change jamais. Pour mémoriser des positions dans une grille 2D lors d'un parcours BFS/DFS ou en programmation dynamique, utilisez toujours des <strong>tuples <code>(i, j)</code></strong> dans un <code>set</code> ou un <code>dict</code>, jamais des listes <code>[i, j]</code>.`
        }
      ],
      exercises: [
        {
          id: 'c5_e1',
          title: 'Élément le plus fréquent (mode)',
          difficulty: 1,
          fn: 'plus_frequent',
          statement: 'Écrire `plus_frequent(L)` qui renvoie l\'élément qui apparaît le plus souvent dans la liste non vide `L`. En cas d\'égalité, renvoyer le plus petit élément.',
          starter: 'def plus_frequent(L):\n    pass\n',
          hint: 'Comptez les occurrences dans un dictionnaire `freq`, puis choisissez `min(freq, key=lambda x: (-freq[x], x))`.',
          solution: 'def plus_frequent(L):\n    freq = {}\n    for x in L:\n        freq[x] = freq.get(x, 0) + 1\n    meilleur = None\n    max_f = -1\n    for k, v in freq.items():\n        if v > max_f or (v == max_f and k < meilleur):\n            max_f = v\n            meilleur = k\n    return meilleur\n',
          tests: [
            { args: [[3, 1, 2, 3, 2, 3]], expected: 3 },
            { args: [[5, 2, 5, 2]], expected: 2 },
            { args: [['b', 'a', 'b', 'a', 'c']], expected: 'a' },
            { args: [[42]], expected: 42, hidden: true }
          ]
        },
        {
          id: 'c5_e2',
          title: 'Two-Sum en O(n) par table de hachage',
          difficulty: 2,
          fn: 'deux_sommes',
          statement: 'Étant donné une liste d\'entiers `L` et une cible `cible`, renvoyer un tuple `(i, j)` d\'indices distincts (`i < j`) tels que `L[i] + L[j] == cible`, ou `None` s\'il n\'en existe pas. Faites-le en $O(n)$ avec un dictionnaire !',
          starter: 'def deux_sommes(L, cible):\n    # Stockez les valeurs déjà vues : {valeur: indice}\n    pass\n',
          hint: 'En parcourant `(j, x)` via `enumerate(L)`, vérifiez si `cible - x` est déjà dans le dictionnaire `vus`. Sinon enregistrez `vus[x] = j`.',
          solution: 'def deux_sommes(L, cible):\n    vus = {}\n    for j, x in enumerate(L):\n        comp = cible - x\n        if comp in vus:\n            return (vus[comp], j)\n        vus[x] = j\n    return None\n',
          tests: [
            { args: [[2, 7, 11, 15], 9], expected: { __tuple: [0, 1] } },
            { args: [[3, 2, 4], 6], expected: { __tuple: [1, 2] } },
            { args: [[3, 3], 6], expected: { __tuple: [0, 1] } },
            { args: [[1, 2, 3], 10], expected: null },
            { args: [[-5, 1, 8, 12], 7], expected: { __tuple: [0, 3] }, hidden: true }
          ]
        },
        {
          id: 'c5_e3',
          title: 'Regroupement d\'anagrammes',
          difficulty: 2,
          fn: 'sont_anagrammes',
          statement: 'Écrire `sont_anagrammes(s1, s2)` qui renvoie `True` si les deux mots `s1` et `s2` (insensibles à la casse, sans espaces) sont des anagrammes, en $O(n)$ grâce à un dictionnaire de fréquences.',
          starter: 'def sont_anagrammes(s1, s2):\n    pass\n',
          hint: 'Construisez un dictionnaire de fréquences pour chaque chaîne nettoyée et comparez `d1 == d2`.',
          solution: 'def sont_anagrammes(s1, s2):\n    a = s1.replace(" ", "").lower()\n    b = s2.replace(" ", "").lower()\n    if len(a) != len(b):\n        return False\n    d = {}\n    for c in a:\n        d[c] = d.get(c, 0) + 1\n    for c in b:\n        if c not in d or d[c] == 0:\n            return False\n        d[c] -= 1\n    return True\n',
          tests: [
            { args: ['chien', 'niche'], expected: true },
            { args: ['Marion', 'Romain'], expected: true },
            { args: ['hello', 'world'], expected: false },
            { args: ['aab', 'abb'], expected: false, hidden: true }
          ]
        }
      ]
    },

    // =========================================================================
    // CHAPITRE 6 — NIVEAU 2
    // =========================================================================
    {
      id: 'ch6',
      num: 6,
      title: 'Preuves, Invariants & Complexité',
      subtitle: 'Justifier terminaison, correction et coût asymptotique au tableau',
      level: 'Niveau 2 · Intermédiaire',
      levelNum: 2,
      color: '#e11d48',
      duration: '40 min',
      objectives: [
        'Rédiger une preuve de terminaison par variant de boucle',
        'Rédiger une preuve de correction par invariant de boucle',
        'Analyser les classes de complexité et coder une dichotomie sans bug'
      ],
      sections: [
        {
          title: '6.1 Terminaison (Variant) & Correction (Invariant)',
          content: `Aux écrits et aux oraux de CPGE (X-ENS, Mines, Centrale, CCINP), « prouver la correction et la terminaison » suit toujours une méthode rigoureuse en 2 temps :
          <ul>
            <li><strong>Terminaison (Variant)</strong> : exhiber une quantité entière $v \\in \\mathbb{N}$ qui décroît <em>strictement</em> à chaque tour de boucle. Comme toute suite strictement décroissante d'entiers naturels est finie, la boucle termine !</li>
            <li><strong>Correction (Invariant)</strong> : exhiber une propriété $P(k)$ vraie avant la boucle (<em>initialisation</em>), préservée par chaque itération (<em>hérédité</em>), et qui, combinée à la négation de la condition de boucle à la sortie, implique le résultat voulu (<em>conclusion</em>).</li>
          </ul>`,
          code: `def dichotomie(L, x):
    """L est triée par ordre croissant. Renvoie l'indice de x ou -1.
    Variant : d - g + 1 (entier naturel strictement décroissant)
    Invariant : si x est dans L, alors x est dans L[g..d]
    """
    g, d = 0, len(L) - 1
    while g <= d:
        m = (g + d) // 2
        if L[m] == x:
            return m
        elif L[m] < x:
            g = m + 1
        else:
            d = m - 1
    return -1

print(dichotomie([2, 5, 9, 14, 21, 30], 14))  # 3`
        },
        {
          title: '6.2 Échelle des complexités aux concours',
          content: `<table class="lesson-table">
            <thead><tr><th>Complexité</th><th>Nom</th><th>n max (~1s)</th><th>Algorithme type CPGE</th></tr></thead>
            <tbody>
              <tr><td>$O(1)$</td><td>Constante</td><td>∞</td><td>Accès tableau, table de hachage</td></tr>
              <tr><td>$O(\\log n)$</td><td>Logarithmique</td><td>$10^{18}$</td><td>Dichotomie, exponentiation rapide</td></tr>
              <tr><td>$O(n)$</td><td>Linéaire</td><td>$10^7$</td><td>Parcours, Kadane, BFS/DFS ($O(V+E)$)</td></tr>
              <tr><td>$O(n \\log n)$</td><td>Quasi-linéaire</td><td>$10^6$</td><td>Tri fusion, tri rapide (moy.), Dijkstra</td></tr>
              <tr><td>$O(n^2)$</td><td>Quadratique</td><td>$5 \\times 10^3$</td><td>Tri insertion, LCS, Bellman-Ford</td></tr>
              <tr><td>$O(n^3)$</td><td>Cubique</td><td>$400$</td><td>Produit matriciel naïf, Gauss, Floyd-Warshall</td></tr>
              <tr><td>$O(2^n)$</td><td>Exponentielle</td><td>$25$</td><td>Backtracking, sous-ensembles</td></tr>
            </tbody>
          </table>`
        }
      ],
      exercises: [
        {
          id: 'c6_e1',
          title: 'Première occurrence par dichotomie (O(log n))',
          difficulty: 2,
          fn: 'premiere_occurrence',
          statement: 'Étant donné une liste triée `L` (pouvant contenir des doublons) et un élément `x`, écrire `premiere_occurrence(L, x)` qui renvoie le **plus petit indice** `i` tel que `L[i] == x`, ou `-1` si `x` n\'est pas dans `L`, en $O(\\log n)$.',
          starter: 'def premiere_occurrence(L, x):\n    pass\n',
          hint: 'Quand `L[m] == x`, enregistrez `ans = m` et continuez à chercher à GAUCHE (`d = m - 1`) pour trouver une éventuelle occurrence plus tôt !',
          solution: 'def premiere_occurrence(L, x):\n    g, d = 0, len(L) - 1\n    ans = -1\n    while g <= d:\n        m = (g + d) // 2\n        if L[m] == x:\n            ans = m\n            d = m - 1\n        elif L[m] < x:\n            g = m + 1\n        else:\n            d = m - 1\n    return ans\n',
          tests: [
            { args: [[1, 2, 2, 2, 3, 5], 2], expected: 1 },
            { args: [[2, 2, 2, 2], 2], expected: 0 },
            { args: [[1, 3, 5, 7], 4], expected: -1 },
            { args: [[], 1], expected: -1 },
            { args: [[1, 2, 3, 4, 5, 5], 5], expected: 4, hidden: true }
          ]
        },
        {
          id: 'c6_e2',
          title: 'Exponentiation rapide modulaire (Invariant)',
          difficulty: 2,
          fn: 'exp_rapide_mod',
          statement: 'Écrire `exp_rapide_mod(a, n, m)` qui calcule $a^n \\bmod m$ en $O(\\log n)$ sans utiliser `pow(a, n, m)` ni `**`. (Invariant : `res * (base ** e) ≡ a**n [mod m]`).',
          starter: 'def exp_rapide_mod(a, n, m):\n    # Utilisez la décomposition binaire de n\n    pass\n',
          hint: 'Initialisez `res = 1 % m`, `base = a % m`. Tant que `n > 0`: si `n % 2 == 1`, `res = (res * base) % m`; puis `base = (base * base) % m` et `n //= 2`.',
          solution: 'def exp_rapide_mod(a, n, m):\n    res = 1 % m\n    base = a % m\n    while n > 0:\n        if n % 2 == 1:\n            res = (res * base) % m\n        base = (base * base) % m\n        n //= 2\n    return res\n',
          tests: [
            { args: [2, 10, 1000], expected: 24 },
            { args: [3, 0, 7], expected: 1 },
            { args: [7, 13, 19], expected: 7 },
            { args: [5, 100, 13], expected: 1, hidden: true }
          ]
        },
        {
          id: 'c6_e3',
          title: 'Algorithme de Kadane (somme maximale en O(n))',
          difficulty: 2,
          fn: 'somme_max_sous_tableau',
          statement: 'Étant donné une liste non vide d\'entiers (positifs ou négatifs) `L`, écrire `somme_max_sous_tableau(L)` qui renvoie la somme maximale d\'une tranche contiguë non vide de `L`, en $O(n)$.',
          starter: 'def somme_max_sous_tableau(L):\n    pass\n',
          hint: 'Maintenez `courant = max(x, courant + x)` (meilleure somme se terminant à l\'indice courant) et `meilleur = max(meilleur, courant)`.',
          solution: 'def somme_max_sous_tableau(L):\n    courant = meilleur = L[0]\n    for x in L[1:]:\n        courant = max(x, courant + x)\n        if courant > meilleur:\n            meilleur = courant\n    return meilleur\n',
          tests: [
            { args: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]], expected: 6 },
            { args: [[-5, -2, -8]], expected: -2 },
            { args: [[1, 2, 3, 4]], expected: 10 },
            { args: [[5, -9, 6, -2, 3]], expected: 7, hidden: true }
          ]
        }
      ]
    },

    // =========================================================================
    // CHAPITRE 7 — NIVEAU 2-3
    // =========================================================================
    {
      id: 'ch7',
      num: 7,
      title: 'Récursivité & Diviser pour Régner',
      subtitle: 'Décomposer en sous-problèmes indépendants et trier en O(n log n)',
      level: 'Niveau 2 · Intermédiaire+',
      levelNum: 2,
      color: '#ea580c',
      duration: '40 min',
      objectives: [
        'Concevoir une fonction récursive fiable (cas de base + appel convergent)',
        'Comprendre la méthode Diviser pour Régner (Tri Fusion, Tri Rapide, Quickselect)',
        'Identifier l\'explosion combinatoire et la résoudre par mémoïsation'
      ],
      sections: [
        {
          title: '7.1 Les 3 piliers de la récursivité',
          content: `Une fonction récursive s'appelle elle-même sur une instance <strong>strictement plus petite</strong> :
          <ol>
            <li><strong>Cas de base</strong> : stoppe la récursion sans nouvel appel (sinon <code>RecursionError</code> !).</li>
            <li><strong>Relation de récurrence</strong> : exprime la solution à partir d'appels sur des sous-problèmes plus petits.</li>
            <li><strong>Terminaison</strong> : la taille décroît strictement vers le cas de base.</li>
          </ol>`,
          callout: {
            kind: 'warning',
            title: 'Attention aux appels redondants (Fibonacci)',
            text: '<code>fib(n) = fib(n-1) + fib(n-2)</code> naïf recalcule les mêmes valeurs un nombre exponentiel de fois ($O(\\varphi^n)$). La <strong>mémoïsation</strong> (dictionnaire ou <code>@lru_cache</code>) ramène instantanément la complexité à $O(n)$ !'
          },
          code: `def fusion(G, D):
    res, i, j = [], 0, 0
    while i < len(G) and j < len(D):
        if G[i] <= D[j]:
            res.append(G[i]); i += 1
        else:
            res.append(D[j]); j += 1
    res.extend(G[i:])
    res.extend(D[j:])
    return res

def tri_fusion(L):
    if len(L) <= 1:
        return L[:]
    m = len(L) // 2
    return fusion(tri_fusion(L[:m]), tri_fusion(L[m:]))

print(tri_fusion([38, 27, 43, 3, 9, 82, 10]))`
        },
        {
          title: '7.2 Diviser pour Régner & Relation de récurrence',
          content: `Le paradigme <strong>Diviser pour Régner</strong> suit 3 étapes : <em>Diviser</em> (couper en sous-problèmes), <em>Régner</em> (résoudre récursivement), <em>Combiner</em> (fusionner les solutions).
          Pour le tri fusion, $T(n) = 2T(n/2) + O(n) \\implies T(n) = O(n \\log n)$ dans <strong>tous les cas</strong> (pire cas inclus) et le tri est <strong>stable</strong>.`
        }
      ],
      exercises: [
        {
          id: 'c7_e1',
          title: 'Tri Fusion complet',
          difficulty: 2,
          fn: 'tri_fusion',
          statement: 'Implémenter `tri_fusion(L)` qui renvoie une nouvelle liste contenant les éléments de `L` triés par ordre croissant en $O(n\\log n)$, sans utiliser `sort()` ni `sorted()`.',
          starter: 'def fusion(g, d):\n    pass\n\ndef tri_fusion(L):\n    pass\n',
          hint: 'Cas de base : `if len(L) <= 1: return L[:]`. Coupez à `m = len(L) // 2`, triez chaque moitié et fusionnez en temps linéaire avec deux indices `i` et `j`.',
          solution: 'def fusion(g, d):\n    res = []\n    i = j = 0\n    while i < len(g) and j < len(d):\n        if g[i] <= d[j]:\n            res.append(g[i])\n            i += 1\n        else:\n            res.append(d[j])\n            j += 1\n    res.extend(g[i:])\n    res.extend(d[j:])\n    return res\n\ndef tri_fusion(L):\n    if len(L) <= 1:\n        return L[:]\n    m = len(L) // 2\n    return fusion(tri_fusion(L[:m]), tri_fusion(L[m:]))\n',
          tests: [
            { args: [[5, 2, 9, 1, 5, 6]], expected: [1, 2, 5, 5, 6, 9] },
            { args: [[]], expected: [] },
            { args: [[42]], expected: [42] },
            { args: [[3, -1, 0, -5, 2]], expected: [-5, -1, 0, 2, 3], hidden: true }
          ]
        },
        {
          id: 'c7_e2',
          title: 'Comptage d\'inversions (Diviser pour Régner)',
          difficulty: 3,
          fn: 'nb_inversions',
          statement: 'Une inversion dans une liste `L` est un couple d\'indices `(i, j)` tel que `i < j` et `L[i] > L[j]`. Écrire `nb_inversions(L)` renvoyant le nombre total d\'inversions (classique Mines-Ponts / X-ENS).',
          starter: 'def nb_inversions(L):\n    # Adaptez le tri fusion pour compter les inversions lors de la fusion !\n    pass\n',
          hint: 'Lors de la fusion de `g` et `d`, si `d[j] < g[i]`, alors `d[j]` forme une inversion avec `g[i]` et TOUS les éléments restants de `g` : ajoutez `len(g) - i` au compteur !',
          solution: 'def nb_inversions(L):\n    def aux(tab):\n        if len(tab) <= 1:\n            return tab[:], 0\n        m = len(tab) // 2\n        g, cg = aux(tab[:m])\n        d, cd = aux(tab[m:])\n        res = []\n        i = j = 0\n        inv = cg + cd\n        while i < len(g) and j < len(d):\n            if g[i] <= d[j]:\n                res.append(g[i]); i += 1\n            else:\n                res.append(d[j]); j += 1\n                inv += len(g) - i\n        res.extend(g[i:])\n        res.extend(d[j:])\n        return res, inv\n    return aux(L)[1]\n',
          tests: [
            { args: [[2, 4, 1, 3, 5]], expected: 3 },
            { args: [[1, 2, 3, 4]], expected: 0 },
            { args: [[4, 3, 2, 1]], expected: 6 },
            { args: [[5, 1, 4, 2, 8, 3]], expected: 7, hidden: true }
          ]
        },
        {
          id: 'c7_e3',
          title: 'Quickselect : k-ème plus petit élément',
          difficulty: 3,
          fn: 'quickselect',
          statement: 'Écrire `quickselect(L, k)` qui renvoie le `k`-ème plus petit élément de `L` (indice `0`-based : `k = 0` renvoie le minimum), en utilisant un partitionnement autour d\'un pivot (complexité moyenne $O(n)$).',
          starter: 'def quickselect(L, k):\n    pass\n',
          hint: 'Choisissez un pivot `p = L[len(L) // 2]`, partitionnez en `petits`, `egaux`, `grands`, et choisissez dans quel bloc poursuivre récursivement.',
          solution: 'def quickselect(L, k):\n    pivot = L[len(L) // 2]\n    petits = [x for x in L if x < pivot]\n    egaux = [x for x in L if x == pivot]\n    grands = [x for x in L if x > pivot]\n    if k < len(petits):\n        return quickselect(petits, k)\n    if k < len(petits) + len(egaux):\n        return pivot\n    return quickselect(grands, k - len(petits) - len(egaux))\n',
          tests: [
            { args: [[7, 10, 4, 3, 20, 15], 2], expected: 7 },
            { args: [[7, 10, 4, 3, 20, 15], 0], expected: 3 },
            { args: [[5, 5, 2, 9, 2], 3], expected: 5 },
            { args: [[12, 3, 5, 7, 4, 19, 26], 6], expected: 26, hidden: true }
          ]
        }
      ]
    },

    // =========================================================================
    // CHAPITRE 8 — NIVEAU 3
    // =========================================================================
    {
      id: 'ch8',
      num: 8,
      title: 'Piles, Files, Tas & POO',
      subtitle: 'Choisir la bonne structure de données pour dominer les concours',
      level: 'Niveau 3 · Avancé',
      levelNum: 3,
      color: '#0891b2',
      duration: '40 min',
      objectives: [
        'Implémenter et utiliser efficacement Piles (LIFO), Files (deque) et Tas binaires (heapq)',
        'Écrire des classes propres en Python (class, __init__, méthodes)',
        'Résoudre les problèmes de parenthésage, notation polonaise et files de priorité'
      ],
      sections: [
        {
          title: '8.1 Piles (LIFO) & Files (FIFO)',
          content: `<ul>
            <li><strong>Pile (Last In, First Out)</strong> : une <code>list</code> Python est parfaite car <code>append(x)</code> (empiler) et <code>pop()</code> (dépiler) sont en $O(1)$ amorti.</li>
            <li><strong>File (First In, First Out)</strong> : n'utilisez JAMAIS <code>L.pop(0)</code> (qui est en $O(n)$) ! Utilisez <code>collections.deque</code> dont <code>append()</code> et <code>popleft()</code> sont tous deux en <strong>$O(1)$</strong>.</li>
            <li><strong>Tas min (File de priorité)</strong> : <code>heapq.heappush</code> et <code>heapq.heappop</code> insèrent et extraient le minimum en <strong>$O(\log n)$</strong> (indispensable pour Dijkstra et Huffman).</li>
          </ul>`,
          code: `from collections import deque
import heapq

file = deque(["A", "B"])
file.append("C")
print("Défilé :", file.popleft())  # "A" en O(1)

tas = []
for val in [15, 4, 9, 2]:
    heapq.heappush(tas, val)
print("Min extrait :", heapq.heappop(tas))  # 2 en O(log n)`
        },
        {
          title: '8.2 Programmation Orientée Objet (POO) en CPGE',
          content: `Une classe regroupe des <strong>attributs</strong> (état) et des <strong>méthodes</strong> (comportements). Le premier paramètre de toute méthode est <code>self</code>, qui représente l'objet courant. Le constructeur s'appelle <code>__init__</code>.`,
          code: `class Pile:
    def __init__(self):
        self._data = []
    def est_vide(self):
        return len(self._data) == 0
    def empiler(self, x):
        self._data.append(x)
    def depiler(self):
        return self._data.pop()

p = Pile()
p.empiler(10); p.empiler(20)
print(p.depiler())  # 20`
        }
      ],
      exercises: [
        {
          id: 'c8_e1',
          title: 'Évaluateur de Notation Polonaise Inversée (RPN)',
          difficulty: 2,
          fn: 'evaluer_npi',
          statement: 'En Notation Polonaise Inversée, les opérateurs suivent leurs opérandes (ex : `["3", "4", "+", "2", "*"]` vaut `(3 + 4) * 2 = 14`). Écrire `evaluer_npi(tokens)` gérant `+`, `-`, `*`, `//` (attention à l\'ordre des opérandes pour `-` et `//` !).',
          starter: 'def evaluer_npi(tokens):\n    pile = []\n    pass\n',
          hint: 'Pour un opérateur, dépilez d\'abord l\'opérande de droite `b = pile.pop()`, puis celui de gauche `a = pile.pop()`, et empilez `a op b`.',
          solution: 'def evaluer_npi(tokens):\n    pile = []\n    for tok in tokens:\n        if tok in ("+", "-", "*", "//"):\n            b = pile.pop()\n            a = pile.pop()\n            if tok == "+": pile.append(a + b)\n            elif tok == "-": pile.append(a - b)\n            elif tok == "*": pile.append(a * b)\n            else: pile.append(a // b)\n        else:\n            pile.append(int(tok))\n    return pile[0]\n',
          tests: [
            { args: [['3', '4', '+', '2', '*']], expected: 14 },
            { args: [['10', '3', '-']], expected: 7 },
            { args: [['5', '1', '2', '+', '4', '*', '+', '3', '-']], expected: 14 },
            { args: [['20', '4', '//', '2', '+']], expected: 7, hidden: true }
          ]
        },
        {
          id: 'c8_e2',
          title: 'Parenthésage équilibré multi-délimiteurs',
          difficulty: 2,
          fn: 'est_bien_parenthesee',
          statement: 'Écrire `est_bien_parenthesee(expr)` qui vérifie que tous les délimiteurs `()`, `[]`, `{}` dans la chaîne `expr` sont correctement appariés et imbriqués (les autres caractères sont ignorés).',
          starter: 'def est_bien_parenthesee(expr):\n    pass\n',
          hint: 'Empilez chaque ouvrant. Pour chaque fermant, la pile doit être non vide et son sommet doit correspondre à l\'ouvrant associé. À la fin, la pile doit être vide !',
          solution: 'def est_bien_parenthesee(expr):\n    corresp = {")": "(", "]": "[", "}": "{"}\n    pile = []\n    for c in expr:\n        if c in "([{":\n            pile.append(c)\n        elif c in corresp:\n            if not pile or pile.pop() != corresp[c]:\n                return False\n    return len(pile) == 0\n',
          tests: [
            { args: ['([{}])'], expected: true },
            { args: ['([)]'], expected: false },
            { args: ['f(x[0] + {1, 2})'], expected: true },
            { args: ['((('], expected: false },
            { args: [')()'], expected: false, hidden: true }
          ]
        },
        {
          id: 'c8_e3',
          title: 'Tas binaire min à la main (percolation)',
          difficulty: 3,
          fn: 'tri_par_tas_manuel',
          statement: 'Sans utiliser `heapq` ni `sort`, implémentez un tas min binaire dans une liste (enfant gauche de `i` en `2*i+1`, droit en `2*i+2`, parent en `(i-1)//2`) pour écrire `tri_par_tas_manuel(L)` qui renvoie les éléments de `L` triés.',
          starter: 'def tri_par_tas_manuel(L):\n    tas = []\n    # 1. Insérez chaque élément avec percolation vers le haut\n    # 2. Extrayez le minimum n fois avec percolation vers le bas\n    pass\n',
          hint: 'Insertion : `tas.append(x)` puis échangez avec `(i-1)//2` tant que plus petit. Extraction : sauvegardez `tas[0]`, placez `tas.pop()` en `0`, puis descendez vers le plus petit fils.',
          solution: 'def tri_par_tas_manuel(L):\n    tas = []\n    for x in L:\n        tas.append(x)\n        i = len(tas) - 1\n        while i > 0:\n            p = (i - 1) // 2\n            if tas[i] < tas[p]:\n                tas[i], tas[p] = tas[p], tas[i]\n                i = p\n            else:\n                break\n    res = []\n    while tas:\n        res.append(tas[0])\n        dernier = tas.pop()\n        if tas:\n            tas[0] = dernier\n            i, n = 0, len(tas)\n            while True:\n                g, d, m = 2 * i + 1, 2 * i + 2, i\n                if g < n and tas[g] < tas[m]: m = g\n                if d < n and tas[d] < tas[m]: m = d\n                if m != i:\n                    tas[i], tas[m] = tas[m], tas[i]\n                    i = m\n                else:\n                    break\n    return res\n',
          tests: [
            { args: [[5, 1, 9, 3, 7, 2]], expected: [1, 2, 3, 5, 7, 9] },
            { args: [[]], expected: [] },
            { args: [[4, 4, 1, 1]], expected: [1, 1, 4, 4] },
            { args: [[10, -2, 0, 8, -5]], expected: [-5, -2, 0, 8, 10], hidden: true }
          ]
        }
      ]
    },

    // =========================================================================
    // CHAPITRE 9 — NIVEAU 3
    // =========================================================================
    {
      id: 'ch9',
      num: 9,
      title: 'Arbres Binaires & ABR',
      subtitle: 'Structures hiérarchiques, parcours récursifs et recherche en O(h)',
      level: 'Niveau 3 · Avancé',
      levelNum: 3,
      color: '#10b981',
      duration: '40 min',
      objectives: [
        'Manipuler des arbres binaires en tuples (val, gauche, droite) ou en objets',
        'Maîtriser les 4 parcours : préfixe, infixe, postfixe et largeur (BFS)',
        'Vérifier et exploiter la propriété d\'Arbre Binaire de Recherche (ABR)'
      ],
      sections: [
        {
          title: '9.1 Représentation et mesures fondamentales',
          content: `Aux concours, un arbre binaire est très souvent codé soit par une classe <code>Noeud(val, gauche, droite)</code>, soit par un triplet immuable <code>(val, gauche, droite)</code> où l'arbre vide est <code>None</code>.
          <ul>
            <li><strong>Taille</strong> : $T(\\emptyset) = 0$, $T(v, G, D) = 1 + T(G) + T(D)$.</li>
            <li><strong>Hauteur</strong> (convention : arbre vide de hauteur $-1$ ou $0$, lisez toujours la convention de l'énoncé !) : $H(v, G, D) = 1 + \\max(H(G), H(D))$.</li>
          </ul>`,
          code: `# Arbre représenté par (valeur, sous_arbre_gauche, sous_arbre_droit)
arbre = (10, (5, (2, None, None), (7, None, None)), (15, None, (20, None, None)))

def infixe(a):
    if a is None:
        return []
    val, g, d = a
    return infixe(g) + [val] + infixe(d)

print("Parcours infixe (trié car ABR !) :", infixe(arbre))`
        },
        {
          title: '9.2 Le piège classique de la validation d\'ABR',
          content: `Un arbre binaire est un <strong>ABR</strong> si pour <em>chaque</em> nœud de valeur $v$, <strong>toutes</strong> les valeurs du sous-arbre gauche sont $< v$ et <strong>toutes</strong> celles du sous-arbre droit sont $> v$.`,
          callout: {
            kind: 'warning',
            title: 'Erreur ultra-fréquente aux concours !',
            text: 'Vérifier uniquement <code>gauche.val < noeud.val < droite.val</code> est FAUX ! Contre-exemple : racine 10, fils gauche 5, petit-fils droit de 5 valant 12 (> 10 mais à gauche de 10 !). Il faut propager des bornes <code>(mini, maxi)</code> dans la récursion, ou vérifier que le parcours infixe est strictement croissant.'
          }
        }
      ],
      exercises: [
        {
          id: 'c9_e1',
          title: 'Parcours en largeur d\'un arbre binaire',
          difficulty: 2,
          fn: 'parcours_largeur',
          statement: 'Un arbre binaire est représenté par `None` (vide) ou `(val, gauche, droite)`. Écrire `parcours_largeur(arbre)` qui renvoie la liste des valeurs visitées niveau par niveau, de gauche à droite.',
          starter: 'from collections import deque\n\ndef parcours_largeur(arbre):\n    pass\n',
          hint: 'Si `arbre is None`, renvoyez `[]`. Mettez `arbre` dans une `deque`, puis tant qu\'elle n\'est pas vide, défilez `(v, g, d)`, ajoutez `v` au résultat et enfilez `g` puis `d` s\'ils ne sont pas `None`.',
          solution: 'from collections import deque\n\ndef parcours_largeur(arbre):\n    if arbre is None:\n        return []\n    res = []\n    file = deque([arbre])\n    while file:\n        v, g, d = file.popleft()\n        res.append(v)\n        if g is not None: file.append(g)\n        if d is not None: file.append(d)\n    return res\n',
          tests: [
            { args: [{ __tuple: [1, { __tuple: [2, { __tuple: [4, null, null] }, { __tuple: [5, null, null] }] }, { __tuple: [3, null, { __tuple: [6, null, null] }] }] }], expected: [1, 2, 3, 4, 5, 6] },
            { args: [null], expected: [] },
            { args: [{ __tuple: [42, null, null] }], expected: [42], hidden: true }
          ]
        },
        {
          id: 'c9_e2',
          title: 'Validation rigoureuse d\'un ABR',
          difficulty: 2,
          fn: 'est_abr',
          statement: 'Un arbre binaire est représenté par `None` ou `(val, gauche, droite)`. Écrire `est_abr(arbre)` qui renvoie `True` si et seulement si c\'est un ABR strict (toutes clés à gauche `< val`, toutes clés à droite `> val`).',
          starter: 'def est_abr(arbre):\n    # Attention au piège du petit-fils qui dépasse un ancêtre !\n    pass\n',
          hint: 'Utilisez une fonction auxiliaire `aux(a, mini, maxi)` initialisée avec `float("-inf")` et `float("inf")`.',
          solution: 'def est_abr(arbre):\n    def aux(a, lo, hi):\n        if a is None:\n            return True\n        v, g, d = a\n        if not (lo < v < hi):\n            return False\n        return aux(g, lo, v) and aux(d, v, hi)\n    return aux(arbre, float("-inf"), float("inf"))\n',
          tests: [
            { args: [{ __tuple: [10, { __tuple: [5, { __tuple: [2, null, null] }, { __tuple: [7, null, null] }] }, { __tuple: [15, null, null] }] }], expected: true },
            { args: [{ __tuple: [10, { __tuple: [5, null, { __tuple: [12, null, null] }] }, { __tuple: [15, null, null] }] }], expected: false },
            { args: [null], expected: true },
            { args: [{ __tuple: [5, { __tuple: [5, null, null] }, null] }], expected: false, hidden: true }
          ]
        },
        {
          id: 'c9_e3',
          title: 'Insertion fonctionnelle dans un ABR',
          difficulty: 2,
          fn: 'inserer_abr',
          statement: 'Écrire `inserer_abr(arbre, x)` qui renvoie un nouvel ABR (en tuples `(val, g, d)`) obtenu en insérant `x` (sans doublon : si `x` est déjà présent, renvoyer l\'arbre inchangé).',
          starter: 'def inserer_abr(arbre, x):\n    pass\n',
          hint: 'Si `arbre is None`, renvoyez `(x, None, None)`. Sinon comparez `x` à `v` et reconstruisez `(v, inserer_abr(g, x), d)` ou `(v, g, inserer_abr(d, x))`.',
          solution: 'def inserer_abr(arbre, x):\n    if arbre is None:\n        return (x, None, None)\n    v, g, d = arbre\n    if x < v:\n        return (v, inserer_abr(g, x), d)\n    elif x > v:\n        return (v, g, inserer_abr(d, x))\n    return arbre\n',
          tests: [
            { args: [null, 10], expected: { __tuple: [10, null, null] } },
            { args: [{ __tuple: [10, null, null] }, 5], expected: { __tuple: [10, { __tuple: [5, null, null] }, null] } },
            { args: [{ __tuple: [10, { __tuple: [5, null, null] }, null] }, 15], expected: { __tuple: [10, { __tuple: [5, null, null] }, { __tuple: [15, null, null] }] } },
            { args: [{ __tuple: [10, null, null] }, 10], expected: { __tuple: [10, null, null] }, hidden: true }
          ]
        }
      ]
    },

    // =========================================================================
    // CHAPITRE 10 — NIVEAU 4 EXPERT
    // =========================================================================
    {
      id: 'ch10',
      num: 10,
      title: 'Graphes : BFS, DFS & Dijkstra',
      subtitle: 'Modéliser réseaux, labyrinthes et plus courts chemins',
      level: 'Niveau 4 · Expert Concours',
      levelNum: 4,
      color: '#2563eb',
      duration: '50 min',
      objectives: [
        'Choisir entre matrice et listes d\'adjacence selon la densité du graphe',
        'Implémenter BFS (plus court chemin non pondéré) et DFS 3-couleurs (cycles)',
        'Implémenter Dijkstra en O((V + E) log V) avec heapq'
      ],
      sections: [
        {
          title: '10.1 BFS vs DFS : le tableau de décision',
          content: `<table class="lesson-table">
            <thead><tr><th>Algorithme</th><th>Structure</th><th>Complexité</th><th>Usage privilégié</th></tr></thead>
            <tbody>
              <tr><td><strong>BFS (Largeur)</strong></td><td>File (<code>deque</code>)</td><td>$O(|V|+|E|)$</td><td>Plus court chemin en nombre d'arêtes, bipartition</td></tr>
              <tr><td><strong>DFS (Profondeur)</strong></td><td>Pile / Récursion</td><td>$O(|V|+|E|)$</td><td>Cycles, tri topologique, composantes fortement connexes</td></tr>
              <tr><td><strong>Dijkstra</strong></td><td>Tas min (<code>heapq</code>)</td><td>$O((|V|+|E|)\\log|V|)$</td><td>Plus court chemin à <strong>poids positifs ou nuls</strong></td></tr>
              <tr><td><strong>Floyd-Warshall</strong></td><td>Matrice DP</td><td>$O(|V|^3)$</td><td>Toutes paires de plus courts chemins</td></tr>
            </tbody>
          </table>`,
          code: `import heapq

def dijkstra(graphe, depart):
    """graphe[u] = liste de couples (voisin, poids >= 0)"""
    dist = {depart: 0}
    tas = [(0, depart)]
    while tas:
        d, u = heapq.heappop(tas)
        if d > dist.get(u, float('inf')):
            continue  # Entrée obsolète dans le tas !
        for v, w in graphe.get(u, []):
            nd = d + w
            if nd < dist.get(v, float('inf')):
                dist[v] = nd
                heapq.heappush(tas, (nd, v))
    return dist

G = {0: [(1, 4), (2, 1)], 1: [(3, 1)], 2: [(1, 2), (3, 5)], 3: []}
print(dijkstra(G, 0))  # {0: 0, 2: 1, 1: 3, 3: 4}`
        },
        {
          title: '10.2 Détection de cycle dans un graphe orienté (3 couleurs)',
          content: `Attention : dans un graphe <strong>orienté</strong>, rencontrer un sommet déjà visité ne prouve PAS l'existence d'un cycle (exemple : losange $A \\to B, A \\to C, B \\to D, C \\to D$). Il faut distinguer 3 états : <code>0</code> (non visité), <code>1</code> (en cours d'exploration sur la pile d'appels courante), <code>2</code> (terminé). Il y a cycle si et seulement si une arête mène vers un sommet dans l'état <code>1</code> !`
        }
      ],
      exercises: [
        {
          id: 'c10_e1',
          title: 'Distances minimales par BFS',
          difficulty: 2,
          fn: 'distances_bfs',
          statement: 'On donne un graphe non pondéré sous forme de liste d\'adjacence `adj` (liste de taille $n$, `adj[u]` contient les voisins de `u`) et un sommet `depart`. Écrire `distances_bfs(adj, depart)` renvoyant la liste `dist` de taille $n$ où `dist[v]` est la distance minimale depuis `depart`, ou `-1` si `v` est inaccessible.',
          starter: 'from collections import deque\n\ndef distances_bfs(adj, depart):\n    pass\n',
          hint: 'Initialisez `dist = [-1] * len(adj)`, `dist[depart] = 0`, enfilez `depart`, puis pour chaque voisin `v` non encore visité (`dist[v] == -1`), posez `dist[v] = dist[u] + 1` et enfilez `v`.',
          solution: 'from collections import deque\n\ndef distances_bfs(adj, depart):\n    dist = [-1] * len(adj)\n    dist[depart] = 0\n    q = deque([depart])\n    while q:\n        u = q.popleft()\n        for v in adj[u]:\n            if dist[v] == -1:\n                dist[v] = dist[u] + 1\n                q.append(v)\n    return dist\n',
          tests: [
            { args: [[[1, 2], [0, 3], [0, 3], [1, 2], []], 0], expected: [0, 1, 1, 2, -1] },
            { args: [[[1], [2], [3], []], 0], expected: [0, 1, 2, 3] },
            { args: [[[]], 0], expected: [0], hidden: true }
          ]
        },
        {
          id: 'c10_e2',
          title: 'Détection de cycle dans un graphe orienté (DFS 3 couleurs)',
          difficulty: 3,
          fn: 'a_cycle_oriente',
          statement: 'Écrire `a_cycle_oriente(adj)` qui prend un graphe orienté `adj` (liste d\'adjacence sur $0 \\dots n-1$) et renvoie `True` s\'il contient au moins un circuit (cycle orienté), `False` sinon (DAG).',
          starter: 'def a_cycle_oriente(adj):\n    # Utilisez 3 états : 0 = blanc, 1 = gris (en cours), 2 = noir (terminé)\n    pass\n',
          hint: 'Lancez un DFS depuis chaque sommet blanc `u`. Passez-le en gris (`1`), explorez ses voisins (si un voisin est gris -> cycle !), puis passez-le en noir (`2`).',
          solution: 'def a_cycle_oriente(adj):\n    n = len(adj)\n    etat = [0] * n\n    def dfs(u):\n        etat[u] = 1\n        for v in adj[u]:\n            if etat[v] == 1:\n                return True\n            if etat[v] == 0 and dfs(v):\n                return True\n        etat[u] = 2\n        return False\n    for u in range(n):\n        if etat[u] == 0 and dfs(u):\n            return True\n    return False\n',
          tests: [
            { args: [[[1, 2], [3], [3], []]], expected: false },
            { args: [[[1], [2], [0]]], expected: true },
            { args: [[[1], [2], [1]]], expected: true },
            { args: [[[], [2], [3], []]], expected: false, hidden: true }
          ]
        },
        {
          id: 'c10_e3',
          title: 'Algorithme de Dijkstra (plus court chemin pondéré)',
          difficulty: 3,
          fn: 'dijkstra_dist',
          statement: 'On donne un graphe pondéré `adj` (liste de taille $n$, `adj[u]` contient des couples `(v, poids)` avec `poids >= 0`), un sommet `depart` et un sommet `arrivee`. Écrire `dijkstra_dist(adj, depart, arrivee)` qui renvoie la distance minimale, ou `-1` si `arrivee` est inaccessible.',
          starter: 'import heapq\n\ndef dijkstra_dist(adj, depart, arrivee):\n    pass\n',
          hint: 'Utilisez `dist = [float("inf")] * len(adj)`, `tas = [(0, depart)]`, et ignorez les paires `(d, u)` où `d > dist[u]`.',
          solution: 'import heapq\n\ndef dijkstra_dist(adj, depart, arrivee):\n    n = len(adj)\n    INF = float("inf")\n    dist = [INF] * n\n    dist[depart] = 0\n    tas = [(0, depart)]\n    while tas:\n        d, u = heapq.heappop(tas)\n        if u == arrivee:\n            return d\n        if d > dist[u]:\n            continue\n        for v, w in adj[u]:\n            nd = d + w\n            if nd < dist[v]:\n                dist[v] = nd\n                heapq.heappush(tas, (nd, v))\n    return -1\n',
          tests: [
            { args: [[[[1, 4], [2, 1]], [[3, 1]], [[1, 2], [3, 5]], []], 0, 3], expected: 4 },
            { args: [[[[1, 10]], [], []], 0, 2], expected: -1 },
            { args: [[[[1, 2], [2, 8]], [[2, 3], [3, 7]], [[3, 1]], []], 0, 3], expected: 6, hidden: true }
          ]
        }
      ]
    },

    // =========================================================================
    // CHAPITRE 11 — NIVEAU 4 EXPERT
    // =========================================================================
    {
      id: 'ch11',
      num: 11,
      title: 'Programmation Dynamique, Gloutons & Backtracking',
      subtitle: 'Les 3 paradigmes d\'optimisation combinatoire des concours X-ENS / Mines',
      level: 'Niveau 4 · Expert Concours',
      levelNum: 4,
      color: '#be123c',
      duration: '50 min',
      objectives: [
        'Savoir quand un algorithme glouton échoue et passer en programmation dynamique',
        'Formuler un état DP, une relation de récurrence et choisir Top-Down vs Bottom-Up',
        'Écrire un algorithme de Backtracking propre avec élagage'
      ],
      sections: [
        {
          title: '11.1 Glouton vs Programmation Dynamique',
          content: `Un algorithme <strong>glouton</strong> fait à chaque étape le choix qui semble localement meilleur sans jamais revenir en arrière. Il est rapide mais <strong>pas toujours optimal</strong> !
          <em>Exemple célèbre</em> : rendre 6 € avec des pièces <code>[1, 3, 4]</code>. Le glouton choisit <code>4 + 1 + 1</code> (3 pièces), alors que l'optimal est <code>3 + 3</code> (2 pièces) !
          La <strong>programmation dynamique (DP)</strong> résout exactement ce problème en mémorisant les solutions des sous-problèmes qui se chevauchent.`,
          code: `# Rendu de monnaie optimal en DP Bottom-Up : O(montant * nb_pieces)
def rendu_dp(pieces, montant):
    INF = montant + 1
    dp = [INF] * (montant + 1)
    dp[0] = 0
    for s in range(1, montant + 1):
        for p in pieces:
            if p <= s and dp[s - p] + 1 < dp[s]:
                dp[s] = dp[s - p] + 1
    return dp[montant] if dp[montant] < INF else -1

print(rendu_dp([1, 3, 4], 6))  # 2 (et non 3 !)`
        },
        {
          title: '11.2 Backtracking (Retour sur trace)',
          content: `Pour explorer toutes les configurations valides (N-Reines, Sudoku, coloriage), on construit la solution pas à pas : on <strong>choisit</strong> une option, on <strong>explore</strong> récursivement, puis on <strong>annule le choix</strong> (backtrack) pour essayer l'option suivante. L'élagage précoce des branches invalides divise le temps par des ordres de grandeur.`
        }
      ],
      exercises: [
        {
          id: 'c11_e1',
          title: 'Rendu de monnaie minimal (DP)',
          difficulty: 2,
          fn: 'rendu_minimal',
          statement: 'Écrire `rendu_minimal(pieces, montant)` qui renvoie le nombre minimal de pièces nécessaires pour former `montant` (chaque pièce utilisable en quantité illimitée), ou `-1` si c\'est impossible.',
          starter: 'def rendu_minimal(pieces, montant):\n    pass\n',
          hint: 'Tableau `dp` de taille `montant + 1` initialisé à `float("inf")` avec `dp[0] = 0`, et `dp[s] = min(dp[s], dp[s - p] + 1)`.',
          solution: 'def rendu_minimal(pieces, montant):\n    INF = montant + 1\n    dp = [INF] * (montant + 1)\n    dp[0] = 0\n    for s in range(1, montant + 1):\n        for p in pieces:\n            if p <= s and dp[s - p] + 1 < dp[s]:\n                dp[s] = dp[s - p] + 1\n    return dp[montant] if dp[montant] < INF else -1\n',
          tests: [
            { args: [[1, 3, 4], 6], expected: 2 },
            { args: [[2, 5], 3], expected: -1 },
            { args: [[1, 2, 5, 10], 27], expected: 4 },
            { args: [[1, 5, 10], 0], expected: 0, hidden: true }
          ]
        },
        {
          id: 'c11_e2',
          title: 'Sac à dos 0/1 (Knapsack DP)',
          difficulty: 3,
          fn: 'sac_a_dos',
          statement: 'On dispose de $n$ objets de poids `poids[i]` et de valeurs `valeurs[i]`, et d\'un sac de capacité maximale `capacite`. Chaque objet peut être pris au plus une fois. Écrire `sac_a_dos(poids, valeurs, capacite)` renvoyant la valeur maximale atteignable.',
          starter: 'def sac_a_dos(poids, valeurs, capacite):\n    pass\n',
          hint: 'Avec un tableau 1D `dp` de taille `capacite + 1`, parcourez les capacités **à l\'envers** (`range(capacite, p - 1, -1)`) pour ne pas utiliser un même objet deux fois !',
          solution: 'def sac_a_dos(poids, valeurs, capacite):\n    dp = [0] * (capacite + 1)\n    for p, v in zip(poids, valeurs):\n        for c in range(capacite, p - 1, -1):\n            if dp[c - p] + v > dp[c]:\n                dp[c] = dp[c - p] + v\n    return dp[capacite]\n',
          tests: [
            { args: [[2, 3, 4, 5], [3, 4, 5, 6], 5], expected: 7 },
            { args: [[1, 2, 3], [6, 10, 12], 5], expected: 22 },
            { args: [[10], [100], 5], expected: 0 },
            { args: [[2, 2, 6, 5, 4], [6, 3, 5, 4, 6], 10], expected: 15, hidden: true }
          ]
        },
        {
          id: 'c11_e3',
          title: 'Problème des N-Reines (Backtracking)',
          difficulty: 3,
          fn: 'nb_solutions_reines',
          statement: 'Écrire `nb_solutions_reines(n)` qui renvoie le nombre de façons de placer `n` reines sur un échiquier $n \\times n$ sans que deux reines ne s\'attaquent (même ligne, colonne ou diagonale).',
          starter: 'def nb_solutions_reines(n):\n    pass\n',
          hint: 'Placez une reine par ligne `r`, en maintenant 3 ensembles occupés : `cols`, `diag1` (`r - c`), et `diag2` (`r + c`).',
          solution: 'def nb_solutions_reines(n):\n    cols, d1, d2 = set(), set(), set()\n    def backtrack(r):\n        if r == n:\n            return 1\n        total = 0\n        for c in range(n):\n            if c not in cols and (r - c) not in d1 and (r + c) not in d2:\n                cols.add(c); d1.add(r - c); d2.add(r + c)\n                total += backtrack(r + 1)\n                cols.remove(c); d1.remove(r - c); d2.remove(r + c)\n        return total\n    return backtrack(0)\n',
          tests: [
            { args: [1], expected: 1 },
            { args: [4], expected: 2 },
            { args: [5], expected: 10 },
            { args: [6], expected: 4, hidden: true },
            { args: [8], expected: 92, hidden: true }
          ]
        }
      ]
    },

    // =========================================================================
    // CHAPITRE 12 — NIVEAU 4 EXPERT
    // =========================================================================
    {
      id: 'ch12',
      num: 12,
      title: 'Calcul Numérique, Matrices & Bases de Données',
      subtitle: 'Analyse numérique (Newton, Euler, RK4, Gauss) & algèbre relationnelle',
      level: 'Niveau 4 · Expert Concours',
      levelNum: 4,
      color: '#0f766e',
      duration: '45 min',
      objectives: [
        'Maîtriser Newton-Raphson, Simpson, Euler explicite et Runge-Kutta d\'ordre 4',
        'Résoudre un système linéaire AX = B par Pivot de Gauss avec pivot partiel',
        'Exprimer sélection, projection et jointure sur des tables en Python'
      ],
      sections: [
        {
          title: '12.1 Newton-Raphson & EDO (Euler / RK4)',
          content: `<ul>
            <li><strong>Newton-Raphson</strong> pour $f(x) = 0$ : $x_{k+1} = x_k - \\frac{f(x_k)}{f'(x_k)}$ (convergence <em>quadratique</em> : le nombre de décimales exactes double à chaque itération !).</li>
            <li><strong>Euler explicite</strong> pour $y'(t) = F(t, y(t))$ au pas $h$ : $y_{k+1} = y_k + h \\cdot F(t_k, y_k)$ (ordre 1 : erreur globale en $O(h)$).</li>
            <li><strong>RK4</strong> : moyenne pondérée de 4 pentes $k_1, k_2, k_3, k_4$ (ordre 4 : erreur globale en $O(h^4)$, redoutablement précis !).</li>
          </ul>`,
          code: `# Résolution de y' = -y, y(0) = 1 sur [0, 1] par Euler explicite
def euler(F, t0, y0, t_fin, n):
    h = (t_fin - t0) / n
    t, y = t0, y0
    for _ in range(n):
        y = y + h * F(t, y)
        t = t + h
    return y

import math
print("Euler (n=100) :", round(euler(lambda t, y: -y, 0, 1, 1, 100), 6))
print("Exact e^(-1)  :", round(math.exp(-1), 6))`
        },
        {
          title: '12.2 Pivot de Gauss avec pivot partiel',
          content: `Pour résoudre $AX = B$ en $O(n^3)$ sans erreur d'arrondi catastrophique, à l'étape $k$ on choisit toujours dans la colonne $k$ (lignes $k \\dots n-1$) le <strong>pivot de plus grande valeur absolue</strong> (<em>pivot partiel</em>), on permute les lignes, on élimine sous la diagonale, puis on effectue la <strong>remontée triangulaire</strong>.`
        }
      ],
      exercises: [
        {
          id: 'c12_e1',
          title: 'Méthode de Newton-Raphson',
          difficulty: 2,
          fn: 'newton',
          tol: 1e-6,
          statement: 'Écrire `newton(f, df, x0, eps)` qui applique la méthode de Newton-Raphson pour approcher un zéro de `f` (de dérivée `df`) en partant de `x0`, et s\'arrête dès que $|x_{k+1} - x_k| < \\text{eps}$ (ou `abs(f(x)) < eps`).',
          starter: 'def newton(f, df, x0, eps=1e-9):\n    pass\n',
          hint: 'À chaque étape : `x_suiv = x - f(x) / df(x)`. Testez la convergence `abs(x_suiv - x) < eps`.',
          solution: 'def newton(f, df, x0, eps=1e-9):\n    x = float(x0)\n    for _ in range(1000):\n        fx = f(x)\n        if abs(fx) < eps:\n            return x\n        x_suiv = x - fx / df(x)\n        if abs(x_suiv - x) < eps:\n            return x_suiv\n        x = x_suiv\n    return x\n',
          tests: [
            { code: 'newton(lambda x: x*x - 2, lambda x: 2*x, 1.5, 1e-9)', expected: Math.SQRT2 },
            { code: 'newton(lambda x: x**3 - 27, lambda x: 3*x*x, 5.0, 1e-9)', expected: 3.0 },
            { code: 'newton(lambda x: x*x - 9, lambda x: 2*x, 1.0, 1e-9)', expected: 3.0, hidden: true }
          ]
        },
        {
          id: 'c12_e2',
          title: 'Méthode de Simpson (intégration numérique O(h⁴))',
          difficulty: 2,
          fn: 'simpson',
          tol: 1e-5,
          statement: 'Écrire `simpson(f, a, b, n)` qui approche $\\int_a^b f(x)\\,dx$ par la méthode de Simpson composite sur `n` sous-intervalles (avec `n` pair) : $\\frac{h}{3}[f(a) + f(b) + 4\\sum_{k \\text{ impair}} f(x_k) + 2\\sum_{k \\text{ pair}} f(x_k)]$.',
          starter: 'def simpson(f, a, b, n):\n    pass\n',
          hint: 'Posez `h = (b - a) / n`, puis sommez pour `k` de `1` à `n - 1` avec coefficient `4` si `k % 2 == 1`, sinon `2`.',
          solution: 'def simpson(f, a, b, n):\n    h = (b - a) / n\n    s = f(a) + f(b)\n    for k in range(1, n):\n        coeff = 4 if k % 2 == 1 else 2\n        s += coeff * f(a + k * h)\n    return s * h / 3\n',
          tests: [
            { code: 'simpson(lambda x: x**3, 0, 1, 10)', expected: 0.25 },
            { code: 'simpson(lambda x: x**2, 0, 3, 20)', expected: 9.0 },
            { code: 'simpson(lambda x: 1 / (1 + x*x), 0, 1, 20)', expected: Math.PI / 4, hidden: true }
          ]
        },
        {
          id: 'c12_e3',
          title: 'Pivot de Gauss avec pivot partiel',
          difficulty: 3,
          fn: 'gauss',
          tol: 1e-5,
          statement: 'Écrire `gauss(A, B)` qui résout le système linéaire $AX = B$ (matrice carrée inversible `A` et vecteur `B`, sans modifier `A` ni `B`) par élimination de Gauss avec pivot partiel, et renvoie la liste solution `X`.',
          starter: 'def gauss(A, B):\n    # Travaillez sur une copie de A et B !\n    pass\n',
          hint: 'Copiez `M = [ligne[:] for ligne in A]` et `Y = B[:]`. Pour chaque colonne `k`, trouvez `p` maximisant `abs(M[i][k])`, échangez les lignes `k` et `p`, éliminez `i > k`, puis faites la remontée.',
          solution: 'def gauss(A, B):\n    n = len(A)\n    M = [ligne[:] for ligne in A]\n    Y = B[:]\n    for k in range(n):\n        p = max(range(k, n), key=lambda i: abs(M[i][k]))\n        M[k], M[p] = M[p], M[k]\n        Y[k], Y[p] = Y[p], Y[k]\n        for i in range(k + 1, n):\n            fact = M[i][k] / M[k][k]\n            for j in range(k, n):\n                M[i][j] -= fact * M[k][j]\n            Y[i] -= fact * Y[k]\n    X = [0.0] * n\n    for i in range(n - 1, -1, -1):\n        s = sum(M[i][j] * X[j] for j in range(i + 1, n))\n        X[i] = (Y[i] - s) / M[i][i]\n    return X\n',
          tests: [
            { args: [[[2, 1], [1, 3]], [5, 10]], expected: [1.0, 3.0] },
            { args: [[[0, 1], [1, 1]], [2, 5]], expected: [3.0, 2.0] },
            { args: [[[2, 1, -1], [-3, -1, 2], [-2, 1, 2]], [8, -11, -3]], expected: [2.0, 3.0, -1.0], hidden: true }
          ]
        }
      ]
    }
  ];
});

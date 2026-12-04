// PyPrépa Major — Contrôleur UI Principal, Éditeur Python Coloré & Gestion de Progression

(function () {
  'use strict';

  const Py = window.PyEngine;
  const COURSE = window.COURSE_DATA || [];
  const CONCOURS = [
    ...(window.CONCOURS_PART1 || []),
    ...(window.CONCOURS_PART2 || []),
    ...(window.CONCOURS_PART3 || [])
  ];
  const ACTIVITIES = window.ACTIVITIES_DATA || { games: [], debugs: [], quizzes: [] };

  const CONCOURS_COLORS = {
    'X-ENS': '#b45309',
    'Mines-Ponts': '#e11d48',
    'Centrale-Supélec': '#2563eb',
    'CCINP': '#059669',
    'e3a-Polytech': '#0284c7',
    'Banque PT': '#0d9488',
    'Agro-Véto': '#15803d',
    'BCE/ECRICOME': '#ea580c'
  };

  const SANDBOX_TEMPLATES = [
    {
      name: 'Benchmark Tri Fusion vs Insertion',
      code: `# Comparez le nombre d'opérations entre O(n²) et O(n log n) !
import random
random.seed(42)
L = [random.randint(1, 500) for _ in range(80)]

def tri_insertion(A):
    A = A[:]
    comp = 0
    for i in range(1, len(A)):
        cle = A[i]
        j = i - 1
        while j >= 0 and A[j] > cle:
            comp += 1
            A[j + 1] = A[j]
            j -= 1
        A[j + 1] = cle
    return comp

def tri_fusion(A):
    comp = [0]
    def aux(T):
        if len(T) <= 1: return T[:]
        m = len(T) // 2
        g, d = aux(T[:m]), aux(T[m:])
        res, i, j = [], 0, 0
        while i < len(g) and j < len(d):
            comp[0] += 1
            if g[i] <= d[j]: res.append(g[i]); i += 1
            else: res.append(d[j]); j += 1
        return res + g[i:] + d[j:]
    aux(A)
    return comp[0]

print(f"n = {len(L)} éléments aléatoires :")
print(f"• Tri insertion : {tri_insertion(L)} comparaisons")
print(f"• Tri fusion    : {tri_fusion(L)} comparaisons")
`
    },
    {
      name: 'Dijkstra pas à pas',
      code: `import heapq

graphe = {
    "Paris": [("Lyon", 465), ("Lille", 225), ("Rennes", 350)],
    "Lille": [("Paris", 225), ("Strasbourg", 525)],
    "Lyon": [("Paris", 465), ("Marseille", 315), ("Strasbourg", 490)],
    "Rennes": [("Paris", 350), ("Bordeaux", 460)],
    "Bordeaux": [("Rennes", 460), ("Marseille", 645)],
    "Strasbourg": [("Lille", 525), ("Lyon", 490)],
    "Marseille": [("Lyon", 315), ("Bordeaux", 645)]
}

def dijkstra(G, dep):
    dist = {dep: 0}
    tas = [(0, dep)]
    while tas:
        d, u = heapq.heappop(tas)
        if d > dist.get(u, float("inf")):
            continue
        print(f"Sommet fixé : {u:11} (dist = {d} km)")
        for v, w in G[u]:
            if d + w < dist.get(v, float("inf")):
                dist[v] = d + w
                heapq.heappush(tas, (d + w, v))
    return dist

print("Distances depuis Paris :", dijkstra(graphe, "Paris"))
`
    },
    {
      name: 'Triangle de Sierpiński (Règle 30 / 90)',
      code: `# Automate cellulaire 1D — Règle 90 (Fractale de Sierpiński)
n = 33
ligne = [0] * n
ligne[n // 2] = 1

for etape in range(16):
    print("".join("█" if c else " " for c in ligne))
    suiv = [0] * n
    for i in range(n):
        g = ligne[i - 1] if i > 0 else 0
        d = ligne[i + 1] if i + 1 < n else 0
        suiv[i] = g ^ d   # Règle 90 = XOR des 2 voisins !
    ligne = suiv
`
    },
    {
      name: 'EDO : Euler vs RK4 sur y\' = y',
      code: `import math

def euler(F, t0, y0, t1, n):
    h = (t1 - t0) / n
    t, y = t0, y0
    for _ in range(n):
        y += h * F(t, y)
        t += h
    return y

def rk4(F, t0, y0, t1, n):
    h = (t1 - t0) / n
    t, y = t0, y0
    for _ in range(n):
        k1 = F(t, y)
        k2 = F(t + h/2, y + h*k1/2)
        k3 = F(t + h/2, y + h*k2/2)
        k4 = F(t + h, y + h*k3)
        y += (h / 6) * (k1 + 2*k2 + 2*k3 + k4)
        t += h
    return y

exact = math.e
for n in [5, 10, 50, 100]:
    ye = euler(lambda t, y: y, 0, 1, 1, n)
    yr = rk4(lambda t, y: y, 0, 1, 1, n)
    print(f"n={n:3} | err Euler = {abs(ye-exact):.6f} | err RK4 = {abs(yr-exact):.9f}")
`
    },
    {
      name: 'Mémoïsation @lru_cache',
      code: `from functools import lru_cache

@lru_cache
def fib(n):
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)

for k in [5, 10, 20, 30, 40]:
    print(f"F({k:2}) = {fib(k)}")
`
    },
    {
      name: 'Crible d\'Ératosthène',
      code: `def crible(n):
    prem = [True] * (n + 1)
    prem[0] = prem[1] = False
    p = 2
    while p * p <= n:
        if prem[p]:
            for m in range(p * p, n + 1, p):
                prem[m] = False
        p += 1
    return [i for i in range(2, n + 1) if prem[i]]

P = crible(150)
print(f"{len(P)} nombres premiers <= 150 :")
print(P)
`
    }
  ];

  // ============================================================
  // 1. PERSISTANCE LOCALSTORAGE (PROGRESSION, DRAFTS, STREAKS)
  // ============================================================
  const STORAGE_KEY = 'pyprepa_major_state_v1';

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          solved: parsed.solved || {},
          drafts: parsed.drafts || {},
          quizDone: parsed.quizDone || {},
          xp: parsed.xp || 0,
          streak: parsed.streak || 0
        };
      }
    } catch (_) {}
    return { solved: {}, drafts: {}, quizDone: {}, xp: 0, streak: 0 };
  }

  const progress = loadProgress();
  function saveProgress() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch (_) {}
  }

  function syncLiveCounters() {
    const ccCnt = document.getElementById('cc-solved-cnt');
    if (ccCnt) {
      const done = CONCOURS.filter(e => progress.solved[e.id]).length;
      ccCnt.textContent = `${done}/${CONCOURS.length}`;
    }
    const gSpan = document.querySelector('[data-sub="games"] span');
    if (gSpan) gSpan.textContent = `${ACTIVITIES.games.filter(g => progress.solved[g.id]).length}/${ACTIVITIES.games.length}`;
    const bSpan = document.querySelector('[data-sub="bugs"] span');
    if (bSpan) bSpan.textContent = `${ACTIVITIES.debugs.filter(d => progress.solved[d.id]).length}/${ACTIVITIES.debugs.length}`;
    const qSpan = document.querySelector('[data-sub="quiz"] span');
    if (qSpan) qSpan.textContent = `${ACTIVITIES.quizzes.filter(q => progress.solved[q.id]).length}/${ACTIVITIES.quizzes.length}`;
  }

  function markSolved(id, xpGain = 25) {
    if (!progress.solved[id]) {
      progress.solved[id] = Date.now();
      progress.xp += xpGain;
      progress.streak += 1;
      saveProgress();
      updateHeaderProgress();
      syncLiveCounters();
      return true;
    }
    return false;
  }

  function getTotalActivities() {
    const courseExCount = COURSE.reduce((acc, ch) => acc + ch.exercises.length, 0);
    return courseExCount + CONCOURS.length + ACTIVITIES.games.length + ACTIVITIES.debugs.length + ACTIVITIES.quizzes.length;
  }

  function getSolvedCount() {
    return Object.keys(progress.solved).length;
  }

  function getRankInfo(xp) {
    if (xp >= 2500) return { title: 'Major X-ENS', color: '#b45309' };
    if (xp >= 1400) return { title: 'Admissible Mines/Centrale', color: '#e11d48' };
    if (xp >= 750) return { title: 'Classe Étoile ★', color: '#2563eb' };
    if (xp >= 350) return { title: 'Spé Confirmé', color: '#059669' };
    if (xp >= 120) return { title: 'Sup Motivé', color: '#0d9488' };
    return { title: 'Bizuth Python', color: '#0284c7' };
  }

  // ============================================================
  // 2. FORMATAGE MATHÉMATIQUE & COLORATION SYNTAXIQUE PYTHON
  // ============================================================

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function renderMathExpr(tex) {
    let s = escapeHtml(tex);
    // Fractions \frac{a}{b}
    for (let k = 0; k < 3; k++) {
      s = s.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '<span class="m-frac"><span class="m-num">$1</span><span class="m-den">$2</span></span>');
      s = s.replace(/\\binom\{([^{}]+)\}\{([^{}]+)\}/g, '<span class="m-binom">(<span class="m-frac"><span class="m-num">$1</span><span class="m-den">$2</span></span>)</span>');
      s = s.replace(/\\sqrt\{([^{}]+)\}/g, '√(<span class="m-sqrt">$1</span>)');
      s = s.replace(/\\text\{([^{}]+)\}/g, '<span class="m-txt">$1</span>');
      s = s.replace(/\\underbrace\{([^{}]+)\}_\{([^{}]+)\}/g, '$1');
    }
    const symMap = [
      [/\\mathbb\{N\}/g, 'ℕ'], [/\\mathbb\{Z\}/g, 'ℤ'], [/\\mathbb\{R\}/g, 'ℝ'],
      [/\\mathcal\{B\}/g, 'ℬ'], [/\\emptyset/g, '∅'], [/\\infty/g, '∞'],
      [/\\sum/g, '∑'], [/\\prod/g, '∏'], [/\\int/g, '∫'],
      [/\\le/g, '≤'], [/\\ge/g, '≥'], [/\\ne/g, '≠'], [/\\approx/g, '≈'],
      [/\\equiv/g, '≡'], [/\\sim/g, '∼'], [/\\times/g, '×'], [/\\cdot/g, '·'],
      [/\\pm/g, '±'], [/\\in/g, '∈'], [/\\notin/g, '∉'], [/\\cap/g, '∩'], [/\\cup/g, '∪'],
      [/\\neg/g, '¬'], [/\\to/g, '→'], [/\\implies/g, '⇒'], [/\\iff/g, '⇔'],
      [/\\lfloor/g, '⌊'], [/\\rfloor/g, '⌋'], [/\\lceil/g, '⌈'], [/\\rceil/g, '⌉'],
      [/\\varphi/g, 'φ'], [/\\phi/g, 'φ'], [/\\pi/g, 'π'], [/\\Theta/g, 'Θ'],
      [/\\chi/g, 'χ'], [/\\mu/g, 'μ'], [/\\lambda/g, 'λ'], [/\\eps/g, 'ε'],
      [/\\dots/g, '…'], [/\\cdots/g, '⋯'], [/\\log/g, 'log'], [/\\ln/g, 'ln'],
      [/\\max/g, 'max'], [/\\min/g, 'min'], [/\\bmod/g, 'mod'], [/\\pmod\{([^{}]+)\}/g, '(mod $1)'],
      [/\\pmod\s+(\w+)/g, '(mod $1)'], [/\\,/g, ' '], [/\\\{/g, '{'], [/\\\}/g, '}'], [/\\%/g, '%'], [/\{,\}/g, ','],
      [/\\overrightarrow\{([^{}]+)\}/g, '<span class="m-vec">$1</span>'],
      [/\\bar\{([^{}]+)\}/g, '<span class="m-bar">$1</span>'],
      [/\\begin\{pmatrix\}([\s\S]*?)\\end\{pmatrix\}/g, '[(1,1),(1,0)]']
    ];
    for (const [re, rep] of symMap) s = s.replace(re, rep);
    s = s.replace(/\^\{([^{}]+)\}/g, '<sup>$1</sup>');
    s = s.replace(/_\{([^{}]+)\}/g, '<sub>$1</sub>');
    s = s.replace(/\^([A-Za-z0-9\-\+]+)/g, '<sup>$1</sup>');
    s = s.replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>');
    return `<span class="math-inline">${s}</span>`;
  }

  function formatProse(text) {
    if (!text) return '';
    // Preserve intentional HTML tags in course sections while formatting markdown/math in exercise statements
    let s = String(text);
    const hasBlockHtml = /<(div|ul|ol|li|table|thead|tbody|tr|th|td|p)\b/i.test(s);
    // Split out code ticks first
    const tokens = [];
    s = s.replace(/`([^`]+)`/g, (_, code) => {
      const idx = tokens.length;
      tokens.push(`<code class="inline-code">${escapeHtml(code)}</code>`);
      return `@@TOK${idx}@@`;
    });
    // Inline math $...$
    s = s.replace(/\$([^$]+)\$/g, (_, tex) => {
      const idx = tokens.length;
      tokens.push(renderMathExpr(tex));
      return `@@TOK${idx}@@`;
    });
    // Bold **...**
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    if (!hasBlockHtml) {
      s = s.replace(/\n/g, '<br>');
    } else if (s.includes('<table')) {
      s = s.replace(/<table/g, '<div class="table-scroll"><table').replace(/<\/table>/g, '</table></div>');
    }
    // Restore tokens
    s = s.replace(/@@TOK(\d+)@@/g, (_, i) => tokens[Number(i)]);
    return s;
  }

  const PY_KW = new Set([
    'False', 'None', 'True', 'and', 'as', 'assert', 'break', 'class', 'continue',
    'def', 'del', 'elif', 'else', 'except', 'finally', 'for', 'from', 'global',
    'if', 'import', 'in', 'is', 'lambda', 'nonlocal', 'not', 'or', 'pass',
    'raise', 'return', 'try', 'while', 'with', 'yield'
  ]);
  const PY_BUILTINS = new Set([
    'len', 'range', 'print', 'abs', 'min', 'max', 'sum', 'sorted', 'reversed',
    'enumerate', 'zip', 'map', 'filter', 'any', 'all', 'int', 'float', 'str',
    'bool', 'list', 'tuple', 'dict', 'set', 'chr', 'ord', 'round', 'pow',
    'divmod', 'isinstance', 'type', 'input', 'deque', 'heapq', 'math', 'bisect', 'lru_cache'
  ]);

  function highlightPython(code) {
    const src = String(code || '');
    let out = '';
    let i = 0;
    const n = src.length;
    let expectDefName = false;

    while (i < n) {
      const ch = src[i];
      // Comment
      if (ch === '#') {
        let j = i;
        while (j < n && src[j] !== '\n') j++;
        out += `<span class="tok-com">${escapeHtml(src.slice(i, j))}</span>`;
        i = j;
        continue;
      }
      // String (including f/r prefix and triple quotes)
      if (ch === '"' || ch === "'" || ((ch === 'f' || ch === 'r' || ch === 'F' || ch === 'R') && (src[i + 1] === '"' || src[i + 1] === "'"))) {
        let j = i;
        if (ch !== '"' && ch !== "'") j++;
        const q = src[j];
        const triple = src.slice(j, j + 3) === q.repeat(3);
        j += triple ? 3 : 1;
        while (j < n) {
          if (triple && src.slice(j, j + 3) === q.repeat(3)) { j += 3; break; }
          if (!triple && src[j] === '\\') { j += 2; continue; }
          if (!triple && (src[j] === q || src[j] === '\n')) { if (src[j] === q) j++; break; }
          j++;
        }
        out += `<span class="tok-str">${escapeHtml(src.slice(i, j))}</span>`;
        i = j;
        expectDefName = false;
        continue;
      }
      // Decorator
      if (ch === '@') {
        let j = i + 1;
        while (j < n && /[A-Za-z0-9_.]/.test(src[j])) j++;
        out += `<span class="tok-dec">${escapeHtml(src.slice(i, j))}</span>`;
        i = j;
        continue;
      }
      // Number
      if (/[0-9]/.test(ch)) {
        let j = i;
        while (j < n && /[0-9._eExXbBoO+-]/.test(src[j])) {
          if ((src[j] === '+' || src[j] === '-') && src[j - 1] !== 'e' && src[j - 1] !== 'E') break;
          j++;
        }
        out += `<span class="tok-num">${escapeHtml(src.slice(i, j))}</span>`;
        i = j;
        expectDefName = false;
        continue;
      }
      // Identifier / Keyword
      if (/[A-Za-z_\u00C0-\u024F]/.test(ch)) {
        let j = i;
        while (j < n && /[A-Za-z0-9_\u00C0-\u024F]/.test(src[j])) j++;
        const word = src.slice(i, j);
        if (PY_KW.has(word)) {
          out += `<span class="tok-kw">${escapeHtml(word)}</span>`;
          expectDefName = (word === 'def' || word === 'class');
        } else if (expectDefName) {
          out += `<span class="tok-fn">${escapeHtml(word)}</span>`;
          expectDefName = false;
        } else if (PY_BUILTINS.has(word)) {
          out += `<span class="tok-bi">${escapeHtml(word)}</span>`;
        } else {
          out += escapeHtml(word);
        }
        i = j;
        continue;
      }
      // Operators
      if ('+-*/%=<>!&|^~'.includes(ch)) {
        out += `<span class="tok-op">${escapeHtml(ch)}</span>`;
        i++;
        continue;
      }
      out += escapeHtml(ch);
      if (ch !== ' ' && ch !== '\t') expectDefName = false;
      i++;
    }
    return out + '\n';
  }

  // ============================================================
  // 3. COMPOSANT ÉDITEUR PYTHON SYNTAX-HIGHLIGHTED
  // ============================================================

  function createCodeEditor(mountEl, initialCode, { onChange, onRun, height = '240px' } = {}) {
    const quickKeys = [
      { label: '⇥ Tab', ins: '    ', move: 4 },
      { label: ':', ins: ':', move: 1 },
      { label: '( )', ins: '()', move: 1 },
      { label: '[ ]', ins: '[]', move: 1 },
      { label: '{ }', ins: '{}', move: 1 },
      { label: '=', ins: ' = ', move: 3 },
      { label: '==', ins: ' == ', move: 4 },
      { label: '_', ins: '_', move: 1 },
      { label: '" "', ins: '""', move: 1 },
      { label: '#', ins: '# ', move: 2 },
      { label: 'return', ins: 'return ', move: 7 }
    ];
    mountEl.innerHTML = `
      <div class="py-editor" style="min-height:${height}">
        <div class="py-gutter" aria-hidden="true"></div>
        <div class="py-code-wrap">
          <pre class="py-highlight" aria-hidden="true"></pre>
          <textarea class="py-textarea" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off"></textarea>
        </div>
      </div>
      <div class="py-quick-keys" aria-label="Raccourcis clavier Python">
        ${quickKeys.map((k, idx) => `<button class="qk-btn" data-qki="${idx}" type="button">${escapeHtml(k.label)}</button>`).join('')}
      </div>
    `;
    const gutter = mountEl.querySelector('.py-gutter');
    const pre = mountEl.querySelector('.py-highlight');
    const ta = mountEl.querySelector('.py-textarea');
    let errorLine = null;

    mountEl.querySelectorAll('.qk-btn').forEach(btn => {
      btn.addEventListener('mousedown', (e) => e.preventDefault());
      btn.onclick = () => {
        const k = quickKeys[Number(btn.dataset.qki)];
        const start = ta.selectionStart, end = ta.selectionEnd;
        const val = ta.value;
        ta.value = val.slice(0, start) + k.ins + val.slice(end);
        ta.selectionStart = ta.selectionEnd = start + k.move;
        ta.focus();
        errorLine = null;
        sync();
        if (onChange) onChange(ta.value);
      };
    });

    function sync() {
      const val = ta.value;
      pre.innerHTML = highlightPython(val);
      const count = val.split('\n').length;
      let gHtml = '';
      for (let i = 1; i <= count; i++) {
        gHtml += `<div class="py-ln ${errorLine === i ? 'py-ln-err' : ''}">${i}</div>`;
      }
      gutter.innerHTML = gHtml;
      // Auto-grow smoothly up to a sensible max
      const linesH = Math.max(parseInt(height, 10) || 240, count * 21 + 36);
      const capped = Math.min(linesH, 520);
      mountEl.querySelector('.py-editor').style.height = capped + 'px';
    }

    function syncScroll() {
      pre.scrollTop = ta.scrollTop;
      pre.scrollLeft = ta.scrollLeft;
      gutter.scrollTop = ta.scrollTop;
    }

    ta.value = initialCode || '';
    sync();

    ta.addEventListener('input', () => {
      errorLine = null;
      sync();
      if (onChange) onChange(ta.value);
    });
    ta.addEventListener('scroll', syncScroll);
    ta.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        if (onRun) onRun();
        return;
      }
      if (e.key === 'Tab') {
        e.preventDefault();
        const start = ta.selectionStart, end = ta.selectionEnd;
        const val = ta.value;
        if (e.shiftKey) {
          const lineStart = val.lastIndexOf('\n', start - 1) + 1;
          const lineText = val.slice(lineStart, end);
          const removed = lineText.startsWith('    ') ? 4 : lineText.startsWith('\t') ? 1 : 0;
          if (removed) {
            ta.value = val.slice(0, lineStart) + val.slice(lineStart + removed);
            ta.selectionStart = Math.max(lineStart, start - removed);
            ta.selectionEnd = Math.max(lineStart, end - removed);
          }
        } else {
          ta.value = val.slice(0, start) + '    ' + val.slice(end);
          ta.selectionStart = ta.selectionEnd = start + 4;
        }
        sync();
        if (onChange) onChange(ta.value);
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        const start = ta.selectionStart, end = ta.selectionEnd;
        const val = ta.value;
        const lineStart = val.lastIndexOf('\n', start - 1) + 1;
        const currentLine = val.slice(lineStart, start);
        const matchIndent = currentLine.match(/^(\s*)/);
        let indent = matchIndent ? matchIndent[1] : '';
        if (currentLine.trimEnd().endsWith(':')) indent += '    ';
        const insert = '\n' + indent;
        ta.value = val.slice(0, start) + insert + val.slice(end);
        ta.selectionStart = ta.selectionEnd = start + insert.length;
        sync();
        if (onChange) onChange(ta.value);
      }
    });

    return {
      getValue: () => ta.value,
      setValue: (v) => { ta.value = v; errorLine = null; sync(); },
      setErrorLine: (ln) => { errorLine = ln; sync(); },
      focus: () => ta.focus()
    };
  }

  // ============================================================
  // 4. STUDIO D'EXERCICE INTERACTIF (COURS / CONCOURS / BUGS / JEUX)
  // ============================================================

  function renderDifficultyStars(n) {
    return `<span class="stars" title="Difficulté ${n}/4">${'★'.repeat(n)}<span class="stars-dim">${'★'.repeat(4 - n)}</span></span>`;
  }

  function mountExerciseStudio(container, ex, options = {}) {
    const draft = progress.drafts[ex.id];
    const initialCode = draft !== undefined ? draft : ex.starter;
    const isSolved = !!progress.solved[ex.id];
    const accent = options.accent || (ex.concours ? CONCOURS_COLORS[ex.concours] : null) || ex.color || '#2563eb';
    const isDebug = !!options.isDebug;

    const badgesHtml = [];
    if (ex.concours) {
      badgesHtml.push(`<span class="tag-pill" style="--tag-c:${CONCOURS_COLORS[ex.concours] || '#2563eb'}">${ex.concours} · ${ex.year}</span>`);
    }
    if (ex.theme) badgesHtml.push(`<span class="tag-subtle">${ex.theme}</span>`);
    if (ex.category) badgesHtml.push(`<span class="tag-pill" style="--tag-c:#e11d48">Bug · ${ex.category}</span>`);
    if (ex.badge) badgesHtml.push(`<span class="tag-pill" style="--tag-c:${accent}">${ex.badge}</span>`);
    if (ex.complexity) badgesHtml.push(`<span class="tag-mono" title="Complexité visée">⏱ ${ex.complexity}</span>`);
    if (ex.difficulty) badgesHtml.push(renderDifficultyStars(ex.difficulty));

    container.innerHTML = `
      <div class="studio-card" style="--accent:${accent}">
        <div class="studio-head">
          <div class="studio-badges">${badgesHtml.join('')}</div>
          <div class="studio-title-row">
            <h2 class="studio-title">${escapeHtml(ex.title)}</h2>
            <span class="solved-pill ${isSolved ? '' : 'hidden'}" id="st-solved-badge">✓ Validé</span>
          </div>
          <div class="studio-statement">${formatProse(ex.statement || ex.bugDesc)}</div>
        </div>

        <div class="studio-toolbar">
          <div class="toolbar-left">
            <span class="file-tab"><span class="dot-py"></span>${ex.fn ? ex.fn + '.py' : 'solution.py'}</span>
            <span class="shortcut-hint">Ctrl+Entrée pour corriger</span>
          </div>
          <div class="toolbar-actions">
            <button class="btn-ghost" id="btn-hint" type="button">💡 Indice</button>
            <button class="btn-ghost" id="btn-sol" type="button">👁 Solution</button>
            <button class="btn-ghost" id="btn-reset" type="button">↺ Reset</button>
            <button class="btn-run" id="btn-run" type="button" style="--btn-c:${accent}">▶ ${isDebug ? 'Tester & Corriger le bug' : 'Exécuter & Corriger'}</button>
          </div>
        </div>

        <div id="st-editor"></div>

        <div id="st-hint-box" class="hint-drawer hidden">
          <strong>💡 Piste pédagogique :</strong> ${formatProse(ex.hint)}
        </div>

        <div id="st-sol-box" class="sol-drawer hidden">
          <div class="sol-head">
            <strong>Solution commentée de référence</strong>
            <button class="btn-mini" id="btn-copy-sol" type="button">Copier dans l'éditeur</button>
          </div>
          <pre class="code-static">${highlightPython(ex.solution)}</pre>
        </div>

        <div id="st-feedback" class="feedback-zone">
          <div class="feedback-placeholder">
            Écrivez votre fonction Python ci-dessus puis cliquez sur <strong>Exécuter &amp; Corriger</strong> (ou <code>Ctrl+Entrée</code>) pour lancer les tests automatiques et obtenir une correction détaillée de vos erreurs.
          </div>
        </div>

        ${options.onNext ? `<div class="studio-footer"><button class="btn-next" id="btn-next-ex" type="button">${options.nextLabel || 'Exercice suivant →'}</button></div>` : ''}
      </div>
    `;

    const editorEl = container.querySelector('#st-editor');
    const feedbackEl = container.querySelector('#st-feedback');
    const hintBox = container.querySelector('#st-hint-box');
    const solBox = container.querySelector('#st-sol-box');
    const solvedBadge = container.querySelector('#st-solved-badge');

    const editor = createCodeEditor(editorEl, initialCode, {
      height: options.editorHeight || '230px',
      onChange: (val) => {
        progress.drafts[ex.id] = val;
        saveProgress();
      },
      onRun: runTests
    });

    function runTests() {
      const code = editor.getValue();
      const report = Py.gradeExercise(code, ex);

      if (report.compileError) {
        editor.setErrorLine(report.compileError.line);
        feedbackEl.innerHTML = `
          <div class="diag-error">
            <div class="diag-head">
              <span class="err-badge">${escapeHtml(report.compileError.type)}</span>
              <span>${report.compileError.line ? `Ligne ${report.compileError.line}` : 'Erreur de compilation'} — ${escapeHtml(report.compileError.message)}</span>
            </div>
            <div class="diag-explain">
              <strong>Explication pédagogique :</strong> ${formatProse(report.compileError.explanation)}
            </div>
          </div>
        `;
        return;
      }

      const firstErr = report.results.find(r => !r.passed && r.errorLine);
      editor.setErrorLine(firstErr ? firstErr.errorLine : null);

      if (report.passed) {
        const newly = markSolved(ex.id, (ex.difficulty || 1) * 20);
        solvedBadge.classList.remove('hidden');
        if (options.onSolved) options.onSolved(ex.id);
        feedbackEl.innerHTML = `
          <div class="diag-success">
            <div class="diag-succ-title">🎉 Bravo ! Tous les tests (${report.passedCount}/${report.totalCount}) sont validés ! ${newly ? `<span class="xp-pop">+${(ex.difficulty || 1) * 20} XP</span>` : ''}</div>
            <div class="diag-meta">⚡ ${report.totalSteps.toLocaleString('fr-FR')} opérations Python · ${report.elapsedMs} ms</div>
          </div>
          ${renderTestsList(report)}
        `;
      } else {
        feedbackEl.innerHTML = `
          <div class="diag-partial">
            <div class="diag-part-title">🔎 ${report.passedCount}/${report.totalCount} tests réussis — Analysez les explications ci-dessous pour corriger votre code</div>
            <div class="diag-meta">⚡ ${report.totalSteps.toLocaleString('fr-FR')} opérations · ${report.elapsedMs} ms</div>
          </div>
          ${renderTestsList(report)}
        `;
      }
    }

    function renderTestsList(report) {
      let stdoutHtml = '';
      if (report.stdout && report.stdout.trim()) {
        stdoutHtml = `<div class="stdout-box"><div class="stdout-lbl">Sortie console (print)</div><pre>${escapeHtml(report.stdout)}</pre></div>`;
      }
      const rows = report.results.map(r => `
        <div class="test-row ${r.passed ? 'test-ok' : 'test-ko'}">
          <div class="test-top">
            <span class="test-ico">${r.passed ? '✓' : '✗'}</span>
            <code class="test-call">${escapeHtml(r.call)}</code>
            ${r.hidden ? '<span class="hidden-tag">Test caché</span>' : ''}
            <span class="test-ops">${r.steps} ops</span>
          </div>
          ${!r.passed ? `
            <div class="test-diff">
              <div><span class="diff-lbl">Attendu :</span> <code>${escapeHtml(r.expected)}</code></div>
              <div><span class="diff-lbl">Obtenu :</span> <code class="diff-got">${escapeHtml(r.got)}</code></div>
            </div>
          ` : ''}
          ${r.explanation ? `<div class="test-explain">${formatProse(r.explanation)}</div>` : ''}
        </div>
      `).join('');
      return stdoutHtml + `<div class="tests-list">${rows}</div>`;
    }

    container.querySelector('#btn-run').onclick = runTests;
    container.querySelector('#btn-hint').onclick = () => hintBox.classList.toggle('hidden');
    container.querySelector('#btn-sol').onclick = () => solBox.classList.toggle('hidden');
    container.querySelector('#btn-copy-sol').onclick = () => {
      editor.setValue(ex.solution);
      progress.drafts[ex.id] = ex.solution;
      saveProgress();
    };
    container.querySelector('#btn-reset').onclick = () => {
      editor.setValue(ex.starter);
      delete progress.drafts[ex.id];
      saveProgress();
      feedbackEl.innerHTML = `<div class="feedback-placeholder">Code réinitialisé.</div>`;
    };
    const nextBtn = container.querySelector('#btn-next-ex');
    if (nextBtn && options.onNext) nextBtn.onclick = options.onNext;

    return editor;
  }

  // ============================================================
  // 5. ÉTAT GLOBAL DE NAVIGATION
  // ============================================================

  const state = {
    tab: 'cours',            // 'cours' | 'concours' | 'labo' | 'sandbox'
    chapterId: COURSE[0] ? COURSE[0].id : 'ch1',
    courseExIdx: 0,
    concoursFilter: {
      search: '',
      concours: 'Tous',
      theme: 'Tous',
      diff: 'Tous',
      status: 'Tous'
    },
    selectedConcoursId: CONCOURS[0] ? CONCOURS[0].id : 'cc001',
    concoursMobileView: 'list', // 'list' | 'editor'
    concoursFiltersOpen: false,
    laboSub: 'games',        // 'games' | 'bugs' | 'quiz'
    selectedGameId: ACTIVITIES.games[0] ? ACTIVITIES.games[0].id : null,
    gameMobilePane: 'code',  // 'code' | 'board'
    selectedBugId: ACTIVITIES.debugs[0] ? ACTIVITIES.debugs[0].id : null,
    bugMobileView: 'list',   // 'list' | 'editor'
    bugCategory: 'Tous',
    quizFilter: 'Tous',
    quizIdx: 0,
    quizStreak: 0,
    sandboxCode: SANDBOX_TEMPLATES[0].code
  };

  function updateHeaderProgress() {
    const solved = getSolvedCount();
    const total = getTotalActivities();
    const pct = total ? Math.round((solved / total) * 100) : 0;
    const rank = getRankInfo(progress.xp);
    const pill = document.getElementById('hdr-progress');
    if (pill) {
      pill.innerHTML = `
        <span class="rank-dot" style="background:${rank.color}"></span>
        <span class="prog-txt"><strong>${solved}</strong>/${total}</span>
        <span class="prog-xp">${progress.xp} XP</span>
        <span class="prog-bar-mini"><span style="width:${pct}%;background:${rank.color}"></span></span>
      `;
    }
  }

  // ============================================================
  // 6. RENDU ONGLET 1 : COURS COMPLET (NIVEAU 0 -> EXPERT)
  // ============================================================

  function renderCoursTab(main) {
    window.GamesUI && window.GamesUI.stopActiveTimer();
    const ch = COURSE.find(c => c.id === state.chapterId) || COURSE[0];
    const chIdx = COURSE.indexOf(ch);
    const activeEx = ch.exercises[state.courseExIdx] || ch.exercises[0];

    const tiers = [
      { label: 'Niveau 0 · Débutant', match: c => c.levelNum === 0, color: '#2563eb' },
      { label: 'Niveau 1 · Fondamentaux', match: c => c.levelNum === 1, color: '#0d9488' },
      { label: 'Niveau 2 · Intermédiaire', match: c => c.levelNum === 2, color: '#d97706' },
      { label: 'Niveau 3 · Avancé', match: c => c.levelNum === 3, color: '#0891b2' },
      { label: 'Niveau 4 · Expert Concours', match: c => c.levelNum === 4, color: '#e11d48' }
    ];

    const railHtml = tiers.map(t => {
      const chs = COURSE.filter(t.match);
      return `
        <div class="tier-group">
          <div class="tier-lbl" style="color:${t.color}">${t.label}</div>
          ${chs.map(c => {
            const done = c.exercises.filter(e => progress.solved[e.id]).length;
            const active = c.id === ch.id;
            return `
              <button class="ch-nav-item ${active ? 'active' : ''}" data-ch="${c.id}" style="--ch-c:${c.color}" type="button">
                <span class="ch-num" style="background:${active ? c.color : 'transparent'};color:${active ? '#fff' : c.color};border-color:${c.color}">${c.num}</span>
                <span class="ch-nav-meta">
                  <span class="ch-nav-title">${escapeHtml(c.title)}</span>
                  <span class="ch-nav-sub">${done}/${c.exercises.length} exos ${done === c.exercises.length ? '✓' : ''}</span>
                </span>
              </button>
            `;
          }).join('')}
        </div>
      `;
    }).join('');

    const sectionsHtml = ch.sections.map((sec, sIdx) => `
      <section class="lesson-sec">
        <h3 class="lesson-sec-title">${escapeHtml(sec.title)}</h3>
        <div class="lesson-prose">${formatProse(sec.content)}</div>
        ${sec.callout ? `
          <div class="lesson-callout callout-${sec.callout.kind}">
            <div class="callout-title">${sec.callout.kind === 'warning' ? '⚠️' : '💡'} ${escapeHtml(sec.callout.title)}</div>
            <div>${formatProse(sec.callout.text)}</div>
          </div>
        ` : ''}
        ${sec.code ? `
          <div class="lesson-code-box">
            <div class="lesson-code-bar">
              <span>Exemple interactif Python</span>
              <button class="btn-mini-run" data-run-sec="${sIdx}" type="button">▶ Exécuter cet exemple</button>
            </div>
            <pre class="code-static">${highlightPython(sec.code)}</pre>
            <div class="snippet-out hidden" id="snip-out-${sIdx}"></div>
          </div>
        ` : ''}
      </section>
    `).join('');

    main.innerHTML = `
      <div class="cours-layout">
        <aside class="cours-rail">
          <div class="rail-header">
            <div class="rail-title">Programme CPGE Complet</div>
            <div class="rail-sub">12 chapitres · Niveau 0 → Expert</div>
          </div>
          <div class="rail-scroll">${railHtml}</div>
        </aside>

        <div class="cours-content">
          <div class="mobile-ch-select">
            <button class="mob-ch-arrow" id="mob-ch-prev" type="button" ${chIdx === 0 ? 'disabled' : ''} aria-label="Chapitre précédent">◀</button>
            <select id="mob-ch" aria-label="Choisir un chapitre">
              ${COURSE.map(c => {
                const done = c.exercises.filter(e => progress.solved[e.id]).length;
                return `<option value="${c.id}" ${c.id === ch.id ? 'selected' : ''}>Ch.${c.num} — ${escapeHtml(c.title)} (${done}/${c.exercises.length})</option>`;
              }).join('')}
            </select>
            <button class="mob-ch-arrow" id="mob-ch-next" type="button" ${chIdx === COURSE.length - 1 ? 'disabled' : ''} aria-label="Chapitre suivant">▶</button>
          </div>

          <header class="ch-banner" style="--ch-c:${ch.color}">
            <div class="ch-banner-top">
              <span class="tag-pill" style="--tag-c:${ch.color}">Chapitre ${ch.num} · ${ch.level}</span>
              <span class="tag-subtle">⏱ ${ch.duration}</span>
            </div>
            <h1 class="ch-banner-title">${escapeHtml(ch.title)}</h1>
            <p class="ch-banner-sub">${escapeHtml(ch.subtitle)}</p>
            <ul class="ch-objectives">
              ${ch.objectives.map(o => `<li>✓ ${escapeHtml(o)}</li>`).join('')}
            </ul>
          </header>

          <div class="lesson-body">${sectionsHtml}</div>

          <section class="chapter-practice" style="--ch-c:${ch.color}">
            <div class="practice-head">
              <div>
                <h2 class="practice-title">Exercices d'application du Chapitre ${ch.num}</h2>
                <p class="practice-sub">Mettez immédiatement le cours en pratique — correction automatique et explications détaillées.</p>
              </div>
              <div class="practice-tabs">
                ${ch.exercises.map((e, i) => `
                  <button class="ex-tab-btn ${i === state.courseExIdx ? 'active' : ''} ${progress.solved[e.id] ? 'done' : ''}" data-exi="${i}" style="--ch-c:${ch.color}" type="button">
                    ${progress.solved[e.id] ? '✓ ' : ''}Exo ${i + 1}
                  </button>
                `).join('')}
              </div>
            </div>
            <div id="course-ex-studio"></div>
          </section>

          <div class="ch-nav-footer">
            ${chIdx > 0 ? `<button class="btn-secondary" id="prev-ch" type="button">← Ch.${COURSE[chIdx - 1].num} : ${escapeHtml(COURSE[chIdx - 1].title)}</button>` : '<span></span>'}
            ${chIdx < COURSE.length - 1 ? `<button class="btn-primary-sm" id="next-ch" type="button">Ch.${COURSE[chIdx + 1].num} : ${escapeHtml(COURSE[chIdx + 1].title)} →</button>` : `<button class="btn-primary-sm" id="go-concours" type="button">Passer à la Banque Concours (${CONCOURS.length} exos) →</button>`}
          </div>
        </div>
      </div>
    `;

    // Bind chapter selection
    main.querySelectorAll('[data-ch]').forEach(btn => {
      btn.onclick = () => { state.chapterId = btn.dataset.ch; state.courseExIdx = 0; renderCoursTab(main); window.scrollTo(0, 0); };
    });
    const mobSel = main.querySelector('#mob-ch');
    if (mobSel) mobSel.onchange = () => { state.chapterId = mobSel.value; state.courseExIdx = 0; renderCoursTab(main); window.scrollTo(0, 0); };
    const mobPrev = main.querySelector('#mob-ch-prev');
    if (mobPrev && chIdx > 0) mobPrev.onclick = () => { state.chapterId = COURSE[chIdx - 1].id; state.courseExIdx = 0; renderCoursTab(main); window.scrollTo(0, 0); };
    const mobNext = main.querySelector('#mob-ch-next');
    if (mobNext && chIdx < COURSE.length - 1) mobNext.onclick = () => { state.chapterId = COURSE[chIdx + 1].id; state.courseExIdx = 0; renderCoursTab(main); window.scrollTo(0, 0); };

    // Bind live snippet execution inside course
    main.querySelectorAll('[data-run-sec]').forEach(btn => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.runSec);
        const outEl = main.querySelector(`#snip-out-${idx}`);
        const res = Py.runFreeCode(ch.sections[idx].code);
        outEl.classList.remove('hidden');
        if (res.ok) {
          outEl.innerHTML = `<div class="snip-ok"><span class="snip-lbl">Sortie Python (${res.steps} ops) :</span><pre>${escapeHtml(res.stdout || '(aucune sortie)')}</pre></div>`;
        } else {
          outEl.innerHTML = `<div class="snip-err">${escapeHtml(res.error.type)}: ${escapeHtml(res.error.message)}</div>`;
        }
      };
    });

    // Bind exercise switcher
    main.querySelectorAll('[data-exi]').forEach(btn => {
      btn.onclick = () => { state.courseExIdx = Number(btn.dataset.exi); renderCoursTab(main); };
    });

    // Mount chapter exercise studio
    mountExerciseStudio(main.querySelector('#course-ex-studio'), activeEx, {
      accent: ch.color,
      editorHeight: '210px',
      onSolved: () => {
        const tabBtn = main.querySelector(`[data-exi="${state.courseExIdx}"]`);
        if (tabBtn && !tabBtn.classList.contains('done')) {
          tabBtn.classList.add('done');
          tabBtn.textContent = '✓ Exo ' + (state.courseExIdx + 1);
        }
        const chBtn = main.querySelector(`[data-ch="${ch.id}"] .ch-nav-sub`);
        if (chBtn) {
          const done = ch.exercises.filter(e => progress.solved[e.id]).length;
          chBtn.textContent = `${done}/${ch.exercises.length} exos ${done === ch.exercises.length ? '✓' : ''}`;
        }
      },
      onNext: state.courseExIdx < ch.exercises.length - 1
        ? () => { state.courseExIdx++; renderCoursTab(main); }
        : chIdx < COURSE.length - 1
          ? () => { state.chapterId = COURSE[chIdx + 1].id; state.courseExIdx = 0; renderCoursTab(main); window.scrollTo(0, 0); }
          : null,
      nextLabel: state.courseExIdx < ch.exercises.length - 1 ? `Exercice ${state.courseExIdx + 2} du chapitre →` : 'Chapitre suivant →'
    });

    const prevBtn = main.querySelector('#prev-ch');
    if (prevBtn) prevBtn.onclick = () => { state.chapterId = COURSE[chIdx - 1].id; state.courseExIdx = 0; renderCoursTab(main); window.scrollTo(0, 0); };
    const nextBtn = main.querySelector('#next-ch');
    if (nextBtn) nextBtn.onclick = () => { state.chapterId = COURSE[chIdx + 1].id; state.courseExIdx = 0; renderCoursTab(main); window.scrollTo(0, 0); };
    const goConc = main.querySelector('#go-concours');
    if (goConc) goConc.onclick = () => switchTab('concours');
  }

  // ============================================================
  // 7. RENDU ONGLET 2 : BANQUE CONCOURS (206 EXERCICES)
  // ============================================================

  function getFilteredConcours() {
    const f = state.concoursFilter;
    const q = f.search.trim().toLowerCase();
    return CONCOURS.filter(ex => {
      if (f.concours !== 'Tous' && ex.concours !== f.concours) return false;
      if (f.theme !== 'Tous' && ex.theme !== f.theme) return false;
      if (f.diff !== 'Tous' && String(ex.difficulty) !== String(f.diff)) return false;
      if (f.status === 'done' && !progress.solved[ex.id]) return false;
      if (f.status === 'todo' && progress.solved[ex.id]) return false;
      if (q) {
        const hay = `${ex.title} ${ex.theme} ${ex.concours} ${ex.statement} ${ex.fn}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderConcoursTab(main) {
    window.GamesUI && window.GamesUI.stopActiveTimer();
    const concoursList = ['Tous', ...Object.keys(CONCOURS_COLORS)];
    const themesList = ['Tous', ...Array.from(new Set(CONCOURS.map(e => e.theme)))];
    const filtered = getFilteredConcours();
    let activeEx = filtered.find(e => e.id === state.selectedConcoursId) || filtered[0] || CONCOURS[0];
    if (activeEx) state.selectedConcoursId = activeEx.id;

    const solvedConcours = CONCOURS.filter(e => progress.solved[e.id]).length;
    const activeExtraFilters = (state.concoursFilter.theme !== 'Tous' ? 1 : 0)
      + (state.concoursFilter.diff !== 'Tous' ? 1 : 0)
      + (state.concoursFilter.status !== 'Tous' ? 1 : 0);

    main.innerHTML = `
      <div class="concours-wrap">
        <div class="concours-top-bar ${state.concoursMobileView === 'editor' ? 'mob-compact-bar' : ''}">
          <div class="concours-hero-row">
            <div>
              <h1 class="page-h1">Banque Concours <span class="count-pill">${CONCOURS.length} exercices</span></h1>
              <p class="page-sub">X-ENS, Mines-Ponts, Centrale, CCINP, e3a, PT, Agro-Véto &amp; BCE — <strong id="cc-solved-cnt">${solvedConcours}/${CONCOURS.length}</strong> validés.</p>
            </div>
            <button class="btn-amber" id="btn-rand-concours" type="button">🎲 Aléatoire</button>
          </div>

          <div class="concours-chips">
            ${concoursList.map(c => {
              const cnt = c === 'Tous' ? CONCOURS.length : CONCOURS.filter(e => e.concours === c).length;
              const col = CONCOURS_COLORS[c] || '#2563eb';
              return `
                <button class="c-chip ${state.concoursFilter.concours === c ? 'active' : ''}" data-cf="${c}" style="--cc:${col}" type="button">
                  ${c !== 'Tous' ? `<span class="c-dot" style="background:${col}"></span>` : ''}${c} <span class="c-cnt">${cnt}</span>
                </button>
              `;
            }).join('')}
          </div>

          <div class="concours-controls ${state.concoursFiltersOpen ? 'filters-open' : ''}">
            <div class="cc-search-row">
              <input type="search" id="cc-search" class="search-input" placeholder="Rechercher (ex : Dijkstra, Gauss, ABR, DP)..." value="${escapeHtml(state.concoursFilter.search)}" />
              <button class="btn-filter-toggle ${state.concoursFiltersOpen || activeExtraFilters ? 'has-active' : ''}" id="cc-toggle-filters" type="button">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="4" y1="6" x2="20" y2="6"/><circle cx="9" cy="6" r="2" fill="currentColor"/><line x1="4" y1="12" x2="20" y2="12"/><circle cx="15" cy="12" r="2" fill="currentColor"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="10" cy="18" r="2" fill="currentColor"/></svg>
                Filtres${activeExtraFilters ? ` (${activeExtraFilters})` : ''}
              </button>
            </div>
            <div class="cc-extra-filters">
              <select id="cc-theme" class="filter-select">
                ${themesList.map(t => `<option value="${escapeHtml(t)}" ${state.concoursFilter.theme === t ? 'selected' : ''}>Thème : ${escapeHtml(t)}</option>`).join('')}
              </select>
              <select id="cc-diff" class="filter-select">
                <option value="Tous" ${state.concoursFilter.diff === 'Tous' ? 'selected' : ''}>Difficulté : Toutes</option>
                <option value="1" ${state.concoursFilter.diff === '1' ? 'selected' : ''}>★ Facile</option>
                <option value="2" ${state.concoursFilter.diff === '2' ? 'selected' : ''}>★★ Classique</option>
                <option value="3" ${state.concoursFilter.diff === '3' ? 'selected' : ''}>★★★ Difficile</option>
                <option value="4" ${state.concoursFilter.diff === '4' ? 'selected' : ''}>★★★★ Expert X-ENS</option>
              </select>
              <select id="cc-status" class="filter-select">
                <option value="Tous" ${state.concoursFilter.status === 'Tous' ? 'selected' : ''}>Statut : Tous</option>
                <option value="todo" ${state.concoursFilter.status === 'todo' ? 'selected' : ''}>À faire</option>
                <option value="done" ${state.concoursFilter.status === 'done' ? 'selected' : ''}>Réussis ✓</option>
              </select>
            </div>
          </div>
        </div>

        <div class="concours-split view-${state.concoursMobileView}">
          <div class="cc-list-pane">
            <div class="cc-list-meta">${filtered.length} exercice${filtered.length > 1 ? 's' : ''} affiché${filtered.length > 1 ? 's' : ''}</div>
            <div class="cc-list-scroll" id="cc-list-scroll">
              ${filtered.length ? filtered.map((ex, idx) => {
                const col = CONCOURS_COLORS[ex.concours] || '#2563eb';
                const done = !!progress.solved[ex.id];
                const active = activeEx && ex.id === activeEx.id;
                return `
                  <button class="cc-item ${active ? 'active' : ''} ${done ? 'is-done' : ''}" data-ccid="${ex.id}" style="--cc:${col}" type="button">
                    <div class="cc-item-top">
                      <span class="cc-badge" style="color:${col};background:color-mix(in srgb, ${col} 12%, transparent)">${ex.concours}</span>
                      <span class="cc-theme-mini">${escapeHtml(ex.theme)}</span>
                      <span class="cc-done-mark">${done ? '✓' : ''}</span>
                    </div>
                    <div class="cc-item-title">${escapeHtml(ex.title)}</div>
                    <div class="cc-item-bot">
                      ${renderDifficultyStars(ex.difficulty)}
                      <span class="cc-comp">${escapeHtml(ex.complexity)}</span>
                    </div>
                  </button>
                `;
              }).join('') : '<div class="empty-state">Aucun exercice ne correspond à ces filtres. Essayez d\'élargir votre recherche !</div>'}
            </div>
          </div>

          <div class="cc-studio-pane">
            <button class="btn-back-mobile" id="cc-mob-back" type="button">← Retour à la liste (${filtered.length} exos)</button>
            <div id="cc-studio-mount"></div>
          </div>
        </div>
      </div>
    `;

    // Bind filters
    main.querySelectorAll('[data-cf]').forEach(b => {
      b.onclick = () => { state.concoursFilter.concours = b.dataset.cf; state.concoursMobileView = 'list'; renderConcoursTab(main); };
    });
    const toggleBtn = main.querySelector('#cc-toggle-filters');
    if (toggleBtn) toggleBtn.onclick = () => {
      state.concoursFiltersOpen = !state.concoursFiltersOpen;
      main.querySelector('.concours-controls').classList.toggle('filters-open', state.concoursFiltersOpen);
    };
    const searchEl = main.querySelector('#cc-search');
    searchEl.oninput = () => {
      state.concoursFilter.search = searchEl.value;
      renderConcoursListOnly(main);
    };
    main.querySelector('#cc-theme').onchange = (e) => { state.concoursFilter.theme = e.target.value; state.concoursMobileView = 'list'; renderConcoursTab(main); };
    main.querySelector('#cc-diff').onchange = (e) => { state.concoursFilter.diff = e.target.value; state.concoursMobileView = 'list'; renderConcoursTab(main); };
    main.querySelector('#cc-status').onchange = (e) => { state.concoursFilter.status = e.target.value; state.concoursMobileView = 'list'; renderConcoursTab(main); };
    main.querySelector('#btn-rand-concours').onclick = () => {
      const pool = filtered.length ? filtered : CONCOURS;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      state.selectedConcoursId = pick.id;
      state.concoursMobileView = 'editor';
      renderConcoursTab(main);
      window.scrollTo(0, 0);
    };
    main.querySelector('#cc-mob-back').onclick = () => {
      state.concoursMobileView = 'list';
      renderConcoursTab(main);
      window.scrollTo(0, 0);
    };

    bindConcoursListClicks(main, filtered);

    if (activeEx) {
      const curIdx = filtered.findIndex(e => e.id === activeEx.id);
      mountExerciseStudio(main.querySelector('#cc-studio-mount'), activeEx, {
        editorHeight: '250px',
        onSolved: (id) => {
          const card = main.querySelector(`[data-ccid="${id}"]`);
          if (card) { card.classList.add('is-done'); card.querySelector('.cc-done-mark').textContent = '✓'; }
        },
        onNext: filtered.length > 1 ? () => {
          const nextEx = filtered[(curIdx + 1) % filtered.length];
          state.selectedConcoursId = nextEx.id;
          renderConcoursTab(main);
        } : null,
        nextLabel: 'Exercice concours suivant →'
      });
    }
  }

  function renderConcoursListOnly(main) {
    const filtered = getFilteredConcours();
    const listWrap = main.querySelector('#cc-list-scroll');
    const meta = main.querySelector('.cc-list-meta');
    if (meta) meta.textContent = `${filtered.length} exercice${filtered.length > 1 ? 's' : ''} affiché${filtered.length > 1 ? 's' : ''}`;
    if (!listWrap) return;
    listWrap.innerHTML = filtered.length ? filtered.map(ex => {
      const col = CONCOURS_COLORS[ex.concours] || '#2563eb';
      const done = !!progress.solved[ex.id];
      const active = ex.id === state.selectedConcoursId;
      return `
        <button class="cc-item ${active ? 'active' : ''} ${done ? 'is-done' : ''}" data-ccid="${ex.id}" style="--cc:${col}" type="button">
          <div class="cc-item-top">
            <span class="cc-badge" style="color:${col};background:color-mix(in srgb, ${col} 12%, transparent)">${ex.concours}</span>
            <span class="cc-theme-mini">${escapeHtml(ex.theme)}</span>
            <span class="cc-done-mark">${done ? '✓' : ''}</span>
          </div>
          <div class="cc-item-title">${escapeHtml(ex.title)}</div>
          <div class="cc-item-bot">
            ${renderDifficultyStars(ex.difficulty)}
            <span class="cc-comp">${escapeHtml(ex.complexity)}</span>
          </div>
        </button>
      `;
    }).join('') : '<div class="empty-state">Aucun exercice trouvé pour cette recherche.</div>';
    bindConcoursListClicks(main, filtered);
  }

  function bindConcoursListClicks(main, filtered) {
    main.querySelectorAll('[data-ccid]').forEach(btn => {
      btn.onclick = () => {
        state.selectedConcoursId = btn.dataset.ccid;
        state.concoursMobileView = 'editor';
        const ex = CONCOURS.find(e => e.id === state.selectedConcoursId);
        main.querySelectorAll('[data-ccid]').forEach(x => x.classList.toggle('active', x.dataset.ccid === state.selectedConcoursId));
        main.querySelector('.concours-split').className = 'concours-split view-editor';
        const topBar = main.querySelector('.concours-top-bar');
        if (topBar) topBar.classList.add('mob-compact-bar');
        const curIdx = filtered.findIndex(e => e.id === ex.id);
        mountExerciseStudio(main.querySelector('#cc-studio-mount'), ex, {
          editorHeight: '250px',
          onSolved: (id) => {
            const card = main.querySelector(`[data-ccid="${id}"]`);
            if (card) { card.classList.add('is-done'); card.querySelector('.cc-done-mark').textContent = '✓'; }
          },
          onNext: filtered.length > 1 ? () => {
            state.selectedConcoursId = filtered[(curIdx + 1) % filtered.length].id;
            renderConcoursTab(main);
            window.scrollTo(0, 0);
          } : null
        });
        if (window.innerWidth <= 980) window.scrollTo(0, 0);
      };
    });
  }

  // ============================================================
  // 8. RENDU ONGLET 3 : LABO & JEUX (MINI-JEUX, BUGS, FLASH QUIZ)
  // ============================================================

  function renderLaboTab(main) {
    window.GamesUI && window.GamesUI.stopActiveTimer();
    const gamesSolved = ACTIVITIES.games.filter(g => progress.solved[g.id]).length;
    const bugsSolved = ACTIVITIES.debugs.filter(d => progress.solved[d.id]).length;
    const quizSolved = ACTIVITIES.quizzes.filter(q => progress.solved[q.id]).length;

    main.innerHTML = `
      <div class="labo-wrap">
        <div class="labo-header">
          <div>
            <h1 class="page-h1">Labo Ludique : Jeux, Débogage &amp; Défis Flash</h1>
            <p class="page-sub">Apprenez en créant de vrais jeux interactifs en Python, en traquant les pièges classiques CPGE et en affûtant vos réflexes.</p>
          </div>
          <div class="labo-subtabs">
            <button class="subtab-btn ${state.laboSub === 'games' ? 'active' : ''}" data-sub="games" style="--st-c:#0d9488" type="button">🎮 Mini-Jeux <span>${gamesSolved}/${ACTIVITIES.games.length}</span></button>
            <button class="subtab-btn ${state.laboSub === 'bugs' ? 'active' : ''}" data-sub="bugs" style="--st-c:#e11d48" type="button">🐛 Bugs <span>${bugsSolved}/${ACTIVITIES.debugs.length}</span></button>
            <button class="subtab-btn ${state.laboSub === 'quiz' ? 'active' : ''}" data-sub="quiz" style="--st-c:#d97706" type="button">⚡ Quiz Flash <span>${quizSolved}/${ACTIVITIES.quizzes.length}</span></button>
          </div>
        </div>
        <div id="labo-body"></div>
      </div>
    `;

    main.querySelectorAll('[data-sub]').forEach(b => {
      b.onclick = () => { state.laboSub = b.dataset.sub; renderLaboTab(main); };
    });

    const body = main.querySelector('#labo-body');
    if (state.laboSub === 'games') renderGamesSub(body);
    else if (state.laboSub === 'bugs') renderBugsSub(body);
    else renderQuizSub(body);
  }

  function renderGamesSub(container) {
    const game = ACTIVITIES.games.find(g => g.id === state.selectedGameId) || ACTIVITIES.games[0];
    state.selectedGameId = game.id;

    container.innerHTML = `
      <div class="games-strip">
        ${ACTIVITIES.games.map(g => {
          const done = !!progress.solved[g.id];
          return `
            <button class="game-pill ${g.id === game.id ? 'active' : ''}" data-gid="${g.id}" style="--gc:${g.color}" type="button">
              <span class="gp-dot" style="background:${g.color}"></span>
              <span>${escapeHtml(g.title.split('(')[0].trim())}</span>
              ${done ? '<span class="gp-ok">✓</span>' : ''}
            </button>
          `;
        }).join('')}
      </div>

      <div class="game-tagline-bar" style="--gc:${game.color}">
        <strong>🎮 ${escapeHtml(game.title)}</strong> — ${formatProse(game.tagline)}
      </div>

      <div class="mobile-game-switch" style="--gc:${game.color}">
        <button class="mgs-btn ${state.gameMobilePane === 'code' ? 'active' : ''}" data-gp="code" type="button">💻 Code Python</button>
        <button class="mgs-btn ${state.gameMobilePane === 'board' ? 'active' : ''}" data-gp="board" type="button">🎮 Plateau de jeu</button>
      </div>

      <div class="game-split mob-pane-${state.gameMobilePane}">
        <div id="game-code-pane"></div>
        <div class="game-board-pane" id="game-board-pane"></div>
      </div>
    `;

    container.querySelectorAll('[data-gid]').forEach(b => {
      b.onclick = () => { state.selectedGameId = b.dataset.gid; renderGamesSub(container); };
    });
    container.querySelectorAll('[data-gp]').forEach(b => {
      b.onclick = () => {
        state.gameMobilePane = b.dataset.gp;
        container.querySelectorAll('[data-gp]').forEach(x => x.classList.toggle('active', x.dataset.gp === state.gameMobilePane));
        container.querySelector('.game-split').className = `game-split mob-pane-${state.gameMobilePane}`;
      };
    });

    const gIdx = ACTIVITIES.games.indexOf(game);
    const editor = mountExerciseStudio(container.querySelector('#game-code-pane'), game, {
      accent: game.color,
      editorHeight: '240px',
      onSolved: (id) => {
        const pill = container.querySelector(`[data-gid="${id}"]`);
        if (pill && !pill.querySelector('.gp-ok')) pill.insertAdjacentHTML('beforeend', '<span class="gp-ok">✓</span>');
      },
      onNext: () => {
        state.selectedGameId = ACTIVITIES.games[(gIdx + 1) % ACTIVITIES.games.length].id;
        renderGamesSub(container);
      },
      nextLabel: 'Mini-jeu suivant →'
    });

    window.GamesUI.mountGame(container.querySelector('#game-board-pane'), game, () => editor.getValue());
  }

  function renderBugsSub(container) {
    const cats = ['Tous', ...Array.from(new Set(ACTIVITIES.debugs.map(d => d.category)))];
    const filtered = state.bugCategory === 'Tous' ? ACTIVITIES.debugs : ACTIVITIES.debugs.filter(d => d.category === state.bugCategory);
    const bug = filtered.find(d => d.id === state.selectedBugId) || filtered[0] || ACTIVITIES.debugs[0];
    state.selectedBugId = bug.id;

    container.innerHTML = `
      <div class="bug-cat-bar ${state.bugMobileView === 'editor' ? 'mob-hide-on-edit' : ''}">
        ${cats.map(c => `<button class="c-chip ${state.bugCategory === c ? 'active' : ''}" data-bcat="${escapeHtml(c)}" style="--cc:#e11d48" type="button">${escapeHtml(c)}</button>`).join('')}
      </div>
      <div class="bugs-split view-${state.bugMobileView}">
        <div class="bugs-list">
          ${filtered.map(d => `
            <button class="cc-item ${d.id === bug.id ? 'active' : ''} ${progress.solved[d.id] ? 'is-done' : ''}" data-bid="${d.id}" style="--cc:#e11d48" type="button">
              <div class="cc-item-top">
                <span class="cc-badge" style="color:#e11d48;background:color-mix(in srgb, #e11d48 12%, transparent)">${escapeHtml(d.category)}</span>
                <span class="cc-done-mark">${progress.solved[d.id] ? '✓' : ''}</span>
              </div>
              <div class="cc-item-title">${escapeHtml(d.title)}</div>
              <div class="cc-item-bot">${renderDifficultyStars(d.difficulty)}</div>
            </button>
          `).join('')}
        </div>
        <div class="bugs-studio-pane">
          <button class="btn-back-mobile" id="bug-mob-back" type="button">← Retour aux bugs (${filtered.length})</button>
          <div id="bug-studio-mount"></div>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-bcat]').forEach(b => {
      b.onclick = () => { state.bugCategory = b.dataset.bcat; state.bugMobileView = 'list'; renderBugsSub(container); };
    });
    container.querySelectorAll('[data-bid]').forEach(b => {
      b.onclick = () => {
        state.selectedBugId = b.dataset.bid;
        state.bugMobileView = 'editor';
        renderBugsSub(container);
        if (window.innerWidth <= 980) window.scrollTo(0, 0);
      };
    });
    const backBtn = container.querySelector('#bug-mob-back');
    if (backBtn) backBtn.onclick = () => { state.bugMobileView = 'list'; renderBugsSub(container); window.scrollTo(0, 0); };

    const bIdx = filtered.indexOf(bug);
    mountExerciseStudio(container.querySelector('#bug-studio-mount'), bug, {
      accent: '#e11d48',
      isDebug: true,
      editorHeight: '220px',
      onSolved: (id) => {
        const card = container.querySelector(`[data-bid="${id}"]`);
        if (card) { card.classList.add('is-done'); card.querySelector('.cc-done-mark').textContent = '✓'; }
      },
      onNext: filtered.length > 1 ? () => {
        state.selectedBugId = filtered[(bIdx + 1) % filtered.length].id;
        renderBugsSub(container);
        if (window.innerWidth <= 980) window.scrollTo(0, 0);
      } : null,
      nextLabel: 'Bug suivant →'
    });
  }

  function renderQuizSub(container) {
    const pool = state.quizFilter === 'Tous' ? ACTIVITIES.quizzes : ACTIVITIES.quizzes.filter(q => q.kind === state.quizFilter);
    if (state.quizIdx >= pool.length) state.quizIdx = 0;
    const q = pool[state.quizIdx];
    const answered = progress.quizDone[q.id];

    container.innerHTML = `
      <div class="quiz-top">
        <div class="quiz-filters">
          ${['Tous', 'Sortie Python', 'Complexité'].map(k => `
            <button class="c-chip ${state.quizFilter === k ? 'active' : ''}" data-qk="${k}" style="--cc:#d97706" type="button">${k}</button>
          `).join('')}
        </div>
        <div class="quiz-score-pill">🔥 Série : <strong>${state.quizStreak}</strong> · Question <strong>${state.quizIdx + 1}</strong>/${pool.length}</div>
      </div>

      <div class="quiz-card" style="--qc:${q.color}">
        <div class="quiz-head">
          <span class="tag-pill" style="--tag-c:${q.color}">${escapeHtml(q.kind)}</span>
          ${q.kind === 'Sortie Python' ? '<button class="btn-mini" id="q-run-live" type="button">▶ Vérifier en exécutant ce code</button>' : ''}
        </div>
        <pre class="code-static quiz-code">${highlightPython(q.code)}</pre>
        <div id="q-live-out" class="snippet-out hidden"></div>
        <h2 class="quiz-question">${escapeHtml(q.question)}</h2>
        <div class="quiz-options">
          ${q.options.map((opt, idx) => {
            let cls = '';
            if (answered !== undefined) {
              if (idx === q.answer) cls = 'opt-correct';
              else if (idx === answered && idx !== q.answer) cls = 'opt-wrong';
            }
            return `
              <button class="quiz-opt ${cls}" data-opt="${idx}" type="button">
                <span class="opt-letter">${String.fromCharCode(65 + idx)}</span>
                <code>${escapeHtml(opt)}</code>
              </button>
            `;
          }).join('')}
        </div>

        <div id="quiz-explain" class="quiz-explain ${answered === undefined ? 'hidden' : (answered === q.answer ? 'qe-ok' : 'qe-ko')}">
          ${answered !== undefined ? `
            <strong>${answered === q.answer ? '✓ Exact !' : '✗ Pas tout à fait !'}</strong>
            <div>${formatProse(q.explanation)}</div>
          ` : ''}
        </div>

        <div class="quiz-nav">
          <button class="btn-secondary" id="q-prev" type="button">← Précédent</button>
          <div class="quiz-dots">
            ${pool.map((item, idx) => `
              <button class="q-dot ${idx === state.quizIdx ? 'cur' : ''} ${progress.solved[item.id] ? 'ok' : ''}" data-qi="${idx}" title="Question ${idx + 1}"></button>
            `).join('')}
          </div>
          <button class="btn-primary-sm" id="q-next" type="button">Question suivante →</button>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-qk]').forEach(b => {
      b.onclick = () => { state.quizFilter = b.dataset.qk; state.quizIdx = 0; renderQuizSub(container); };
    });
    container.querySelectorAll('[data-qi]').forEach(b => {
      b.onclick = () => { state.quizIdx = Number(b.dataset.qi); renderQuizSub(container); };
    });
    container.querySelectorAll('[data-opt]').forEach(b => {
      b.onclick = () => {
        const choice = Number(b.dataset.opt);
        progress.quizDone[q.id] = choice;
        if (choice === q.answer) {
          state.quizStreak++;
          markSolved(q.id, 15);
        } else {
          state.quizStreak = 0;
        }
        saveProgress();
        renderQuizSub(container);
      };
    });
    const runLive = container.querySelector('#q-run-live');
    if (runLive) {
      runLive.onclick = () => {
        const res = Py.runFreeCode(q.code);
        const box = container.querySelector('#q-live-out');
        box.classList.remove('hidden');
        box.innerHTML = res.ok
          ? `<div class="snip-ok"><span class="snip-lbl">Sortie réelle Python :</span><pre>${escapeHtml(res.stdout || '(aucune sortie)')}</pre></div>`
          : `<div class="snip-err">${escapeHtml(res.error.type)}: ${escapeHtml(res.error.message)}</div>`;
      };
    }
    container.querySelector('#q-prev').onclick = () => { state.quizIdx = (state.quizIdx - 1 + pool.length) % pool.length; renderQuizSub(container); };
    container.querySelector('#q-next').onclick = () => { state.quizIdx = (state.quizIdx + 1) % pool.length; renderQuizSub(container); };
  }

  // ============================================================
  // 9. RENDU ONGLET 4 : BAC À SABLE PYTHON LIBRE
  // ============================================================

  function renderSandboxTab(main) {
    window.GamesUI && window.GamesUI.stopActiveTimer();
    main.innerHTML = `
      <div class="sandbox-wrap">
        <div class="sandbox-head">
          <div>
            <h1 class="page-h1">Bac à sable Python CPGE</h1>
            <p class="page-sub">Expérimentez librement, chronométrez le nombre d'opérations de vos algorithmes et testez les classiques prépa.</p>
          </div>
          <div class="sandbox-templates">
            <span class="tpl-lbl">Modèles :</span>
            ${SANDBOX_TEMPLATES.map((t, i) => `<button class="c-chip" data-tpl="${i}" style="--cc:#0284c7" type="button">${escapeHtml(t.name)}</button>`).join('')}
          </div>
        </div>

        <div class="sandbox-grid">
          <div class="studio-card" style="--accent:#0284c7">
            <div class="studio-toolbar">
              <div class="toolbar-left">
                <span class="file-tab"><span class="dot-py"></span>bac_a_sable.py</span>
                <span class="shortcut-hint">Ctrl+Entrée pour exécuter</span>
              </div>
              <div class="toolbar-actions">
                <button class="btn-ghost" id="sb-clear" type="button">Effacer</button>
                <button class="btn-run" id="sb-run" type="button" style="--btn-c:#0284c7">▶ Exécuter le script</button>
              </div>
            </div>
            <div id="sb-editor"></div>
          </div>

          <div class="sandbox-console">
            <div class="console-head">
              <strong>Console de sortie</strong>
              <span id="sb-stats" class="console-stats">Prêt</span>
            </div>
            <div id="sb-output" class="console-body">Cliquez sur <strong>Exécuter le script</strong> (ou <code>Ctrl+Entrée</code>) pour lancer votre code Python !</div>
          </div>
        </div>
      </div>
    `;

    const outEl = main.querySelector('#sb-output');
    const statsEl = main.querySelector('#sb-stats');

    const editor = createCodeEditor(main.querySelector('#sb-editor'), state.sandboxCode, {
      height: '380px',
      onChange: (v) => { state.sandboxCode = v; },
      onRun: execute
    });

    function execute() {
      const res = Py.runFreeCode(editor.getValue());
      if (res.ok) {
        editor.setErrorLine(null);
        statsEl.textContent = `✓ ${res.steps.toLocaleString('fr-FR')} opérations · ${res.elapsedMs} ms`;
        statsEl.className = 'console-stats ok';
        outEl.innerHTML = `<pre class="console-pre">${escapeHtml(res.stdout || '(Programme exécuté sans affichage print)')}</pre>`;
      } else {
        editor.setErrorLine(res.error.line);
        statsEl.textContent = `✗ ${res.error.type}${res.error.line ? ' (ligne ' + res.error.line + ')' : ''}`;
        statsEl.className = 'console-stats err';
        outEl.innerHTML = `
          <div class="diag-error">
            <div class="diag-head"><span class="err-badge">${escapeHtml(res.error.type)}</span> <span>${escapeHtml(res.error.message)}</span></div>
            <div class="diag-explain"><strong>Explication :</strong> ${formatProse(res.error.explanation)}</div>
          </div>
        `;
      }
    }

    main.querySelector('#sb-run').onclick = execute;
    main.querySelector('#sb-clear').onclick = () => { editor.setValue(''); state.sandboxCode = ''; outEl.textContent = 'Console vidée.'; };
    main.querySelectorAll('[data-tpl]').forEach(b => {
      b.onclick = () => {
        const tpl = SANDBOX_TEMPLATES[Number(b.dataset.tpl)];
        editor.setValue(tpl.code);
        state.sandboxCode = tpl.code;
        execute();
      };
    });
  }

  // ============================================================
  // 10. MODAL DE PROGRESSION & STATISTIQUES PAR CONCOURS
  // ============================================================

  function openProgressModal() {
    const existing = document.getElementById('progress-modal');
    if (existing) existing.remove();

    const rank = getRankInfo(progress.xp);
    const courseTotal = COURSE.reduce((a, c) => a + c.exercises.length, 0);
    const courseDone = COURSE.reduce((a, c) => a + c.exercises.filter(e => progress.solved[e.id]).length, 0);
    const gamesDone = ACTIVITIES.games.filter(g => progress.solved[g.id]).length;
    const bugsDone = ACTIVITIES.debugs.filter(d => progress.solved[d.id]).length;
    const quizDone = ACTIVITIES.quizzes.filter(q => progress.solved[q.id]).length;

    const concoursBars = Object.keys(CONCOURS_COLORS).map(c => {
      const items = CONCOURS.filter(e => e.concours === c);
      const done = items.filter(e => progress.solved[e.id]).length;
      const pct = items.length ? Math.round((done / items.length) * 100) : 0;
      const col = CONCOURS_COLORS[c];
      return `
        <div class="pbar-row">
          <div class="pbar-top"><span><span class="c-dot" style="background:${col}"></span>${c}</span><span>${done}/${items.length} (${pct}%)</span></div>
          <div class="pbar-track"><div class="pbar-fill" style="width:${pct}%;background:${col}"></div></div>
        </div>
      `;
    }).join('');

    const modal = document.createElement('div');
    modal.id = 'progress-modal';
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-sheet">
        <div class="modal-head">
          <div>
            <div class="tag-pill" style="--tag-c:${rank.color}">${rank.title}</div>
            <h2 class="modal-title">Votre Progression Prépa</h2>
          </div>
          <button class="btn-ghost" id="close-modal" type="button">✕ Fermer</button>
        </div>
        <div class="modal-kpis">
          <div class="kpi-box"><div class="kpi-val" style="color:#2563eb">${courseDone}/${courseTotal}</div><div class="kpi-lbl">Exos de Cours</div></div>
          <div class="kpi-box"><div class="kpi-val" style="color:#059669">${CONCOURS.filter(e => progress.solved[e.id]).length}/${CONCOURS.length}</div><div class="kpi-lbl">Concours</div></div>
          <div class="kpi-box"><div class="kpi-val" style="color:#0d9488">${gamesDone}/${ACTIVITIES.games.length}</div><div class="kpi-lbl">Mini-Jeux</div></div>
          <div class="kpi-box"><div class="kpi-val" style="color:#e11d48">${bugsDone}/${ACTIVITIES.debugs.length}</div><div class="kpi-lbl">Chasse aux Bugs</div></div>
          <div class="kpi-box"><div class="kpi-val" style="color:#d97706">${quizDone}/${ACTIVITIES.quizzes.length}</div><div class="kpi-lbl">Défis Flash</div></div>
          <div class="kpi-box"><div class="kpi-val" style="color:${rank.color}">${progress.xp}</div><div class="kpi-lbl">XP Cumulés</div></div>
        </div>
        <h3 class="modal-sec-title">Maîtrise par Concours</h3>
        <div class="pbar-grid">${concoursBars}</div>
        <div class="modal-foot">
          <button class="btn-ghost" id="reset-progress" type="button">Réinitialiser ma progression</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
    modal.querySelector('#close-modal').onclick = () => modal.remove();
    modal.querySelector('#reset-progress').onclick = () => {
      if (confirm('Effacer toute votre progression et vos brouillons enregistrés ?')) {
        progress.solved = {}; progress.drafts = {}; progress.quizDone = {}; progress.xp = 0; progress.streak = 0;
        saveProgress(); updateHeaderProgress(); modal.remove(); renderActiveTab();
      }
    };
  }

  // ============================================================
  // 11. NAVIGATION PRINCIPALE & MONTAGE
  // ============================================================

  function switchTab(tabName) {
    state.tab = tabName;
    document.querySelectorAll('.nav-tab, .mob-nav-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    renderActiveTab();
    window.scrollTo(0, 0);
  }

  function renderActiveTab() {
    const main = document.getElementById('app-main');
    if (!main) return;
    if (state.tab === 'cours') renderCoursTab(main);
    else if (state.tab === 'concours') renderConcoursTab(main);
    else if (state.tab === 'labo') renderLaboTab(main);
    else renderSandboxTab(main);
  }

  function init() {
    const root = document.getElementById('app');
    const laboTotal = ACTIVITIES.games.length + ACTIVITIES.debugs.length + ACTIVITIES.quizzes.length;
    root.innerHTML = `
      <header class="top-nav">
        <div class="top-nav-inner">
          <button class="brand" id="brand-home" type="button">
            <svg class="brand-logo" viewBox="0 0 36 36" fill="none" aria-hidden="true">
              <rect width="36" height="36" rx="10" fill="#2563eb"/>
              <path d="M11 13.5C11 11.6 12.6 10 14.5 10H20.5C22.4 10 24 11.6 24 13.5V16.5H16.5C14.6 16.5 13 18.1 13 20V22H11V13.5Z" fill="#ffffff"/>
              <path d="M25 22.5C25 24.4 23.4 26 21.5 26H15.5C13.6 26 12 24.4 12 22.5V19.5H19.5C21.4 19.5 23 17.9 23 16V14H25V22.5Z" fill="#fbbf24"/>
              <circle cx="15" cy="13.2" r="1.2" fill="#2563eb"/>
              <circle cx="21" cy="22.8" r="1.2" fill="#2563eb"/>
            </svg>
            <span class="brand-text">
              <span class="brand-name">PyPrépa <strong>Major</strong></span>
              <span class="brand-tag">CPGE · Niveau 0 → X-ENS</span>
            </span>
          </button>

          <nav class="nav-tabs" aria-label="Navigation principale">
            <button class="nav-tab active" data-tab="cours" style="--nt-c:#2563eb" type="button">
              <span class="nt-ico">📘</span><span>Cours Complet</span><span class="nt-cnt">12 ch.</span>
            </button>
            <button class="nav-tab" data-tab="concours" style="--nt-c:#059669" type="button">
              <span class="nt-ico">🏆</span><span>Banque Concours</span><span class="nt-cnt">${CONCOURS.length}</span>
            </button>
            <button class="nav-tab" data-tab="labo" style="--nt-c:#e11d48" type="button">
              <span class="nt-ico">🎮</span><span>Labo &amp; Jeux</span><span class="nt-cnt">${laboTotal}</span>
            </button>
            <button class="nav-tab" data-tab="sandbox" style="--nt-c:#0284c7" type="button">
              <span class="nt-ico">⚡</span><span>Bac à sable</span>
            </button>
          </nav>

          <button class="progress-pill" id="hdr-progress" type="button" title="Voir vos statistiques de progression"></button>
        </div>
      </header>

      <main id="app-main" class="app-main"></main>

      <nav class="mobile-bottom-nav" aria-label="Navigation mobile">
        <button class="mob-nav-btn active" data-tab="cours" style="--nt-c:#2563eb" type="button">
          <span class="mnb-ico">📘</span><span class="mnb-lbl">Cours</span>
        </button>
        <button class="mob-nav-btn" data-tab="concours" style="--nt-c:#059669" type="button">
          <span class="mnb-ico">🏆</span><span class="mnb-lbl">Concours</span>
        </button>
        <button class="mob-nav-btn" data-tab="labo" style="--nt-c:#e11d48" type="button">
          <span class="mnb-ico">🎮</span><span class="mnb-lbl">Labo</span>
        </button>
        <button class="mob-nav-btn" data-tab="sandbox" style="--nt-c:#0284c7" type="button">
          <span class="mnb-ico">⚡</span><span class="mnb-lbl">Console</span>
        </button>
      </nav>
    `;

    document.querySelectorAll('.nav-tab, .mob-nav-btn').forEach(btn => {
      btn.onclick = () => switchTab(btn.dataset.tab);
    });
    document.getElementById('brand-home').onclick = () => switchTab('cours');
    document.getElementById('hdr-progress').onclick = openProgressModal;

    updateHeaderProgress();
    renderActiveTab();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

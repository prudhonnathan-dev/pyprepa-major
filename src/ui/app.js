// PyPrépa Major — Interface Style Duolingo Bleu (Parcours, Vies, Flamme, Cours, Fiches Major, 206 Concours, Labo & Console)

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
  const WORKSHOPS = window.PARCOURS_WORKSHOPS || {};
  const PARCOURS = [
    ...(window.PARCOURS_PART1 || []),
    ...(window.PARCOURS_PART2 || []),
    ...(window.PARCOURS_PART3 || []),
    ...(window.PARCOURS_PART4 || [])
  ].map(u => {
    const ws = WORKSHOPS[u.id];
    if (!ws) return u;
    const nodes = u.nodes.slice();
    const bossIdx = nodes.findIndex(n => n.kind === 'boss');
    if (bossIdx >= 0) nodes.splice(bossIdx, 0, ws);
    else nodes.push(ws);
    return { ...u, nodes };
  });
  const FICHES = window.MAJOR_FICHES || { complexities: [], proofs: [], sqlGuide: [], traps: [], leagues: [] };
  const LP = window.LessonPlayer;

  const CONCOURS_COLORS = {
    'X-ENS': '#b45309',
    'Mines-Ponts': '#e11d48',
    'Centrale-Supélec': '#1CB0F6',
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
      name: 'Triangle de Sierpiński',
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
        suiv[i] = g ^ d
    ligne = suiv
`
    },
    {
      name: 'EDO : Euler vs RK4',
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
  // 1. PERSISTANCE : PROGRESSION, VIES, FLAMME, GEMMES & QUÊTES
  // ============================================================
  const STORAGE_KEY = 'pyprepa_major_state_v1';
  const HEART_REGEN_MS = 15 * 60 * 1000; // +1 vie toutes les 15 minutes
  const MAX_HEARTS = 5;

  function todayIso(offsetDays = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function diffDaysIso(a, b) {
    if (!a || !b) return 999;
    const da = new Date(a + 'T12:00:00');
    const db = new Date(b + 'T12:00:00');
    return Math.round((db - da) / 86400000);
  }

  function loadProgress() {
    const defaults = {
      solved: {},
      drafts: {},
      quizDone: {},
      xp: 0,
      streak: 0,
      // Duolingo Gamification
      gems: 100,
      hearts: MAX_HEARTS,
      lastHeartTs: null,
      infiniteHearts: false,
      streakDays: 0,
      bestStreak: 0,
      lastActiveDate: null,
      activeDates: [],
      streakFreezes: 1,
      xpBoostUntil: 0,
      pathDone: {},       // { nodeId: { count, perfect, ts } }
      unlockedUnits: { u1: true },
      mistakes: [],       // [{ uid, q, source }]
      daily: {}           // { 'YYYY-MM-DD': { xp, lessons, extras, claimed: {} } }
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        return {
          ...defaults,
          ...p,
          solved: p.solved || {},
          drafts: p.drafts || {},
          quizDone: p.quizDone || {},
          pathDone: p.pathDone || {},
          unlockedUnits: { u1: true, ...(p.unlockedUnits || {}) },
          activeDates: Array.isArray(p.activeDates) ? p.activeDates : [],
          mistakes: Array.isArray(p.mistakes) ? p.mistakes : [],
          daily: p.daily || {}
        };
      }
    } catch (_) {}
    return defaults;
  }

  const progress = loadProgress();

  function saveProgress() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch (_) {}
  }

  function getTodayDaily() {
    const key = todayIso();
    if (!progress.daily[key]) {
      progress.daily[key] = { xp: 0, lessons: 0, extras: 0, claimed: {} };
    }
    return progress.daily[key];
  }

  // Vérifier la flamme au chargement (applique le Gel de Série si 1 jour manqué)
  function checkStreakOnLoad() {
    if (!progress.lastActiveDate || progress.streakDays <= 0) return;
    const gap = diffDaysIso(progress.lastActiveDate, todayIso());
    if (gap === 2 && progress.streakFreezes > 0) {
      progress.streakFreezes -= 1;
      progress.lastActiveDate = todayIso(-1);
      saveProgress();
    } else if (gap >= 2) {
      progress.streakDays = 0;
      saveProgress();
    }
  }

  function isFlameLitToday() {
    return progress.lastActiveDate === todayIso();
  }

  function touchDailyFlame() {
    const today = todayIso();
    if (progress.lastActiveDate === today) return false;
    const gap = progress.lastActiveDate ? diffDaysIso(progress.lastActiveDate, today) : 999;
    if (gap === 1) {
      progress.streakDays += 1;
    } else if (gap === 2 && progress.streakFreezes > 0) {
      progress.streakFreezes -= 1;
      progress.streakDays += 1;
    } else {
      progress.streakDays = 1;
    }
    progress.lastActiveDate = today;
    if (progress.streakDays > progress.bestStreak) progress.bestStreak = progress.streakDays;
    if (!progress.activeDates.includes(today)) {
      progress.activeDates.push(today);
      if (progress.activeDates.length > 60) progress.activeDates.shift();
    }
    saveProgress();
    return true;
  }

  // Régénération automatique des cœurs toutes les 15 min
  function syncHeartsRegen() {
    if (progress.hearts >= MAX_HEARTS) {
      progress.hearts = MAX_HEARTS;
      progress.lastHeartTs = null;
      return;
    }
    if (!progress.lastHeartTs) {
      progress.lastHeartTs = Date.now();
      return;
    }
    const elapsed = Date.now() - progress.lastHeartTs;
    const gained = Math.floor(elapsed / HEART_REGEN_MS);
    if (gained > 0) {
      progress.hearts = Math.min(MAX_HEARTS, progress.hearts + gained);
      progress.lastHeartTs = progress.hearts >= MAX_HEARTS ? null : progress.lastHeartTs + gained * HEART_REGEN_MS;
      saveProgress();
    }
  }

  function nextHeartCountdown() {
    syncHeartsRegen();
    if (progress.hearts >= MAX_HEARTS || !progress.lastHeartTs) return null;
    const rem = Math.max(0, HEART_REGEN_MS - (Date.now() - progress.lastHeartTs));
    const mins = Math.floor(rem / 60000);
    const secs = Math.floor((rem % 60000) / 1000);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function loseHeart() {
    if (progress.infiniteHearts) return progress.hearts;
    syncHeartsRegen();
    if (progress.hearts > 0) {
      progress.hearts -= 1;
      if (!progress.lastHeartTs) progress.lastHeartTs = Date.now();
      saveProgress();
      updateStatusDisplays();
    }
    return progress.hearts;
  }

  function isXpBoostActive() {
    return progress.xpBoostUntil && Date.now() < progress.xpBoostUntil;
  }

  function awardXp(baseXp, gemsGain = 0, { countLesson = false, countExtra = false } = {}) {
    const mult = isXpBoostActive() ? 2 : 1;
    const finalXp = baseXp * mult;
    progress.xp += finalXp;
    progress.gems += gemsGain;
    const d = getTodayDaily();
    d.xp += finalXp;
    if (countLesson) d.lessons += 1;
    if (countExtra) d.extras += 1;
    const flameJustLit = touchDailyFlame();
    saveProgress();
    updateStatusDisplays();
    return { xpAwarded: finalXp, streakJustValidated: flameJustLit, streakDays: progress.streakDays };
  }

  function recordMistake(q, sourceTitle) {
    const uid = q._uid || (q.prompt + '_' + (q.type || ''));
    if (!progress.mistakes.some(m => m.uid === uid)) {
      progress.mistakes.unshift({ uid, q: { ...q, _uid: uid }, source: sourceTitle || 'Parcours' });
      if (progress.mistakes.length > 25) progress.mistakes.pop();
      saveProgress();
    }
  }

  function clearMistake(uid) {
    progress.mistakes = progress.mistakes.filter(m => m.uid !== uid);
    saveProgress();
  }

  function markSolved(id, xpGain = 25) {
    if (!progress.solved[id]) {
      progress.solved[id] = Date.now();
      progress.streak += 1;
      awardXp(xpGain, 5, { countExtra: true });
      syncLiveCounters();
      return true;
    }
    return false;
  }

  function getTotalActivities() {
    const courseExCount = COURSE.reduce((acc, ch) => acc + ch.exercises.length, 0);
    const pathLessons = PARCOURS.reduce((acc, u) => acc + u.nodes.filter(n => n.type !== 'chest').length, 0);
    return pathLessons + courseExCount + CONCOURS.length + ACTIVITIES.games.length + ACTIVITIES.debugs.length + ACTIVITIES.quizzes.length;
  }

  function getSolvedCount() {
    const pathSolved = Object.keys(progress.pathDone).filter(id => !id.includes('_chest')).length;
    return pathSolved + Object.keys(progress.solved).length;
  }

  function getCurrentLeague(xp) {
    const list = FICHES.leagues || [];
    let cur = list[0] || { name: 'Ligue Sup · Bizuth', minXp: 0, color: '#1CB0F6', icon: '🛡️', desc: '' };
    for (const lg of list) {
      if (xp >= lg.minXp) cur = lg;
    }
    const idx = list.indexOf(cur);
    const next = idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null;
    return { ...cur, next };
  }

  function getDailyQuests() {
    const d = getTodayDaily();
    return [
      { id: 'q_xp', icon: '⚡', title: 'Gagner 50 XP aujourd\'hui', cur: Math.min(50, d.xp), target: 50, reward: 25, claimed: !!d.claimed.q_xp },
      { id: 'q_les', icon: '🗺️', title: 'Terminer 2 leçons du Parcours', cur: Math.min(2, d.lessons), target: 2, reward: 25, claimed: !!d.claimed.q_les },
      { id: 'q_ex', icon: '🏆', title: 'Valider 1 exo Concours, Bug ou Jeu', cur: Math.min(1, d.extras), target: 1, reward: 30, claimed: !!d.claimed.q_ex }
    ];
  }

  function claimDailyQuest(qid) {
    const d = getTodayDaily();
    const q = getDailyQuests().find(x => x.id === qid);
    if (!q || q.cur < q.target || q.claimed) return false;
    d.claimed[qid] = true;
    progress.gems += q.reward;
    saveProgress();
    updateStatusDisplays();
    showToast(`🎁 Quête accomplie ! +${q.reward} 💎 Gemmes`);
    return true;
  }

  function showToast(msg) {
    const old = document.querySelector('.duo-toast');
    if (old) old.remove();
    const el = document.createElement('div');
    el.className = 'duo-toast';
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(() => el.classList.add('show'), 20);
    setTimeout(() => {
      el.classList.remove('show');
      setTimeout(() => el.remove(), 260);
    }, 2800);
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

  checkStreakOnLoad();
  syncHeartsRegen();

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
      [/\\Omega/g, 'Ω'], [/\\alpha/g, 'α'], [/\\Delta/g, 'Δ'], [/\\varepsilon/g, 'ε'],
      [/\\chi/g, 'χ'], [/\\mu/g, 'μ'], [/\\lambda/g, 'λ'], [/\\eps/g, 'ε'],
      [/\\ll/g, '≪'], [/\\gg/g, '≫'],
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
    let s = String(text);
    const hasBlockHtml = /<(div|ul|ol|li|table|thead|tbody|tr|th|td|p)\b/i.test(s);
    const tokens = [];
    s = s.replace(/`([^`]+)`/g, (_, code) => {
      const idx = tokens.length;
      tokens.push(`<code class="inline-code">${escapeHtml(code)}</code>`);
      return `@@TOK${idx}@@`;
    });
    s = s.replace(/\$([^$]+)\$/g, (_, tex) => {
      const idx = tokens.length;
      tokens.push(renderMathExpr(tex));
      return `@@TOK${idx}@@`;
    });
    // Échapper tout '<tag...>' qui n'est pas une balise HTML intentionnelle (ex: <class 'int'>)
    s = s.replace(/<(?!\/?(?:div|ul|ol|li|table|thead|tbody|tr|th|td|p|code|strong|em|br|span)\b)([^>]+)>/gi, '&lt;$1&gt;');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    if (!hasBlockHtml) {
      s = s.replace(/\n/g, '<br>');
    } else if (s.includes('<table')) {
      s = s.replace(/<table/g, '<div class="table-scroll"><table').replace(/<\/table>/g, '</table></div>');
    }
    s = s.replace(/@@TOK(\d+)@@/g, (_, i) => tokens[Number(i)]);
    return s;
  }

  const PY_KW = new Set([
    'False', 'None', 'True', 'and', 'as', 'assert', 'break', 'class', 'continue',
    'def', 'del', 'elif', 'else', 'except', 'finally', 'for', 'from', 'global',
    'if', 'import', 'in', 'is', 'lambda', 'nonlocal', 'not', 'or', 'pass',
    'raise', 'return', 'try', 'while', 'with', 'yield',
    // SQL keywords for SQL guide highlighting
    'SELECT', 'FROM', 'WHERE', 'JOIN', 'ON', 'GROUP', 'BY', 'HAVING', 'ORDER', 'DESC', 'ASC', 'LIMIT', 'AS', 'DISTINCT', 'AND', 'OR', 'NOT', 'NULL', 'IS', 'IN', 'EXCEPT', 'INTERSECT', 'UNION'
  ]);
  const PY_BUILTINS = new Set([
    'len', 'range', 'print', 'abs', 'min', 'max', 'sum', 'sorted', 'reversed',
    'enumerate', 'zip', 'map', 'filter', 'any', 'all', 'int', 'float', 'str',
    'bool', 'list', 'tuple', 'dict', 'set', 'chr', 'ord', 'round', 'pow',
    'divmod', 'isinstance', 'type', 'input', 'deque', 'heapq', 'math', 'bisect', 'lru_cache',
    'COUNT', 'AVG', 'SUM', 'MIN', 'MAX'
  ]);

  function highlightPython(code) {
    const src = String(code || '');
    let out = '';
    let i = 0;
    const n = src.length;
    let expectDefName = false;

    while (i < n) {
      const ch = src[i];
      if (ch === '#' || (ch === '-' && src[i + 1] === '-')) {
        let j = i;
        while (j < n && src[j] !== '\n') j++;
        out += `<span class="tok-com">${escapeHtml(src.slice(i, j))}</span>`;
        i = j;
        continue;
      }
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
      if (ch === '@') {
        let j = i + 1;
        while (j < n && /[A-Za-z0-9_.]/.test(src[j])) j++;
        out += `<span class="tok-dec">${escapeHtml(src.slice(i, j))}</span>`;
        i = j;
        continue;
      }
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
  // 3. COMPOSANT ÉDITEUR PYTHON SYNTAX-HIGHLIGHTED + QUICK-KEYS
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
    const accent = options.accent || (ex.concours ? CONCOURS_COLORS[ex.concours] : null) || ex.color || '#1CB0F6';
    const isDebug = !!options.isDebug;

    const badgesHtml = [];
    if (ex.concours) {
      badgesHtml.push(`<span class="tag-pill" style="--tag-c:${CONCOURS_COLORS[ex.concours] || '#1CB0F6'}">${ex.concours} · ${ex.year}</span>`);
    }
    if (ex.theme) badgesHtml.push(`<span class="tag-subtle">${ex.theme}</span>`);
    if (ex.category) badgesHtml.push(`<span class="tag-pill" style="--tag-c:#FF4B4B">Bug · ${ex.category}</span>`);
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
            ${options.hideHelpers ? '' : '<button class="btn-ghost" id="btn-hint" type="button">💡 Indice</button><button class="btn-ghost" id="btn-sol" type="button">👁 Solution</button>'}
            <button class="btn-ghost" id="btn-reset" type="button">↺ Reset</button>
            <button class="btn-run duo-btn duo-btn-blue" id="btn-run" type="button">▶ ${isDebug ? 'CORRIGER LE BUG' : 'EXÉCUTER & VÉRIFIER'}</button>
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
            Écris ta fonction Python ci-dessus puis clique sur <strong>EXÉCUTER &amp; VÉRIFIER</strong> (ou <code>Ctrl+Entrée</code>) pour lancer la correction automatique et gagner des XP + Gemmes.
          </div>
        </div>

        ${options.onNext ? `<div class="studio-footer"><button class="duo-btn duo-btn-blue" id="btn-next-ex" type="button">${options.nextLabel || 'EXERCICE SUIVANT →'}</button></div>` : ''}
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
        const xpGain = (ex.difficulty || 1) * 20;
        const newly = markSolved(ex.id, xpGain);
        solvedBadge.classList.remove('hidden');
        if (options.onSolved) options.onSolved(ex.id);
        feedbackEl.innerHTML = `
          <div class="diag-success">
            <div class="diag-succ-title">🎉 Bravo ! Tous les tests (${report.passedCount}/${report.totalCount}) sont validés ! ${newly ? `<span class="xp-pop">+${xpGain} XP · +5 💎</span>` : ''}</div>
            <div class="diag-meta">⚡ ${report.totalSteps.toLocaleString('fr-FR')} opérations Python · ${report.elapsedMs} ms</div>
          </div>
          ${renderTestsList(report)}
        `;
      } else {
        feedbackEl.innerHTML = `
          <div class="diag-partial">
            <div class="diag-part-title">🔎 ${report.passedCount}/${report.totalCount} tests réussis — Analyse les explications ci-dessous pour corriger</div>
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
    const hintBtn = container.querySelector('#btn-hint');
    if (hintBtn) hintBtn.onclick = () => hintBox.classList.toggle('hidden');
    const solBtn = container.querySelector('#btn-sol');
    if (solBtn) solBtn.onclick = () => solBox.classList.toggle('hidden');
    const copySolBtn = container.querySelector('#btn-copy-sol');
    if (copySolBtn) copySolBtn.onclick = () => {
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
    tab: 'parcours',         // 'parcours' | 'cours' | 'concours' | 'labo' | 'sandbox' | 'ligues'
    parcoursSection: 0,      // 0 = Tout voir, 1..4 = Section spécifique
    activePopoverNodeId: null,
    coursSub: 'chapters',    // 'chapters' | 'complexities' | 'proofs' | 'sql' | 'traps'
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
    concoursMobileView: 'list',
    concoursFiltersOpen: false,
    examSession: null,       // { concours, exercises: [], idx: 0, solvedIds: Set, endTs, finished: false }
    examTimer: null,
    laboSub: 'games',        // 'games' | 'bugs' | 'quiz'
    selectedGameId: ACTIVITIES.games[0] ? ACTIVITIES.games[0].id : null,
    gameMobilePane: 'code',
    selectedBugId: ACTIVITIES.debugs[0] ? ACTIVITIES.debugs[0].id : null,
    bugMobileView: 'list',
    bugCategory: 'Tous',
    quizFilter: 'Tous',
    quizIdx: 0,
    quizStreak: 0,
    sandboxCode: SANDBOX_TEMPLATES[0].code
  };

  // ============================================================
  // 6. HELPERS LEÇONS DUOLINGO (VIES, FLAMME, REVISIONS, SAUT D'UNITÉ)
  // ============================================================

  function lessonHelpers() {
    return {
      escapeHtml,
      formatProse,
      highlightPython,
      createCodeEditor,
      getHearts: () => { syncHeartsRegen(); return progress.hearts; },
      loseHeart,
      isInfiniteHearts: () => !!progress.infiniteHearts,
      getGems: () => progress.gems,
      refillHeartsWithGems: (cost = 40) => {
        if (progress.gems < cost) return false;
        progress.gems -= cost;
        progress.hearts = MAX_HEARTS;
        progress.lastHeartTs = null;
        saveProgress();
        updateStatusDisplays();
        return true;
      },
      enableInfiniteHearts: () => {
        progress.infiniteHearts = true;
        saveProgress();
        updateStatusDisplays();
      },
      recordMistake,
      clearMistake
    };
  }

  function isUnitUnlocked(unit) {
    if (unit.num === 1) return true;
    if (progress.unlockedUnits[unit.id]) return true;
    const prevUnit = PARCOURS.find(u => u.num === unit.num - 1);
    if (!prevUnit) return true;
    const prevBoss = prevUnit.nodes.find(n => n.kind === 'boss') || prevUnit.nodes[prevUnit.nodes.length - 1];
    return !!(prevBoss && progress.pathDone[prevBoss.id]);
  }

  function getNodeStatus(unit, nodeIdx) {
    const node = unit.nodes[nodeIdx];
    const done = !!progress.pathDone[node.id];
    if (!isUnitUnlocked(unit)) return 'locked';
    if (done) return 'done';
    // Check if all previous non-chest nodes in this unit are done (or first node of unlocked unit)
    for (let i = 0; i < nodeIdx; i++) {
      const prev = unit.nodes[i];
      if (prev.type !== 'chest' && !progress.pathDone[prev.id]) {
        return 'locked';
      }
    }
    return 'current';
  }

  function startParcoursNode(unit, node) {
    syncHeartsRegen();
    if (node.type === 'chest') {
      if (!progress.pathDone[node.id]) {
        progress.pathDone[node.id] = { count: 1, perfect: true, ts: Date.now() };
        awardXp(node.xp || 25, node.gems || 25);
        showToast(`🎁 Coffre ouvert ! +${node.xp || 25} XP et +${node.gems || 25} 💎`);
        state.activePopoverNodeId = null;
        renderActiveTab();
      }
      return;
    }
    if (!progress.infiniteHearts && progress.hearts <= 0) {
      openHeartsShopModal();
      return;
    }

    const alreadyDone = !!progress.pathDone[node.id];
    LP.launchLesson({
      title: `Unité ${unit.num} · ${node.title}`,
      accent: unit.color,
      mode: 'lesson',
      nodeId: node.id,
      unitId: unit.id,
      questions: node.questions,
      xpReward: alreadyDone ? 10 : (node.xp || 20),
      gemsReward: alreadyDone ? 5 : (node.kind === 'boss' ? 25 : 10),
      helpers: lessonHelpers(),
      onStartHeartPractice: startHeartPractice,
      onComplete: (info) => {
        const prev = progress.pathDone[node.id] || { count: 0, perfect: false };
        progress.pathDone[node.id] = {
          count: prev.count + 1,
          perfect: prev.perfect || info.perfect,
          ts: Date.now()
        };
        // Débloquer l'unité suivante si Boss terminé
        if (node.kind === 'boss') {
          const nextU = PARCOURS.find(u => u.num === unit.num + 1);
          if (nextU) progress.unlockedUnits[nextU.id] = true;
        }
        return awardXp(info.xp, info.gems, { countLesson: true });
      },
      onExit: () => {
        state.activePopoverNodeId = null;
        renderActiveTab();
      }
    });
  }

  function startUnitSkipTest(unit) {
    syncHeartsRegen();
    if (!progress.infiniteHearts && progress.hearts <= 0) {
      openHeartsShopModal();
      return;
    }
    // Rassembler 4 questions variées de l'unité précédente (ou de l'unité cible) pour valider le saut
    const pool = [];
    for (const n of unit.nodes) {
      if (n.questions && n.questions.length) {
        pool.push(n.questions[0]);
      }
    }
    const questions = pool.slice(0, 4);
    LP.launchLesson({
      title: `Test de saut — Débloquer l'Unité ${unit.num}`,
      accent: unit.color,
      mode: 'skip',
      nodeId: `skip_${unit.id}`,
      unitId: unit.id,
      questions,
      xpReward: 40,
      gemsReward: 20,
      helpers: lessonHelpers(),
      onStartHeartPractice: startHeartPractice,
      onComplete: (info) => {
        // Débloque cette unité et toutes les précédentes
        for (const u of PARCOURS) {
          if (u.num <= unit.num) progress.unlockedUnits[u.id] = true;
        }
        return awardXp(info.xp, info.gems, { countLesson: true });
      },
      onExit: () => {
        state.activePopoverNodeId = null;
        renderActiveTab();
      }
    });
  }

  function startHeartPractice() {
    // 4 questions de révision issues des unités débloquées (priorité aux erreurs récentes!)
    const pool = [];
    for (const m of progress.mistakes.slice(0, 2)) {
      pool.push(m.q);
    }
    const allQs = [];
    for (const u of PARCOURS) {
      if (isUnitUnlocked(u) || u.num <= 3) {
        for (const n of u.nodes) {
          if (n.questions) {
            for (const q of n.questions) {
              if (q.type !== 'code_mini') allQs.push(q);
            }
          }
        }
      }
    }
    while (pool.length < 4 && allQs.length) {
      const pick = allQs.splice(Math.floor(Math.random() * allQs.length), 1)[0];
      pool.push(pick);
    }
    LP.launchLesson({
      title: 'Entraînement Cœur ❤️ (+1 Vie)',
      accent: '#FF4B4B',
      mode: 'hearts',
      nodeId: 'heart_practice',
      questions: pool.slice(0, 4),
      xpReward: 15,
      gemsReward: 5,
      helpers: lessonHelpers(),
      onComplete: (info) => {
        const gain = info.perfect ? 2 : 1;
        const before = progress.hearts;
        progress.hearts = Math.min(MAX_HEARTS, progress.hearts + gain);
        if (progress.hearts >= MAX_HEARTS) progress.lastHeartTs = null;
        const res = awardXp(info.xp, info.gems, { countLesson: true });
        return { ...res, heartsRestored: Math.max(0, progress.hearts - before) || gain };
      },
      onExit: () => renderActiveTab()
    });
  }

  function startMistakesReview() {
    if (!progress.mistakes.length) {
      showToast('✨ Aucune erreur à réviser pour le moment — Bravo !');
      return;
    }
    const qs = progress.mistakes.slice(0, 5).map(m => m.q);
    LP.launchLesson({
      title: `Révision de tes ${qs.length} erreur${qs.length > 1 ? 's' : ''} récente${qs.length > 1 ? 's' : ''}`,
      accent: '#1CB0F6',
      mode: 'mistakes',
      nodeId: 'mistakes_review',
      questions: qs,
      xpReward: 20,
      gemsReward: 10,
      helpers: lessonHelpers(),
      onComplete: (info) => awardXp(info.xp, info.gems, { countLesson: true }),
      onExit: () => renderActiveTab()
    });
  }

  // ============================================================
  // 7. BARRE DE STATUT (FLAMME, GEMMES, VIES) & MODALES DUOLINGO
  // ============================================================

  function renderStatusStripHtml() {
    syncHeartsRegen();
    const lit = isFlameLitToday();
    const inf = !!progress.infiniteHearts;
    const boost = isXpBoostActive();
    return `
      <div class="duo-stats-strip">
        ${boost ? `<span class="duo-boost-pill" title="Boost XP x2 actif !">⚡ x2</span>` : ''}
        <button class="duo-stat-btn stat-flame ${lit ? 'lit' : ''}" data-open-modal="flame" type="button" title="Ta Flamme (Série quotidienne)">
          <span class="ds-ico">🔥</span>
          <span class="ds-val">${progress.streakDays}</span>
        </button>
        <button class="duo-stat-btn stat-gems" data-open-modal="shop" type="button" title="Tes Gemmes & Boutique">
          <span class="ds-ico">💎</span>
          <span class="ds-val">${progress.gems}</span>
        </button>
        <button class="duo-stat-btn stat-hearts ${progress.hearts <= 1 && !inf ? 'low' : ''}" data-open-modal="hearts" type="button" title="Tes Vies / Cœurs">
          <span class="ds-ico">❤️</span>
          <span class="ds-val">${inf ? '∞' : progress.hearts}</span>
        </button>
      </div>
    `;
  }

  function updateStatusDisplays() {
    document.querySelectorAll('.duo-stats-slot').forEach(slot => {
      slot.innerHTML = renderStatusStripHtml();
      bindStatusStripEvents(slot);
    });
    const rightRail = document.getElementById('duo-right-rail');
    if (rightRail && !rightRail.classList.contains('hidden')) {
      renderRightRail(rightRail);
    }
  }

  function bindStatusStripEvents(root) {
    root.querySelectorAll('[data-open-modal]').forEach(btn => {
      btn.onclick = () => {
        const kind = btn.dataset.openModal;
        if (kind === 'flame') openFlameModal();
        else if (kind === 'hearts' || kind === 'shop') openHeartsShopModal(kind);
      };
    });
  }

  function openFlameModal() {
    const existing = document.getElementById('duo-modal');
    if (existing) existing.remove();
    const lit = isFlameLitToday();
    const dayLabels = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
    const last7 = [];
    for (let off = -6; off <= 0; off++) {
      const iso = todayIso(off);
      const dt = new Date(iso + 'T12:00:00');
      last7.push({
        iso,
        lbl: dayLabels[dt.getDay()],
        done: progress.activeDates.includes(iso),
        isToday: off === 0
      });
    }

    const modal = document.createElement('div');
    modal.id = 'duo-modal';
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-sheet duo-sheet">
        <div class="modal-head">
          <div class="duo-flame-hero">
            <span class="dfh-ico ${lit ? 'lit' : ''}">🔥</span>
            <div>
              <h2 class="modal-title">${progress.streakDays} jour${progress.streakDays > 1 ? 's' : ''} de Flamme</h2>
              <p class="page-sub">${lit ? 'Ta flamme est allumée aujourd\'hui ! Continue comme un Major.' : 'Termine 1 leçon ou 1 exercice aujourd\'hui pour allumer ta flamme !'}</p>
            </div>
          </div>
          <button class="btn-ghost" id="close-duo-modal" type="button">✕ Fermer</button>
        </div>

        <div class="flame-week-card">
          <div class="flame-week-row">
            ${last7.map(d => `
              <div class="fw-day ${d.done ? 'done' : ''} ${d.isToday ? 'today' : ''}">
                <span class="fw-lbl">${d.lbl}</span>
                <span class="fw-dot">${d.done ? '🔥' : ''}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="modal-kpis">
          <div class="kpi-box"><div class="kpi-val" style="color:#FF9600">${progress.streakDays}</div><div class="kpi-lbl">Série actuelle</div></div>
          <div class="kpi-box"><div class="kpi-val" style="color:#1CB0F6">${progress.bestStreak}</div><div class="kpi-lbl">Record perso</div></div>
          <div class="kpi-box"><div class="kpi-val" style="color:#0284c7">🧊 ${progress.streakFreezes}</div><div class="kpi-lbl">Gels de série</div></div>
        </div>

        <div class="shop-item-row">
          <div>
            <strong>🧊 Gel de Série (Protection 1 jour)</strong>
            <div class="muted-mini">Garde ta flamme intacte même si tu manques un jour de révision.</div>
          </div>
          <button class="duo-btn duo-btn-blue btn-sm-duo" id="buy-freeze" type="button" ${progress.gems < 60 ? 'disabled' : ''}>60 💎</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
    modal.querySelector('#close-duo-modal').onclick = () => modal.remove();
    const buyBtn = modal.querySelector('#buy-freeze');
    if (buyBtn && progress.gems >= 60) {
      buyBtn.onclick = () => {
        progress.gems -= 60;
        progress.streakFreezes += 1;
        saveProgress();
        updateStatusDisplays();
        showToast('🧊 Gel de Série acheté ! Ta flamme est protégée.');
        openFlameModal();
      };
    }
  }

  function openHeartsShopModal(focus = 'hearts') {
    const existing = document.getElementById('duo-modal');
    if (existing) existing.remove();
    syncHeartsRegen();
    const cd = nextHeartCountdown();
    const inf = !!progress.infiniteHearts;
    const boost = isXpBoostActive();

    const heartsRow = Array.from({ length: MAX_HEARTS }, (_, i) =>
      `<span class="big-heart ${i < progress.hearts || inf ? 'full' : 'empty'}">${inf ? '💙' : '❤️'}</span>`
    ).join('');

    const modal = document.createElement('div');
    modal.id = 'duo-modal';
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-sheet duo-sheet">
        <div class="modal-head">
          <div>
            <div class="tag-pill" style="--tag-c:#1CB0F6">💎 ${progress.gems} Gemmes disponibles</div>
            <h2 class="modal-title">${focus === 'shop' ? 'Boutique & Vies PyPrépa' : 'Tes Vies (Cœurs)'}</h2>
          </div>
          <button class="btn-ghost" id="close-duo-modal" type="button">✕ Fermer</button>
        </div>

        <div class="hearts-hero-card">
          <div class="big-hearts-row">${heartsRow}</div>
          <div class="hearts-status-txt">
            ${inf
              ? '<strong>Mode Vies Infinies actif 💙</strong> — Révision intensive sans blocage !'
              : progress.hearts >= MAX_HEARTS
                ? '<strong>Tes vies sont au maximum (5/5) !</strong>'
                : `<strong>${progress.hearts}/${MAX_HEARTS} vies restantes</strong> · Prochaine vie dans <code>${cd}</code>`}
          </div>
        </div>

        <div class="shop-list">
          <div class="shop-item-row">
            <div>
              <strong>❤️ Entraînement Cœur gratuit</strong>
              <div class="muted-mini">4 questions de révision rapide → regagne +1 ❤️ (+2 ❤️ si parfait).</div>
            </div>
            <button class="duo-btn duo-btn-blue btn-sm-duo" id="act-heart-practice" type="button">RÉVISER</button>
          </div>

          <div class="shop-item-row">
            <div>
              <strong>❤️ Recharger 5/5 Vies instantanément</strong>
              <div class="muted-mini">Remplit immédiatement tous tes cœurs.</div>
            </div>
            <button class="duo-btn duo-btn-amber btn-sm-duo" id="buy-refill" type="button" ${progress.gems < 40 || progress.hearts >= MAX_HEARTS ? 'disabled' : ''}>40 💎</button>
          </div>

          <div class="shop-item-row">
            <div>
              <strong>⚡ Boost XP ×2 (15 minutes)</strong>
              <div class="muted-mini">${boost ? 'Actif en ce moment ! Tous tes XP sont doublés.' : 'Double tous tes XP sur le Parcours et les Concours.'}</div>
            </div>
            <button class="duo-btn duo-btn-blue btn-sm-duo" id="buy-boost" type="button" ${progress.gems < 50 || boost ? 'disabled' : ''}>${boost ? 'ACTIF' : '50 💎'}</button>
          </div>

          <div class="shop-item-row">
            <div>
              <strong>🧊 Gel de Série (tu en as ${progress.streakFreezes})</strong>
              <div class="muted-mini">Protège automatiquement ta flamme si tu rates 1 jour.</div>
            </div>
            <button class="duo-btn duo-btn-blue btn-sm-duo" id="buy-freeze-2" type="button" ${progress.gems < 60 ? 'disabled' : ''}>60 💎</button>
          </div>

          <div class="shop-item-row">
            <div>
              <strong>∞ Mode Vies Infinies (Veille de DS / Concours)</strong>
              <div class="muted-mini">Active ou désactive la perte de vies pendant les leçons.</div>
            </div>
            <button class="duo-btn ${inf ? 'duo-btn-blue' : 'duo-btn-ghost'} btn-sm-duo" id="toggle-inf-hearts" type="button">${inf ? 'ACTIVÉ' : 'ACTIVER'}</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
    modal.querySelector('#close-duo-modal').onclick = () => modal.remove();
    modal.querySelector('#act-heart-practice').onclick = () => { modal.remove(); startHeartPractice(); };
    const refillBtn = modal.querySelector('#buy-refill');
    if (refillBtn && progress.gems >= 40 && progress.hearts < MAX_HEARTS) {
      refillBtn.onclick = () => {
        progress.gems -= 40;
        progress.hearts = MAX_HEARTS;
        progress.lastHeartTs = null;
        saveProgress();
        updateStatusDisplays();
        showToast('❤️ Vies rechargées à 5/5 !');
        openHeartsShopModal(focus);
      };
    }
    const boostBtn = modal.querySelector('#buy-boost');
    if (boostBtn && progress.gems >= 50 && !boost) {
      boostBtn.onclick = () => {
        progress.gems -= 50;
        progress.xpBoostUntil = Date.now() + 15 * 60 * 1000;
        saveProgress();
        updateStatusDisplays();
        showToast('⚡ Boost XP ×2 activé pendant 15 minutes !');
        openHeartsShopModal(focus);
      };
    }
    const freezeBtn = modal.querySelector('#buy-freeze-2');
    if (freezeBtn && progress.gems >= 60) {
      freezeBtn.onclick = () => {
        progress.gems -= 60;
        progress.streakFreezes += 1;
        saveProgress();
        updateStatusDisplays();
        showToast('🧊 +1 Gel de Série ajouté !');
        openHeartsShopModal(focus);
      };
    }
    modal.querySelector('#toggle-inf-hearts').onclick = () => {
      progress.infiniteHearts = !progress.infiniteHearts;
      saveProgress();
      updateStatusDisplays();
      openHeartsShopModal(focus);
    };
  }

  // ============================================================
  // 8. RAIL DROIT DUOLINGO (QUÊTES DU JOUR, LIGUE, RÉVISION ERREURS)
  // ============================================================

  function renderRightRail(rail) {
    const lg = getCurrentLeague(progress.xp);
    const quests = getDailyQuests();
    const nextPct = lg.next
      ? Math.min(100, Math.round(((progress.xp - lg.minXp) / Math.max(1, lg.next.minXp - lg.minXp)) * 100))
      : 100;

    rail.innerHTML = `
      <div class="duo-right-inner">
        <div class="duo-stats-slot">${renderStatusStripHtml()}</div>

        <section class="duo-widget-card">
          <div class="dw-head">
            <h3>${lg.icon} ${escapeHtml(lg.name)}</h3>
            <button class="dw-link" id="rw-go-league" type="button">VOIR TOUT</button>
          </div>
          <div class="dw-league-body">
            <div class="dw-xp-big">${progress.xp} <span>XP</span></div>
            <div class="dw-bar"><div class="dw-bar-fill" style="width:${nextPct}%;background:${lg.color}"></div></div>
            <div class="dw-sub">${lg.next ? `Encore <strong>${lg.next.minXp - progress.xp} XP</strong> pour la ${escapeHtml(lg.next.name)}` : '👑 Sommet absolu atteint : Major X-ENS !'}</div>
          </div>
        </section>

        <section class="duo-widget-card">
          <div class="dw-head">
            <h3>🎯 Quêtes du jour</h3>
            <span class="dw-mini">${quests.filter(q => q.cur >= q.target).length}/${quests.length}</span>
          </div>
          <div class="dw-quests-list">
            ${quests.map(q => {
              const pct = Math.min(100, Math.round((q.cur / q.target) * 100));
              const done = q.cur >= q.target;
              return `
                <div class="dw-quest-item">
                  <div class="dw-q-top">
                    <span>${q.icon} ${escapeHtml(q.title)}</span>
                    ${done && !q.claimed
                      ? `<button class="dw-claim-btn" data-claim="${q.id}" type="button">+${q.reward} 💎</button>`
                      : `<span class="dw-q-cnt">${q.claimed ? '✓' : `${q.cur}/${q.target}`}</span>`}
                  </div>
                  <div class="dw-bar"><div class="dw-bar-fill" style="width:${pct}%;background:${done ? '#58CC02' : '#1CB0F6'}"></div></div>
                </div>
              `;
            }).join('')}
          </div>
        </section>

        <section class="duo-widget-card dw-review-card">
          <div class="dw-head">
            <h3>🔁 Salle d'Entraînement</h3>
          </div>
          <p class="dw-sub">Consolide tes points faibles et recharge tes vies à tout moment.</p>
          <div class="dw-btn-stack">
            <button class="duo-btn duo-btn-blue btn-full-duo" id="rw-mistakes" type="button">
              🎯 Réviser mes erreurs (${progress.mistakes.length})
            </button>
            <button class="duo-btn duo-btn-ghost btn-full-duo" id="rw-hearts" type="button">
              ❤️ Regagner +1 Vie
            </button>
          </div>
        </section>
      </div>
    `;

    bindStatusStripEvents(rail);
    rail.querySelector('#rw-go-league').onclick = () => switchTab('ligues');
    rail.querySelector('#rw-mistakes').onclick = startMistakesReview;
    rail.querySelector('#rw-hearts').onclick = startHeartPractice;
    rail.querySelectorAll('[data-claim]').forEach(btn => {
      btn.onclick = () => {
        if (claimDailyQuest(btn.dataset.claim)) renderRightRail(rail);
      };
    });
  }

  // ============================================================
  // 9. ONGLET 1 : PARCOURS DUOLINGO BLEU (24 UNITÉS, COURBE EN S)
  // ============================================================

  function nodeIconSvg(icon, status) {
    const fill = status === 'locked' ? '#afafaf' : '#ffffff';
    if (icon === 'chest') {
      return status === 'done'
        ? `<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><rect x="4" y="13" width="24" height="14" rx="3" fill="#FFC800" stroke="#B45309" stroke-width="2"/><path d="M4 13 L8 6 H24 L28 13 Z" fill="#FDE047" stroke="#B45309" stroke-width="2"/><rect x="13" y="14" width="6" height="5" rx="1.5" fill="#fff"/></svg>`
        : `<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><rect x="4" y="12" width="24" height="15" rx="3" fill="#FF9600" stroke="#B45309" stroke-width="2"/><rect x="4" y="10" width="24" height="6" rx="2" fill="#FFC800" stroke="#B45309" stroke-width="2"/><rect x="13" y="13" width="6" height="6" rx="1.5" fill="#fff" stroke="#B45309" stroke-width="1.5"/></svg>`;
    }
    if (status === 'done') {
      return icon === 'trophy'
        ? `<svg width="30" height="30" viewBox="0 0 24 24" fill="${fill}"><path d="M7 4h10v3a5 5 0 0 1-10 0V4zm-3 1h2v3a3 3 0 0 1-2-2.8V5zm16 0h-2v3a3 3 0 0 0 2-2.8V5zM11 13h2v4h3v2H8v-2h3v-4z"/></svg>`
        : `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="${fill}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
    }
    if (icon === 'trophy') {
      return `<svg width="28" height="28" viewBox="0 0 24 24" fill="${fill}"><path d="M7 4h10v3a5 5 0 0 1-10 0V4zm-3 1h2v3a3 3 0 0 1-2-2.8V5zm16 0h-2v3a3 3 0 0 0 2-2.8V5zM11 13h2v4h3v2H8v-2h3v-4z"/></svg>`;
    }
    if (icon === 'terminal') {
      return `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="${fill}" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`;
    }
    if (icon === 'code') {
      return `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="${fill}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="8 6 2 12 8 18"/><polyline points="16 6 22 12 16 18"/></svg>`;
    }
    if (icon === 'bug') {
      return `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="${fill}" stroke-width="2.3" stroke-linecap="round"><rect x="8" y="7" width="8" height="11" rx="4"/><path d="M12 7V4M8 10H4M20 10h-4M8 15H4M20 15h-4M9 5l-2-2M15 5l2-2"/></svg>`;
    }
    if (icon === 'puzzle') {
      return `<svg width="26" height="26" viewBox="0 0 24 24" fill="${fill}"><path d="M11 3a2 2 0 0 1 2 2v1h4a2 2 0 0 1 2 2v4h-1a2 2 0 1 0 0 4h1v3a2 2 0 0 1-2 2h-4v-1a2 2 0 1 0-4 0v1H6a2 2 0 0 1-2-2v-3h1a2 2 0 1 0 0-4H4V8a2 2 0 0 1 2-2h3V5a2 2 0 0 1 2-2z"/></svg>`;
    }
    return `<svg width="28" height="28" viewBox="0 0 24 24" fill="${fill}"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.7 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>`;
  }

  function renderParcoursTab(main) {
    window.GamesUI && window.GamesUI.stopActiveTimer();
    const isPureCodeMode = state.parcoursSection === 'pureCode';
    const units = (state.parcoursSection === 0 || isPureCodeMode)
      ? PARCOURS
      : PARCOURS.filter(u => u.section === state.parcoursSection);

    const totalLessons = PARCOURS.reduce((a, u) => a + u.nodes.filter(n => n.type !== 'chest').length, 0);
    const doneLessons = PARCOURS.reduce((a, u) => a + u.nodes.filter(n => n.type !== 'chest' && progress.pathDone[n.id]).length, 0);
    const totalPureCode = PARCOURS.reduce((a, u) => a + u.nodes.filter(n => n.pureCode).length, 0);
    const pathPct = totalLessons ? Math.round((doneLessons / totalLessons) * 100) : 0;

    // Offsets en S pour 7 étapes fluides par unité
    const curveOffsets = [0, -52, -74, -44, 14, 62, 18];
    let lastSection = null;
    let firstCurrentFound = false;

    let bodyHtml = '';

    if (isPureCodeMode) {
      // Vue dédiée : tous les ateliers "100% Programme Complet" accessibles immédiatement
      const cards = [];
      for (const unit of PARCOURS) {
        for (const node of unit.nodes) {
          if (!node.pureCode) continue;
          const done = !!progress.pathDone[node.id];
          const pCnt = node.questions ? node.questions.length : 0;
          cards.push(`
            <article class="pure-code-card ${done ? 'is-done' : ''}" style="--uc:${unit.color};--ucd:${unit.colorDark}">
              <div class="pcc-top">
                <span class="tag-pill" style="--tag-c:${unit.color}">Unité ${unit.num} · ${escapeHtml(unit.title.split(':')[0])}</span>
                <span class="pcc-badge">${done ? '✓ VALIDÉ' : `+${node.xp} XP`}</span>
              </div>
              <h3 class="pcc-title">${escapeHtml(node.title)}</h3>
              <p class="pcc-sub">${pCnt} programme${pCnt > 1 ? 's' : ''} Python complet${pCnt > 1 ? 's' : ''} à écrire et faire valider par l'interpréteur.</p>
              <button class="duo-btn duo-btn-blue btn-sm-duo btn-full-duo" data-launch-node="${unit.id}:${node.id}" type="button">
                ${done ? '💻 REFAIRE CET ATELIER' : '💻 CODER CE NIVEAU'}
              </button>
            </article>
          `);
        }
      }
      bodyHtml = `
        <div class="pure-code-banner">
          <h2>💻 Ateliers 100 % Programme Complet (${totalPureCode} niveaux)</h2>
          <p class="page-sub">Uniquement des défis où tu écris un programme Python complet de A à Z — accès libre du Niveau 0 au Marathon X-ENS !</p>
        </div>
        <div class="pure-code-grid">${cards.join('')}</div>
      `;
    } else {
      bodyHtml = units.map((unit, uIdx) => {
        const unlocked = isUnitUnlocked(unit);
        const secHeader = unit.section !== lastSection
          ? `<div class="duo-section-divider"><span>${escapeHtml(unit.sectionTitle)}</span></div>`
          : '';
        lastSection = unit.section;

        const unitLessons = unit.nodes.filter(n => n.type !== 'chest');
        const unitDone = unitLessons.filter(n => progress.pathDone[n.id]).length;
        const flipSide = uIdx % 2 === 1 ? -1 : 1;

        const nodesHtml = unit.nodes.map((node, nIdx) => {
          const status = getNodeStatus(unit, nIdx);
          const offset = curveOffsets[nIdx % curveOffsets.length] * flipSide;
          const isCurrent = status === 'current' && !firstCurrentFound;
          if (isCurrent) firstCurrentFound = true;
          const isGold = status === 'done' && (node.kind === 'boss' || (progress.pathDone[node.id] && progress.pathDone[node.id].perfect));
          const isPopOpen = state.activePopoverNodeId === node.id;

          const btnStyle = status === 'locked'
            ? ''
            : isGold
              ? `--nc:#FFC800;--ncd:#E5A400;`
              : `--nc:${unit.color};--ncd:${unit.colorDark};`;

          const mascotAside = nIdx === 2
            ? `<div class="path-mascot-side ${flipSide > 0 ? 'side-right' : 'side-left'}">
                ${LP.mascotSvg(unlocked ? (unitDone === unitLessons.length ? 'celebrate' : 'happy') : 'sad', 74)}
                <span class="pm-unit-tag">${unitDone}/${unitLessons.length} ★</span>
              </div>`
            : '';

          let popHtml = '';
          if (isPopOpen) {
            if (!unlocked) {
              popHtml = `
                <div class="node-popover pop-locked">
                  <div class="np-arrow"></div>
                  ${node.pureCode ? '<div class="np-pure-tag">💻 100 % PROGRAMME COMPLET</div>' : ''}
                  <div class="np-title">🔒 ${escapeHtml(node.title)}</div>
                  <div class="np-sub">Termine l'unité précédente ou prouve ton niveau pour sauter directement ici !</div>
                  <button class="duo-btn duo-btn-blue btn-full-duo" data-skip-unit="${unit.id}" type="button">PASSER LE TEST DE L'UNITÉ ${unit.num}</button>
                </div>
              `;
            } else if (status === 'locked') {
              popHtml = `
                <div class="node-popover pop-locked">
                  <div class="np-arrow"></div>
                  ${node.pureCode ? '<div class="np-pure-tag">💻 100 % PROGRAMME COMPLET</div>' : ''}
                  <div class="np-title">🔒 ${escapeHtml(node.title)}</div>
                  <div class="np-sub">Valide les étapes précédentes de l'Unité ${unit.num} pour débloquer cette leçon !</div>
                </div>
              `;
            } else if (node.type === 'chest') {
              popHtml = `
                <div class="node-popover" style="--nc:${unit.color};--ncd:${unit.colorDark}">
                  <div class="np-arrow"></div>
                  <div class="np-title">🎁 ${escapeHtml(node.title)}</div>
                  <div class="np-sub">${status === 'done' ? 'Coffre déjà ouvert !' : `Ouvre ce coffre pour gagner +${node.xp} XP et +${node.gems} 💎 !`}</div>
                  ${status === 'done' ? '' : `<button class="duo-btn duo-btn-white btn-full-duo" data-launch-node="${unit.id}:${node.id}" type="button">OUVRIR LE COFFRE</button>`}
                </div>
              `;
            } else {
              const qCnt = node.questions ? node.questions.length : 0;
              popHtml = `
                <div class="node-popover" style="--nc:${isGold ? '#E5A400' : unit.color};--ncd:${isGold ? '#B45309' : unit.colorDark}">
                  <div class="np-arrow"></div>
                  ${node.pureCode ? '<div class="np-pure-tag on-color">💻 100 % PROGRAMME COMPLET</div>' : ''}
                  <div class="np-title">${escapeHtml(node.title)}</div>
                  <div class="np-sub">${node.pureCode ? `${qCnt} programme${qCnt > 1 ? 's' : ''} complet${qCnt > 1 ? 's' : ''} à coder` : `${qCnt} questions variées`} · ${status === 'done' ? 'Maîtrisée ✓' : 'Étape active'}</div>
                  <button class="duo-btn duo-btn-white btn-full-duo" data-launch-node="${unit.id}:${node.id}" type="button">
                    ${status === 'done' ? 'S\'ENTRAÎNER +10 XP' : `COMMENCER +${node.xp} XP`}
                  </button>
                </div>
              `;
            }
          }

          return `
            <div class="path-row">
              ${mascotAside}
              <div class="path-node-anchor" style="--ox:${offset}px">
                ${isCurrent ? `<div class="start-float-bubble" style="color:${unit.color}">COMMENCER</div>` : ''}
                <div class="path-node-ring-wrap ${isCurrent ? 'has-ring' : ''}">
                  <button class="path-node st-${status} ${isGold ? 'st-gold' : ''} ${node.type === 'chest' ? 'st-chest' : ''} ${node.pureCode ? 'st-purecode' : ''}"
                          data-node-pop="${node.id}"
                          data-unit="${unit.id}"
                          style="${btnStyle}"
                          type="button"
                          aria-label="${escapeHtml(node.title)}">
                    ${nodeIconSvg(node.icon, status)}
                  </button>
                </div>
                ${node.pureCode ? '<span class="pure-code-pill">100% CODE</span>' : ''}
                <div class="path-node-lbl">${escapeHtml(node.title)}</div>
                ${popHtml}
              </div>
            </div>
          `;
        }).join('');

        return `
          ${secHeader}
          <section class="duo-unit-block ${unlocked ? '' : 'unit-locked'}" id="unit-${unit.id}">
            <header class="duo-unit-banner" style="--uc:${unit.color};--ucd:${unit.colorDark}">
              <div class="dub-text">
                <div class="dub-kicker">UNITÉ ${unit.num} · ${unitDone}/${unitLessons.length} LEÇONS ${unlocked ? '' : '🔒'}</div>
                <h2 class="dub-title">${escapeHtml(unit.title)}</h2>
                <p class="dub-sub">${escapeHtml(unit.subtitle)}</p>
              </div>
              <div class="dub-actions">
                <button class="dub-guide-btn" data-open-guide="${unit.chapterId}" type="button" title="Ouvrir le cours complet de cette unité">
                  📖 GUIDE
                </button>
                ${!unlocked ? `<button class="dub-skip-btn" data-skip-unit="${unit.id}" type="button">🔓 SAUTER ICI</button>` : ''}
              </div>
            </header>
            <div class="duo-path-track">
              ${nodesHtml}
            </div>
          </section>
        `;
      }).join('');
    }

    const filterChips = [
      { id: 0, lbl: `Tout (${PARCOURS.length})`, col: '#1CB0F6' },
      { id: 'pureCode', lbl: `💻 100% Code (${totalPureCode})`, col: '#2563EB' },
      { id: 1, lbl: 'S1 · Niv. 0', col: '#1CB0F6' },
      { id: 2, lbl: 'S2 · Structures', col: '#0D9488' },
      { id: 3, lbl: 'S3 · Algo Spé', col: '#EA580C' },
      { id: 4, lbl: 'S4 · Concours', col: '#0891B2' },
      { id: 5, lbl: 'S5 · Maths & Pro', col: '#0EA5E9' },
      { id: 6, lbl: 'S6 · Major X-ENS', col: '#FF4B4B' }
    ];

    main.innerHTML = `
      <div class="parcours-page">
        <div class="parcours-top-strip">
          <div class="pt-info">
            <h1 class="pt-title">Parcours Major Python CPGE</h1>
            <div class="pt-prog-row">
              <div class="dw-bar pt-bar"><div class="dw-bar-fill" style="width:${pathPct}%;background:#1CB0F6"></div></div>
              <span class="pt-pct">${doneLessons}/${totalLessons} leçons (${pathPct}%)</span>
            </div>
          </div>
          <div class="pt-section-chips">
            ${filterChips.map(s => `
              <button class="c-chip ${String(state.parcoursSection) === String(s.id) ? 'active' : ''}" data-psec="${s.id}" style="--cc:${s.col}" type="button">${s.lbl}</button>
            `).join('')}
          </div>
        </div>

        <div class="mobile-quick-quests">
          <button class="mq-pill" id="mob-mistakes-btn" type="button">🎯 Erreurs (${progress.mistakes.length})</button>
          <button class="mq-pill" id="mob-hearts-btn" type="button">❤️ +1 Vie gratuite</button>
          <button class="mq-pill" id="mob-leagues-btn" type="button">🛡️ Ligues & Quêtes</button>
        </div>

        <div class="duo-units-stack">${bodyHtml}</div>
      </div>
    `;

    // Bind section filter chips
    main.querySelectorAll('[data-psec]').forEach(btn => {
      btn.onclick = () => {
        const raw = btn.dataset.psec;
        state.parcoursSection = raw === 'pureCode' ? 'pureCode' : Number(raw);
        state.activePopoverNodeId = null;
        renderParcoursTab(main);
      };
    });

    // Mobile quick buttons
    const mm = main.querySelector('#mob-mistakes-btn');
    if (mm) mm.onclick = startMistakesReview;
    const mh = main.querySelector('#mob-hearts-btn');
    if (mh) mh.onclick = startHeartPractice;
    const ml = main.querySelector('#mob-leagues-btn');
    if (ml) ml.onclick = () => switchTab('ligues');

    // Bind GUIDE buttons -> jump to Cours chapter
    main.querySelectorAll('[data-open-guide]').forEach(btn => {
      btn.onclick = () => {
        state.coursSub = 'chapters';
        state.chapterId = btn.dataset.openGuide;
        state.courseExIdx = 0;
        switchTab('cours');
      };
    });

    // Bind Node clicks -> toggle popover
    main.querySelectorAll('[data-node-pop]').forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const nid = btn.dataset.nodePop;
        state.activePopoverNodeId = (state.activePopoverNodeId === nid) ? null : nid;
        renderParcoursTab(main);
      };
    });

    // Bind Launch lesson inside popover & pureCode grid
    main.querySelectorAll('[data-launch-node]').forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const [uid, nid] = btn.dataset.launchNode.split(':');
        const unit = PARCOURS.find(u => u.id === uid);
        const node = unit && unit.nodes.find(n => n.id === nid);
        if (unit && node) startParcoursNode(unit, node);
      };
    });

    // Bind Skip-ahead unit test
    main.querySelectorAll('[data-skip-unit]').forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const unit = PARCOURS.find(u => u.id === btn.dataset.skipUnit);
        if (unit) startUnitSkipTest(unit);
      };
    });
  }

  // ============================================================
  // 10. ONGLET 2 : COURS COMPLET (12 CHAPITRES) + FICHES MAJOR
  // ============================================================

  function renderCoursTab(main) {
    window.GamesUI && window.GamesUI.stopActiveTimer();
    const subTabs = [
      { id: 'chapters', lbl: '📘 12 Chapitres', color: '#1CB0F6' },
      { id: 'complexities', lbl: '⚡ Complexités', color: '#2563EB' },
      { id: 'proofs', lbl: '🧠 Preuves & Invariants', color: '#059669' },
      { id: 'sql', lbl: '🗄️ Mémo SQL', color: '#0891B2' },
      { id: 'traps', lbl: '🚨 Top 15 Pièges', color: '#FF4B4B' }
    ];

    main.innerHTML = `
      <div class="cours-hub">
        <div class="subtab-strip-card">
          <div class="subtab-strip">
            ${subTabs.map(t => `
              <button class="subtab-btn ${state.coursSub === t.id ? 'active' : ''}" data-csub="${t.id}" style="--st-c:${t.color}" type="button">${t.lbl}</button>
            `).join('')}
          </div>
        </div>
        <div id="cours-sub-body"></div>
      </div>
    `;

    main.querySelectorAll('[data-csub]').forEach(btn => {
      btn.onclick = () => { state.coursSub = btn.dataset.csub; renderCoursTab(main); };
    });

    const body = main.querySelector('#cours-sub-body');
    if (state.coursSub === 'chapters') renderChaptersView(body);
    else if (state.coursSub === 'complexities') renderComplexitiesFiche(body);
    else if (state.coursSub === 'proofs') renderProofsFiche(body);
    else if (state.coursSub === 'sql') renderSqlFiche(body);
    else renderTrapsFiche(body);
  }

  function renderChaptersView(container) {
    const ch = COURSE.find(c => c.id === state.chapterId) || COURSE[0];
    const chIdx = COURSE.indexOf(ch);
    const activeEx = ch.exercises[state.courseExIdx] || ch.exercises[0];

    const tiers = [
      { label: 'Niveau 0 · Débutant', match: c => c.levelNum === 0, color: '#1CB0F6' },
      { label: 'Niveau 1 · Fondamentaux', match: c => c.levelNum === 1, color: '#0d9488' },
      { label: 'Niveau 2 · Intermédiaire', match: c => c.levelNum === 2, color: '#FF9600' },
      { label: 'Niveau 3 · Avancé', match: c => c.levelNum === 3, color: '#0891b2' },
      { label: 'Niveau 4 · Expert Concours', match: c => c.levelNum === 4, color: '#FF4B4B' }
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

    container.innerHTML = `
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
              <button class="btn-mini" id="ch-go-parcours" type="button">🗺️ Faire l'Unité ${ch.num} du Parcours</button>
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
            ${chIdx > 0 ? `<button class="duo-btn duo-btn-ghost" id="prev-ch" type="button">← Ch.${COURSE[chIdx - 1].num} : ${escapeHtml(COURSE[chIdx - 1].title)}</button>` : '<span></span>'}
            ${chIdx < COURSE.length - 1 ? `<button class="duo-btn duo-btn-blue" id="next-ch" type="button">Ch.${COURSE[chIdx + 1].num} : ${escapeHtml(COURSE[chIdx + 1].title)} →</button>` : `<button class="duo-btn duo-btn-blue" id="go-concours" type="button">Banque Concours (${CONCOURS.length} exos) →</button>`}
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-ch]').forEach(btn => {
      btn.onclick = () => { state.chapterId = btn.dataset.ch; state.courseExIdx = 0; renderChaptersView(container); window.scrollTo(0, 0); };
    });
    const mobSel = container.querySelector('#mob-ch');
    if (mobSel) mobSel.onchange = () => { state.chapterId = mobSel.value; state.courseExIdx = 0; renderChaptersView(container); window.scrollTo(0, 0); };
    const mobPrev = container.querySelector('#mob-ch-prev');
    if (mobPrev && chIdx > 0) mobPrev.onclick = () => { state.chapterId = COURSE[chIdx - 1].id; state.courseExIdx = 0; renderChaptersView(container); window.scrollTo(0, 0); };
    const mobNext = container.querySelector('#mob-ch-next');
    if (mobNext && chIdx < COURSE.length - 1) mobNext.onclick = () => { state.chapterId = COURSE[chIdx + 1].id; state.courseExIdx = 0; renderChaptersView(container); window.scrollTo(0, 0); };
    const goP = container.querySelector('#ch-go-parcours');
    if (goP) goP.onclick = () => { state.parcoursSection = 0; switchTab('parcours'); };

    container.querySelectorAll('[data-run-sec]').forEach(btn => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.runSec);
        const outEl = container.querySelector(`#snip-out-${idx}`);
        const res = Py.runFreeCode(ch.sections[idx].code);
        outEl.classList.remove('hidden');
        if (res.ok) {
          outEl.innerHTML = `<div class="snip-ok"><span class="snip-lbl">Sortie Python (${res.steps} ops) :</span><pre>${escapeHtml(res.stdout || '(aucune sortie)')}</pre></div>`;
        } else {
          outEl.innerHTML = `<div class="snip-err">${escapeHtml(res.error.type)}: ${escapeHtml(res.error.message)}</div>`;
        }
      };
    });

    container.querySelectorAll('[data-exi]').forEach(btn => {
      btn.onclick = () => { state.courseExIdx = Number(btn.dataset.exi); renderChaptersView(container); };
    });

    mountExerciseStudio(container.querySelector('#course-ex-studio'), activeEx, {
      accent: ch.color,
      editorHeight: '210px',
      onSolved: () => {
        const tabBtn = container.querySelector(`[data-exi="${state.courseExIdx}"]`);
        if (tabBtn && !tabBtn.classList.contains('done')) {
          tabBtn.classList.add('done');
          tabBtn.textContent = '✓ Exo ' + (state.courseExIdx + 1);
        }
        const chBtn = container.querySelector(`[data-ch="${ch.id}"] .ch-nav-sub`);
        if (chBtn) {
          const done = ch.exercises.filter(e => progress.solved[e.id]).length;
          chBtn.textContent = `${done}/${ch.exercises.length} exos ${done === ch.exercises.length ? '✓' : ''}`;
        }
      },
      onNext: state.courseExIdx < ch.exercises.length - 1
        ? () => { state.courseExIdx++; renderChaptersView(container); }
        : chIdx < COURSE.length - 1
          ? () => { state.chapterId = COURSE[chIdx + 1].id; state.courseExIdx = 0; renderChaptersView(container); window.scrollTo(0, 0); }
          : null,
      nextLabel: state.courseExIdx < ch.exercises.length - 1 ? `EXERCICE ${state.courseExIdx + 2} →` : 'CHAPITRE SUIVANT →'
    });

    const prevBtn = container.querySelector('#prev-ch');
    if (prevBtn) prevBtn.onclick = () => { state.chapterId = COURSE[chIdx - 1].id; state.courseExIdx = 0; renderChaptersView(container); window.scrollTo(0, 0); };
    const nextBtn = container.querySelector('#next-ch');
    if (nextBtn) nextBtn.onclick = () => { state.chapterId = COURSE[chIdx + 1].id; state.courseExIdx = 0; renderChaptersView(container); window.scrollTo(0, 0); };
    const goConc = container.querySelector('#go-concours');
    if (goConc) goConc.onclick = () => switchTab('concours');
  }

  function renderComplexitiesFiche(container) {
    container.innerHTML = `
      <div class="fiche-wrap">
        <div class="fiche-banner" style="--fc:#2563EB">
          <h1 class="page-h1">⚡ Fiche Mémo Complexités &amp; Structures CPGE</h1>
          <p class="page-sub">À connaître sur le bout des doigts pour justifier la complexité en temps et en espace aux écrits et aux oraux (X-ENS, Mines, Centrale, CCINP).</p>
        </div>
        ${FICHES.complexities.map(cat => `
          <section class="lesson-sec fiche-sec">
            <h2 class="lesson-sec-title" style="color:${cat.color}">${formatProse(cat.category)}</h2>
            <div class="table-scroll">
              <table class="lesson-table">
                <thead><tr><th>Opération / Algorithme</th><th>Moyen</th><th>Pire cas</th><th>Remarque Major</th></tr></thead>
                <tbody>
                  ${cat.rows.map(r => `
                    <tr>
                      <td><strong>${formatProse(r.op)}</strong></td>
                      <td>${formatProse(r.avg)}</td>
                      <td>${formatProse(r.worst)}</td>
                      <td>${formatProse(r.note)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </section>
        `).join('')}
      </div>
    `;
  }

  function renderProofsFiche(container) {
    container.innerHTML = `
      <div class="fiche-wrap">
        <div class="fiche-banner" style="--fc:#059669">
          <h1 class="page-h1">🧠 Preuves d'Algorithmes : Terminaison, Invariants &amp; Complexité</h1>
          <p class="page-sub">Ce qui fait passer une copie de 12/20 à 19/20 aux concours : la rédaction mathématique rigoureuse de chaque preuve.</p>
        </div>
        <div class="proofs-grid">
          ${FICHES.proofs.map(p => `
            <article class="lesson-sec proof-card" style="border-top:4px solid ${p.color}">
              <div class="ch-banner-top"><span class="tag-pill" style="--tag-c:${p.color}">${escapeHtml(p.badge)}</span></div>
              <h2 class="lesson-sec-title">${escapeHtml(p.title)}</h2>
              <ol class="proof-steps">${p.steps.map(st => `<li>${formatProse(st)}</li>`).join('')}</ol>
              <pre class="code-static">${highlightPython(p.example)}</pre>
            </article>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderSqlFiche(container) {
    container.innerHTML = `
      <div class="fiche-wrap">
        <div class="fiche-banner" style="--fc:#0891B2">
          <h1 class="page-h1">🗄️ Mémo SQL &amp; Bases de Données Relationnelles CPGE</h1>
          <p class="page-sub">Les bases de données représentent 20% à 25% des épreuves ITC : maîtrise les jointures, agrégats, HAVING et les pièges de NULL.</p>
        </div>
        ${FICHES.sqlGuide.map(sec => `
          <section class="lesson-sec" style="border-left:5px solid ${sec.color}">
            <h2 class="lesson-sec-title">${escapeHtml(sec.title)}</h2>
            <div class="lesson-prose">${formatProse(sec.content)}</div>
            <pre class="code-static" style="margin-top:10px">${highlightPython(sec.code)}</pre>
          </section>
        `).join('')}
      </div>
    `;
  }

  function renderTrapsFiche(container) {
    container.innerHTML = `
      <div class="fiche-wrap">
        <div class="fiche-banner" style="--fc:#FF4B4B">
          <h1 class="page-h1">🚨 Top 15 des Pièges Mortels aux Concours Python</h1>
          <p class="page-sub">Évite les erreurs classiques qui font perdre des points faciles à l'écrit et en TP d'oral.</p>
        </div>
        <div class="traps-grid">
          ${FICHES.traps.map(t => `
            <article class="lesson-sec trap-card">
              <div class="trap-head"><span class="trap-num">#${t.num}</span><h3>${escapeHtml(t.title)}</h3></div>
              <div class="trap-compare">
                <div class="trap-col trap-bad">
                  <div class="tc-lbl">❌ Piège classique</div>
                  <pre class="code-static">${highlightPython(t.bad)}</pre>
                </div>
                <div class="trap-col trap-good">
                  <div class="tc-lbl">✅ Réflexe Major</div>
                  <pre class="code-static">${highlightPython(t.good)}</pre>
                </div>
              </div>
              <div class="trap-why">${formatProse(t.why)}</div>
            </article>
          `).join('')}
        </div>
      </div>
    `;
  }

  // ============================================================
  // 11. ONGLET 3 : BANQUE CONCOURS (206 EXOS) + MODE ÉPREUVE CHRONO
  // ============================================================

  function stopExamTimer() {
    if (state.examTimer) {
      clearInterval(state.examTimer);
      state.examTimer = null;
    }
  }

  function startExamSimulation(targetConcours = 'Mix Prépa') {
    stopExamTimer();
    const pool = targetConcours === 'Mix Prépa'
      ? CONCOURS.slice()
      : CONCOURS.filter(e => e.concours === targetConcours);
    // Choisir 3 exercices progressifs (diff 1-2, 2-3, 3-4)
    const shuffled = pool.slice().sort(() => Math.random() - 0.5);
    const chosen = shuffled.slice(0, Math.min(3, shuffled.length));
    state.examSession = {
      concours: targetConcours,
      exercises: chosen,
      idx: 0,
      solvedIds: new Set(),
      endTs: Date.now() + 30 * 60 * 1000,
      finished: false
    };
    renderActiveTab();
  }

  function renderExamSimulation(main) {
    const sess = state.examSession;
    const ex = sess.exercises[sess.idx];
    const score20 = Math.round((sess.solvedIds.size / sess.exercises.length) * 20);

    if (sess.finished) {
      stopExamTimer();
      main.innerHTML = `
        <div class="exam-finish-card">
          ${LP.mascotSvg(score20 >= 14 ? 'celebrate' : 'happy', 92)}
          <h1>Épreuve ${escapeHtml(sess.concours)} terminée !</h1>
          <div class="exam-grade">${score20}<span>/20</span></div>
          <p class="page-sub">${sess.solvedIds.size} exercice${sess.solvedIds.size > 1 ? 's' : ''} entièrement validé${sess.solvedIds.size > 1 ? 's' : ''} sur ${sess.exercises.length}.</p>
          <div class="exam-fin-list">
            ${sess.exercises.map((e, i) => `
              <div class="ef-row ${sess.solvedIds.has(e.id) ? 'ok' : 'ko'}">
                <span>${sess.solvedIds.has(e.id) ? '✓' : '✗'} Exercice ${i + 1} — ${escapeHtml(e.title)}</span>
                <span class="tag-subtle">${escapeHtml(e.concours)}</span>
              </div>
            `).join('')}
          </div>
          <div class="exam-fin-actions">
            <button class="duo-btn duo-btn-blue" id="exam-new" type="button">🔄 Nouvelle Épreuve</button>
            <button class="duo-btn duo-btn-ghost" id="exam-exit" type="button">Retour à la Banque (206 exos)</button>
          </div>
        </div>
      `;
      main.querySelector('#exam-new').onclick = () => startExamSimulation(sess.concours);
      main.querySelector('#exam-exit').onclick = () => { state.examSession = null; renderActiveTab(); };
      return;
    }

    main.innerHTML = `
      <div class="exam-wrap">
        <div class="exam-top-bar">
          <div>
            <span class="tag-pill" style="--tag-c:#FF4B4B">⏱️ MODE ÉPREUVE · ${escapeHtml(sess.concours)}</span>
            <strong class="exam-clock" id="exam-clock">--:--</strong>
          </div>
          <div class="exam-tabs">
            ${sess.exercises.map((e, i) => `
              <button class="ex-tab-btn ${i === sess.idx ? 'active' : ''} ${sess.solvedIds.has(e.id) ? 'done' : ''}" data-eidx="${i}" style="--ch-c:#1CB0F6" type="button">
                ${sess.solvedIds.has(e.id) ? '✓ ' : ''}Sujet ${i + 1}
              </button>
            `).join('')}
          </div>
          <button class="duo-btn duo-btn-red btn-sm-duo" id="exam-submit" type="button">RENDRE MA COPIE</button>
        </div>
        <div id="exam-studio-mount"></div>
      </div>
    `;

    function updateClock() {
      const el = document.getElementById('exam-clock');
      if (!el || !state.examSession) { stopExamTimer(); return; }
      const rem = Math.max(0, state.examSession.endTs - Date.now());
      const m = Math.floor(rem / 60000);
      const s = Math.floor((rem % 60000) / 1000);
      el.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
      if (rem <= 0) {
        state.examSession.finished = true;
        renderExamSimulation(main);
      }
    }
    updateClock();
    stopExamTimer();
    state.examTimer = setInterval(updateClock, 1000);

    main.querySelectorAll('[data-eidx]').forEach(btn => {
      btn.onclick = () => { sess.idx = Number(btn.dataset.eidx); renderExamSimulation(main); };
    });
    main.querySelector('#exam-submit').onclick = () => {
      sess.finished = true;
      if (sess.solvedIds.size > 0) {
        awardXp(sess.solvedIds.size * 35, sess.solvedIds.size * 15, { countExtra: true });
      }
      renderExamSimulation(main);
    };

    mountExerciseStudio(main.querySelector('#exam-studio-mount'), ex, {
      editorHeight: '260px',
      hideHelpers: true,
      onSolved: (id) => {
        sess.solvedIds.add(id);
        const btn = main.querySelector(`[data-eidx="${sess.idx}"]`);
        if (btn) { btn.classList.add('done'); btn.textContent = `✓ Sujet ${sess.idx + 1}`; }
      },
      onNext: sess.idx < sess.exercises.length - 1 ? () => { sess.idx++; renderExamSimulation(main); } : null,
      nextLabel: `SUJET ${sess.idx + 2} →`
    });
  }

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
    if (state.examSession) {
      renderExamSimulation(main);
      return;
    }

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
            <div class="cc-hero-actions">
              <button class="duo-btn duo-btn-blue btn-sm-duo" id="btn-start-exam" type="button">⏱️ Épreuve 30 min</button>
              <button class="duo-btn duo-btn-amber btn-sm-duo" id="btn-rand-concours" type="button">🎲 Aléatoire</button>
            </div>
          </div>

          <div class="concours-chips">
            ${concoursList.map(c => {
              const cnt = c === 'Tous' ? CONCOURS.length : CONCOURS.filter(e => e.concours === c).length;
              const col = CONCOURS_COLORS[c] || '#1CB0F6';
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
              ${filtered.length ? filtered.map(ex => {
                const col = CONCOURS_COLORS[ex.concours] || '#1CB0F6';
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
              }).join('') : '<div class="empty-state">Aucun exercice ne correspond à ces filtres.</div>'}
            </div>
          </div>

          <div class="cc-studio-pane">
            <button class="btn-back-mobile" id="cc-mob-back" type="button">← Retour à la liste (${filtered.length} exos)</button>
            <div id="cc-studio-mount"></div>
          </div>
        </div>
      </div>
    `;

    main.querySelectorAll('[data-cf]').forEach(b => {
      b.onclick = () => { state.concoursFilter.concours = b.dataset.cf; state.concoursMobileView = 'list'; renderConcoursTab(main); };
    });
    const toggleBtn = main.querySelector('#cc-toggle-filters');
    if (toggleBtn) toggleBtn.onclick = () => {
      state.concoursFiltersOpen = !state.concoursFiltersOpen;
      main.querySelector('.concours-controls').classList.toggle('filters-open', state.concoursFiltersOpen);
    };
    const searchEl = main.querySelector('#cc-search');
    searchEl.oninput = () => { state.concoursFilter.search = searchEl.value; renderConcoursListOnly(main); };
    main.querySelector('#cc-theme').onchange = (e) => { state.concoursFilter.theme = e.target.value; state.concoursMobileView = 'list'; renderConcoursTab(main); };
    main.querySelector('#cc-diff').onchange = (e) => { state.concoursFilter.diff = e.target.value; state.concoursMobileView = 'list'; renderConcoursTab(main); };
    main.querySelector('#cc-status').onchange = (e) => { state.concoursFilter.status = e.target.value; state.concoursMobileView = 'list'; renderConcoursTab(main); };
    main.querySelector('#btn-start-exam').onclick = () => {
      const target = state.concoursFilter.concours === 'Tous' ? 'Mix Prépa' : state.concoursFilter.concours;
      startExamSimulation(target);
    };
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
          state.selectedConcoursId = filtered[(curIdx + 1) % filtered.length].id;
          renderConcoursTab(main);
        } : null,
        nextLabel: 'EXERCICE CONCOURS SUIVANT →'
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
      const col = CONCOURS_COLORS[ex.concours] || '#1CB0F6';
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
  // 12. ONGLET 4 : LABO & JEUX (12 MINI-JEUX, 30 BUGS, 24 QUIZ)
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
            <p class="page-sub">Code de vrais jeux interactifs en Python, traque les pièges classiques CPGE et affûte tes réflexes.</p>
          </div>
          <div class="labo-subtabs">
            <button class="subtab-btn ${state.laboSub === 'games' ? 'active' : ''}" data-sub="games" style="--st-c:#1CB0F6" type="button">🎮 Mini-Jeux <span>${gamesSolved}/${ACTIVITIES.games.length}</span></button>
            <button class="subtab-btn ${state.laboSub === 'bugs' ? 'active' : ''}" data-sub="bugs" style="--st-c:#FF4B4B" type="button">🐛 Bugs <span>${bugsSolved}/${ACTIVITIES.debugs.length}</span></button>
            <button class="subtab-btn ${state.laboSub === 'quiz' ? 'active' : ''}" data-sub="quiz" style="--st-c:#FF9600" type="button">⚡ Quiz Flash <span>${quizSolved}/${ACTIVITIES.quizzes.length}</span></button>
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
      nextLabel: 'MINI-JEU SUIVANT →'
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
        ${cats.map(c => `<button class="c-chip ${state.bugCategory === c ? 'active' : ''}" data-bcat="${escapeHtml(c)}" style="--cc:#FF4B4B" type="button">${escapeHtml(c)}</button>`).join('')}
      </div>
      <div class="bugs-split view-${state.bugMobileView}">
        <div class="bugs-list">
          ${filtered.map(d => `
            <button class="cc-item ${d.id === bug.id ? 'active' : ''} ${progress.solved[d.id] ? 'is-done' : ''}" data-bid="${d.id}" style="--cc:#FF4B4B" type="button">
              <div class="cc-item-top">
                <span class="cc-badge" style="color:#FF4B4B;background:color-mix(in srgb, #FF4B4B 12%, transparent)">${escapeHtml(d.category)}</span>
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
      accent: '#FF4B4B',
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
      nextLabel: 'BUG SUIVANT →'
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
            <button class="c-chip ${state.quizFilter === k ? 'active' : ''}" data-qk="${k}" style="--cc:#FF9600" type="button">${k}</button>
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
          <button class="duo-btn duo-btn-ghost btn-sm-duo" id="q-prev" type="button">← Précédent</button>
          <div class="quiz-dots">
            ${pool.map((item, idx) => `
              <button class="q-dot ${idx === state.quizIdx ? 'cur' : ''} ${progress.solved[item.id] ? 'ok' : ''}" data-qi="${idx}" title="Question ${idx + 1}"></button>
            `).join('')}
          </div>
          <button class="duo-btn duo-btn-blue btn-sm-duo" id="q-next" type="button">Suivante →</button>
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
  // 13. ONGLET 5 : BAC À SABLE PYTHON LIBRE
  // ============================================================

  function renderSandboxTab(main) {
    window.GamesUI && window.GamesUI.stopActiveTimer();
    main.innerHTML = `
      <div class="sandbox-wrap">
        <div class="sandbox-head">
          <div>
            <h1 class="page-h1">Bac à sable Python CPGE</h1>
            <p class="page-sub">Expérimente librement, chronomètre le nombre d'opérations de tes algorithmes et teste les classiques prépa.</p>
          </div>
          <div class="sandbox-templates">
            <span class="tpl-lbl">Modèles :</span>
            ${SANDBOX_TEMPLATES.map((t, i) => `<button class="c-chip" data-tpl="${i}" style="--cc:#1CB0F6" type="button">${escapeHtml(t.name)}</button>`).join('')}
          </div>
        </div>

        <div class="sandbox-grid">
          <div class="studio-card" style="--accent:#1CB0F6">
            <div class="studio-toolbar">
              <div class="toolbar-left">
                <span class="file-tab"><span class="dot-py"></span>bac_a_sable.py</span>
                <span class="shortcut-hint">Ctrl+Entrée pour exécuter</span>
              </div>
              <div class="toolbar-actions">
                <button class="btn-ghost" id="sb-clear" type="button">Effacer</button>
                <button class="btn-run duo-btn duo-btn-blue" id="sb-run" type="button">▶ EXÉCUTER</button>
              </div>
            </div>
            <div id="sb-editor"></div>
          </div>

          <div class="sandbox-console">
            <div class="console-head">
              <strong>Console de sortie</strong>
              <span id="sb-stats" class="console-stats">Prêt</span>
            </div>
            <div id="sb-output" class="console-body">Clique sur <strong>EXÉCUTER</strong> (ou <code>Ctrl+Entrée</code>) pour lancer ton code Python !</div>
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
  // 14. ONGLET 6 : LIGUES, PROFIL, QUÊTES & MAÎTRISE CONCOURS
  // ============================================================

  function renderLiguesTab(main) {
    window.GamesUI && window.GamesUI.stopActiveTimer();
    const lg = getCurrentLeague(progress.xp);
    const totalLessons = PARCOURS.reduce((a, u) => a + u.nodes.filter(n => n.type !== 'chest').length, 0);
    const doneLessons = PARCOURS.reduce((a, u) => a + u.nodes.filter(n => n.type !== 'chest' && progress.pathDone[n.id]).length, 0);
    const courseTotal = COURSE.reduce((a, c) => a + c.exercises.length, 0);
    const courseDone = COURSE.reduce((a, c) => a + c.exercises.filter(e => progress.solved[e.id]).length, 0);
    const concoursDone = CONCOURS.filter(e => progress.solved[e.id]).length;
    const gamesDone = ACTIVITIES.games.filter(g => progress.solved[g.id]).length;
    const bugsDone = ACTIVITIES.debugs.filter(d => progress.solved[d.id]).length;
    const quizDone = ACTIVITIES.quizzes.filter(q => progress.solved[q.id]).length;
    const quests = getDailyQuests();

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

    main.innerHTML = `
      <div class="ligues-wrap">
        <div class="profile-hero-card">
          <div class="phc-left">
            ${LP.mascotSvg('celebrate', 82)}
            <div>
              <div class="tag-pill" style="--tag-c:${lg.color}">${lg.icon} ${escapeHtml(lg.name)}</div>
              <h1 class="phc-title">Tableau de Bord Major CPGE</h1>
              <p class="page-sub">${getSolvedCount()}/${getTotalActivities()} activités accomplies · Record de flamme : ${progress.bestStreak} jour${progress.bestStreak > 1 ? 's' : ''}</p>
            </div>
          </div>
          <div class="phc-actions">
            <button class="duo-btn duo-btn-blue btn-sm-duo" id="lg-open-shop" type="button">🛍️ Boutique &amp; Vies</button>
            <button class="duo-btn duo-btn-amber btn-sm-duo" id="lg-open-flame" type="button">🔥 Flamme (${progress.streakDays}j)</button>
          </div>
        </div>

        <div class="modal-kpis ligue-kpis">
          <div class="kpi-box"><div class="kpi-val" style="color:#1CB0F6">${doneLessons}/${totalLessons}</div><div class="kpi-lbl">Leçons Parcours</div></div>
          <div class="kpi-box"><div class="kpi-val" style="color:#2563EB">${courseDone}/${courseTotal}</div><div class="kpi-lbl">Exos de Cours</div></div>
          <div class="kpi-box"><div class="kpi-val" style="color:#059669">${concoursDone}/${CONCOURS.length}</div><div class="kpi-lbl">Concours</div></div>
          <div class="kpi-box"><div class="kpi-val" style="color:#0d9488">${gamesDone}/${ACTIVITIES.games.length}</div><div class="kpi-lbl">Mini-Jeux</div></div>
          <div class="kpi-box"><div class="kpi-val" style="color:#FF4B4B">${bugsDone}/${ACTIVITIES.debugs.length}</div><div class="kpi-lbl">Bugs Corrigés</div></div>
          <div class="kpi-box"><div class="kpi-val" style="color:#FF9600">${quizDone}/${ACTIVITIES.quizzes.length}</div><div class="kpi-lbl">Défis Flash</div></div>
        </div>

        <section class="lesson-sec">
          <h2 class="lesson-sec-title">🎯 Quêtes du Jour</h2>
          <div class="dw-quests-list">
            ${quests.map(q => {
              const pct = Math.min(100, Math.round((q.cur / q.target) * 100));
              const done = q.cur >= q.target;
              return `
                <div class="dw-quest-item">
                  <div class="dw-q-top">
                    <span>${q.icon} ${escapeHtml(q.title)}</span>
                    ${done && !q.claimed
                      ? `<button class="dw-claim-btn" data-claim-lg="${q.id}" type="button">Réclamer +${q.reward} 💎</button>`
                      : `<span class="dw-q-cnt">${q.claimed ? '✓ Réclamée' : `${q.cur}/${q.target}`}</span>`}
                  </div>
                  <div class="dw-bar"><div class="dw-bar-fill" style="width:${pct}%;background:${done ? '#58CC02' : '#1CB0F6'}"></div></div>
                </div>
              `;
            }).join('')}
          </div>
        </section>

        <section class="lesson-sec">
          <h2 class="lesson-sec-title">🛡️ Échelle des Ligues Prépa</h2>
          <div class="leagues-ladder">
            ${FICHES.leagues.map(item => {
              const unlocked = progress.xp >= item.minXp;
              const isCur = item.id === lg.id;
              return `
                <div class="league-row ${isCur ? 'is-current' : ''} ${unlocked ? '' : 'is-locked'}">
                  <span class="lr-ico">${item.icon}</span>
                  <div class="lr-meta">
                    <strong>${escapeHtml(item.name)} ${isCur ? '<span class="tag-pill" style="--tag-c:#1CB0F6">Actuelle</span>' : ''}</strong>
                    <span class="muted-mini">${escapeHtml(item.desc)}</span>
                  </div>
                  <span class="lr-xp">${item.minXp} XP</span>
                </div>
              `;
            }).join('')}
          </div>
        </section>

        <section class="lesson-sec">
          <h2 class="lesson-sec-title">🏆 Maîtrise par Concours</h2>
          <div class="pbar-grid">${concoursBars}</div>
          <div class="modal-foot">
            <button class="btn-ghost" id="reset-all-progress" type="button">↺ Réinitialiser toute la progression</button>
          </div>
        </section>
      </div>
    `;

    main.querySelector('#lg-open-shop').onclick = () => openHeartsShopModal('shop');
    main.querySelector('#lg-open-flame').onclick = openFlameModal;
    main.querySelectorAll('[data-claim-lg]').forEach(btn => {
      btn.onclick = () => { if (claimDailyQuest(btn.dataset.claimLg)) renderLiguesTab(main); };
    });
    main.querySelector('#reset-all-progress').onclick = () => {
      if (confirm('Effacer toute ta progression, ta flamme et tes brouillons enregistrés ?')) {
        localStorage.removeItem(STORAGE_KEY);
        location.reload();
      }
    };
  }

  // ============================================================
  // 15. SHELL DUOLINGO 3 COLONNES & MONTAGE INITIAL
  // ============================================================

  function switchTab(tabName) {
    if (tabName !== 'concours') stopExamTimer();
    state.tab = tabName;
    state.activePopoverNodeId = null;
    document.querySelectorAll('.duo-nav-item, .mob-nav-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    renderActiveTab();
    window.scrollTo(0, 0);
  }

  function renderActiveTab() {
    const main = document.getElementById('app-main');
    const rightRail = document.getElementById('duo-right-rail');
    const shell = document.getElementById('duo-shell');
    if (!main) return;

    // Afficher le rail droit gamifié Duolingo sur Parcours et Ligues ; donner toute la largeur aux éditeurs sur Cours/Concours/Labo/Console
    const showRightRail = state.tab === 'parcours' || state.tab === 'ligues';
    if (rightRail && shell) {
      rightRail.classList.toggle('hidden', !showRightRail);
      shell.classList.toggle('wide-center', !showRightRail);
      if (showRightRail) renderRightRail(rightRail);
    }

    if (state.tab === 'parcours') renderParcoursTab(main);
    else if (state.tab === 'cours') renderCoursTab(main);
    else if (state.tab === 'concours') renderConcoursTab(main);
    else if (state.tab === 'labo') renderLaboTab(main);
    else if (state.tab === 'sandbox') renderSandboxTab(main);
    else renderLiguesTab(main);

    updateStatusDisplays();
  }

  function init() {
    const root = document.getElementById('app');
    const navItems = [
      { id: 'parcours', ico: '🗺️', label: 'PARCOURS', mob: 'Parcours' },
      { id: 'cours', ico: '📖', label: 'COURS & FICHES', mob: 'Cours' },
      { id: 'concours', ico: '🏆', label: 'CONCOURS', mob: 'Concours' },
      { id: 'labo', ico: '🎮', label: 'LABO & JEUX', mob: 'Labo' },
      { id: 'sandbox', ico: '⚡', label: 'BAC À SABLE', mob: 'Console' },
      { id: 'ligues', ico: '🛡️', label: 'LIGUES & STATS', mob: 'Profil' }
    ];

    root.innerHTML = `
      <div class="duo-shell" id="duo-shell">
        <aside class="duo-left-sidebar" aria-label="Navigation principale">
          <button class="duo-brand" id="brand-home" type="button">
            ${LP.mascotSvg('happy', 38)}
            <span class="duo-brand-wordmark">PyPrépa</span>
          </button>

          <nav class="duo-left-nav">
            ${navItems.map(n => `
              <button class="duo-nav-item ${n.id === state.tab ? 'active' : ''}" data-tab="${n.id}" type="button">
                <span class="dni-ico">${n.ico}</span>
                <span class="dni-lbl">${n.label}</span>
              </button>
            `).join('')}
          </nav>

          <div class="duo-sidebar-foot">
            <div class="dsf-badge">CPGE · Niv. 0 → Major X-ENS</div>
            <div class="dsf-cnt">${getTotalActivities()} activités vérifiées</div>
          </div>
        </aside>

        <div class="duo-center-col">
          <header class="duo-mobile-topbar">
            <button class="duo-mob-brand" id="mob-brand-home" type="button">
              ${LP.mascotSvg('happy', 30)}
              <span>PyPrépa</span>
            </button>
            <div class="duo-stats-slot"></div>
          </header>

          <div class="duo-desktop-topstrip">
            <div class="duo-stats-slot"></div>
          </div>

          <main id="app-main" class="app-main"></main>
        </div>

        <aside class="duo-right-rail" id="duo-right-rail" aria-label="Progression et quêtes"></aside>
      </div>

      <nav class="mobile-bottom-nav" aria-label="Navigation mobile">
        ${navItems.slice(0, 5).map(n => `
          <button class="mob-nav-btn ${n.id === state.tab ? 'active' : ''}" data-tab="${n.id}" type="button">
            <span class="mnb-ico">${n.ico}</span>
            <span class="mnb-lbl">${n.mob}</span>
          </button>
        `).join('')}
      </nav>
    `;

    document.querySelectorAll('.duo-nav-item, .mob-nav-btn').forEach(btn => {
      btn.onclick = () => switchTab(btn.dataset.tab);
    });
    document.getElementById('brand-home').onclick = () => switchTab('parcours');
    document.getElementById('mob-brand-home').onclick = () => switchTab('parcours');

    // Fermer un popover de nœud si on clique en dehors
    document.addEventListener('click', (e) => {
      if (state.activePopoverNodeId && !e.target.closest('.path-node-anchor')) {
        state.activePopoverNodeId = null;
        if (state.tab === 'parcours') renderParcoursTab(document.getElementById('app-main'));
      }
    });

    // Mise à jour périodique de la régénération des vies
    setInterval(() => {
      const before = progress.hearts;
      syncHeartsRegen();
      if (progress.hearts !== before) updateStatusDisplays();
    }, 30000);

    renderActiveTab();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

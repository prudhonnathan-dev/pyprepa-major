// PyPrépa Major — Interpréteur Python 3 embarqué + Correcteur Pédagogique Intelligent
// Zéro dépendance externe. Supporte l'intégralité du programme CPGE (IPT, MP2I/MPI, BCPST, ECG).

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.PyEngine = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  // ============================================================
  // 1. ERREURS PYTHON & DIAGNOSTICS PÉDAGOGIQUES EN FRANÇAIS
  // ============================================================

  class PyError extends Error {
    constructor(pyType, message, line = null, col = null, explanation = null) {
      super(message);
      this.name = 'PyError';
      this.pyType = pyType;
      this.line = line;
      this.col = col;
      this.explanation = explanation;
    }
  }

  class ReturnSignal {
    constructor(value) { this.value = value; }
  }
  class BreakSignal {}
  class ContinueSignal {}

  function levenshtein(a, b) {
    const m = a.length, n = b.length;
    if (m === 0) return n;
    if (n === 0) return m;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }
    return dp[m][n];
  }

  function findClosestName(target, candidates) {
    let best = null;
    let bestDist = Infinity;
    for (const c of candidates) {
      if (c.startsWith('__')) continue;
      const d = levenshtein(target.toLowerCase(), c.toLowerCase());
      if (d < bestDist && d <= Math.max(2, Math.floor(target.length / 2))) {
        bestDist = d;
        best = c;
      }
    }
    return best;
  }

  // ============================================================
  // 2. TYPES DE DONNÉES PYTHON & OPÉRATIONS STRUCTURELLES
  // ============================================================

  function makeTuple(items) {
    return { __pyType: 'tuple', items: Array.from(items) };
  }
  function isTuple(v) { return v !== null && typeof v === 'object' && v.__pyType === 'tuple'; }
  function isDict(v) { return v !== null && typeof v === 'object' && v.__pyType === 'dict'; }
  function isSet(v) { return v !== null && typeof v === 'object' && v.__pyType === 'set'; }
  function isRange(v) { return v !== null && typeof v === 'object' && v.__pyType === 'range'; }
  function isFunc(v) { return v !== null && typeof v === 'object' && v.__pyType === 'function'; }
  function isClass(v) { return v !== null && typeof v === 'object' && v.__pyType === 'class'; }
  function isInstance(v) { return v !== null && typeof v === 'object' && v.__pyType === 'instance'; }
  function isModule(v) { return v !== null && typeof v === 'object' && v.__pyType === 'module'; }
  function isSlice(v) { return v !== null && typeof v === 'object' && v.__pyType === 'slice'; }
  function isDeque(v) { return v !== null && typeof v === 'object' && v.__pyType === 'deque'; }

  function pyTypeName(v) {
    if (v === null || v === undefined) return 'NoneType';
    if (typeof v === 'boolean') return 'bool';
    if (typeof v === 'number') return Number.isInteger(v) ? 'int' : 'float';
    if (typeof v === 'string') return 'str';
    if (Array.isArray(v)) return 'list';
    if (isTuple(v)) return 'tuple';
    if (isDict(v)) return 'dict';
    if (isSet(v)) return 'set';
    if (isRange(v)) return 'range';
    if (isDeque(v)) return 'deque';
    if (isFunc(v)) return 'function';
    if (isClass(v)) return 'type';
    if (isInstance(v)) return v.cls.name;
    if (isModule(v)) return 'module';
    return typeof v;
  }

  function pyHashKey(v, line = null) {
    if (v === null) return 'N:';
    if (typeof v === 'boolean') return 'I:' + (v ? '1' : '0');
    if (typeof v === 'number') {
      if (Object.is(v, -0)) return 'I:0';
      if (Number.isInteger(v)) return 'I:' + String(v);
      return 'F:' + String(v);
    }
    if (typeof v === 'string') return 'S:' + JSON.stringify(v);
    if (isTuple(v)) {
      return 'T:[' + v.items.map(x => pyHashKey(x, line)).join(',') + ']';
    }
    if (isInstance(v) || isFunc(v) || isClass(v)) {
      if (!v.__oid) v.__oid = Math.random().toString(36).slice(2);
      return 'O:' + v.__oid;
    }
    throw new PyError(
      'TypeError',
      `unhashable type: '${pyTypeName(v)}'`,
      line,
      null,
      `Un objet de type \`${pyTypeName(v)}\` est mutable et ne peut pas servir de clé de dictionnaire ni d'élément d'un ensemble (\`set\`). Utilisez un \`tuple\` à la place d'une \`list\`, par exemple \`(i, j)\` au lieu de \`[i, j]\`.`
    );
  }

  function makeDict(entries = [], defaultFactory = null) {
    const d = { __pyType: 'dict', map: new Map(), defaultFactory };
    for (const [k, v] of entries) {
      d.map.set(pyHashKey(k), { key: k, value: v });
    }
    return d;
  }

  function makeSet(items = []) {
    const s = { __pyType: 'set', map: new Map() };
    for (const item of items) {
      const hk = pyHashKey(item);
      if (!s.map.has(hk)) s.map.set(hk, item);
    }
    return s;
  }

  function makeRange(start, stop, step = 1, line = null) {
    if (step === 0) {
      throw new PyError('ValueError', 'range() arg 3 must not be zero', line, null,
        'Le pas de `range(debut, fin, pas)` ne peut pas être nul (sinon la boucle ne progresserait jamais).');
    }
    return { __pyType: 'range', start: Math.trunc(start), stop: Math.trunc(stop), step: Math.trunc(step) };
  }

  function rangeLength(r) {
    if (r.step > 0) return r.stop > r.start ? Math.ceil((r.stop - r.start) / r.step) : 0;
    return r.stop < r.start ? Math.ceil((r.start - r.stop) / (-r.step)) : 0;
  }

  function makeDeque(items = []) {
    return { __pyType: 'deque', items: Array.from(items) };
  }

  function pyTruthy(v) {
    if (v === null || v === undefined || v === false) return false;
    if (v === true) return true;
    if (typeof v === 'number') return v !== 0 && !Number.isNaN(v);
    if (typeof v === 'string') return v.length > 0;
    if (Array.isArray(v)) return v.length > 0;
    if (isTuple(v) || isDeque(v)) return v.items.length > 0;
    if (isDict(v) || isSet(v)) return v.map.size > 0;
    if (isRange(v)) return rangeLength(v) > 0;
    return true;
  }

  function pyToNum(v, line = null) {
    if (typeof v === 'number') return v;
    if (typeof v === 'boolean') return v ? 1 : 0;
    throw new PyError('TypeError', `unsupported operand type(s) for numeric operation: '${pyTypeName(v)}'`, line, null,
      `Opération mathématique impossible sur une valeur de type \`${pyTypeName(v)}\`. Pensez à convertir avec \`int(...)\` ou \`float(...)\` si c'est une chaîne.`);
  }

  function pyEq(a, b) {
    if (a === b) return true;
    if (a === null || b === null) return false;
    if ((typeof a === 'number' || typeof a === 'boolean') && (typeof b === 'number' || typeof b === 'boolean')) {
      return Number(a) === Number(b);
    }
    if (Array.isArray(a) && Array.isArray(b)) {
      if (a.length !== b.length) return false;
      for (let i = 0; i < a.length; i++) if (!pyEq(a[i], b[i])) return false;
      return true;
    }
    if (isTuple(a) && isTuple(b)) {
      if (a.items.length !== b.items.length) return false;
      for (let i = 0; i < a.items.length; i++) if (!pyEq(a.items[i], b.items[i])) return false;
      return true;
    }
    if (isDict(a) && isDict(b)) {
      if (a.map.size !== b.map.size) return false;
      for (const [hk, entry] of a.map.entries()) {
        if (!b.map.has(hk)) return false;
        if (!pyEq(entry.value, b.map.get(hk).value)) return false;
      }
      return true;
    }
    if (isSet(a) && isSet(b)) {
      if (a.map.size !== b.map.size) return false;
      for (const hk of a.map.keys()) if (!b.map.has(hk)) return false;
      return true;
    }
    if (isInstance(a) && isInstance(b)) {
      if (a.cls === b.cls && a.cls.methods['__eq__']) {
        return false; // handled in evalCompare if needed
      }
      return a === b;
    }
    return false;
  }

  function pyCompare(a, b, line = null) {
    if ((typeof a === 'number' || typeof a === 'boolean') && (typeof b === 'number' || typeof b === 'boolean')) {
      const na = Number(a), nb = Number(b);
      return na < nb ? -1 : na > nb ? 1 : 0;
    }
    if (typeof a === 'string' && typeof b === 'string') {
      return a < b ? -1 : a > b ? 1 : 0;
    }
    if (Array.isArray(a) && Array.isArray(b)) {
      const n = Math.min(a.length, b.length);
      for (let i = 0; i < n; i++) {
        if (!pyEq(a[i], b[i])) return pyCompare(a[i], b[i], line);
      }
      return a.length < b.length ? -1 : a.length > b.length ? 1 : 0;
    }
    if (isTuple(a) && isTuple(b)) {
      const n = Math.min(a.items.length, b.items.length);
      for (let i = 0; i < n; i++) {
        if (!pyEq(a.items[i], b.items[i])) return pyCompare(a.items[i], b.items[i], line);
      }
      return a.items.length < b.items.length ? -1 : a.items.length > b.items.length ? 1 : 0;
    }
    throw new PyError(
      'TypeError',
      `comparison not supported between instances of '${pyTypeName(a)}' and '${pyTypeName(b)}'`,
      line,
      null,
      `Impossible de comparer directement un \`${pyTypeName(a)}\` avec un \`${pyTypeName(b)}\` (par exemple avec \`<\` ou \`>\`).`
    );
  }

  function pyIterable(v, line = null) {
    if (Array.isArray(v)) return v.slice();
    if (typeof v === 'string') return Array.from(v);
    if (isTuple(v) || isDeque(v)) return v.items.slice();
    if (isDict(v)) return Array.from(v.map.values()).map(e => e.key);
    if (isSet(v)) return Array.from(v.map.values());
    if (isRange(v)) {
      const out = [];
      if (rLimitCheck(v) > 200000) {
        throw new PyError('MemoryError', 'range trop grand pour être matérialisé', line, null,
          'Votre `range` contient trop d\'éléments (> 200 000). Vérifiez les bornes de votre boucle.');
      }
      if (v.step > 0) {
        for (let i = v.start; i < v.stop; i += v.step) out.push(i);
      } else {
        for (let i = v.start; i > v.stop; i += v.step) out.push(i);
      }
      return out;
    }
    throw new PyError(
      'TypeError',
      `'${pyTypeName(v)}' object is not iterable`,
      line,
      null,
      `Un objet de type \`${pyTypeName(v)}\` n'est pas itérable (on ne peut pas écrire \`for x in ...\`). Si vous vouliez itérer sur les entiers de 0 à n-1, utilisez \`range(n)\` !`
    );
  }

  function rLimitCheck(r) { return rangeLength(r); }

  function pyRepr(v, depth = 0) {
    if (depth > 8) return '...';
    if (v === null || v === undefined) return 'None';
    if (v === true) return 'True';
    if (v === false) return 'False';
    if (typeof v === 'number') {
      if (v === Infinity) return 'inf';
      if (v === -Infinity) return '-inf';
      if (Number.isNaN(v)) return 'nan';
      return Object.is(v, -0) ? '0' : String(v);
    }
    if (typeof v === 'string') {
      return "'" + v.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n').replace(/\t/g, '\\t') + "'";
    }
    if (Array.isArray(v)) {
      return '[' + v.map(x => pyRepr(x, depth + 1)).join(', ') + ']';
    }
    if (isTuple(v)) {
      if (v.items.length === 1) return '(' + pyRepr(v.items[0], depth + 1) + ',)';
      return '(' + v.items.map(x => pyRepr(x, depth + 1)).join(', ') + ')';
    }
    if (isDict(v)) {
      const parts = [];
      for (const { key, value } of v.map.values()) {
        parts.push(pyRepr(key, depth + 1) + ': ' + pyRepr(value, depth + 1));
      }
      return '{' + parts.join(', ') + '}';
    }
    if (isSet(v)) {
      if (v.map.size === 0) return 'set()';
      return '{' + Array.from(v.map.values()).map(x => pyRepr(x, depth + 1)).join(', ') + '}';
    }
    if (isRange(v)) {
      return v.step === 1 ? `range(${v.start}, ${v.stop})` : `range(${v.start}, ${v.stop}, ${v.step})`;
    }
    if (isDeque(v)) {
      return 'deque([' + v.items.map(x => pyRepr(x, depth + 1)).join(', ') + '])';
    }
    if (isInstance(v)) return `<${v.cls.name} object>`;
    if (isFunc(v)) return `<function ${v.name}>`;
    if (isClass(v)) return `<class '${v.name}'>`;
    return String(v);
  }

  function pyStr(v) {
    if (typeof v === 'string') return v;
    return pyRepr(v);
  }

  function pyDeepCopy(v) {
    if (v === null || typeof v !== 'object') return v;
    if (Array.isArray(v)) return v.map(pyDeepCopy);
    if (isTuple(v)) return makeTuple(v.items.map(pyDeepCopy));
    if (isDict(v)) {
      const entries = [];
      for (const { key, value } of v.map.values()) entries.push([pyDeepCopy(key), pyDeepCopy(value)]);
      return makeDict(entries, v.defaultFactory);
    }
    if (isSet(v)) {
      return makeSet(Array.from(v.map.values()).map(pyDeepCopy));
    }
    if (isDeque(v)) return makeDeque(v.items.map(pyDeepCopy));
    if (isInstance(v)) {
      const attrs = {};
      for (const k of Object.keys(v.attrs)) attrs[k] = pyDeepCopy(v.attrs[k]);
      return { __pyType: 'instance', cls: v.cls, attrs };
    }
    return v;
  }

  // Convert JS literal from test suite into Python runtime value
  function jsToPy(v) {
    if (v === null || v === undefined) return null;
    if (typeof v === 'boolean' || typeof v === 'number' || typeof v === 'string') return v;
    if (Array.isArray(v)) return v.map(jsToPy);
    if (v.__pyType) return pyDeepCopy(v);
    if (v.__tuple) return makeTuple(v.__tuple.map(jsToPy));
    if (v.__set) return makeSet(v.__set.map(jsToPy));
    if (v.__dict) return makeDict(v.__dict.map(([k, val]) => [jsToPy(k), jsToPy(val)]));
    // Plain JS object -> Python dict (converting numeric-looking keys only if explicit)
    const entries = Object.keys(v).map(k => [k, jsToPy(v[k])]);
    return makeDict(entries);
  }

  function pyToJs(v) {
    if (v === null || typeof v !== 'object') return v;
    if (Array.isArray(v)) return v.map(pyToJs);
    if (isTuple(v)) return v.items.map(pyToJs);
    if (isSet(v)) return Array.from(v.map.values()).map(pyToJs);
    if (isDict(v)) {
      const o = {};
      for (const { key, value } of v.map.values()) o[String(key)] = pyToJs(value);
      return o;
    }
    if (isDeque(v)) return v.items.map(pyToJs);
    return v;
  }

  // ============================================================
  // 3. LEXER (ANALYSEUR LEXICAL AVEC INDENT / DEDENT & F-STRINGS)
  // ============================================================

  const KEYWORDS = new Set([
    'False', 'None', 'True', 'and', 'as', 'assert', 'break', 'class', 'continue',
    'def', 'del', 'elif', 'else', 'except', 'finally', 'for', 'from', 'global',
    'if', 'import', 'in', 'is', 'lambda', 'nonlocal', 'not', 'or', 'pass',
    'raise', 'return', 'try', 'while', 'with', 'yield'
  ]);

  const MULTI_OPS = [
    '//=', '**=', '<<=', '>>=', '==', '!=', '<=', '>=', '//', '**', '<<', '>>',
    '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '->'
  ];

  function tokenize(source) {
    const tokens = [];
    const lines = source.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
    const indentStack = [0];
    let bracketDepth = 0;

    // Pre-join explicit backslash line continuations while preserving line numbers
    let lineIdx = 0;

    while (lineIdx < lines.length) {
      let rawLine = lines[lineIdx];
      let lineNum = lineIdx + 1;

      // Check empty or comment-only lines when outside brackets
      if (bracketDepth === 0) {
        const trimmed = rawLine.trim();
        if (trimmed === '' || trimmed.startsWith('#')) {
          lineIdx++;
          continue;
        }
        // Compute indentation
        let indent = 0;
        let i = 0;
        while (i < rawLine.length) {
          if (rawLine[i] === ' ') indent++;
          else if (rawLine[i] === '\t') indent += 4 - (indent % 4);
          else break;
          i++;
        }
        const top = indentStack[indentStack.length - 1];
        if (indent > top) {
          indentStack.push(indent);
          tokens.push({ type: 'INDENT', value: indent, line: lineNum, col: 1 });
        } else if (indent < top) {
          while (indentStack.length > 1 && indent < indentStack[indentStack.length - 1]) {
            indentStack.pop();
            tokens.push({ type: 'DEDENT', value: indent, line: lineNum, col: 1 });
          }
          if (indent !== indentStack[indentStack.length - 1]) {
            throw new PyError(
              'IndentationError',
              `unindent does not match any outer indentation level (ligne ${lineNum})`,
              lineNum,
              1,
              `L'indentation à la ligne ${lineNum} ne correspond à aucun bloc parent. En Python, utilisez systématiquement 4 espaces par niveau d'indentation.`
            );
          }
        }
      }

      // Tokenize characters on this line (and potentially multi-line strings)
      let i = 0;
      let lineContinued = false;
      while (i < rawLine.length) {
        const ch = rawLine[i];

        // Whitespace
        if (ch === ' ' || ch === '\t') { i++; continue; }

        // Comment
        if (ch === '#') break;

        // Explicit line continuation
        if (ch === '\\' && rawLine.slice(i + 1).trim() === '') {
          lineContinued = true;
          break;
        }

        // Strings (including f-strings, raw strings, triple-quoted)
        let strPrefix = '';
        let strStart = i;
        if ((ch === 'f' || ch === 'F' || ch === 'r' || ch === 'R' || ch === 'b' || ch === 'B') &&
            i + 1 < rawLine.length && (rawLine[i + 1] === '"' || rawLine[i + 1] === "'")) {
          strPrefix = ch.toLowerCase();
          i++;
        } else if ((ch === 'f' || ch === 'r' || ch === 'F' || ch === 'R') &&
            i + 2 < rawLine.length &&
            (rawLine[i + 1] === 'r' || rawLine[i + 1] === 'f' || rawLine[i + 1] === 'R' || rawLine[i + 1] === 'F') &&
            (rawLine[i + 2] === '"' || rawLine[i + 2] === "'")) {
          strPrefix = (ch + rawLine[i + 1]).toLowerCase();
          i += 2;
        }

        if (rawLine[i] === '"' || rawLine[i] === "'") {
          const quote = rawLine[i];
          const isTriple = rawLine.slice(i, i + 3) === quote.repeat(3);
          const startLineNum = lineNum;
          const startCol = strStart + 1;
          i += isTriple ? 3 : 1;
          let value = '';
          let closed = false;
          const isRaw = strPrefix.includes('r');

          while (!closed) {
            if (i >= rawLine.length) {
              if (isTriple) {
                value += '\n';
                lineIdx++;
                if (lineIdx >= lines.length) {
                  throw new PyError('SyntaxError', 'EOF while scanning triple-quoted string literal', startLineNum, startCol,
                    `Une chaîne entre triples guillemets ouverte à la ligne ${startLineNum} n'est jamais fermée.`);
                }
                rawLine = lines[lineIdx];
                lineNum = lineIdx + 1;
                i = 0;
                continue;
              } else {
                throw new PyError('SyntaxError', `EOL while scanning string literal (ligne ${startLineNum})`, startLineNum, startCol,
                  `Une chaîne de caractères ouverte à la ligne ${startLineNum} n'est pas fermée. Vérifiez que vous avez bien mis le guillemet fermant ${quote}.`);
              }
            }
            if (isTriple && rawLine.slice(i, i + 3) === quote.repeat(3)) {
              i += 3;
              closed = true;
              break;
            }
            if (!isTriple && rawLine[i] === quote) {
              i++;
              closed = true;
              break;
            }
            if (!isRaw && rawLine[i] === '\\' && i + 1 < rawLine.length) {
              const esc = rawLine[i + 1];
              const map = { n: '\n', t: '\t', r: '\r', '\\': '\\', "'": "'", '"': '"', '0': '\0' };
              if (esc in map) {
                value += map[esc];
                i += 2;
              } else {
                value += '\\' + esc;
                i += 2;
              }
            } else {
              value += rawLine[i];
              i++;
            }
          }
          tokens.push({
            type: strPrefix.includes('f') ? 'FSTRING' : 'STRING',
            value,
            line: startLineNum,
            col: startCol
          });
          continue;
        }

        // Numbers
        if ((ch >= '0' && ch <= '9') || (ch === '.' && i + 1 < rawLine.length && rawLine[i + 1] >= '0' && rawLine[i + 1] <= '9')) {
          const startCol = i + 1;
          let numStr = '';
          if (ch === '0' && i + 1 < rawLine.length && (rawLine[i + 1] === 'x' || rawLine[i + 1] === 'X' || rawLine[i + 1] === 'b' || rawLine[i + 1] === 'B' || rawLine[i + 1] === 'o' || rawLine[i + 1] === 'O')) {
            const baseChar = rawLine[i + 1].toLowerCase();
            i += 2;
            while (i < rawLine.length && /[0-9a-fA-F_]/.test(rawLine[i])) {
              if (rawLine[i] !== '_') numStr += rawLine[i];
              i++;
            }
            const base = baseChar === 'x' ? 16 : baseChar === 'b' ? 2 : 8;
            tokens.push({ type: 'NUMBER', value: parseInt(numStr, base), line: lineNum, col: startCol });
            continue;
          }
          let hasDot = false;
          let hasExp = false;
          while (i < rawLine.length) {
            const c = rawLine[i];
            if (c >= '0' && c <= '9') { numStr += c; i++; }
            else if (c === '_') { i++; }
            else if (c === '.' && !hasDot && !hasExp) { hasDot = true; numStr += c; i++; }
            else if ((c === 'e' || c === 'E') && !hasExp) {
              hasExp = true; numStr += c; i++;
              if (i < rawLine.length && (rawLine[i] === '+' || rawLine[i] === '-')) { numStr += rawLine[i]; i++; }
            } else break;
          }
          tokens.push({ type: 'NUMBER', value: Number(numStr), line: lineNum, col: startCol });
          continue;
        }

        // Identifiers & Keywords (support Unicode accents for French CPGE variable names like `résultat`, `chaîne`, `é`)
        if (/[A-Za-z_\u00C0-\u024F]/.test(ch)) {
          const startCol = i + 1;
          let id = '';
          while (i < rawLine.length && /[A-Za-z0-9_\u00C0-\u024F]/.test(rawLine[i])) {
            id += rawLine[i++];
          }
          if (KEYWORDS.has(id)) {
            tokens.push({ type: 'KW', value: id, line: lineNum, col: startCol });
          } else {
            tokens.push({ type: 'NAME', value: id, line: lineNum, col: startCol });
          }
          continue;
        }

        // Multi-char operators
        let matchedOp = null;
        for (const op of MULTI_OPS) {
          if (rawLine.startsWith(op, i)) { matchedOp = op; break; }
        }
        if (matchedOp) {
          tokens.push({ type: 'OP', value: matchedOp, line: lineNum, col: i + 1 });
          i += matchedOp.length;
          continue;
        }

        // Single-char operators & delimiters
        if ('()[]{}:,.;@+-*/%=<>!&|^~'.includes(ch)) {
          if (ch === '(' || ch === '[' || ch === '{') bracketDepth++;
          if (ch === ')' || ch === ']' || ch === '}') {
            bracketDepth--;
            if (bracketDepth < 0) {
              throw new PyError('SyntaxError', `unmatched '${ch}' (ligne ${lineNum})`, lineNum, i + 1,
                `Vous avez fermé \`${ch}\` à la ligne ${lineNum} sans qu'il soit ouvert auparavant.`);
            }
          }
          tokens.push({ type: 'OP', value: ch, line: lineNum, col: i + 1 });
          i++;
          continue;
        }

        throw new PyError('SyntaxError', `caractère inattendu '${ch}' (ligne ${lineNum})`, lineNum, i + 1,
          `Le caractère \`${ch}\` à la ligne ${lineNum} n'est pas valide en Python.`);
      }

      if (bracketDepth === 0 && !lineContinued) {
        if (tokens.length > 0 && tokens[tokens.length - 1].type !== 'NEWLINE') {
          tokens.push({ type: 'NEWLINE', value: '\n', line: lineNum, col: rawLine.length + 1 });
        }
      }
      lineIdx++;
    }

    if (bracketDepth > 0) {
      throw new PyError('SyntaxError', 'EOF while parsing (parenthèse, crochet ou accolade non fermé)', lines.length, 1,
        'Une parenthèse `(`, un crochet `[` ou une accolade `{` n\'a jamais été refermé. Vérifiez vos paires de délimiteurs !');
    }

    while (indentStack.length > 1) {
      indentStack.pop();
      tokens.push({ type: 'DEDENT', value: 0, line: lines.length, col: 1 });
    }
    tokens.push({ type: 'EOF', value: '', line: lines.length, col: 1 });
    return tokens;
  }

  // ============================================================
  // 4. PARSER (ANALYSEUR SYNTAXIQUE -> AST)
  // ============================================================

  function parse(source) {
    // Quick friendly pre-diagnostics for classic beginner mistakes
    const tokens = tokenize(source);
    let pos = 0;

    function peek(offset = 0) {
      return tokens[Math.min(pos + offset, tokens.length - 1)];
    }
    function advance() {
      const t = tokens[pos];
      if (pos < tokens.length - 1) pos++;
      return t;
    }
    function match(type, value = null) {
      const t = peek();
      if (t.type === type && (value === null || t.value === value)) {
        return advance();
      }
      return null;
    }
    function expect(type, value = null, customHint = null) {
      const t = peek();
      if (t.type === type && (value === null || t.value === value)) {
        return advance();
      }
      let hint = customHint;
      if (!hint && type === 'OP' && value === ':') {
        hint = `Il manque deux-points \`:\` à la fin de l'instruction ligne ${t.line} (obligatoire après \`if\`, \`elif\`, \`else\`, \`for\`, \`while\`, \`def\`, \`class\`).`;
      } else if (!hint && type === 'INDENT') {
        hint = `Le bloc après \`:\` à la ligne ${t.line} doit être indenté (décalé de 4 espaces vers la droite).`;
      } else if (!hint) {
        hint = `Erreur de syntaxe à la ligne ${t.line} près de \`${t.value || t.type}\`. Attendu : \`${value || type}\`.`;
      }
      throw new PyError(
        type === 'INDENT' ? 'IndentationError' : 'SyntaxError',
        `expected ${value || type}, got '${t.value || t.type}' (ligne ${t.line})`,
        t.line,
        t.col,
        hint
      );
    }

    function skipNewlines() {
      while (match('NEWLINE')) {}
    }

    function parseProgram() {
      const body = [];
      skipNewlines();
      while (peek().type !== 'EOF') {
        body.push(parseStatement());
        skipNewlines();
      }
      return { type: 'Program', body };
    }

    function parseStatement() {
      const t = peek();
      if (t.type === 'OP' && t.value === '@') return parseDecorated();
      if (t.type === 'KW') {
        if (t.value === 'if') return parseIf();
        if (t.value === 'while') return parseWhile();
        if (t.value === 'for') return parseFor();
        if (t.value === 'def') return parseDef([]);
        if (t.value === 'class') return parseClass();
        if (t.value === 'try') return parseTry();
      }
      return parseSimpleStmtLine();
    }

    function parseDecorated() {
      const decorators = [];
      while (match('OP', '@')) {
        const expr = parseExpression();
        decorators.push(expr);
        expect('NEWLINE');
        skipNewlines();
      }
      if (peek().type === 'KW' && peek().value === 'def') return parseDef(decorators);
      if (peek().type === 'KW' && peek().value === 'class') return parseClass(decorators);
      throw new PyError('SyntaxError', 'Un décorateur `@...` doit précéder `def` ou `class`.', peek().line);
    }

    function parseSuite() {
      if (match('NEWLINE')) {
        skipNewlines();
        expect('INDENT');
        const body = [];
        while (peek().type !== 'DEDENT' && peek().type !== 'EOF') {
          body.push(parseStatement());
          skipNewlines();
        }
        expect('DEDENT');
        return body;
      } else {
        // Inline suite: e.g. `if x < 0: return -x`
        const stmts = parseSimpleStmtsOnLine();
        match('NEWLINE');
        return stmts;
      }
    }

    function parseSimpleStmtLine() {
      const stmts = parseSimpleStmtsOnLine();
      if (peek().type !== 'EOF' && peek().type !== 'DEDENT') {
        expect('NEWLINE');
      }
      return stmts.length === 1 ? stmts[0] : { type: 'Block', body: stmts, line: stmts[0].line };
    }

    function parseSimpleStmtsOnLine() {
      const stmts = [parseSmallStmt()];
      while (match('OP', ';')) {
        if (peek().type === 'NEWLINE' || peek().type === 'EOF') break;
        stmts.push(parseSmallStmt());
      }
      return stmts;
    }

    function parseSmallStmt() {
      const t = peek();
      if (t.type === 'KW') {
        if (t.value === 'pass') { advance(); return { type: 'Pass', line: t.line }; }
        if (t.value === 'break') { advance(); return { type: 'Break', line: t.line }; }
        if (t.value === 'continue') { advance(); return { type: 'Continue', line: t.line }; }
        if (t.value === 'return') {
          advance();
          if (peek().type === 'NEWLINE' || peek().type === 'EOF' || (peek().type === 'OP' && peek().value === ';')) {
            return { type: 'Return', value: null, line: t.line };
          }
          return { type: 'Return', value: parseTupleOrExpr(), line: t.line };
        }
        if (t.value === 'raise') {
          advance();
          let expr = null;
          if (peek().type !== 'NEWLINE' && peek().type !== 'EOF') expr = parseExpression();
          return { type: 'Raise', value: expr, line: t.line };
        }
        if (t.value === 'assert') {
          advance();
          const test = parseExpression();
          let msg = null;
          if (match('OP', ',')) msg = parseExpression();
          return { type: 'Assert', test, msg, line: t.line };
        }
        if (t.value === 'del') {
          advance();
          const target = parseTargetExpr();
          return { type: 'Del', target, line: t.line };
        }
        if (t.value === 'global' || t.value === 'nonlocal') {
          const kind = advance().value;
          const names = [expect('NAME').value];
          while (match('OP', ',')) names.push(expect('NAME').value);
          return { type: kind === 'global' ? 'Global' : 'Nonlocal', names, line: t.line };
        }
        if (t.value === 'import') {
          advance();
          const imports = [];
          do {
            let mod = expect('NAME').value;
            while (match('OP', '.')) mod += '.' + expect('NAME').value;
            let alias = mod.split('.')[0];
            if (match('KW', 'as')) alias = expect('NAME').value;
            imports.push({ mod, alias });
          } while (match('OP', ','));
          return { type: 'Import', imports, line: t.line };
        }
        if (t.value === 'from') {
          advance();
          let mod = expect('NAME').value;
          while (match('OP', '.')) mod += '.' + expect('NAME').value;
          expect('KW', 'import');
          const names = [];
          const hasParen = !!match('OP', '(');
          if (match('OP', '*')) {
            names.push({ name: '*', alias: '*' });
          } else {
            do {
              const name = expect('NAME').value;
              let alias = name;
              if (match('KW', 'as')) alias = expect('NAME').value;
              names.push({ name, alias });
            } while (match('OP', ',') && !(hasParen && peek().type === 'OP' && peek().value === ')'));
          }
          if (hasParen) expect('OP', ')');
          return { type: 'FromImport', mod, names, line: t.line };
        }
      }

      // Expression, Assignment, Augmented Assignment, or Annotated Assignment
      const left = parseTupleOrExpr(true);

      // Type annotation: `x: int = 0` or `x: list[int]`
      if (peek().type === 'OP' && peek().value === ':') {
        advance();
        parseTypeAnnotation();
        if (match('OP', '=')) {
          const value = parseTupleOrExpr();
          return { type: 'Assign', targets: [left], value, line: t.line };
        }
        return { type: 'Pass', line: t.line };
      }

      // Augmented assignment
      const augOps = ['+=', '-=', '*=', '/=', '//=', '%=', '**=', '&=', '|=', '^=', '<<=', '>>='];
      if (peek().type === 'OP' && augOps.includes(peek().value)) {
        const op = advance().value.slice(0, -1);
        const value = parseTupleOrExpr();
        return { type: 'AugAssign', target: left, op, value, line: t.line };
      }

      // Chained assignment: a = b = expr
      if (peek().type === 'OP' && peek().value === '=') {
        const targets = [left];
        while (match('OP', '=')) {
          targets.push(parseTupleOrExpr(true));
        }
        const value = targets.pop();
        return { type: 'Assign', targets, value, line: t.line };
      }

      return { type: 'ExprStmt', expr: left, line: t.line };
    }

    function parseTypeAnnotation() {
      // Skip/consume type annotation expression cleanly (e.g. `list[tuple[int, str]] | None`)
      return parseExpression();
    }

    function parseTargetExpr() {
      return parsePostfix();
    }

    function parseIf() {
      const startTok = expect('KW', 'if');
      const test = parseExpression();
      if (peek().type === 'OP' && peek().value === '=') {
        throw new PyError('SyntaxError', `utilisation de '=' au lieu de '==' dans la condition (ligne ${peek().line})`,
          peek().line, peek().col,
          `Dans un \`if\`, utilisez \`==\` pour tester une égalité ! Le simple \`=\` sert uniquement à affecter une variable.`);
      }
      expect('OP', ':');
      const body = parseSuite();
      const elifs = [];
      let orelse = [];
      while (peek().type === 'KW' && peek().value === 'elif') {
        const et = advance();
        const eTest = parseExpression();
        expect('OP', ':');
        const eBody = parseSuite();
        elifs.push({ test: eTest, body: eBody, line: et.line });
      }
      if (peek().type === 'KW' && peek().value === 'else') {
        advance();
        if (peek().type === 'KW' && peek().value === 'if') {
          throw new PyError('SyntaxError', `'else if' n'existe pas en Python (ligne ${peek().line})`,
            peek().line, peek().col,
            `En Python, on écrit \`elif\` (et non \`else if\`) !`);
        }
        expect('OP', ':');
        orelse = parseSuite();
      }
      return { type: 'If', test, body, elifs, orelse, line: startTok.line };
    }

    function parseWhile() {
      const startTok = expect('KW', 'while');
      const test = parseExpression();
      expect('OP', ':');
      const body = parseSuite();
      let orelse = [];
      if (match('KW', 'else')) {
        expect('OP', ':');
        orelse = parseSuite();
      }
      return { type: 'While', test, body, orelse, line: startTok.line };
    }

    function parseFor() {
      const startTok = expect('KW', 'for');
      const target = parseForTarget();
      expect('KW', 'in', `Dans une boucle \`for\`, la syntaxe est \`for element in iterable:\` (ligne ${startTok.line}).`);
      const iter = parseTupleOrExpr();
      expect('OP', ':');
      const body = parseSuite();
      let orelse = [];
      if (match('KW', 'else')) {
        expect('OP', ':');
        orelse = parseSuite();
      }
      return { type: 'For', target, iter, body, orelse, line: startTok.line };
    }

    function parseForTarget() {
      const targets = [parseForSingleTarget()];
      let isTup = false;
      while (match('OP', ',')) {
        isTup = true;
        if (peek().type === 'KW' && peek().value === 'in') break;
        targets.push(parseForSingleTarget());
      }
      return isTup ? { type: 'Tuple', items: targets, line: targets[0].line } : targets[0];
    }

    function parseForSingleTarget() {
      if (match('OP', '(')) {
        const inner = parseForTarget();
        expect('OP', ')');
        return inner;
      }
      if (match('OP', '[')) {
        const inner = parseForTarget();
        expect('OP', ']');
        return inner;
      }
      if (match('OP', '*')) {
        return { type: 'Starred', value: parsePostfix(), line: peek().line };
      }
      return parsePostfix();
    }

    function parseDef(decorators) {
      const startTok = expect('KW', 'def');
      const name = expect('NAME').value;
      expect('OP', '(');
      const params = [];
      const defaults = {};
      let vararg = null;
      let kwarg = null;
      while (!(peek().type === 'OP' && peek().value === ')')) {
        if (match('OP', '**')) {
          kwarg = expect('NAME').value;
          if (match('OP', ':')) parseTypeAnnotation();
        } else if (match('OP', '*')) {
          vararg = expect('NAME').value;
          if (match('OP', ':')) parseTypeAnnotation();
        } else {
          const pname = expect('NAME').value;
          if (match('OP', ':')) parseTypeAnnotation();
          params.push(pname);
          if (match('OP', '=')) {
            defaults[pname] = parseExpression();
          }
        }
        if (!match('OP', ',')) break;
      }
      expect('OP', ')');
      if (match('OP', '->')) parseTypeAnnotation();
      expect('OP', ':');
      const body = parseSuite();
      return { type: 'FuncDef', name, params, defaults, vararg, kwarg, body, decorators, line: startTok.line };
    }

    function parseClass(decorators = []) {
      const startTok = expect('KW', 'class');
      const name = expect('NAME').value;
      let base = null;
      if (match('OP', '(')) {
        if (!(peek().type === 'OP' && peek().value === ')')) {
          base = parseExpression();
        }
        expect('OP', ')');
      }
      expect('OP', ':');
      const body = parseSuite();
      return { type: 'ClassDef', name, base, body, decorators, line: startTok.line };
    }

    function parseTry() {
      const startTok = expect('KW', 'try');
      expect('OP', ':');
      const body = parseSuite();
      const handlers = [];
      while (match('KW', 'except')) {
        let excType = null;
        let excName = null;
        if (!(peek().type === 'OP' && peek().value === ':')) {
          excType = parseExpression();
          if (match('KW', 'as')) excName = expect('NAME').value;
        }
        expect('OP', ':');
        const hBody = parseSuite();
        handlers.push({ excType, excName, body: hBody });
      }
      let orelse = [];
      if (match('KW', 'else')) { expect('OP', ':'); orelse = parseSuite(); }
      let finalbody = [];
      if (match('KW', 'finally')) { expect('OP', ':'); finalbody = parseSuite(); }
      return { type: 'Try', body, handlers, orelse, finalbody, line: startTok.line };
    }

    function parseTupleOrExpr(allowStarred = false) {
      const parseItem = () => {
        if (allowStarred && match('OP', '*')) {
          return { type: 'Starred', value: parseExpression(), line: peek().line };
        }
        return parseExpression();
      };
      const first = parseItem();
      if (peek().type === 'OP' && peek().value === ',') {
        const items = [first];
        while (match('OP', ',')) {
          const next = peek();
          if (next.type === 'NEWLINE' || next.type === 'EOF' ||
              (next.type === 'OP' && (next.value === '=' || next.value === ';' || next.value === ')' || next.value === ']' || next.value === ':'))) {
            break;
          }
          items.push(parseItem());
        }
        return { type: 'Tuple', items, line: first.line };
      }
      return first;
    }

    function parseExpression() {
      if (peek().type === 'KW' && peek().value === 'lambda') {
        const startTok = advance();
        const params = [];
        const defaults = {};
        while (!(peek().type === 'OP' && peek().value === ':')) {
          const pname = expect('NAME').value;
          params.push(pname);
          if (match('OP', '=')) defaults[pname] = parseExpression();
          if (!match('OP', ',')) break;
        }
        expect('OP', ':');
        const expr = parseExpression();
        return { type: 'Lambda', params, defaults, expr, line: startTok.line };
      }
      const expr = parseOr();
      if (peek().type === 'KW' && peek().value === 'if') {
        advance();
        const test = parseOr();
        expect('KW', 'else', 'Une expression conditionnelle ternaire doit avoir la forme `val_si_vrai if condition else val_si_faux`.');
        const orelse = parseExpression();
        return { type: 'Ternary', test, body: expr, orelse, line: expr.line };
      }
      return expr;
    }

    function parseOr() {
      let left = parseAnd();
      while (match('KW', 'or')) {
        const right = parseAnd();
        left = { type: 'BoolOp', op: 'or', left, right, line: left.line };
      }
      return left;
    }

    function parseAnd() {
      let left = parseNot();
      while (match('KW', 'and')) {
        const right = parseNot();
        left = { type: 'BoolOp', op: 'and', left, right, line: left.line };
      }
      return left;
    }

    function parseNot() {
      if (peek().type === 'KW' && peek().value === 'not') {
        const t = advance();
        return { type: 'UnaryOp', op: 'not', operand: parseNot(), line: t.line };
      }
      return parseComparison();
    }

    function isCompOp() {
      const t = peek();
      if (t.type === 'OP' && ['==', '!=', '<', '<=', '>', '>='].includes(t.value)) return true;
      if (t.type === 'KW' && (t.value === 'in' || t.value === 'is')) return true;
      if (t.type === 'KW' && t.value === 'not' && peek(1).type === 'KW' && peek(1).value === 'in') return true;
      return false;
    }

    function parseComparison() {
      const left = parseBitOr();
      if (!isCompOp()) return left;
      const ops = [];
      const comparators = [];
      while (isCompOp()) {
        const t = advance();
        let op = t.value;
        if (op === 'not') { expect('KW', 'in'); op = 'not in'; }
        else if (op === 'is' && match('KW', 'not')) { op = 'is not'; }
        ops.push(op);
        comparators.push(parseBitOr());
      }
      return { type: 'Compare', left, ops, comparators, line: left.line };
    }

    function parseBitOr() {
      let left = parseBitXor();
      while (match('OP', '|')) left = { type: 'BinOp', op: '|', left, right: parseBitXor(), line: left.line };
      return left;
    }
    function parseBitXor() {
      let left = parseBitAnd();
      while (match('OP', '^')) left = { type: 'BinOp', op: '^', left, right: parseBitAnd(), line: left.line };
      return left;
    }
    function parseBitAnd() {
      let left = parseShift();
      while (match('OP', '&')) left = { type: 'BinOp', op: '&', left, right: parseShift(), line: left.line };
      return left;
    }
    function parseShift() {
      let left = parseAdd();
      while (peek().type === 'OP' && (peek().value === '<<' || peek().value === '>>')) {
        const op = advance().value;
        left = { type: 'BinOp', op, left, right: parseAdd(), line: left.line };
      }
      return left;
    }
    function parseAdd() {
      let left = parseMul();
      while (peek().type === 'OP' && (peek().value === '+' || peek().value === '-')) {
        const op = advance().value;
        left = { type: 'BinOp', op, left, right: parseMul(), line: left.line };
      }
      return left;
    }
    function parseMul() {
      let left = parseUnary();
      while (peek().type === 'OP' && ['*', '/', '//', '%'].includes(peek().value)) {
        const op = advance().value;
        left = { type: 'BinOp', op, left, right: parseUnary(), line: left.line };
      }
      return left;
    }
    function parseUnary() {
      if (peek().type === 'OP' && ['+', '-', '~'].includes(peek().value)) {
        const t = advance();
        return { type: 'UnaryOp', op: t.value, operand: parseUnary(), line: t.line };
      }
      return parsePower();
    }
    function parsePower() {
      let left = parsePostfix();
      if (match('OP', '**')) {
        const right = parseUnary(); // Right-associative & `-2**2 == -(2**2)`
        return { type: 'BinOp', op: '**', left, right, line: left.line };
      }
      return left;
    }

    function parsePostfix() {
      let node = parseAtom();
      while (true) {
        if (match('OP', '(')) {
          const args = [];
          const kwargs = [];
          while (!(peek().type === 'OP' && peek().value === ')')) {
            if (match('OP', '*')) {
              args.push({ type: 'Starred', value: parseExpression(), line: peek().line });
            } else if (peek().type === 'NAME' && peek(1).type === 'OP' && peek(1).value === '=') {
              const kname = advance().value;
              advance(); // '='
              kwargs.push({ name: kname, value: parseExpression() });
            } else {
              const e = parseExpression();
              // Generator expression as sole argument: sum(x for x in L)
              if (peek().type === 'KW' && peek().value === 'for') {
                const clauses = parseCompClauses();
                args.push({ type: 'ListComp', elt: e, clauses, line: e.line });
              } else {
                args.push(e);
              }
            }
            if (!match('OP', ',')) break;
          }
          expect('OP', ')');
          node = { type: 'Call', func: node, args, kwargs, line: node.line };
        } else if (match('OP', '[')) {
          const sub = parseSubscript();
          expect('OP', ']');
          node = { type: 'Subscript', value: node, slice: sub, line: node.line };
        } else if (match('OP', '.')) {
          const attr = expect('NAME').value;
          node = { type: 'Attr', value: node, attr, line: node.line };
        } else {
          break;
        }
      }
      return node;
    }

    function parseSubscript() {
      let lower = null, upper = null, step = null;
      let isSliceSyntax = false;
      if (!(peek().type === 'OP' && peek().value === ':')) {
        lower = parseTupleOrExpr();
      }
      if (match('OP', ':')) {
        isSliceSyntax = true;
        if (!(peek().type === 'OP' && (peek().value === ':' || peek().value === ']'))) {
          upper = parseExpression();
        }
        if (match('OP', ':')) {
          if (!(peek().type === 'OP' && peek().value === ']')) {
            step = parseExpression();
          }
        }
      }
      if (isSliceSyntax) return { type: 'Slice', lower, upper, step, line: peek().line };
      return lower;
    }

    function parseCompClauses() {
      const clauses = [];
      while (match('KW', 'for')) {
        const target = parseForTarget();
        expect('KW', 'in');
        const iter = parseOr();
        const ifs = [];
        while (match('KW', 'if')) {
          ifs.push(parseOr());
        }
        clauses.push({ target, iter, ifs });
      }
      return clauses;
    }

    function parseFString(raw, line) {
      const parts = [];
      let i = 0;
      let buf = '';
      while (i < raw.length) {
        if (raw[i] === '{' && raw[i + 1] === '{') { buf += '{'; i += 2; continue; }
        if (raw[i] === '}' && raw[i + 1] === '}') { buf += '}'; i += 2; continue; }
        if (raw[i] === '{') {
          if (buf) { parts.push({ kind: 'lit', value: buf }); buf = ''; }
          i++;
          let depth = 1;
          let exprSrc = '';
          let fmt = null;
          while (i < raw.length && depth > 0) {
            if (raw[i] === '{') depth++;
            else if (raw[i] === '}') { depth--; if (depth === 0) { i++; break; } }
            if (depth === 1 && raw[i] === ':' && fmt === null) {
              fmt = '';
              i++;
              while (i < raw.length && depth > 0) {
                if (raw[i] === '}') { depth--; i++; break; }
                fmt += raw[i++];
              }
              break;
            }
            exprSrc += raw[i++];
          }
          const subAst = parse(exprSrc.trim());
          const exprNode = subAst.body[0] && subAst.body[0].type === 'ExprStmt' ? subAst.body[0].expr : { type: 'Const', value: '', line };
          parts.push({ kind: 'expr', expr: exprNode, fmt });
        } else {
          buf += raw[i++];
        }
      }
      if (buf) parts.push({ kind: 'lit', value: buf });
      return { type: 'FString', parts, line };
    }

    function parseAtom() {
      const t = peek();
      if (t.type === 'NUMBER') { advance(); return { type: 'Const', value: t.value, line: t.line }; }
      if (t.type === 'STRING') {
        advance();
        let val = t.value;
        // Adjacent string literal concatenation
        while (peek().type === 'STRING') val += advance().value;
        return { type: 'Const', value: val, line: t.line };
      }
      if (t.type === 'FSTRING') {
        advance();
        return parseFString(t.value, t.line);
      }
      if (t.type === 'KW') {
        if (t.value === 'True') { advance(); return { type: 'Const', value: true, line: t.line }; }
        if (t.value === 'False') { advance(); return { type: 'Const', value: false, line: t.line }; }
        if (t.value === 'None') { advance(); return { type: 'Const', value: null, line: t.line }; }
      }
      if (t.type === 'NAME') {
        advance();
        return { type: 'Name', id: t.value, line: t.line };
      }
      if (match('OP', '(')) {
        if (match('OP', ')')) return { type: 'Tuple', items: [], line: t.line };
        const first = parseExpression();
        if (peek().type === 'KW' && peek().value === 'for') {
          const clauses = parseCompClauses();
          expect('OP', ')');
          return { type: 'ListComp', elt: first, clauses, line: t.line };
        }
        if (match('OP', ',')) {
          const items = [first];
          while (!(peek().type === 'OP' && peek().value === ')')) {
            items.push(parseExpression());
            if (!match('OP', ',')) break;
          }
          expect('OP', ')');
          return { type: 'Tuple', items, line: t.line };
        }
        expect('OP', ')');
        return first;
      }
      if (match('OP', '[')) {
        if (match('OP', ']')) return { type: 'List', items: [], line: t.line };
        const first = parseExpression();
        if (peek().type === 'KW' && peek().value === 'for') {
          const clauses = parseCompClauses();
          expect('OP', ']');
          return { type: 'ListComp', elt: first, clauses, line: t.line };
        }
        const items = [first];
        while (match('OP', ',')) {
          if (peek().type === 'OP' && peek().value === ']') break;
          items.push(parseExpression());
        }
        expect('OP', ']');
        return { type: 'List', items, line: t.line };
      }
      if (match('OP', '{')) {
        if (match('OP', '}')) return { type: 'Dict', keys: [], values: [], line: t.line };
        const firstKey = parseExpression();
        if (match('OP', ':')) {
          const firstVal = parseExpression();
          if (peek().type === 'KW' && peek().value === 'for') {
            const clauses = parseCompClauses();
            expect('OP', '}');
            return { type: 'DictComp', key: firstKey, value: firstVal, clauses, line: t.line };
          }
          const keys = [firstKey], values = [firstVal];
          while (match('OP', ',')) {
            if (peek().type === 'OP' && peek().value === '}') break;
            keys.push(parseExpression());
            expect('OP', ':');
            values.push(parseExpression());
          }
          expect('OP', '}');
          return { type: 'Dict', keys, values, line: t.line };
        } else {
          if (peek().type === 'KW' && peek().value === 'for') {
            const clauses = parseCompClauses();
            expect('OP', '}');
            return { type: 'SetComp', elt: firstKey, clauses, line: t.line };
          }
          const items = [firstKey];
          while (match('OP', ',')) {
            if (peek().type === 'OP' && peek().value === '}') break;
            items.push(parseExpression());
          }
          expect('OP', '}');
          return { type: 'Set', items, line: t.line };
        }
      }
      throw new PyError(
        'SyntaxError',
        `expression inattendue '${t.value || t.type}' (ligne ${t.line})`,
        t.line,
        t.col,
        `Erreur de syntaxe à la ligne ${t.line} près de \`${t.value || t.type}\`. Vérifiez vos parenthèses, opérateurs ou mots-clés Python.`
      );
    }

    return parseProgram();
  }

  // ============================================================
  // 5. ENVIRONNEMENT, MODULES STDLIB & BUILTINS PYTHON
  // ============================================================

  class Env {
    constructor(parent = null, isFunction = false) {
      this.parent = parent;
      this.vars = Object.create(null);
      this.isFunction = isFunction;
      this.globals = new Set();
      this.nonlocals = new Set();
    }
    getRoot() {
      let cur = this;
      while (cur.parent) cur = cur.parent;
      return cur;
    }
    get(name, line = null) {
      if (this.globals.has(name)) {
        const root = this.getRoot();
        if (name in root.vars) return root.vars[name];
      }
      let cur = this;
      while (cur) {
        if (Object.prototype.hasOwnProperty.call(cur.vars, name)) return cur.vars[name];
        cur = cur.parent;
      }
      // Helpful suggestions for French prépa mistakes
      if (name === 'true' || name === 'false') {
        throw new PyError('NameError', `name '${name}' is not defined`, line, null,
          `En Python, les booléens prennent une majuscule : écrivez \`${name === 'true' ? 'True' : 'False'}\` !`);
      }
      if (name === 'null' || name === 'none') {
        throw new PyError('NameError', `name '${name}' is not defined`, line, null,
          `En Python, la valeur nulle s'écrit \`None\` (avec une majuscule).`);
      }
      const allNames = [];
      cur = this;
      while (cur) {
        allNames.push(...Object.keys(cur.vars));
        cur = cur.parent;
      }
      const suggestion = findClosestName(name, allNames);
      const tip = suggestion
        ? `La variable ou fonction \`${name}\` n'est pas définie. Vouliez-vous écrire \`${suggestion}\` ?`
        : `La variable ou fonction \`${name}\` n'a pas encore été définie avant d'être utilisée (ou vérifiez l'orthographe et les majuscules).`;
      throw new PyError('NameError', `name '${name}' is not defined`, line, null, tip);
    }
    set(name, value) {
      if (this.globals.has(name)) {
        this.getRoot().vars[name] = value;
        return;
      }
      if (this.nonlocals.has(name)) {
        let cur = this.parent;
        while (cur) {
          if (Object.prototype.hasOwnProperty.call(cur.vars, name)) {
            cur.vars[name] = value;
            return;
          }
          cur = cur.parent;
        }
      }
      this.vars[name] = value;
    }
  }

  function makeBuiltin(name, fn) {
    return { __pyType: 'function', name, isBuiltin: true, fn };
  }

  // Seeded PRNG (Mulberry32) for deterministic random tests
  function createRNG(seed = 42) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function createModules(ctx) {
    let rng = createRNG(ctx.seed || 42);

    const mathExports = {
      pi: Math.PI,
      e: Math.E,
      tau: 2 * Math.PI,
      inf: Infinity,
      nan: NaN,
      sqrt: makeBuiltin('sqrt', ([x], kw, line) => {
        const n = pyToNum(x, line);
        if (n < 0) throw new PyError('ValueError', 'math domain error', line, null, '`math.sqrt(x)` demande un nombre positif ou nul (`x >= 0`).');
        return Math.sqrt(n);
      }),
      floor: makeBuiltin('floor', ([x], kw, line) => Math.floor(pyToNum(x, line))),
      ceil: makeBuiltin('ceil', ([x], kw, line) => Math.ceil(pyToNum(x, line))),
      fabs: makeBuiltin('fabs', ([x], kw, line) => Math.abs(pyToNum(x, line))),
      exp: makeBuiltin('exp', ([x], kw, line) => Math.exp(pyToNum(x, line))),
      log: makeBuiltin('log', (args, kw, line) => {
        const x = pyToNum(args[0], line);
        if (x <= 0) throw new PyError('ValueError', 'math domain error', line, null, '`math.log(x)` exige `x > 0`.');
        return args.length > 1 ? Math.log(x) / Math.log(pyToNum(args[1], line)) : Math.log(x);
      }),
      log2: makeBuiltin('log2', ([x], kw, line) => Math.log2(pyToNum(x, line))),
      log10: makeBuiltin('log10', ([x], kw, line) => Math.log10(pyToNum(x, line))),
      sin: makeBuiltin('sin', ([x], kw, line) => Math.sin(pyToNum(x, line))),
      cos: makeBuiltin('cos', ([x], kw, line) => Math.cos(pyToNum(x, line))),
      tan: makeBuiltin('tan', ([x], kw, line) => Math.tan(pyToNum(x, line))),
      asin: makeBuiltin('asin', ([x], kw, line) => Math.asin(pyToNum(x, line))),
      acos: makeBuiltin('acos', ([x], kw, line) => Math.acos(pyToNum(x, line))),
      atan: makeBuiltin('atan', ([x], kw, line) => Math.atan(pyToNum(x, line))),
      atan2: makeBuiltin('atan2', ([y, x], kw, line) => Math.atan2(pyToNum(y, line), pyToNum(x, line))),
      pow: makeBuiltin('pow', ([x, y], kw, line) => Math.pow(pyToNum(x, line), pyToNum(y, line))),
      isclose: makeBuiltin('isclose', (args, kw) => {
        const a = args[0], b = args[1];
        const rel = kw.rel_tol !== undefined ? kw.rel_tol : 1e-9;
        const absT = kw.abs_tol !== undefined ? kw.abs_tol : 0.0;
        return Math.abs(a - b) <= Math.max(rel * Math.max(Math.abs(a), Math.abs(b)), absT);
      }),
      gcd: makeBuiltin('gcd', (args, kw, line) => {
        let a = Math.abs(Math.trunc(pyToNum(args[0], line)));
        for (let i = 1; i < args.length; i++) {
          let b = Math.abs(Math.trunc(pyToNum(args[i], line)));
          while (b !== 0) { const t = b; b = a % b; a = t; }
        }
        return a;
      }),
      factorial: makeBuiltin('factorial', ([n], kw, line) => {
        const k = Math.trunc(pyToNum(n, line));
        if (k < 0) throw new PyError('ValueError', 'factorial() not defined for negative values', line);
        let r = 1;
        for (let i = 2; i <= k; i++) r *= i;
        return r;
      }),
      comb: makeBuiltin('comb', ([n, k], kw, line) => {
        const ni = Math.trunc(pyToNum(n, line));
        const ki = Math.trunc(pyToNum(k, line));
        if (ki < 0 || ki > ni) return 0;
        let r = 1;
        const kk = Math.min(ki, ni - ki);
        for (let i = 1; i <= kk; i++) r = (r * (ni - kk + i)) / i;
        return Math.round(r);
      }),
      isqrt: makeBuiltin('isqrt', ([n], kw, line) => Math.floor(Math.sqrt(pyToNum(n, line)))),
      hypot: makeBuiltin('hypot', (args, kw, line) => Math.hypot(...args.map(a => pyToNum(a, line))))
    };

    // heapq (min-heap on Python list)
    function heapSiftUp(heap, pos, line) {
      while (pos > 0) {
        const parent = (pos - 1) >> 1;
        if (pyCompare(heap[pos], heap[parent], line) < 0) {
          const tmp = heap[pos]; heap[pos] = heap[parent]; heap[parent] = tmp;
          pos = parent;
        } else break;
      }
    }
    function heapSiftDown(heap, pos, line) {
      const n = heap.length;
      while (true) {
        let smallest = pos;
        const l = 2 * pos + 1, r = 2 * pos + 2;
        if (l < n && pyCompare(heap[l], heap[smallest], line) < 0) smallest = l;
        if (r < n && pyCompare(heap[r], heap[smallest], line) < 0) smallest = r;
        if (smallest !== pos) {
          const tmp = heap[pos]; heap[pos] = heap[smallest]; heap[smallest] = tmp;
          pos = smallest;
        } else break;
      }
    }
    const heapqExports = {
      heappush: makeBuiltin('heappush', ([heap, item], kw, line) => {
        if (!Array.isArray(heap)) throw new PyError('TypeError', 'heap argument must be a list', line);
        heap.push(item);
        heapSiftUp(heap, heap.length - 1, line);
        return null;
      }),
      heappop: makeBuiltin('heappop', ([heap], kw, line) => {
        if (!Array.isArray(heap) || heap.length === 0) {
          throw new PyError('IndexError', 'index out of range', line, null, 'Impossible de faire `heappop` sur un tas vide.');
        }
        const top = heap[0];
        const last = heap.pop();
        if (heap.length > 0) {
          heap[0] = last;
          heapSiftDown(heap, 0, line);
        }
        return top;
      }),
      heapify: makeBuiltin('heapify', ([heap], kw, line) => {
        if (!Array.isArray(heap)) throw new PyError('TypeError', 'heap argument must be a list', line);
        for (let i = (heap.length >> 1) - 1; i >= 0; i--) heapSiftDown(heap, i, line);
        return null;
      })
    };

    const collectionsExports = {
      deque: makeBuiltin('deque', (args, kw, line) => {
        if (args.length === 0) return makeDeque([]);
        return makeDeque(pyIterable(args[0], line));
      }),
      Counter: makeBuiltin('Counter', (args, kw, line) => {
        const d = makeDict([], makeBuiltin('int', () => 0));
        if (args.length > 0) {
          for (const x of pyIterable(args[0], line)) {
            const hk = pyHashKey(x, line);
            const cur = d.map.has(hk) ? d.map.get(hk).value : 0;
            d.map.set(hk, { key: x, value: cur + 1 });
          }
        }
        return d;
      }),
      defaultdict: makeBuiltin('defaultdict', (args) => {
        return makeDict([], args[0] || null);
      })
    };

    const randomExports = {
      seed: makeBuiltin('seed', ([s]) => { rng = createRNG(s === undefined ? 42 : Number(s)); return null; }),
      random: makeBuiltin('random', () => rng()),
      randint: makeBuiltin('randint', ([a, b], kw, line) => {
        const lo = Math.trunc(pyToNum(a, line)), hi = Math.trunc(pyToNum(b, line));
        return lo + Math.floor(rng() * (hi - lo + 1));
      }),
      uniform: makeBuiltin('uniform', ([a, b], kw, line) => {
        const lo = pyToNum(a, line), hi = pyToNum(b, line);
        return lo + rng() * (hi - lo);
      }),
      choice: makeBuiltin('choice', ([seq], kw, line) => {
        const arr = pyIterable(seq, line);
        if (arr.length === 0) throw new PyError('IndexError', 'Cannot choose from an empty sequence', line);
        return arr[Math.floor(rng() * arr.length)];
      }),
      shuffle: makeBuiltin('shuffle', ([arr], kw, line) => {
        if (!Array.isArray(arr)) throw new PyError('TypeError', 'shuffle expects a list', line);
        for (let i = arr.length - 1; i > 0; i--) {
          const j = Math.floor(rng() * (i + 1));
          const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
        }
        return null;
      })
    };

    const bisectExports = {
      bisect_left: makeBuiltin('bisect_left', ([a, x], kw, line) => {
        let lo = 0, hi = a.length;
        while (lo < hi) {
          const mid = (lo + hi) >> 1;
          if (pyCompare(a[mid], x, line) < 0) lo = mid + 1;
          else hi = mid;
        }
        return lo;
      }),
      bisect_right: makeBuiltin('bisect_right', ([a, x], kw, line) => {
        let lo = 0, hi = a.length;
        while (lo < hi) {
          const mid = (lo + hi) >> 1;
          if (pyCompare(x, a[mid], line) < 0) hi = mid;
          else lo = mid + 1;
        }
        return lo;
      }),
      bisect: makeBuiltin('bisect', ([a, x], kw, line) => {
        let lo = 0, hi = a.length;
        while (lo < hi) {
          const mid = (lo + hi) >> 1;
          if (pyCompare(x, a[mid], line) < 0) hi = mid;
          else lo = mid + 1;
        }
        return lo;
      })
    };

    const copyExports = {
      copy: makeBuiltin('copy', ([x]) => Array.isArray(x) ? x.slice() : isDict(x) ? makeDict(Array.from(x.map.values()).map(e => [e.key, e.value])) : x),
      deepcopy: makeBuiltin('deepcopy', ([x]) => pyDeepCopy(x))
    };

    const functoolsExports = {
      lru_cache: makeBuiltin('lru_cache', (args) => {
        // Supports both `@lru_cache` and `@lru_cache(maxsize=None)`
        if (args.length === 1 && isFunc(args[0])) {
          return Object.assign({}, args[0], { memo: new Map() });
        }
        return makeBuiltin('lru_cache_decorator', ([fn]) => Object.assign({}, fn, { memo: new Map() }));
      }),
      cache: makeBuiltin('cache', ([fn]) => Object.assign({}, fn, { memo: new Map() }))
    };

    return {
      math: { __pyType: 'module', name: 'math', exports: mathExports },
      heapq: { __pyType: 'module', name: 'heapq', exports: heapqExports },
      collections: { __pyType: 'module', name: 'collections', exports: collectionsExports },
      random: { __pyType: 'module', name: 'random', exports: randomExports },
      bisect: { __pyType: 'module', name: 'bisect', exports: bisectExports },
      copy: { __pyType: 'module', name: 'copy', exports: copyExports },
      functools: { __pyType: 'module', name: 'functools', exports: functoolsExports }
    };
  }

  function createBuiltins(ctx, callFn) {
    const b = Object.create(null);

    b.print = makeBuiltin('print', (args, kw) => {
      const sep = kw.sep !== undefined ? pyStr(kw.sep) : ' ';
      const end = kw.end !== undefined ? pyStr(kw.end) : '\n';
      const text = args.map(pyStr).join(sep) + end;
      ctx.stdout += text;
      if (ctx.stdout.length > 50000) {
        throw new PyError('RuntimeError', 'Sortie console trop longue (> 50 000 caractères)', null, null,
          'Votre programme affiche beaucoup trop de texte (probable `print` dans une boucle infinie ou très longue).');
      }
      return null;
    });

    b.len = makeBuiltin('len', ([x], kw, line) => {
      if (typeof x === 'string' || Array.isArray(x)) return x.length;
      if (isTuple(x) || isDeque(x)) return x.items.length;
      if (isDict(x) || isSet(x)) return x.map.size;
      if (isRange(x)) return rangeLength(x);
      throw new PyError('TypeError', `object of type '${pyTypeName(x)}' has no len()`, line, null,
        `On ne peut pas appliquer \`len()\` à un objet de type \`${pyTypeName(x)}\` (uniquement sur \`list\`, \`str\`, \`tuple\`, \`dict\`, \`set\`, \`range\`).`);
    });

    b.range = makeBuiltin('range', (args, kw, line) => {
      if (args.length === 1) return makeRange(0, pyToNum(args[0], line), 1, line);
      if (args.length === 2) return makeRange(pyToNum(args[0], line), pyToNum(args[1], line), 1, line);
      if (args.length === 3) return makeRange(pyToNum(args[0], line), pyToNum(args[1], line), pyToNum(args[2], line), line);
      throw new PyError('TypeError', `range expected 1 to 3 arguments, got ${args.length}`, line);
    });

    b.abs = makeBuiltin('abs', ([x], kw, line) => Math.abs(pyToNum(x, line)));

    b.round = makeBuiltin('round', (args, kw, line) => {
      const x = pyToNum(args[0], line);
      if (args.length === 1) return Math.round(x);
      const nd = Math.trunc(pyToNum(args[1], line));
      const f = Math.pow(10, nd);
      return Math.round(x * f) / f;
    });

    b.pow = makeBuiltin('pow', (args, kw, line) => {
      const base = pyToNum(args[0], line);
      const exp = pyToNum(args[1], line);
      if (args.length === 3) {
        const mod = pyToNum(args[2], line);
        if (mod === 0) throw new PyError('ValueError', 'pow() 3rd argument cannot be 0', line);
        let res = 1 % mod;
        let bVal = ((base % mod) + mod) % mod;
        let eVal = Math.trunc(exp);
        while (eVal > 0) {
          if (eVal % 2 === 1) res = (res * bVal) % mod;
          bVal = (bVal * bVal) % mod;
          eVal = Math.floor(eVal / 2);
        }
        return res;
      }
      return Math.pow(base, exp);
    });

    b.divmod = makeBuiltin('divmod', ([a, bb], kw, line) => {
      const x = pyToNum(a, line), y = pyToNum(bb, line);
      if (y === 0) throw new PyError('ZeroDivisionError', 'integer division or modulo by zero', line);
      const q = Math.floor(x / y);
      return makeTuple([q, x - q * y]);
    });

    b.sum = makeBuiltin('sum', (args, kw, line) => {
      const arr = pyIterable(args[0], line);
      let acc = args.length > 1 ? args[1] : 0;
      for (const item of arr) {
        if (Array.isArray(acc) && Array.isArray(item)) acc = acc.concat(item);
        else acc = pyToNum(acc, line) + pyToNum(item, line);
      }
      return acc;
    });

    b.min = makeBuiltin('min', (args, kw, line) => {
      const arr = args.length === 1 ? pyIterable(args[0], line) : args;
      if (arr.length === 0) {
        if ('default' in kw) return kw.default;
        throw new PyError('ValueError', 'min() arg is an empty sequence', line, null,
          'Impossible de calculer `min()` sur une séquence vide. Traitez le cas limite (liste vide) avant d\'appeler `min()`.');
      }
      let best = arr[0];
      let bestKey = kw.key ? callFn(kw.key, [best], {}, line) : best;
      for (let i = 1; i < arr.length; i++) {
        const k = kw.key ? callFn(kw.key, [arr[i]], {}, line) : arr[i];
        if (pyCompare(k, bestKey, line) < 0) { best = arr[i]; bestKey = k; }
      }
      return best;
    });

    b.max = makeBuiltin('max', (args, kw, line) => {
      const arr = args.length === 1 ? pyIterable(args[0], line) : args;
      if (arr.length === 0) {
        if ('default' in kw) return kw.default;
        throw new PyError('ValueError', 'max() arg is an empty sequence', line, null,
          'Impossible de calculer `max()` sur une séquence vide. Vérifiez que votre liste n\'est pas vide !');
      }
      let best = arr[0];
      let bestKey = kw.key ? callFn(kw.key, [best], {}, line) : best;
      for (let i = 1; i < arr.length; i++) {
        const k = kw.key ? callFn(kw.key, [arr[i]], {}, line) : arr[i];
        if (pyCompare(k, bestKey, line) > 0) { best = arr[i]; bestKey = k; }
      }
      return best;
    });

    b.sorted = makeBuiltin('sorted', ([seq], kw, line) => {
      const arr = pyIterable(seq, line);
      const rev = kw.reverse ? pyTruthy(kw.reverse) : false;
      const decorated = arr.map((val, idx) => ({
        val,
        idx,
        key: kw.key ? callFn(kw.key, [val], {}, line) : val
      }));
      decorated.sort((a, bb) => {
        const c = pyCompare(a.key, bb.key, line);
        if (c !== 0) return rev ? -c : c;
        return a.idx - bb.idx; // Timsort stability preserved!
      });
      return decorated.map(d => d.val);
    });

    b.reversed = makeBuiltin('reversed', ([seq], kw, line) => {
      return pyIterable(seq, line).reverse();
    });

    b.enumerate = makeBuiltin('enumerate', (args, kw, line) => {
      const arr = pyIterable(args[0], line);
      const start = args.length > 1 ? Math.trunc(pyToNum(args[1], line)) : (kw.start !== undefined ? Math.trunc(pyToNum(kw.start, line)) : 0);
      return arr.map((v, i) => makeTuple([start + i, v]));
    });

    b.zip = makeBuiltin('zip', (args, kw, line) => {
      if (args.length === 0) return [];
      const arrs = args.map(a => pyIterable(a, line));
      const n = Math.min(...arrs.map(a => a.length));
      const out = [];
      for (let i = 0; i < n; i++) out.push(makeTuple(arrs.map(a => a[i])));
      return out;
    });

    b.map = makeBuiltin('map', (args, kw, line) => {
      const fn = args[0];
      const arrs = args.slice(1).map(a => pyIterable(a, line));
      const n = Math.min(...arrs.map(a => a.length));
      const out = [];
      for (let i = 0; i < n; i++) {
        out.push(callFn(fn, arrs.map(a => a[i]), {}, line));
      }
      return out;
    });

    b.filter = makeBuiltin('filter', ([fn, seq], kw, line) => {
      const arr = pyIterable(seq, line);
      return arr.filter(x => fn === null ? pyTruthy(x) : pyTruthy(callFn(fn, [x], {}, line)));
    });

    b.any = makeBuiltin('any', ([seq], kw, line) => pyIterable(seq, line).some(pyTruthy));
    b.all = makeBuiltin('all', ([seq], kw, line) => pyIterable(seq, line).every(pyTruthy));

    b.int = makeBuiltin('int', (args, kw, line) => {
      if (args.length === 0) return 0;
      const x = args[0];
      if (args.length === 2) {
        const res = parseInt(String(x).trim(), Math.trunc(pyToNum(args[1], line)));
        if (Number.isNaN(res)) throw new PyError('ValueError', `invalid literal for int(): '${x}'`, line);
        return res;
      }
      if (typeof x === 'boolean') return x ? 1 : 0;
      if (typeof x === 'number') return Math.trunc(x);
      if (typeof x === 'string') {
        const trimmed = x.trim();
        if (!/^[+-]?\d+$/.test(trimmed)) {
          throw new PyError('ValueError', `invalid literal for int() with base 10: '${x}'`, line, null,
            `Impossible de convertir la chaîne \`'${x}'\` en entier avec \`int()\`.`);
        }
        return parseInt(trimmed, 10);
      }
      throw new PyError('TypeError', `int() argument must be a string or a number, not '${pyTypeName(x)}'`, line);
    });

    b.float = makeBuiltin('float', (args, kw, line) => {
      if (args.length === 0) return 0.0;
      const x = args[0];
      if (typeof x === 'number') return x;
      if (typeof x === 'boolean') return x ? 1.0 : 0.0;
      if (typeof x === 'string') {
        const t = x.trim().toLowerCase();
        if (t === 'inf' || t === '+inf' || t === 'infinity') return Infinity;
        if (t === '-inf' || t === '-infinity') return -Infinity;
        if (t === 'nan') return NaN;
        const n = Number(t);
        if (Number.isNaN(n)) throw new PyError('ValueError', `could not convert string to float: '${x}'`, line);
        return n;
      }
      throw new PyError('TypeError', `float() argument must be a string or number`, line);
    });

    b.str = makeBuiltin('str', (args) => args.length === 0 ? '' : pyStr(args[0]));
    b.repr = makeBuiltin('repr', ([x]) => pyRepr(x));
    b.bool = makeBuiltin('bool', (args) => args.length === 0 ? false : pyTruthy(args[0]));
    b.list = makeBuiltin('list', (args, kw, line) => args.length === 0 ? [] : pyIterable(args[0], line));
    b.tuple = makeBuiltin('tuple', (args, kw, line) => args.length === 0 ? makeTuple([]) : makeTuple(pyIterable(args[0], line)));
    b.set = makeBuiltin('set', (args, kw, line) => args.length === 0 ? makeSet([]) : makeSet(pyIterable(args[0], line)));
    b.dict = makeBuiltin('dict', (args, kw, line) => {
      const d = makeDict([]);
      if (args.length > 0) {
        const arg = args[0];
        if (isDict(arg)) {
          for (const [hk, entry] of arg.map.entries()) d.map.set(hk, { key: entry.key, value: entry.value });
        } else {
          for (const pair of pyIterable(arg, line)) {
            const p = pyIterable(pair, line);
            d.map.set(pyHashKey(p[0], line), { key: p[0], value: p[1] });
          }
        }
      }
      for (const k of Object.keys(kw)) d.map.set(pyHashKey(k, line), { key: k, value: kw[k] });
      return d;
    });

    b.chr = makeBuiltin('chr', ([n], kw, line) => String.fromCodePoint(Math.trunc(pyToNum(n, line))));
    b.ord = makeBuiltin('ord', ([c], kw, line) => {
      if (typeof c !== 'string' || c.length !== 1) {
        throw new PyError('TypeError', 'ord() expected a character', line, null, '`ord(c)` attend un seul caractère (chaîne de longueur 1).');
      }
      return c.codePointAt(0);
    });
    b.bin = makeBuiltin('bin', ([n], kw, line) => {
      const v = Math.trunc(pyToNum(n, line));
      return v < 0 ? '-0b' + (-v).toString(2) : '0b' + v.toString(2);
    });
    b.hex = makeBuiltin('hex', ([n], kw, line) => {
      const v = Math.trunc(pyToNum(n, line));
      return v < 0 ? '-0x' + (-v).toString(16) : '0x' + v.toString(16);
    });
    b.oct = makeBuiltin('oct', ([n], kw, line) => {
      const v = Math.trunc(pyToNum(n, line));
      return v < 0 ? '-0o' + (-v).toString(8) : '0o' + v.toString(8);
    });
    b.type = makeBuiltin('type', ([x]) => pyTypeName(x));
    b.isinstance = makeBuiltin('isinstance', ([obj, cls]) => {
      const checks = isTuple(cls) ? cls.items : [cls];
      for (const c of checks) {
        if (c === b.int && typeof obj === 'number' && Number.isInteger(obj)) return true;
        if (c === b.int && typeof obj === 'boolean') return true;
        if (c === b.float && typeof obj === 'number') return true;
        if (c === b.str && typeof obj === 'string') return true;
        if (c === b.bool && typeof obj === 'boolean') return true;
        if (c === b.list && Array.isArray(obj)) return true;
        if (c === b.tuple && isTuple(obj)) return true;
        if (c === b.dict && isDict(obj)) return true;
        if (c === b.set && isSet(obj)) return true;
        if (isClass(c) && isInstance(obj)) {
          let cur = obj.cls;
          while (cur) { if (cur === c) return true; cur = cur.base; }
        }
      }
      return false;
    });
    b.input = makeBuiltin('input', () => {
      if (ctx.inputs && ctx.inputs.length > 0) return String(ctx.inputs.shift());
      return '';
    });

    // Standard Exceptions as symbols for try/except
    ['Exception', 'ValueError', 'TypeError', 'IndexError', 'KeyError', 'ZeroDivisionError', 'NameError', 'AssertionError', 'RuntimeError'].forEach(en => {
      b[en] = makeBuiltin(en, ([msg]) => new PyError(en, msg !== undefined ? pyStr(msg) : ''));
      b[en].__excName = en;
    });

    return b;
  }

  // ============================================================
  // 6. ÉVALUATEUR D'AST (AVEC PROTECTION BOUCLE INFINIE & RÉCURSION)
  // ============================================================

  function createInterpreter(options = {}) {
    const ctx = {
      steps: 0,
      maxSteps: options.maxSteps || 450000,
      depth: 0,
      maxDepth: options.maxDepth || 450,
      stdout: '',
      inputs: options.inputs ? options.inputs.slice() : [],
      seed: options.seed !== undefined ? options.seed : 42
    };

    const modules = createModules(ctx);
    const rootEnv = new Env(null);
    const builtins = createBuiltins(ctx, callCallable);
    Object.assign(rootEnv.vars, builtins);

    function tick(line) {
      ctx.steps++;
      if (ctx.steps > ctx.maxSteps) {
        throw new PyError(
          'TimeoutError',
          `Limite de ${ctx.maxSteps.toLocaleString('fr-FR')} opérations dépassée (ligne ${line || '?'})`,
          line,
          null,
          `Boucle infinie ou algorithme trop lent détecté ! Vérifiez que la condition de votre \`while\` finit bien par devenir fausse (pensez à incrémenter votre indice ou réduire votre intervalle de recherche).`
        );
      }
    }

    function applySlice(seq, sliceNode, env, line) {
      const len = typeof seq === 'string' ? seq.length : isTuple(seq) ? seq.items.length : seq.length;
      const step = sliceNode.step ? Math.trunc(pyToNum(evalExpr(sliceNode.step, env), line)) : 1;
      if (step === 0) throw new PyError('ValueError', 'slice step cannot be zero', line);
      let start = sliceNode.lower ? Math.trunc(pyToNum(evalExpr(sliceNode.lower, env), line)) : (step > 0 ? 0 : len - 1);
      let stop = sliceNode.upper ? Math.trunc(pyToNum(evalExpr(sliceNode.upper, env), line)) : (step > 0 ? len : -len - 1);

      if (start < 0) start += len;
      if (sliceNode.upper && stop < 0) stop += len;

      if (step > 0) {
        start = Math.max(0, Math.min(len, start));
        stop = Math.max(0, Math.min(len, stop));
      } else {
        start = Math.max(-1, Math.min(len - 1, start));
        stop = Math.max(-1, Math.min(len - 1, stop));
      }

      const items = [];
      if (step > 0) {
        for (let i = start; i < stop; i += step) items.push(isTuple(seq) ? seq.items[i] : seq[i]);
      } else {
        for (let i = start; i > stop; i += step) items.push(isTuple(seq) ? seq.items[i] : seq[i]);
      }
      if (typeof seq === 'string') return items.join('');
      if (isTuple(seq)) return makeTuple(items);
      return items;
    }

    function getAttr(obj, attr, line) {
      if (isModule(obj)) {
        if (attr in obj.exports) return obj.exports[attr];
        throw new PyError('AttributeError', `module '${obj.name}' has no attribute '${attr}'`, line);
      }
      if (isInstance(obj)) {
        if (Object.prototype.hasOwnProperty.call(obj.attrs, attr)) return obj.attrs[attr];
        let cls = obj.cls;
        while (cls) {
          if (cls.methods[attr]) {
            const m = cls.methods[attr];
            return makeBuiltin(attr, (args, kw, ln) => callCallable(m, [obj, ...args], kw, ln));
          }
          cls = cls.base;
        }
        throw new PyError('AttributeError', `'${obj.cls.name}' object has no attribute '${attr}'`, line);
      }
      if (Array.isArray(obj)) {
        switch (attr) {
          case 'append': return makeBuiltin('append', ([x]) => { obj.push(x); return null; });
          case 'extend': return makeBuiltin('extend', ([it], kw, ln) => { obj.push(...pyIterable(it, ln)); return null; });
          case 'insert': return makeBuiltin('insert', ([idx, x], kw, ln) => {
            let i = Math.trunc(pyToNum(idx, ln));
            if (i < 0) i = Math.max(0, obj.length + i);
            obj.splice(i, 0, x);
            return null;
          });
          case 'pop': return makeBuiltin('pop', (args, kw, ln) => {
            if (obj.length === 0) throw new PyError('IndexError', 'pop from empty list', ln, null, 'Impossible de faire `.pop()` sur une liste vide ! Vérifiez `if pile:` avant de dépiler.');
            if (args.length === 0) return obj.pop();
            let i = Math.trunc(pyToNum(args[0], ln));
            if (i < 0) i += obj.length;
            if (i < 0 || i >= obj.length) throw new PyError('IndexError', 'pop index out of range', ln);
            return obj.splice(i, 1)[0];
          });
          case 'remove': return makeBuiltin('remove', ([x], kw, ln) => {
            const idx = obj.findIndex(e => pyEq(e, x));
            if (idx === -1) throw new PyError('ValueError', 'list.remove(x): x not in list', ln);
            obj.splice(idx, 1);
            return null;
          });
          case 'clear': return makeBuiltin('clear', () => { obj.length = 0; return null; });
          case 'copy': return makeBuiltin('copy', () => obj.slice());
          case 'reverse': return makeBuiltin('reverse', () => { obj.reverse(); return null; });
          case 'count': return makeBuiltin('count', ([x]) => obj.filter(e => pyEq(e, x)).length);
          case 'index': return makeBuiltin('index', (args, kw, ln) => {
            const start = args.length > 1 ? Math.trunc(pyToNum(args[1], ln)) : 0;
            for (let i = start; i < obj.length; i++) if (pyEq(obj[i], args[0])) return i;
            throw new PyError('ValueError', `${pyRepr(args[0])} is not in list`, ln);
          });
          case 'sort': return makeBuiltin('sort', (args, kw, ln) => {
            const res = callCallable(builtins.sorted, [obj], kw, ln);
            obj.length = 0;
            obj.push(...res);
            return null;
          });
        }
      }
      if (isDeque(obj)) {
        switch (attr) {
          case 'append': return makeBuiltin('append', ([x]) => { obj.items.push(x); return null; });
          case 'appendleft': return makeBuiltin('appendleft', ([x]) => { obj.items.unshift(x); return null; });
          case 'pop': return makeBuiltin('pop', (a, k, ln) => {
            if (!obj.items.length) throw new PyError('IndexError', 'pop from an empty deque', ln);
            return obj.items.pop();
          });
          case 'popleft': return makeBuiltin('popleft', (a, k, ln) => {
            if (!obj.items.length) throw new PyError('IndexError', 'pop from an empty deque', ln);
            return obj.items.shift();
          });
          case 'extend': return makeBuiltin('extend', ([it], k, ln) => { obj.items.push(...pyIterable(it, ln)); return null; });
          case 'clear': return makeBuiltin('clear', () => { obj.items.length = 0; return null; });
        }
      }
      if (typeof obj === 'string') {
        switch (attr) {
          case 'lower': return makeBuiltin('lower', () => obj.toLowerCase());
          case 'upper': return makeBuiltin('upper', () => obj.toUpperCase());
          case 'strip': return makeBuiltin('strip', ([chars]) => {
            if (chars === undefined) return obj.trim();
            const re = new RegExp(`^[${chars.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}]+|[${chars.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}]+$`, 'g');
            return obj.replace(re, '');
          });
          case 'lstrip': return makeBuiltin('lstrip', () => obj.trimStart());
          case 'rstrip': return makeBuiltin('rstrip', () => obj.trimEnd());
          case 'split': return makeBuiltin('split', (args) => {
            if (args.length === 0 || args[0] === null) {
              const t = obj.trim();
              return t === '' ? [] : t.split(/\s+/);
            }
            const sep = String(args[0]);
            if (args.length > 1) {
              const maxs = args[1];
              const parts = obj.split(sep);
              if (parts.length <= maxs + 1) return parts;
              return [...parts.slice(0, maxs), parts.slice(maxs).join(sep)];
            }
            return obj.split(sep);
          });
          case 'join': return makeBuiltin('join', ([it], kw, ln) => {
            const arr = pyIterable(it, ln);
            for (const x of arr) {
              if (typeof x !== 'string') throw new PyError('TypeError', `sequence item: expected str instance, ${pyTypeName(x)} found`, ln, null,
                'Tous les éléments passés à `sep.join(...)` doivent être des chaînes (`str`). Utilisez `[str(x) for x in L]` si besoin.');
            }
            return arr.join(obj);
          });
          case 'replace': return makeBuiltin('replace', ([a, bb, count]) => {
            if (count === undefined) return obj.split(a).join(bb);
            let res = obj, c = 0;
            while (c < count && res.includes(a)) { res = res.replace(a, bb); c++; }
            return res;
          });
          case 'find': return makeBuiltin('find', ([sub, start]) => obj.indexOf(sub, start || 0));
          case 'index': return makeBuiltin('index', ([sub, start], kw, ln) => {
            const idx = obj.indexOf(sub, start || 0);
            if (idx === -1) throw new PyError('ValueError', 'substring not found', ln);
            return idx;
          });
          case 'count': return makeBuiltin('count', ([sub]) => {
            if (!sub) return obj.length + 1;
            let c = 0, p = 0;
            while ((p = obj.indexOf(sub, p)) !== -1) { c++; p += sub.length; }
            return c;
          });
          case 'startswith': return makeBuiltin('startswith', ([p]) => obj.startsWith(p));
          case 'endswith': return makeBuiltin('endswith', ([p]) => obj.endsWith(p));
          case 'isdigit': return makeBuiltin('isdigit', () => obj.length > 0 && /^\d+$/.test(obj));
          case 'isalpha': return makeBuiltin('isalpha', () => obj.length > 0 && /^[A-Za-z\u00C0-\u024F]+$/.test(obj));
          case 'isalnum': return makeBuiltin('isalnum', () => obj.length > 0 && /^[A-Za-z0-9\u00C0-\u024F]+$/.test(obj));
          case 'islower': return makeBuiltin('islower', () => obj.length > 0 && obj === obj.toLowerCase() && obj !== obj.toUpperCase());
          case 'isupper': return makeBuiltin('isupper', () => obj.length > 0 && obj === obj.toUpperCase() && obj !== obj.toLowerCase());
          case 'isspace': return makeBuiltin('isspace', () => obj.length > 0 && /^\s+$/.test(obj));
          case 'capitalize': return makeBuiltin('capitalize', () => obj ? obj[0].toUpperCase() + obj.slice(1).toLowerCase() : '');
          case 'title': return makeBuiltin('title', () => obj.replace(/\b\w/g, c => c.toUpperCase()));
          case 'zfill': return makeBuiltin('zfill', ([w]) => obj.padStart(w, '0'));
          case 'format': return makeBuiltin('format', (args) => {
            let idx = 0;
            return obj.replace(/\{(\d*)\}/g, (_, n) => pyStr(args[n === '' ? idx++ : Number(n)]));
          });
        }
      }
      if (isDict(obj)) {
        switch (attr) {
          case 'get': return makeBuiltin('get', ([k, def], kw, ln) => {
            const hk = pyHashKey(k, ln);
            return obj.map.has(hk) ? obj.map.get(hk).value : (def !== undefined ? def : null);
          });
          case 'keys': return makeBuiltin('keys', () => Array.from(obj.map.values()).map(e => e.key));
          case 'values': return makeBuiltin('values', () => Array.from(obj.map.values()).map(e => e.value));
          case 'items': return makeBuiltin('items', () => Array.from(obj.map.values()).map(e => makeTuple([e.key, e.value])));
          case 'pop': return makeBuiltin('pop', (args, kw, ln) => {
            const hk = pyHashKey(args[0], ln);
            if (obj.map.has(hk)) {
              const v = obj.map.get(hk).value;
              obj.map.delete(hk);
              return v;
            }
            if (args.length > 1) return args[1];
            throw new PyError('KeyError', pyRepr(args[0]), ln);
          });
          case 'setdefault': return makeBuiltin('setdefault', ([k, def], kw, ln) => {
            const hk = pyHashKey(k, ln);
            if (!obj.map.has(hk)) obj.map.set(hk, { key: k, value: def !== undefined ? def : null });
            return obj.map.get(hk).value;
          });
          case 'update': return makeBuiltin('update', ([other], kw, ln) => {
            if (isDict(other)) {
              for (const [hk, entry] of other.map.entries()) obj.map.set(hk, { key: entry.key, value: entry.value });
            }
            return null;
          });
          case 'copy': return makeBuiltin('copy', () => makeDict(Array.from(obj.map.values()).map(e => [e.key, e.value]), obj.defaultFactory));
          case 'clear': return makeBuiltin('clear', () => { obj.map.clear(); return null; });
        }
      }
      if (isSet(obj)) {
        switch (attr) {
          case 'add': return makeBuiltin('add', ([x], kw, ln) => { obj.map.set(pyHashKey(x, ln), x); return null; });
          case 'remove': return makeBuiltin('remove', ([x], kw, ln) => {
            const hk = pyHashKey(x, ln);
            if (!obj.map.has(hk)) throw new PyError('KeyError', pyRepr(x), ln);
            obj.map.delete(hk);
            return null;
          });
          case 'discard': return makeBuiltin('discard', ([x], kw, ln) => { obj.map.delete(pyHashKey(x, ln)); return null; });
          case 'pop': return makeBuiltin('pop', (a, kw, ln) => {
            if (obj.map.size === 0) throw new PyError('KeyError', 'pop from an empty set', ln);
            const [hk, val] = obj.map.entries().next().value;
            obj.map.delete(hk);
            return val;
          });
          case 'union': return makeBuiltin('union', ([other], kw, ln) => {
            const out = makeSet(Array.from(obj.map.values()));
            for (const x of pyIterable(other, ln)) out.map.set(pyHashKey(x, ln), x);
            return out;
          });
          case 'intersection': return makeBuiltin('intersection', ([other], kw, ln) => {
            const os = makeSet(pyIterable(other, ln));
            const out = makeSet([]);
            for (const [hk, v] of obj.map.entries()) if (os.map.has(hk)) out.map.set(hk, v);
            return out;
          });
          case 'difference': return makeBuiltin('difference', ([other], kw, ln) => {
            const os = makeSet(pyIterable(other, ln));
            const out = makeSet([]);
            for (const [hk, v] of obj.map.entries()) if (!os.map.has(hk)) out.map.set(hk, v);
            return out;
          });
          case 'update': return makeBuiltin('update', ([other], kw, ln) => {
            for (const x of pyIterable(other, ln)) obj.map.set(pyHashKey(x, ln), x);
            return null;
          });
          case 'copy': return makeBuiltin('copy', () => makeSet(Array.from(obj.map.values())));
          case 'clear': return makeBuiltin('clear', () => { obj.map.clear(); return null; });
        }
      }
      if (isTuple(obj)) {
        if (attr === 'count') return makeBuiltin('count', ([x]) => obj.items.filter(e => pyEq(e, x)).length);
        if (attr === 'index') return makeBuiltin('index', ([x], kw, ln) => {
          const i = obj.items.findIndex(e => pyEq(e, x));
          if (i === -1) throw new PyError('ValueError', 'tuple.index(x): x not in tuple', ln);
          return i;
        });
      }
      throw new PyError(
        'AttributeError',
        `'${pyTypeName(obj)}' object has no attribute '${attr}'`,
        line,
        null,
        `L'objet de type \`${pyTypeName(obj)}\` ne possède pas la méthode ou l'attribut \`.${attr}\`. Vérifiez le type de votre variable !`
      );
    }

    function callCallable(fn, args, kwargs, line) {
      tick(line);
      if (isFunc(fn) && fn.isBuiltin) {
        return fn.fn(args, kwargs, line);
      }
      if (isClass(fn)) {
        const inst = { __pyType: 'instance', cls: fn, attrs: Object.create(null) };
        let cls = fn;
        while (cls) {
          if (cls.methods['__init__']) {
            callCallable(cls.methods['__init__'], [inst, ...args], kwargs, line);
            break;
          }
          cls = cls.base;
        }
        return inst;
      }
      if (isFunc(fn)) {
        // Memoization check (@lru_cache)
        let memoKey = null;
        if (fn.memo) {
          memoKey = pyHashKey(makeTuple(args), line);
          if (fn.memo.has(memoKey)) return fn.memo.get(memoKey);
        }
        ctx.depth++;
        if (ctx.depth > ctx.maxDepth) {
          ctx.depth--;
          throw new PyError(
            'RecursionError',
            `maximum recursion depth exceeded in '${fn.name}'`,
            line,
            null,
            `Profondeur maximale de récursion dépassée dans \`${fn.name}\` ! Vérifiez votre cas de base (condition d'arrêt) et assurez-vous que chaque appel récursif se rapproche bien du cas de base.`
          );
        }
        try {
          const localEnv = new Env(fn.env, true);
          // Bind positional & keyword args
          const bound = new Set();
          for (let i = 0; i < fn.params.length; i++) {
            const pname = fn.params[i];
            if (i < args.length) {
              localEnv.vars[pname] = args[i];
              bound.add(pname);
            } else if (Object.prototype.hasOwnProperty.call(kwargs, pname)) {
              localEnv.vars[pname] = kwargs[pname];
              bound.add(pname);
            } else if (Object.prototype.hasOwnProperty.call(fn.defaults, pname)) {
              localEnv.vars[pname] = fn.defaults[pname];
              bound.add(pname);
            } else {
              throw new PyError(
                'TypeError',
                `${fn.name}() missing required positional argument: '${pname}'`,
                line,
                null,
                `Il manque l'argument \`${pname}\` lors de l'appel à \`${fn.name}(...)\`.`
              );
            }
          }
          if (fn.vararg) {
            localEnv.vars[fn.vararg] = makeTuple(args.slice(fn.params.length));
          } else if (args.length > fn.params.length) {
            throw new PyError(
              'TypeError',
              `${fn.name}() takes ${fn.params.length} positional argument(s) but ${args.length} were given`,
              line,
              null,
              `La fonction \`${fn.name}\` attend ${fn.params.length} argument(s), mais ${args.length} lui ont été passés.`
            );
          }
          if (fn.kwarg) {
            const extra = [];
            for (const k of Object.keys(kwargs)) if (!bound.has(k)) extra.push([k, kwargs[k]]);
            localEnv.vars[fn.kwarg] = makeDict(extra);
          }

          let result = null;
          if (fn.isLambda) {
            result = evalExpr(fn.body, localEnv);
          } else {
            const sig = execBlock(fn.body, localEnv);
            if (sig instanceof ReturnSignal) result = sig.value;
          }
          if (fn.memo && memoKey !== null) fn.memo.set(memoKey, result);
          return result;
        } finally {
          ctx.depth--;
        }
      }
      throw new PyError(
        'TypeError',
        `'${pyTypeName(fn)}' object is not callable`,
        line,
        null,
        `Vous essayez d'appeler avec \`(...)\` un objet de type \`${pyTypeName(fn)}\` qui n'est pas une fonction. Si vous vouliez accéder à un élément de liste, utilisez des crochets \`L[i]\` et non des parenthèses \`L(i)\` !`
      );
    }

    function assignTarget(target, value, env, line) {
      if (target.type === 'Name') {
        env.set(target.id, value);
        return;
      }
      if (target.type === 'Tuple' || target.type === 'List') {
        const items = pyIterable(value, line);
        const starIdx = target.items.findIndex(it => it.type === 'Starred');
        if (starIdx === -1) {
          if (items.length !== target.items.length) {
            throw new PyError(
              'ValueError',
              `not enough/too many values to unpack (expected ${target.items.length}, got ${items.length})`,
              line,
              null,
              `Déballage impossible : ${target.items.length} variables à gauche, mais ${items.length} valeurs à droite.`
            );
          }
          for (let i = 0; i < target.items.length; i++) {
            assignTarget(target.items[i], items[i], env, line);
          }
        } else {
          const before = starIdx;
          const after = target.items.length - starIdx - 1;
          if (items.length < before + after) {
            throw new PyError('ValueError', 'not enough values to unpack', line);
          }
          for (let i = 0; i < before; i++) assignTarget(target.items[i], items[i], env, line);
          assignTarget(target.items[starIdx].value, items.slice(before, items.length - after), env, line);
          for (let i = 0; i < after; i++) assignTarget(target.items[starIdx + 1 + i], items[items.length - after + i], env, line);
        }
        return;
      }
      if (target.type === 'Subscript') {
        const obj = evalExpr(target.value, env);
        if (target.slice.type === 'Slice') {
          if (!Array.isArray(obj)) throw new PyError('TypeError', `'${pyTypeName(obj)}' does not support slice assignment`, line);
          const lo = target.slice.lower ? Math.trunc(pyToNum(evalExpr(target.slice.lower, env), line)) : 0;
          const hi = target.slice.upper ? Math.trunc(pyToNum(evalExpr(target.slice.upper, env), line)) : obj.length;
          const s = lo < 0 ? Math.max(0, obj.length + lo) : Math.min(obj.length, lo);
          const e = hi < 0 ? Math.max(0, obj.length + hi) : Math.min(obj.length, hi);
          obj.splice(s, Math.max(0, e - s), ...pyIterable(value, line));
          return;
        }
        const key = evalExpr(target.slice, env);
        if (Array.isArray(obj)) {
          let idx = Math.trunc(pyToNum(key, line));
          if (idx < 0) idx += obj.length;
          if (idx < 0 || idx >= obj.length) {
            throw new PyError('IndexError', `list assignment index out of range (${idx} pour taille ${obj.length})`, line, null,
              `L'indice ${idx} est hors limites pour une liste de taille ${obj.length} (indices valides : 0 à ${obj.length - 1}). Pour ajouter en fin de liste, utilisez \`L.append(...)\`.`);
          }
          obj[idx] = value;
          return;
        }
        if (isDict(obj)) {
          obj.map.set(pyHashKey(key, line), { key, value });
          return;
        }
        throw new PyError('TypeError', `'${pyTypeName(obj)}' object does not support item assignment`, line, null,
          `Un objet de type \`${pyTypeName(obj)}\` est immuable : on ne peut pas modifier un élément avec \`obj[i] = ...\` (par exemple les \`str\` et \`tuple\` sont immuables en Python).`);
      }
      if (target.type === 'Attr') {
        const obj = evalExpr(target.value, env);
        if (isInstance(obj)) {
          obj.attrs[target.attr] = value;
          return;
        }
        throw new PyError('AttributeError', `cannot set attribute '${target.attr}' on '${pyTypeName(obj)}'`, line);
      }
      throw new PyError('SyntaxError', 'cannot assign to expression', line);
    }

    function evalBinOp(op, a, b, line) {
      if (op === '+') {
        if (typeof a === 'string' && typeof b === 'string') return a + b;
        if (Array.isArray(a) && Array.isArray(b)) return a.concat(b);
        if (isTuple(a) && isTuple(b)) return makeTuple(a.items.concat(b.items));
        if ((typeof a === 'number' || typeof a === 'boolean') && (typeof b === 'number' || typeof b === 'boolean')) {
          return Number(a) + Number(b);
        }
        throw new PyError('TypeError', `unsupported operand type(s) for +: '${pyTypeName(a)}' and '${pyTypeName(b)}'`, line, null,
          `Impossible d'additionner/concaténer un \`${pyTypeName(a)}\` avec un \`${pyTypeName(b)}\`. Par exemple, convertissez un nombre en texte avec \`str(n)\` avant de le concaténer à une chaîne.`);
      }
      if (op === '*') {
        if (typeof a === 'string' && (typeof b === 'number' || typeof b === 'boolean')) return Number(b) <= 0 ? '' : a.repeat(Math.trunc(Number(b)));
        if ((typeof a === 'number' || typeof a === 'boolean') && typeof b === 'string') return Number(a) <= 0 ? '' : b.repeat(Math.trunc(Number(a)));
        if (Array.isArray(a) && (typeof b === 'number' || typeof b === 'boolean')) {
          const n = Math.trunc(Number(b));
          const out = [];
          for (let i = 0; i < n; i++) out.push(...a);
          return out;
        }
        if ((typeof a === 'number' || typeof a === 'boolean') && Array.isArray(b)) {
          const n = Math.trunc(Number(a));
          const out = [];
          for (let i = 0; i < n; i++) out.push(...b);
          return out;
        }
        if (isTuple(a) && (typeof b === 'number' || typeof b === 'boolean')) {
          const n = Math.trunc(Number(b));
          const out = [];
          for (let i = 0; i < n; i++) out.push(...a.items);
          return makeTuple(out);
        }
        return pyToNum(a, line) * pyToNum(b, line);
      }
      if (op === '-') {
        if (isSet(a) && isSet(b)) {
          const out = makeSet([]);
          for (const [hk, v] of a.map.entries()) if (!b.map.has(hk)) out.map.set(hk, v);
          return out;
        }
        return pyToNum(a, line) - pyToNum(b, line);
      }
      if (op === '|') {
        if (isSet(a) && isSet(b)) {
          const out = makeSet(Array.from(a.map.values()));
          for (const [hk, v] of b.map.entries()) out.map.set(hk, v);
          return out;
        }
        return Math.trunc(pyToNum(a, line)) | Math.trunc(pyToNum(b, line));
      }
      if (op === '&') {
        if (isSet(a) && isSet(b)) {
          const out = makeSet([]);
          for (const [hk, v] of a.map.entries()) if (b.map.has(hk)) out.map.set(hk, v);
          return out;
        }
        return Math.trunc(pyToNum(a, line)) & Math.trunc(pyToNum(b, line));
      }
      if (op === '^') {
        if (isSet(a) && isSet(b)) {
          const out = makeSet([]);
          for (const [hk, v] of a.map.entries()) if (!b.map.has(hk)) out.map.set(hk, v);
          for (const [hk, v] of b.map.entries()) if (!a.map.has(hk)) out.map.set(hk, v);
          return out;
        }
        return Math.trunc(pyToNum(a, line)) ^ Math.trunc(pyToNum(b, line));
      }
      if (op === '/') {
        const nb = pyToNum(b, line);
        if (nb === 0) throw new PyError('ZeroDivisionError', 'division by zero', line, null,
          'Division par zéro ! Vérifiez les cas limites où le dénominateur peut valoir 0 (liste vide, dérivée nulle dans Newton, etc.).');
        return pyToNum(a, line) / nb;
      }
      if (op === '//') {
        const nb = pyToNum(b, line);
        if (nb === 0) throw new PyError('ZeroDivisionError', 'integer division or modulo by zero', line, null,
          'Division euclidienne par zéro ! Vérifiez que le diviseur est non nul.');
        return Math.floor(pyToNum(a, line) / nb);
      }
      if (op === '%') {
        const na = pyToNum(a, line), nb = pyToNum(b, line);
        if (nb === 0) throw new PyError('ZeroDivisionError', 'integer division or modulo by zero', line, null,
          'Modulo par zéro impossible !');
        return na - Math.floor(na / nb) * nb;
      }
      if (op === '**') return Math.pow(pyToNum(a, line), pyToNum(b, line));
      if (op === '<<') return Math.trunc(pyToNum(a, line)) << Math.trunc(pyToNum(b, line));
      if (op === '>>') return Math.trunc(pyToNum(a, line)) >> Math.trunc(pyToNum(b, line));
      throw new PyError('RuntimeError', `Opérateur inconnu: ${op}`, line);
    }

    function evalIn(needle, haystack, line) {
      if (typeof haystack === 'string') {
        if (typeof needle !== 'string') throw new PyError('TypeError', `'in <string>' requires string as left operand`, line);
        return haystack.includes(needle);
      }
      if (Array.isArray(haystack)) return haystack.some(e => pyEq(e, needle));
      if (isTuple(haystack) || isDeque(haystack)) return haystack.items.some(e => pyEq(e, needle));
      if (isDict(haystack) || isSet(haystack)) return haystack.map.has(pyHashKey(needle, line));
      if (isRange(haystack)) {
        if (typeof needle !== 'number' || !Number.isInteger(needle)) return false;
        if (haystack.step > 0) {
          return needle >= haystack.start && needle < haystack.stop && ((needle - haystack.start) % haystack.step === 0);
        }
        return needle <= haystack.start && needle > haystack.stop && ((haystack.start - needle) % (-haystack.step) === 0);
      }
      throw new PyError('TypeError', `argument of type '${pyTypeName(haystack)}' is not iterable`, line);
    }

    function evalCompClauses(clauses, idx, env, emit, line) {
      if (idx === clauses.length) {
        emit(env);
        return;
      }
      const cl = clauses[idx];
      const items = pyIterable(evalExpr(cl.iter, env), line);
      for (const item of items) {
        tick(line);
        assignTarget(cl.target, item, env, line);
        let ok = true;
        for (const cond of cl.ifs) {
          if (!pyTruthy(evalExpr(cond, env))) { ok = false; break; }
        }
        if (ok) evalCompClauses(clauses, idx + 1, env, emit, line);
      }
    }

    function evalExpr(node, env) {
      tick(node.line);
      switch (node.type) {
        case 'Const': return node.value;
        case 'Name': return env.get(node.id, node.line);
        case 'List': return node.items.map(it => evalExpr(it, env));
        case 'Tuple': return makeTuple(node.items.map(it => evalExpr(it, env)));
        case 'Set': return makeSet(node.items.map(it => evalExpr(it, env)));
        case 'Dict': {
          const entries = [];
          for (let i = 0; i < node.keys.length; i++) {
            entries.push([evalExpr(node.keys[i], env), evalExpr(node.values[i], env)]);
          }
          return makeDict(entries);
        }
        case 'FString': {
          let out = '';
          for (const part of node.parts) {
            if (part.kind === 'lit') out += part.value;
            else {
              const val = evalExpr(part.expr, env);
              if (part.fmt) {
                const m = part.fmt.match(/^\.(\d+)f$/);
                if (m && typeof val === 'number') out += val.toFixed(Number(m[1]));
                else out += pyStr(val);
              } else {
                out += pyStr(val);
              }
            }
          }
          return out;
        }
        case 'ListComp': {
          const compEnv = new Env(env);
          const out = [];
          evalCompClauses(node.clauses, 0, compEnv, (e) => out.push(evalExpr(node.elt, e)), node.line);
          return out;
        }
        case 'SetComp': {
          const compEnv = new Env(env);
          const out = makeSet([]);
          evalCompClauses(node.clauses, 0, compEnv, (e) => {
            const v = evalExpr(node.elt, e);
            out.map.set(pyHashKey(v, node.line), v);
          }, node.line);
          return out;
        }
        case 'DictComp': {
          const compEnv = new Env(env);
          const out = makeDict([]);
          evalCompClauses(node.clauses, 0, compEnv, (e) => {
            const k = evalExpr(node.key, e);
            const v = evalExpr(node.value, e);
            out.map.set(pyHashKey(k, node.line), { key: k, value: v });
          }, node.line);
          return out;
        }
        case 'UnaryOp': {
          const v = evalExpr(node.operand, env);
          if (node.op === 'not') return !pyTruthy(v);
          if (node.op === '-') return -pyToNum(v, node.line);
          if (node.op === '+') return +pyToNum(v, node.line);
          if (node.op === '~') return ~Math.trunc(pyToNum(v, node.line));
          break;
        }
        case 'BinOp': {
          const l = evalExpr(node.left, env);
          const r = evalExpr(node.right, env);
          return evalBinOp(node.op, l, r, node.line);
        }
        case 'BoolOp': {
          const l = evalExpr(node.left, env);
          if (node.op === 'or') return pyTruthy(l) ? l : evalExpr(node.right, env);
          if (node.op === 'and') return !pyTruthy(l) ? l : evalExpr(node.right, env);
          break;
        }
        case 'Ternary': {
          return pyTruthy(evalExpr(node.test, env)) ? evalExpr(node.body, env) : evalExpr(node.orelse, env);
        }
        case 'Compare': {
          let left = evalExpr(node.left, env);
          for (let i = 0; i < node.ops.length; i++) {
            const op = node.ops[i];
            const right = evalExpr(node.comparators[i], env);
            let ok = false;
            if (op === '==') ok = pyEq(left, right);
            else if (op === '!=') ok = !pyEq(left, right);
            else if (op === '<') ok = pyCompare(left, right, node.line) < 0;
            else if (op === '<=') ok = pyCompare(left, right, node.line) <= 0;
            else if (op === '>') ok = pyCompare(left, right, node.line) > 0;
            else if (op === '>=') ok = pyCompare(left, right, node.line) >= 0;
            else if (op === 'in') ok = evalIn(left, right, node.line);
            else if (op === 'not in') ok = !evalIn(left, right, node.line);
            else if (op === 'is') ok = left === right;
            else if (op === 'is not') ok = left !== right;
            if (!ok) return false;
            left = right;
          }
          return true;
        }
        case 'Subscript': {
          const obj = evalExpr(node.value, env);
          if (node.slice.type === 'Slice') {
            if (typeof obj === 'string' || Array.isArray(obj) || isTuple(obj)) {
              return applySlice(obj, node.slice, env, node.line);
            }
            throw new PyError('TypeError', `'${pyTypeName(obj)}' object is not subscriptable`, node.line);
          }
          const key = evalExpr(node.slice, env);
          if (typeof obj === 'string' || Array.isArray(obj) || isTuple(obj) || isDeque(obj)) {
            const arr = isTuple(obj) || isDeque(obj) ? obj.items : obj;
            let idx = Math.trunc(pyToNum(key, node.line));
            if (idx < 0) idx += arr.length;
            if (idx < 0 || idx >= arr.length) {
              throw new PyError(
                'IndexError',
                `${pyTypeName(obj)} index out of range (indice ${key} pour taille ${arr.length})`,
                node.line,
                null,
                `Indice hors bornes : vous accédez à l'indice \`${key}\` alors que la séquence a une taille de \`${arr.length}\` (indices valides : \`0\` à \`${Math.max(0, arr.length - 1)}\`). Vérifiez vos bornes de boucle \`range(...)\` (attention à \`i + 1\` en fin de liste !).`
              );
            }
            return arr[idx];
          }
          if (isRange(obj)) {
            let idx = Math.trunc(pyToNum(key, node.line));
            const len = rangeLength(obj);
            if (idx < 0) idx += len;
            if (idx < 0 || idx >= len) throw new PyError('IndexError', 'range object index out of range', node.line);
            return obj.start + idx * obj.step;
          }
          if (isDict(obj)) {
            const hk = pyHashKey(key, node.line);
            if (obj.map.has(hk)) return obj.map.get(hk).value;
            if (obj.defaultFactory) {
              const defVal = callCallable(obj.defaultFactory, [], {}, node.line);
              obj.map.set(hk, { key, value: defVal });
              return defVal;
            }
            throw new PyError(
              'KeyError',
              pyRepr(key),
              node.line,
              null,
              `La clé \`${pyRepr(key)}\` n'existe pas dans le dictionnaire. Utilisez \`if cle in d:\` avant d'y accéder, ou utilisez \`d.get(cle, valeur_par_defaut)\`.`
            );
          }
          throw new PyError('TypeError', `'${pyTypeName(obj)}' object is not subscriptable`, node.line, null,
            `Impossible d'indexer un objet de type \`${pyTypeName(obj)}\` avec \`[...]\`.`);
        }
        case 'Attr': {
          const obj = evalExpr(node.value, env);
          return getAttr(obj, node.attr, node.line);
        }
        case 'Call': {
          const fn = evalExpr(node.func, env);
          const args = [];
          for (const a of node.args) {
            if (a.type === 'Starred') args.push(...pyIterable(evalExpr(a.value, env), node.line));
            else args.push(evalExpr(a, env));
          }
          const kwargs = Object.create(null);
          for (const kw of node.kwargs) kwargs[kw.name] = evalExpr(kw.value, env);
          return callCallable(fn, args, kwargs, node.line);
        }
        case 'Lambda': {
          const defs = Object.create(null);
          for (const k of Object.keys(node.defaults)) defs[k] = evalExpr(node.defaults[k], env);
          return {
            __pyType: 'function',
            name: '<lambda>',
            params: node.params,
            defaults: defs,
            vararg: null,
            kwarg: null,
            body: node.expr,
            env,
            isLambda: true
          };
        }
      }
      throw new PyError('RuntimeError', `Nœud AST non géré: ${node.type}`, node.line);
    }

    function execBlock(stmts, env) {
      for (const stmt of stmts) {
        const sig = execStmt(stmt, env);
        if (sig) return sig;
      }
      return null;
    }

    function execStmt(node, env) {
      tick(node.line);
      switch (node.type) {
        case 'Block': return execBlock(node.body, env);
        case 'Pass': return null;
        case 'Break': return new BreakSignal();
        case 'Continue': return new ContinueSignal();
        case 'Return': return new ReturnSignal(node.value ? evalExpr(node.value, env) : null);
        case 'ExprStmt': evalExpr(node.expr, env); return null;
        case 'Global': node.names.forEach(n => env.globals.add(n)); return null;
        case 'Nonlocal': node.names.forEach(n => env.nonlocals.add(n)); return null;
        case 'Assign': {
          const val = evalExpr(node.value, env);
          for (const t of node.targets) assignTarget(t, val, env, node.line);
          return null;
        }
        case 'AugAssign': {
          const cur = evalExpr(node.target, env);
          const rhs = evalExpr(node.value, env);
          if (node.op === '+' && Array.isArray(cur)) {
            cur.push(...pyIterable(rhs, node.line));
            return null;
          }
          const res = evalBinOp(node.op, cur, rhs, node.line);
          assignTarget(node.target, res, env, node.line);
          return null;
        }
        case 'Del': {
          if (node.target.type === 'Name') {
            delete env.vars[node.target.id];
          } else if (node.target.type === 'Subscript') {
            const obj = evalExpr(node.target.value, env);
            const key = evalExpr(node.target.slice, env);
            if (Array.isArray(obj)) {
              let i = Math.trunc(pyToNum(key, node.line));
              if (i < 0) i += obj.length;
              obj.splice(i, 1);
            } else if (isDict(obj)) {
              obj.map.delete(pyHashKey(key, node.line));
            }
          }
          return null;
        }
        case 'If': {
          if (pyTruthy(evalExpr(node.test, env))) return execBlock(node.body, env);
          for (const el of node.elifs) {
            if (pyTruthy(evalExpr(el.test, env))) return execBlock(el.body, env);
          }
          if (node.orelse.length) return execBlock(node.orelse, env);
          return null;
        }
        case 'While': {
          let broke = false;
          while (pyTruthy(evalExpr(node.test, env))) {
            tick(node.line);
            const sig = execBlock(node.body, env);
            if (sig instanceof BreakSignal) { broke = true; break; }
            if (sig instanceof ContinueSignal) continue;
            if (sig instanceof ReturnSignal) return sig;
          }
          if (!broke && node.orelse.length) return execBlock(node.orelse, env);
          return null;
        }
        case 'For': {
          const iterVal = evalExpr(node.iter, env);
          let broke = false;
          if (Array.isArray(iterVal)) {
            for (let idx = 0; idx < iterVal.length; idx++) {
              tick(node.line);
              assignTarget(node.target, iterVal[idx], env, node.line);
              const sig = execBlock(node.body, env);
              if (sig instanceof BreakSignal) { broke = true; break; }
              if (sig instanceof ContinueSignal) continue;
              if (sig instanceof ReturnSignal) return sig;
            }
          } else {
            const items = pyIterable(iterVal, node.line);
            for (const item of items) {
              tick(node.line);
              assignTarget(node.target, item, env, node.line);
              const sig = execBlock(node.body, env);
              if (sig instanceof BreakSignal) { broke = true; break; }
              if (sig instanceof ContinueSignal) continue;
              if (sig instanceof ReturnSignal) return sig;
            }
          }
          if (!broke && node.orelse.length) return execBlock(node.orelse, env);
          return null;
        }
        case 'FuncDef': {
          const defs = Object.create(null);
          for (const k of Object.keys(node.defaults)) defs[k] = evalExpr(node.defaults[k], env);
          let fn = {
            __pyType: 'function',
            name: node.name,
            params: node.params,
            defaults: defs,
            vararg: node.vararg,
            kwarg: node.kwarg,
            body: node.body,
            env,
            isLambda: false
          };
          if (node.decorators && node.decorators.length) {
            for (let i = node.decorators.length - 1; i >= 0; i--) {
              const dec = evalExpr(node.decorators[i], env);
              fn = callCallable(dec, [fn], {}, node.line);
            }
          }
          env.set(node.name, fn);
          return null;
        }
        case 'ClassDef': {
          const base = node.base ? evalExpr(node.base, env) : null;
          const clsEnv = new Env(env);
          execBlock(node.body, clsEnv);
          const methods = Object.create(null);
          for (const k of Object.keys(clsEnv.vars)) methods[k] = clsEnv.vars[k];
          env.set(node.name, { __pyType: 'class', name: node.name, base, methods });
          return null;
        }
        case 'Import': {
          for (const imp of node.imports) {
            const m = modules[imp.mod];
            if (!m) {
              throw new PyError('ModuleNotFoundError', `No module named '${imp.mod}'`, node.line, null,
                `Le module \`${imp.mod}\` n'est pas disponible dans cet environnement embarqué. Modules disponibles : \`math\`, \`heapq\`, \`collections\`, \`random\`, \`bisect\`, \`copy\`, \`functools\`.`);
            }
            env.set(imp.alias, m);
          }
          return null;
        }
        case 'FromImport': {
          const m = modules[node.mod];
          if (!m) {
            throw new PyError('ModuleNotFoundError', `No module named '${node.mod}'`, node.line, null,
              `Module \`${node.mod}\` non disponible. Utilisez \`math\`, \`heapq\`, \`collections\`, \`random\`, \`bisect\`, \`copy\` ou \`functools\`.`);
          }
          for (const item of node.names) {
            if (item.name === '*') {
              for (const k of Object.keys(m.exports)) env.set(k, m.exports[k]);
            } else {
              if (!(item.name in m.exports)) {
                throw new PyError('ImportError', `cannot import name '${item.name}' from '${node.mod}'`, node.line);
              }
              env.set(item.alias, m.exports[item.name]);
            }
          }
          return null;
        }
        case 'Assert': {
          if (!pyTruthy(evalExpr(node.test, env))) {
            const msg = node.msg ? pyStr(evalExpr(node.msg, env)) : 'Assertion échouée';
            throw new PyError('AssertionError', msg, node.line, null, `L'assertion \`assert\` à la ligne ${node.line} a échoué : ${msg}`);
          }
          return null;
        }
        case 'Raise': {
          if (!node.value) throw new PyError('RuntimeError', 'Exception levée', node.line);
          const v = evalExpr(node.value, env);
          if (v instanceof PyError) { v.line = v.line || node.line; throw v; }
          throw new PyError('RuntimeError', pyStr(v), node.line);
        }
        case 'Try': {
          let err = null;
          let sig = null;
          try {
            sig = execBlock(node.body, env);
          } catch (e) {
            if (e instanceof PyError) err = e;
            else throw e;
          }
          if (err) {
            let handled = false;
            for (const h of node.handlers) {
              let matches = true;
              if (h.excType) {
                const et = evalExpr(h.excType, env);
                const targetName = et && et.__excName ? et.__excName : 'Exception';
                matches = targetName === 'Exception' || targetName === err.pyType;
              }
              if (matches) {
                if (h.excName) env.set(h.excName, err.message);
                sig = execBlock(h.body, env);
                handled = true;
                break;
              }
            }
            if (!handled) {
              if (node.finalbody.length) execBlock(node.finalbody, env);
              throw err;
            }
          } else if (node.orelse.length && !sig) {
            sig = execBlock(node.orelse, env);
          }
          if (node.finalbody.length) execBlock(node.finalbody, env);
          return sig;
        }
      }
      return null;
    }

    return {
      ctx,
      env: rootEnv,
      run(code) {
        const ast = parse(code);
        execBlock(ast.body, rootEnv);
        return { stdout: ctx.stdout, steps: ctx.steps, env: rootEnv };
      },
      call(fnName, pyArgs, pyKwargs = {}) {
        const fn = rootEnv.vars[fnName];
        if (!fn) return undefined;
        return callCallable(fn, pyArgs, pyKwargs, null);
      }
    };
  }

  // ============================================================
  // 7. CORRECTEUR AUTOMATIQUE & EXPLICATEUR PÉDAGOGIQUE
  // ============================================================

  function approxEqual(a, b, tol) {
    if (typeof a === 'number' && typeof b === 'number') {
      if (a === b) return true;
      if (!Number.isFinite(a) || !Number.isFinite(b)) return a === b;
      return Math.abs(a - b) <= tol * Math.max(1, Math.abs(b));
    }
    if (Array.isArray(a) && Array.isArray(b)) {
      if (a.length !== b.length) return false;
      for (let i = 0; i < a.length; i++) if (!approxEqual(a[i], b[i], tol)) return false;
      return true;
    }
    if (isTuple(a) && isTuple(b)) {
      if (a.items.length !== b.items.length) return false;
      for (let i = 0; i < a.items.length; i++) if (!approxEqual(a.items[i], b.items[i], tol)) return false;
      return true;
    }
    return pyEq(a, b);
  }

  function explainMismatch(got, expected, stdout, expectedPy, exercise) {
    // Case 1: Student used print() instead of return!
    if (got === null && expectedPy !== null && stdout.trim() !== '') {
      const cleaned = stdout.trim();
      if (cleaned === pyStr(expectedPy) || cleaned === pyRepr(expectedPy)) {
        return `Piège classique ! Votre fonction a affiché \`${cleaned}\` avec \`print(...)\` mais a renvoyé \`None\`. Remplacez \`print(...)\` par \`return ...\` pour que le programme puisse récupérer le résultat.`;
      }
      return `Votre fonction renvoie \`None\` (elle n'a probablement pas d'instruction \`return\` sur ce chemin d'exécution) alors qu'elle a affiché \`${cleaned}\` dans la console.`;
    }
    if (got === null && expectedPy !== null) {
      return `Votre fonction renvoie \`None\`. Vérifiez que vous avez bien écrit \`return ...\` à la fin de votre fonction (et dans toutes les branches \`if/else\`).`;
    }
    // Case 2: Type mismatch (e.g. list vs tuple, str vs int, bool vs int)
    if (pyTypeName(got) !== pyTypeName(expectedPy)) {
      if ((Array.isArray(got) && isTuple(expectedPy)) || (isTuple(got) && Array.isArray(expectedPy))) {
        const eqItems = pyEq(Array.isArray(got) ? makeTuple(got) : got.items, expectedPy);
        if (eqItems) {
          return `Les valeurs sont justes, mais le type diffère : vous avez renvoyé un \`${pyTypeName(got)}\` au lieu d'un \`${pyTypeName(expectedPy)}\` !`;
        }
      }
      if (typeof got === 'string' && typeof expectedPy === 'number' && Number(got) === expectedPy) {
        return `Vous avez renvoyé la chaîne \`'${got}'\` au lieu du nombre \`${expectedPy}\` (attention aux guillemets ou à \`str()\`).`;
      }
      if (typeof got === 'number' && typeof expectedPy === 'boolean') {
        return `La fonction doit renvoyer un booléen (\`True\` ou \`False\`), pas le nombre \`${got}\`.`;
      }
      return `Type inattendu : votre code renvoie un \`${pyTypeName(got)}\` (\`${pyRepr(got)}\`) au lieu d'un \`${pyTypeName(expectedPy)}\` (\`${pyRepr(expectedPy)}\`).`;
    }
    // Case 3: Off-by-one error on numbers
    if (typeof got === 'number' && typeof expectedPy === 'number') {
      if (Math.abs(got - expectedPy) === 1) {
        return `Erreur d'une unité (off-by-one) : vous obtenez \`${got}\` au lieu de \`${expectedPy}\`. Vérifiez vos bornes (\`range(n)\` s'arrête à \`n - 1\`, \`<\` vs \`<=\`, ou votre valeur initiale).`;
      }
      if (got === -expectedPy && expectedPy !== 0) {
        return `Erreur de signe ! Vous obtenez \`${got}\` au lieu de \`${expectedPy}\`. Vérifiez un signe \`-\` ou l'ordre d'une soustraction.`;
      }
    }
    // Case 4: Same elements in wrong order (lists)
    if (Array.isArray(got) && Array.isArray(expectedPy)) {
      if (got.length !== expectedPy.length) {
        return `La liste renvoyée a une taille de ${got.length} au lieu de ${expectedPy.length}. Vérifiez vos conditions d'ajout ou vos indices de découpage (slicing).`;
      }
      const rev = got.slice().reverse();
      if (pyEq(rev, expectedPy)) {
        return `Votre liste est exactement dans l'ordre inverse de celui attendu ! Vérifiez le sens de parcours ou utilisez \`.reverse()\` / \`[::-1]\`.`;
      }
    }
    return exercise && exercise.hint
      ? `Résultat incorrect : obtenu \`${pyRepr(got)}\` au lieu de \`${pyRepr(expectedPy)}\`. Indice : ${exercise.hint}`
      : `Résultat incorrect : votre code renvoie \`${pyRepr(got)}\` alors que la valeur attendue est \`${pyRepr(expectedPy)}\`. Tracez votre algorithme à la main sur cette petite entrée !`;
  }

  function gradeExercise(code, exercise, options = {}) {
    const startTime = Date.now();
    // Step 1: Parse & execute module-level code
    let interp;
    try {
      interp = createInterpreter({ maxSteps: options.maxSteps || 450000, seed: 42 });
      interp.run(code);
    } catch (e) {
      const err = e instanceof PyError ? e : new PyError('RuntimeError', e.message);
      return {
        passed: false,
        passedCount: 0,
        totalCount: (exercise.tests || []).length,
        compileError: {
          type: err.pyType,
          message: err.message,
          line: err.line,
          explanation: err.explanation || `Erreur \`${err.pyType}\` : ${err.message}`
        },
        stdout: interp ? interp.ctx.stdout : '',
        results: [],
        totalSteps: interp ? interp.ctx.steps : 0,
        elapsedMs: Date.now() - startTime
      };
    }

    const fnName = exercise.fn;
    if (fnName && !interp.env.vars[fnName]) {
      const definedFns = Object.keys(interp.env.vars).filter(k => isFunc(interp.env.vars[k]) && !interp.env.vars[k].isBuiltin);
      const closest = findClosestName(fnName, definedFns);
      const tip = closest
        ? `La fonction attendue s'appelle \`${fnName}\`, mais vous avez défini \`${closest}\`. Renommez-la exactement en \`def ${fnName}(...):\`.`
        : `Aucune fonction nommée \`${fnName}\` n'a été trouvée. Vérifiez la signature demandée : \`def ${fnName}(...):\`.`;
      return {
        passed: false,
        passedCount: 0,
        totalCount: (exercise.tests || []).length,
        compileError: {
          type: 'NameError',
          message: `Fonction '${fnName}' introuvable`,
          line: 1,
          explanation: tip
        },
        stdout: interp.ctx.stdout,
        results: [],
        totalSteps: interp.ctx.steps,
        elapsedMs: Date.now() - startTime
      };
    }

    // Step 2: Run each test case
    const results = [];
    let passedCount = 0;
    let totalSteps = interp.ctx.steps;
    const tests = exercise.tests || [];

    for (let i = 0; i < tests.length; i++) {
      const tc = tests[i];
      const beforeStdout = interp.ctx.stdout.length;
      const beforeSteps = interp.ctx.steps;
      // Reset step budget per test case so large suites don't accumulate unfairly
      interp.ctx.steps = 0;

      const pyArgs = (tc.args || []).map(jsToPy);
      const argsSnapshot = pyArgs.map(pyDeepCopy);
      const argsDisplay = pyArgs.map(pyRepr).join(', ');
      const callStr = tc.code ? tc.code : (fnName ? `${fnName}(${argsDisplay})` : (tc.label || `Test ${i + 1}`));

      try {
        let got;
        if (tc.code) {
          // Custom test expression / multi-statement snippet separated by ';'
          const sub = createInterpreter({ maxSteps: options.maxSteps || 450000, seed: 42 });
          const parts = tc.code.split(';').map(s => s.trim()).filter(Boolean);
          const lastExpr = parts.pop();
          const prelude = parts.length ? parts.join('\n') + '\n' : '';
          sub.run(code + '\n' + prelude + '__test_result__ = ' + lastExpr);
          got = sub.env.vars['__test_result__'];
          totalSteps += sub.ctx.steps;
          interp.ctx.steps = sub.ctx.steps;
        } else if (fnName) {
          got = interp.call(fnName, pyArgs);
          totalSteps += interp.ctx.steps;
        } else {
          got = interp.ctx.stdout.trim();
        }

        const testStdout = interp.ctx.stdout.slice(beforeStdout);
        const expectedPy = tc.expected !== undefined ? jsToPy(tc.expected) : null;
        let ok = false;

        if (typeof tc.check === 'function') {
          ok = !!tc.check(got, pyArgs, testStdout, { pyEq, pyToJs, approxEqual });
        } else if (exercise.inPlace && tc.expectedArg0 !== undefined) {
          const exp0 = jsToPy(tc.expectedArg0);
          ok = exercise.tol ? approxEqual(pyArgs[0], exp0, exercise.tol) : pyEq(pyArgs[0], exp0);
          got = pyArgs[0];
        } else if (exercise.tol) {
          ok = approxEqual(got, expectedPy, exercise.tol);
        } else if (exercise.unordered && Array.isArray(got) && Array.isArray(expectedPy)) {
          const s1 = got.map(pyRepr).sort();
          const s2 = expectedPy.map(pyRepr).sort();
          ok = s1.length === s2.length && s1.every((v, idx) => v === s2[idx]);
        } else {
          ok = pyEq(got, expectedPy);
        }

        // Check unexpected mutation if not inPlace
        let mutationNote = null;
        if (ok && !exercise.inPlace && !exercise.allowMutation) {
          for (let a = 0; a < pyArgs.length; a++) {
            if (!pyEq(pyArgs[a], argsSnapshot[a])) {
              mutationNote = `Attention (bonne pratique concours) : votre fonction a modifié en place la liste d'entrée. Pensez à travailler sur une copie (\`L.copy()\`) si l'énoncé ne demande pas une modification en place.`;
              break;
            }
          }
        }

        if (ok) passedCount++;
        const expDisplay = tc.expectedArg0 !== undefined ? pyRepr(jsToPy(tc.expectedArg0)) : (tc.expectedDisplay || pyRepr(expectedPy));

        results.push({
          index: i + 1,
          hidden: !!tc.hidden,
          call: callStr,
          passed: ok,
          expected: expDisplay,
          got: pyRepr(got),
          steps: interp.ctx.steps,
          explanation: ok
            ? mutationNote
            : explainMismatch(got, tc.expected, testStdout, tc.expectedArg0 !== undefined ? jsToPy(tc.expectedArg0) : expectedPy, exercise)
        });
      } catch (e) {
        const err = e instanceof PyError ? e : new PyError('RuntimeError', e.message);
        totalSteps += interp.ctx.steps;
        results.push({
          index: i + 1,
          hidden: !!tc.hidden,
          call: callStr,
          passed: false,
          expected: tc.expectedDisplay || pyRepr(jsToPy(tc.expected)),
          got: `${err.pyType}: ${err.message}`,
          errorLine: err.line,
          steps: interp.ctx.steps,
          explanation: err.explanation || `Exception \`${err.pyType}\` lors de l'appel \`${callStr}\` : ${err.message}`
        });
      }
      interp.ctx.steps = beforeSteps;
    }

    return {
      passed: passedCount === tests.length && tests.length > 0,
      passedCount,
      totalCount: tests.length,
      compileError: null,
      stdout: interp.ctx.stdout,
      results,
      totalSteps,
      elapsedMs: Date.now() - startTime
    };
  }

  function runFreeCode(code, options = {}) {
    const startTime = Date.now();
    try {
      const interp = createInterpreter({ maxSteps: options.maxSteps || 200000, seed: options.seed ?? 42 });
      const res = interp.run(code);
      return {
        ok: true,
        stdout: res.stdout,
        steps: res.steps,
        elapsedMs: Date.now() - startTime,
        env: res.env,
        interp
      };
    } catch (e) {
      const err = e instanceof PyError ? e : new PyError('RuntimeError', e.message);
      return {
        ok: false,
        stdout: '',
        error: {
          type: err.pyType,
          message: err.message,
          line: err.line,
          explanation: err.explanation || `Erreur \`${err.pyType}\` : ${err.message}`
        },
        elapsedMs: Date.now() - startTime
      };
    }
  }

  return {
    createInterpreter,
    gradeExercise,
    runFreeCode,
    makeTuple,
    makeDict,
    makeSet,
    jsToPy,
    pyToJs,
    pyEq,
    pyRepr,
    pyStr,
    PyError
  };
});

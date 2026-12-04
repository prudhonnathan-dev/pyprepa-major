// PyPrépa Major — Moteur visuel interactif des 12 Mini-Jeux propulsés par le code Python de l'utilisateur

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.GamesUI = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  let activeTimer = null;
  function stopActiveTimer() {
    if (activeTimer) { clearInterval(activeTimer); activeTimer = null; }
  }

  // Helper: execute user's (or reference) Python function safely
  function callPythonGameFn(code, fnName, jsArgs) {
    try {
      const interp = root_PyEngine().createInterpreter({ maxSteps: 200000, seed: 42 });
      interp.run(code);
      const pyArgs = jsArgs.map(root_PyEngine().jsToPy);
      const out = interp.call(fnName, pyArgs);
      if (out === undefined) {
        return { ok: false, error: `La fonction \`${fnName}\` n'est pas encore définie.` };
      }
      return { ok: true, value: root_PyEngine().pyToJs(out) };
    } catch (e) {
      return { ok: false, error: (e.explanation || e.message || String(e)) };
    }
  }

  function root_PyEngine() {
    return (typeof window !== 'undefined' && window.PyEngine) || globalThis.PyEngine;
  }

  function mountGame(container, game, getCodeFn) {
    stopActiveTimer();
    let useRef = false;
    const getActiveCode = () => useRef ? game.solution : getCodeFn();

    container.innerHTML = `
      <div class="game-arena-header">
        <div>
          <div class="game-arena-title">Plateau Interactif</div>
          <div class="game-arena-sub" id="game-mode-label">Propulsé par <strong>votre code Python</strong></div>
        </div>
        <div class="game-mode-switch">
          <button class="chip-btn active" id="btn-use-user" type="button">Mon code</button>
          <button class="chip-btn" id="btn-use-ref" type="button">Démo (solution)</button>
        </div>
      </div>
      <div id="game-error-banner" class="game-err hidden"></div>
      <div id="game-stage" class="game-stage"></div>
    `;

    const stage = container.querySelector('#game-stage');
    const errBox = container.querySelector('#game-error-banner');
    const modeLabel = container.querySelector('#game-mode-label');
    const btnUser = container.querySelector('#btn-use-user');
    const btnRef = container.querySelector('#btn-use-ref');

    function showErr(msg) {
      if (!msg) { errBox.classList.add('hidden'); errBox.textContent = ''; return; }
      errBox.classList.remove('hidden');
      errBox.innerHTML = `<strong>Erreur dans votre code Python :</strong> ${msg}`;
    }

    function runFn(args) {
      const r = callPythonGameFn(getActiveCode(), game.fn, args);
      if (!r.ok) showErr(r.error);
      else showErr(null);
      return r;
    }

    btnUser.onclick = () => {
      useRef = false;
      btnUser.classList.add('active'); btnRef.classList.remove('active');
      modeLabel.innerHTML = 'Propulsé par <strong>votre code Python</strong>';
      showErr(null);
    };
    btnRef.onclick = () => {
      useRef = true;
      btnRef.classList.add('active'); btnUser.classList.remove('active');
      modeLabel.innerHTML = 'Mode <strong>Démo (solution de référence)</strong>';
      showErr(null);
    };

    const builders = {
      morpion: buildMorpion,
      nim: buildNim,
      conway: buildConway,
      labyrinthe: buildLabyrinthe,
      demineur: buildDemineur,
      game2048: build2048,
      puissance4: buildPuissance4,
      snake: buildSnake,
      pendu: buildPendu,
      mastermind: buildMastermind,
      bataille: buildBataille,
      sudoku: buildSudoku
    };

    const fn = builders[game.gameType];
    if (fn) fn(stage, runFn, showErr);
  }

  // ---- 1. MORPION ----
  function buildMorpion(stage, runFn) {
    const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    let board = Array(9).fill('');
    let status = 'À vous de jouer (X) !';
    let over = false;

    const winner = (g) => {
      for (const [a,b,c] of LINES) if (g[a] && g[a] === g[b] && g[b] === g[c]) return { w: g[a], line: [a,b,c] };
      if (g.every(Boolean)) return { w: 'NUL', line: [] };
      return null;
    };

    function render() {
      const win = winner(board);
      const winSet = new Set(win ? win.line : []);
      stage.innerHTML = `
        <div class="game-status">${status}</div>
        <div class="ttt-grid">
          ${board.map((v, i) => `
            <button class="ttt-cell ${v === 'X' ? 'cell-x' : v === 'O' ? 'cell-o' : ''} ${winSet.has(i) ? 'cell-win' : ''}" data-i="${i}">${v}</button>
          `).join('')}
        </div>
        <div class="game-actions"><button class="btn-secondary" id="g-reset">Nouvelle partie</button></div>
      `;
      stage.querySelectorAll('.ttt-cell').forEach(btn => {
        btn.onclick = () => {
          const i = Number(btn.dataset.i);
          if (over || board[i]) return;
          board[i] = 'X';
          let w = winner(board);
          if (w) { over = true; status = w.w === 'NUL' ? 'Match nul !' : 'Bravo, vous avez gagné !'; render(); return; }
          const r = runFn([board.slice()]);
          if (!r.ok) { render(); return; }
          const ai = r.value;
          if (typeof ai !== 'number' || ai < 0 || ai > 8 || board[ai] !== '') {
            status = `Coup IA invalide renvoyé : ${JSON.stringify(ai)}`;
            render(); return;
          }
          board[ai] = 'O';
          w = winner(board);
          if (w) { over = true; status = w.w === 'NUL' ? 'Match nul !' : 'L\'IA Python (O) gagne !'; }
          else status = `L'IA a joué en case ${ai}. À vous (X) !`;
          render();
        };
      });
      stage.querySelector('#g-reset').onclick = () => {
        board = Array(9).fill(''); over = false; status = 'À vous de jouer (X) !'; render();
      };
    }
    render();
  }

  // ---- 2. JEU DE NIM ----
  function buildNim(stage, runFn) {
    let piles = [1, 3, 5, 7];
    let msg = 'Cliquez sur des allumettes d\'une rangée pour les retirer, puis laissez l\'IA Python répondre !';
    let over = false;

    function render() {
      const xorVal = piles.reduce((a, b) => a ^ b, 0);
      stage.innerHTML = `
        <div class="game-status">${msg} <span class="badge-inline">Somme XOR : ${xorVal}</span></div>
        <div class="nim-board">
          ${piles.map((count, idx) => `
            <div class="nim-row">
              <span class="nim-label">Tas ${idx} (${count})</span>
              <div class="nim-sticks">
                ${Array.from({ length: count }, (_, k) => `
                  <button class="nim-stick" data-row="${idx}" data-take="${count - k}" title="Retirer ${count - k} allumette(s)"></button>
                `).join('') || '<span class="muted-mini">Vide</span>'}
              </div>
            </div>
          `).join('')}
        </div>
        <div class="game-actions">
          <button class="btn-secondary" id="nim-ai-first">Faire jouer l'IA</button>
          <button class="btn-secondary" id="nim-reset">Réinitialiser [1,3,5,7]</button>
        </div>
      `;
      const playAI = () => {
        if (over) return;
        const r = runFn([piles.slice()]);
        if (!r.ok) return;
        const mv = r.value;
        if (!Array.isArray(mv) || mv.length !== 2 || mv[0] < 0 || mv[0] >= piles.length || mv[1] < 1 || mv[1] > piles[mv[0]]) {
          msg = `Coup IA invalide : ${JSON.stringify(mv)}`; render(); return;
        }
        piles[mv[0]] -= mv[1];
        if (piles.every(x => x === 0)) { over = true; msg = `L'IA retire ${mv[1]} du tas ${mv[0]} et GAGNE !`; }
        else msg = `L'IA a retiré ${mv[1]} allumette(s) du tas ${mv[0]}. À vous !`;
        render();
      };
      stage.querySelectorAll('.nim-stick').forEach(b => {
        b.onclick = () => {
          if (over) return;
          const row = Number(b.dataset.row), take = Number(b.dataset.take);
          piles[row] -= take;
          if (piles.every(x => x === 0)) { over = true; msg = 'Bravo ! Vous avez pris la dernière allumette et gagné !'; render(); return; }
          playAI();
        };
      });
      stage.querySelector('#nim-ai-first').onclick = playAI;
      stage.querySelector('#nim-reset').onclick = () => { piles = [1, 3, 5, 7]; over = false; msg = 'Nouvelle partie !'; render(); };
    }
    render();
  }

  // ---- 3. JEU DE LA VIE DE CONWAY ----
  function buildConway(stage, runFn) {
    const N = 12;
    let gen = 0;
    let grid = Array.from({ length: N }, () => Array(N).fill(0));
    // Default Glider + Blinker
    const glider = [[1,2],[2,3],[3,1],[3,2],[3,3],[7,8],[8,8],[9,8]];
    glider.forEach(([r, c]) => grid[r][c] = 1);
    let playing = false;

    function step() {
      const r = runFn([grid.map(l => l.slice())]);
      if (!r.ok || !Array.isArray(r.value)) { playing = false; stopActiveTimer(); render(); return; }
      grid = r.value;
      gen++;
      render();
    }

    function render() {
      stage.innerHTML = `
        <div class="game-status">Génération <strong>${gen}</strong> — Cliquez sur les cases pour dessiner</div>
        <div class="conway-grid" style="grid-template-columns: repeat(${N}, 1fr);">
          ${grid.map((row, r) => row.map((v, c) => `
            <button class="conway-cell ${v ? 'alive' : ''}" data-r="${r}" data-c="${c}"></button>
          `).join('')).join('')}
        </div>
        <div class="game-actions">
          <button class="btn-primary-sm" id="cw-play">${playing ? '⏸ Pause' : '▶ Animer'}</button>
          <button class="btn-secondary" id="cw-step">+1 Génération</button>
          <button class="btn-secondary" id="cw-glider">Planeur</button>
          <button class="btn-secondary" id="cw-clear">Vider</button>
        </div>
      `;
      stage.querySelectorAll('.conway-cell').forEach(b => {
        b.onclick = () => {
          const r = Number(b.dataset.r), c = Number(b.dataset.c);
          grid[r][c] = grid[r][c] ? 0 : 1;
          render();
        };
      });
      stage.querySelector('#cw-step').onclick = step;
      stage.querySelector('#cw-play').onclick = () => {
        if (playing) { playing = false; stopActiveTimer(); render(); }
        else { playing = true; activeTimer = setInterval(step, 300); render(); }
      };
      stage.querySelector('#cw-glider').onclick = () => {
        playing = false; stopActiveTimer(); gen = 0;
        grid = Array.from({ length: N }, () => Array(N).fill(0));
        glider.forEach(([r, c]) => grid[r][c] = 1);
        render();
      };
      stage.querySelector('#cw-clear').onclick = () => {
        playing = false; stopActiveTimer(); gen = 0;
        grid = Array.from({ length: N }, () => Array(N).fill(0));
        render();
      };
    }
    render();
  }

  // ---- 4. LABYRINTHE BFS ----
  function buildLabyrinthe(stage, runFn) {
    const H = 8, W = 10;
    let grid = [
      [0,0,0,1,0,0,0,0,0,0],
      [1,1,0,1,0,1,1,1,1,0],
      [0,0,0,0,0,0,0,0,1,0],
      [0,1,1,1,1,1,0,0,1,0],
      [0,0,0,0,0,1,0,1,1,0],
      [0,1,1,1,0,1,0,0,0,0],
      [0,0,0,1,0,0,0,1,1,0],
      [1,1,0,0,0,1,0,0,0,0]
    ];
    let path = [];
    let info = 'Cliquez sur les cases pour poser/enlever des murs, puis cliquez Résoudre !';

    function solve() {
      const r = runFn([grid.map(l => l.slice()), [0, 0], [H - 1, W - 1]]);
      if (!r.ok) return;
      path = Array.isArray(r.value) ? r.value : [];
      info = path.length ? `Plus court chemin trouvé : <strong>${path.length - 1} pas</strong> !` : 'Aucun chemin possible (sortie bloquée) !';
      render();
    }

    function render() {
      const pathSet = new Set(path.map(p => `${p[0]},${p[1]}`));
      stage.innerHTML = `
        <div class="game-status">${info}</div>
        <div class="maze-grid" style="grid-template-columns: repeat(${W}, 1fr);">
          ${grid.map((row, r) => row.map((v, c) => {
            const isStart = r === 0 && c === 0;
            const isEnd = r === H - 1 && c === W - 1;
            const onPath = pathSet.has(`${r},${c}`);
            const cls = isStart ? 'mz-start' : isEnd ? 'mz-end' : v ? 'mz-wall' : onPath ? 'mz-path' : 'mz-free';
            return `<button class="maze-cell ${cls}" data-r="${r}" data-c="${c}">${isStart ? 'D' : isEnd ? 'A' : onPath ? '•' : ''}</button>`;
          }).join('')).join('')}
        </div>
        <div class="game-actions">
          <button class="btn-primary-sm" id="mz-solve">▶ Résoudre par BFS</button>
          <button class="btn-secondary" id="mz-clear">Effacer les murs</button>
        </div>
      `;
      stage.querySelectorAll('.maze-cell').forEach(b => {
        b.onclick = () => {
          const r = Number(b.dataset.r), c = Number(b.dataset.c);
          if ((r === 0 && c === 0) || (r === H - 1 && c === W - 1)) return;
          grid[r][c] = grid[r][c] ? 0 : 1;
          path = [];
          render();
        };
      });
      stage.querySelector('#mz-solve').onclick = solve;
      stage.querySelector('#mz-clear').onclick = () => {
        grid = Array.from({ length: H }, () => Array(W).fill(0)); path = []; info = 'Grille vidée.'; render();
      };
    }
    render();
  }

  // ---- 5. DÉMINEUR ----
  function buildDemineur(stage, runFn) {
    const N = 6;
    let mines, counts, revealed, over, msg;

    function init() {
      mines = Array.from({ length: N }, () => Array(N).fill(0));
      let placed = 0;
      while (placed < 6) {
        const r = Math.floor(Math.random() * N), c = Math.floor(Math.random() * N);
        if (mines[r][c] === 0) { mines[r][c] = -1; placed++; }
      }
      counts = null;
      revealed = Array.from({ length: N }, () => Array(N).fill(false));
      over = false;
      msg = 'Cliquez sur "Générer la grille avec Python" puis déminez les 6 mines !';
    }

    function computeCounts() {
      const r = runFn([mines.map(l => l.slice())]);
      if (!r.ok || !Array.isArray(r.value)) return false;
      counts = r.value;
      msg = 'Indices calculés par votre code Python ! Cliquez sur les cases sûres.';
      return true;
    }

    function reveal(r, c) {
      if (r < 0 || r >= N || c < 0 || c >= N || revealed[r][c]) return;
      revealed[r][c] = true;
      if (counts[r][c] === 0) {
        for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) reveal(r + dr, c + dc);
      }
    }

    function render() {
      stage.innerHTML = `
        <div class="game-status">${msg}</div>
        <div class="mine-grid" style="grid-template-columns: repeat(${N}, 1fr);">
          ${mines.map((row, r) => row.map((v, c) => {
            const rev = revealed[r][c];
            const val = counts ? counts[r][c] : 0;
            const txt = !rev ? '' : val === -1 ? '💣' : val === 0 ? '' : val;
            return `<button class="mine-cell ${rev ? (val === -1 ? 'mine-boom' : 'mine-open n-' + val) : ''}" data-r="${r}" data-c="${c}">${txt}</button>`;
          }).join('')).join('')}
        </div>
        <div class="game-actions">
          <button class="btn-primary-sm" id="dm-new">Nouvelle grille (via Python)</button>
        </div>
      `;
      stage.querySelectorAll('.mine-cell').forEach(b => {
        b.onclick = () => {
          if (over) return;
          if (!counts && !computeCounts()) return;
          const r = Number(b.dataset.r), c = Number(b.dataset.c);
          if (counts[r][c] === -1) {
            over = true;
            for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (counts[i][j] === -1) revealed[i][j] = true;
            msg = '💥 Boum ! Vous avez touché une mine.';
          } else {
            reveal(r, c);
            const left = mines.flat().filter((x, idx) => x !== -1 && !revealed[Math.floor(idx / N)][idx % N]).length;
            if (left === 0) { over = true; msg = '🎉 Victoire ! Toutes les cases sûres sont découvertes !'; }
          }
          render();
        };
      });
      stage.querySelector('#dm-new').onclick = () => { init(); computeCounts(); render(); };
    }
    init();
    render();
  }

  // ---- 6. JEU 2048 ----
  function build2048(stage, runFn) {
    let grid, score, msg;

    function spawn() {
      const empty = [];
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) if (grid[r][c] === 0) empty.push([r, c]);
      if (empty.length) {
        const [r, c] = empty[Math.floor(Math.random() * empty.length)];
        grid[r][c] = Math.random() < 0.85 ? 2 : 4;
      }
    }

    function init() {
      grid = Array.from({ length: 4 }, () => [0, 0, 0, 0]);
      score = 0; msg = 'Utilisez les flèches ci-dessous — chaque mouvement appelle votre fonction <code class="inline-code">glisser_ligne_gauche</code> !';
      spawn(); spawn();
    }

    function transpose(m) { return m[0].map((_, c) => m.map(r => r[c])); }

    function move(dir) {
      let work = grid.map(r => r.slice());
      if (dir === 'U' || dir === 'D') work = transpose(work);
      if (dir === 'R' || dir === 'D') work = work.map(r => r.slice().reverse());

      const next = [];
      for (let i = 0; i < 4; i++) {
        const res = runFn([work[i]]);
        if (!res.ok || !Array.isArray(res.value) || res.value.length !== 4) return;
        next.push(res.value);
      }

      let finalG = next;
      if (dir === 'R' || dir === 'D') finalG = finalG.map(r => r.slice().reverse());
      if (dir === 'U' || dir === 'D') finalG = transpose(finalG);

      const changed = JSON.stringify(finalG) !== JSON.stringify(grid);
      grid = finalG;
      if (changed) {
        score = Math.max(score, ...grid.flat());
        spawn();
        msg = `Tuile maximale : <strong>${score}</strong>`;
      } else {
        msg = 'Aucun mouvement dans cette direction.';
      }
      render();
    }

    function render() {
      stage.innerHTML = `
        <div class="game-status">${msg}</div>
        <div class="g2048-grid">
          ${grid.flat().map(v => `<div class="g2048-tile t-${v || 0}">${v || ''}</div>`).join('')}
        </div>
        <div class="dpad">
          <button class="btn-secondary" data-dir="U">▲ Haut</button>
          <div class="dpad-mid">
            <button class="btn-secondary" data-dir="L">◀ Gauche</button>
            <button class="btn-secondary" data-dir="D">▼ Bas</button>
            <button class="btn-secondary" data-dir="R">▶ Droite</button>
          </div>
          <button class="btn-secondary" id="g2048-reset">Nouvelle partie</button>
        </div>
      `;
      stage.querySelectorAll('[data-dir]').forEach(b => { b.onclick = () => move(b.dataset.dir); });
      stage.querySelector('#g2048-reset').onclick = () => { init(); render(); };
    }
    init(); render();
  }

  // ---- 7. PUISSANCE 4 ----
  function buildPuissance4(stage, runFn) {
    const H = 6, W = 7;
    let grid, player, over, msg;
    function init() {
      grid = Array.from({ length: H }, () => Array(W).fill(0));
      player = 1; over = false; msg = 'Tour du joueur <strong>Rouge</strong> (cliquez sur une colonne)';
    }
    function drop(col) {
      if (over) return;
      let row = -1;
      for (let r = H - 1; r >= 0; r--) if (grid[r][col] === 0) { row = r; break; }
      if (row === -1) return;
      grid[row][col] = player;
      const res = runFn([grid.map(l => l.slice()), player]);
      if (!res.ok) { render(); return; }
      if (res.value === true) {
        over = true;
        msg = `🎉 Victoire du joueur <strong>${player === 1 ? 'Rouge' : 'Jaune'}</strong> détectée par votre Python !`;
      } else {
        player = player === 1 ? 2 : 1;
        msg = `Tour du joueur <strong>${player === 1 ? 'Rouge' : 'Jaune'}</strong>`;
      }
      render();
    }
    function render() {
      stage.innerHTML = `
        <div class="game-status">${msg}</div>
        <div class="p4-board">
          ${grid.map((row, r) => row.map((v, c) => `
            <button class="p4-cell p4-${v}" data-c="${c}" title="Colonne ${c + 1}"></button>
          `).join('')).join('')}
        </div>
        <div class="game-actions"><button class="btn-secondary" id="p4-reset">Nouvelle partie</button></div>
      `;
      stage.querySelectorAll('.p4-cell').forEach(b => { b.onclick = () => drop(Number(b.dataset.c)); });
      stage.querySelector('#p4-reset').onclick = () => { init(); render(); };
    }
    init(); render();
  }

  // ---- 8. SNAKE ----
  function buildSnake(stage, runFn) {
    const N = 8;
    let snake, dir, apple, score, alive, running, msg;
    function placeApple() {
      const occ = new Set(snake.map(s => `${s[0]},${s[1]}`));
      const free = [];
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (!occ.has(`${r},${c}`)) free.push([r, c]);
      apple = free.length ? free[Math.floor(Math.random() * free.length)] : [0, 0];
    }
    function init() {
      stopActiveTimer();
      snake = [[4, 3], [4, 2], [4, 1]]; dir = 'D'; score = 0; alive = true; running = false;
      placeApple(); msg = 'Cliquez ▶ Jouer et dirigez le serpent (votre Python calcule chaque pas) !';
    }
    function tick() {
      if (!alive) return;
      const r = runFn([snake.map(s => s.slice()), dir, apple.slice(), N]);
      if (!r.ok || !Array.isArray(r.value) || r.value.length !== 2) { running = false; stopActiveTimer(); render(); return; }
      const [status, newSnake] = r.value;
      if (status === 'PERDU') { alive = false; running = false; stopActiveTimer(); msg = `💥 Perdu ! Score final : ${score}`; render(); return; }
      snake = newSnake;
      if (status === 'POMME') { score++; placeApple(); msg = `🍎 Miam ! Score : <strong>${score}</strong>`; }
      render();
    }
    function render() {
      const head = snake[0];
      const bodySet = new Set(snake.slice(1).map(s => `${s[0]},${s[1]}`));
      stage.innerHTML = `
        <div class="game-status">${msg}</div>
        <div class="snake-grid" style="grid-template-columns: repeat(${N}, 1fr);">
          ${Array.from({ length: N * N }, (_, idx) => {
            const r = Math.floor(idx / N), c = idx % N;
            const isH = head[0] === r && head[1] === c;
            const isB = bodySet.has(`${r},${c}`);
            const isA = apple[0] === r && apple[1] === c;
            return `<div class="snake-cell ${isH ? 'sn-head' : isB ? 'sn-body' : isA ? 'sn-apple' : ''}">${isA ? '🍎' : ''}</div>`;
          }).join('')}
        </div>
        <div class="dpad">
          <button class="btn-secondary" data-sd="H">▲</button>
          <div class="dpad-mid">
            <button class="btn-secondary" data-sd="G">◀</button>
            <button class="btn-secondary" data-sd="B">▼</button>
            <button class="btn-secondary" data-sd="D">▶</button>
          </div>
          <div class="game-actions">
            <button class="btn-primary-sm" id="sn-play">${running ? '⏸ Pause' : '▶ Jouer'}</button>
            <button class="btn-secondary" id="sn-step">+1 Pas</button>
            <button class="btn-secondary" id="sn-reset">Reset</button>
          </div>
        </div>
      `;
      stage.querySelectorAll('[data-sd]').forEach(b => { b.onclick = () => { dir = b.dataset.sd; if (!running && alive) tick(); }; });
      stage.querySelector('#sn-play').onclick = () => {
        if (!alive) init();
        if (running) { running = false; stopActiveTimer(); render(); }
        else { running = true; activeTimer = setInterval(tick, 350); render(); }
      };
      stage.querySelector('#sn-step').onclick = tick;
      stage.querySelector('#sn-reset').onclick = () => { init(); render(); };
    }
    init(); render();
  }

  // ---- 9. PENDU ----
  function buildPendu(stage, runFn) {
    const WORDS = ['DIJKSTRA', 'DICHOTOMIE', 'INVARIANT', 'RECURSIVITE', 'MATRICE', 'EULER', 'BACKTRACKING', 'COMPLEXITE'];
    let word, guessed, wrong, masked, msg;
    function init() {
      word = WORDS[Math.floor(Math.random() * WORDS.length)];
      guessed = []; wrong = 0; masked = '_ '.repeat(word.length).trim();
      msg = 'Devinez le mot spécial Prépa (6 erreurs max) !';
      updateMask();
    }
    function updateMask() {
      const r = runFn([word, guessed.slice()]);
      if (r.ok && typeof r.value === 'string') masked = r.value;
    }
    function render() {
      const won = !masked.includes('_');
      const lost = wrong >= 6;
      const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
      stage.innerHTML = `
        <div class="game-status">${won ? '🎉 Bravo ! Mot trouvé !' : lost ? `Perdu ! Le mot était <strong>${word}</strong>.` : msg} · Erreurs : <strong>${wrong}/6</strong></div>
        <div class="pendu-word">${masked}</div>
        <div class="pendu-kb">
          ${letters.map(l => {
            const used = guessed.includes(l);
            const ok = used && word.includes(l);
            return `<button class="kb-btn ${used ? (ok ? 'kb-ok' : 'kb-ko') : ''}" data-l="${l}" ${used || won || lost ? 'disabled' : ''}>${l}</button>`;
          }).join('')}
        </div>
        <div class="game-actions"><button class="btn-secondary" id="pd-new">Nouveau mot</button></div>
      `;
      stage.querySelectorAll('.kb-btn').forEach(b => {
        b.onclick = () => {
          const l = b.dataset.l;
          guessed.push(l);
          if (!word.includes(l)) wrong++;
          updateMask();
          render();
        };
      });
      stage.querySelector('#pd-new').onclick = () => { init(); render(); };
    }
    init(); render();
  }

  // ---- 10. MASTERMIND ----
  function buildMastermind(stage, runFn) {
    const COLORS = ['#e11d48', '#2563eb', '#059669', '#f59e0b', '#0891b2', '#ea580c'];
    let secret, guess, history, won;
    function init() {
      secret = Array.from({ length: 4 }, () => Math.floor(Math.random() * 6));
      guess = [0, 1, 2, 3]; history = []; won = false;
    }
    function submit() {
      if (won) return;
      const r = runFn([secret.slice(), guess.slice()]);
      if (!r.ok || !Array.isArray(r.value) || r.value.length !== 2) return;
      const [bien, mal] = r.value;
      history.unshift({ guess: guess.slice(), bien, mal });
      if (bien === 4) won = true;
      render();
    }
    function render() {
      stage.innerHTML = `
        <div class="game-status">${won ? `🎉 Code craqué en ${history.length} essai(s) !` : 'Cliquez sur les 4 pions pour changer leurs couleurs puis validez !'}</div>
        <div class="mm-picker">
          ${guess.map((c, i) => `<button class="mm-peg" data-i="${i}" style="background:${COLORS[c]}">${c + 1}</button>`).join('')}
          <button class="btn-primary-sm" id="mm-go">Tester</button>
        </div>
        <div class="mm-history">
          ${history.map(h => `
            <div class="mm-row">
              <div class="mm-pegs">${h.guess.map(c => `<span class="mm-dot" style="background:${COLORS[c]}"></span>`).join('')}</div>
              <div class="mm-score"><span class="mm-exact">● ${h.bien} bien placé(s)</span> · <span class="mm-near">○ ${h.mal} mal placé(s)</span></div>
            </div>
          `).join('') || '<div class="muted-mini">Aucun essai pour l\'instant.</div>'}
        </div>
        <div class="game-actions"><button class="btn-secondary" id="mm-reset">Nouveau code secret</button></div>
      `;
      stage.querySelectorAll('.mm-peg').forEach(b => {
        b.onclick = () => { const i = Number(b.dataset.i); guess[i] = (guess[i] + 1) % 6; render(); };
      });
      stage.querySelector('#mm-go').onclick = submit;
      stage.querySelector('#mm-reset').onclick = () => { init(); render(); };
    }
    init(); render();
  }

  // ---- 11. BATAILLE NAVALE ----
  function buildBataille(stage, runFn) {
    let grid, shots, log;
    function init() {
      grid = [
        [1,1,1,0,0,0],
        [0,0,0,0,2,0],
        [0,0,0,0,2,0],
        [0,3,3,0,0,0],
        [0,0,0,0,0,4],
        [0,0,0,0,0,4]
      ];
      shots = Array.from({ length: 6 }, () => Array(6).fill(''));
      log = '4 navires ennemis cachés ! Cliquez sur le radar pour tirer.';
    }
    function render() {
      const remaining = grid.flat().filter(x => x > 0).length;
      stage.innerHTML = `
        <div class="game-status">${remaining === 0 ? '🎉 Flotte entière coulée !' : log} · Cases intactes : <strong>${remaining}</strong></div>
        <div class="bn-grid">
          ${grid.map((row, r) => row.map((v, c) => {
            const s = shots[r][c];
            return `<button class="bn-cell ${s ? 'bn-' + s.toLowerCase() : ''}" data-r="${r}" data-c="${c}">${s === 'TOUCHE' ? '🔥' : s === 'COULE' ? '💥' : s === 'EAU' ? '·' : ''}</button>`;
          }).join('')).join('')}
        </div>
        <div class="game-actions"><button class="btn-secondary" id="bn-reset">Nouvelle flotte</button></div>
      `;
      stage.querySelectorAll('.bn-cell').forEach(b => {
        b.onclick = () => {
          const r = Number(b.dataset.r), c = Number(b.dataset.c);
          if (shots[r][c]) return;
          const res = runFn([grid.map(l => l.slice()), r, c]);
          if (!res.ok) return;
          const verdict = String(res.value);
          shots[r][c] = verdict;
          if (grid[r][c] > 0) grid[r][c] = -1;
          log = `Tir en (${r}, ${c}) → <strong>${verdict}</strong> !`;
          render();
        };
      });
      stage.querySelector('#bn-reset').onclick = () => { init(); render(); };
    }
    init(); render();
  }

  // ---- 12. SUDOKU 4×4 ----
  function buildSudoku(stage, runFn) {
    const PRESET = [[1, 0, 0, 4], [0, 0, 1, 0], [0, 1, 0, 0], [4, 0, 2, 0]];
    let grid = PRESET.map(l => l.slice());
    let msg = 'Cliquez sur une case pour changer sa valeur (0..4), puis lancez votre solveur Backtracking !';

    function render() {
      stage.innerHTML = `
        <div class="game-status">${msg}</div>
        <div class="sudoku-grid">
          ${grid.map((row, r) => row.map((v, c) => `
            <button class="sdk-cell ${c === 1 ? 'sdk-br' : ''} ${r === 1 ? 'sdk-bb' : ''} ${v === 0 ? 'sdk-empty' : ''}" data-r="${r}" data-c="${c}">${v || ''}</button>
          `).join('')).join('')}
        </div>
        <div class="game-actions">
          <button class="btn-primary-sm" id="sdk-solve">▶ Résoudre (Backtracking)</button>
          <button class="btn-secondary" id="sdk-reset">Grille exemple</button>
          <button class="btn-secondary" id="sdk-clear">Vider</button>
        </div>
      `;
      stage.querySelectorAll('.sdk-cell').forEach(b => {
        b.onclick = () => {
          const r = Number(b.dataset.r), c = Number(b.dataset.c);
          grid[r][c] = (grid[r][c] + 1) % 5;
          render();
        };
      });
      stage.querySelector('#sdk-solve').onclick = () => {
        const res = runFn([grid.map(l => l.slice())]);
        if (!res.ok) return;
        if (res.value === null) { msg = 'Aucune solution trouvée pour cette grille.'; }
        else if (Array.isArray(res.value)) { grid = res.value; msg = '🎉 Sudoku 4×4 résolu par votre code Python !'; }
        render();
      };
      stage.querySelector('#sdk-reset').onclick = () => { grid = PRESET.map(l => l.slice()); msg = 'Grille exemple chargée.'; render(); };
      stage.querySelector('#sdk-clear').onclick = () => { grid = Array.from({ length: 4 }, () => [0, 0, 0, 0]); msg = 'Grille vidée.'; render(); };
    }
    render();
  }

  return { mountGame, stopActiveTimer };
});

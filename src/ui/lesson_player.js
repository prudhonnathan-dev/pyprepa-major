// PyPrépa Major — Lecteur de Leçons Interactif Style Duolingo (6 types de questions, Vies, Combo, Révision)

(function (root) {
  'use strict';

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const PRAISE = [
    'Impeccable !',
    'Réflexe de Major !',
    'Bien joué !',
    'Exactement !',
    'Brillant !',
    'Niveau Étoile ★ !'
  ];

  function mascotSvg(mood = 'happy', size = 64) {
    // Pyto — mascotte chouette-python bleue et or, géométrique et expressive (style Duolingo)
    const eyeExpr = mood === 'sad'
      ? `<path d="M22 28 Q26 24 30 28" stroke="#1e293b" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M42 28 Q46 24 50 28" stroke="#1e293b" stroke-width="2.6" fill="none" stroke-linecap="round"/>`
      : mood === 'celebrate'
        ? `<path d="M21 27 Q26 21 31 27" stroke="#1e293b" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M41 27 Q46 21 51 27" stroke="#1e293b" stroke-width="3" fill="none" stroke-linecap="round"/>`
        : `<circle cx="26" cy="26" r="4.2" fill="#0f172a"/><circle cx="27.5" cy="24.5" r="1.4" fill="#fff"/><circle cx="46" cy="26" r="4.2" fill="#0f172a"/><circle cx="47.5" cy="24.5" r="1.4" fill="#fff"/>`;
    const mouth = mood === 'sad'
      ? `<path d="M31 41 Q36 37 41 41" stroke="#c2410c" stroke-width="2.4" fill="none" stroke-linecap="round"/>`
      : `<polygon points="36,32 31,37 41,37" fill="#FF9600"/><path d="M32 38 Q36 42 40 38" stroke="#d97706" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    const crown = mood === 'celebrate'
      ? `<polygon points="24,11 29,4 36,9 43,4 48,11" fill="#FFC800" stroke="#E5A400" stroke-width="1.5" stroke-linejoin="round"/>`
      : '';
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 72 72" fill="none" aria-hidden="true" class="pyto-svg pyto-${mood}">
        ${crown}
        <ellipse cx="36" cy="40" rx="26" ry="25" fill="#1CB0F6"/>
        <path d="M12 34 C12 18 22 10 36 10 C50 10 60 18 60 34 C60 22 50 16 36 16 C22 16 12 22 12 34Z" fill="#49C0F8"/>
        <polygon points="15,18 23,12 25,22" fill="#1899D6"/>
        <polygon points="57,18 49,12 47,22" fill="#1899D6"/>
        <ellipse cx="36" cy="49" rx="15" ry="12" fill="#DDF4FF"/>
        <circle cx="26" cy="27" r="9.5" fill="#ffffff"/>
        <circle cx="46" cy="27" r="9.5" fill="#ffffff"/>
        ${eyeExpr}
        ${mouth}
        <ellipse cx="26" cy="64" rx="6" ry="3.2" fill="#FF9600"/>
        <ellipse cx="46" cy="64" rx="6" ry="3.2" fill="#FF9600"/>
      </svg>
    `;
  }

  function launchLesson(config) {
    // config: { title, subtitle, accent, mode: 'lesson'|'skip'|'hearts'|'mistakes', questions, xpReward, gemsReward, nodeId, unitId, helpers, onComplete, onExit }
    const H = config.helpers; // { escapeHtml, formatProse, highlightPython, createCodeEditor, getHearts, loseHeart, isInfiniteHearts, refillHeartsWithGems, enableInfiniteHearts, getGems, recordMistake, clearMistake }
    const Py = window.PyEngine;

    // Remove existing overlay if any
    const old = document.getElementById('duo-lesson-overlay');
    if (old) old.remove();

    const mode = config.mode || 'lesson';
    const usesHearts = (mode === 'lesson' || mode === 'skip') && !H.isInfiniteHearts();
    const origQuestions = (config.questions || []).map((q, idx) => ({ ...q, _uid: `${config.nodeId || mode}_${idx}` }));
    if (!origQuestions.length) return;

    const queue = origQuestions.slice();
    const totalUnique = origQuestions.length;
    let completedCount = 0;
    let attempts = 0;
    let correctAttempts = 0;
    let combo = 0;
    let maxCombo = 0;
    let mistakesInSession = 0;
    let phase = 'answering'; // 'answering' | 'checked_ok' | 'checked_ko' | 'out_of_hearts' | 'done'
    let feedbackInfo = null;
    let currentState = null; // question-specific selection state
    let activeEditor = null;
    let keyListener = null;

    const overlay = document.createElement('div');
    overlay.id = 'duo-lesson-overlay';
    overlay.className = 'duo-lesson-overlay';
    document.body.appendChild(overlay);
    document.body.classList.add('duo-modal-open');

    function cleanup() {
      if (keyListener) document.removeEventListener('keydown', keyListener);
      document.body.classList.remove('duo-modal-open');
      overlay.remove();
    }

    function initQuestionState(q) {
      activeEditor = null;
      if (q.type === 'mcq') {
        return { selected: null };
      }
      if (q.type === 'tokens') {
        const pool = shuffle([...q.answer, ...(q.distractors || [])]).map((txt, idx) => ({ id: idx, txt, used: false }));
        return { pool, picked: [] };
      }
      if (q.type === 'fill') {
        return { selected: null, choices: shuffle(q.choices) };
      }
      if (q.type === 'pairs') {
        const left = q.pairs.map((p, idx) => ({ id: idx, txt: p[0], matched: false }));
        const right = shuffle(q.pairs.map((p, idx) => ({ id: idx, txt: p[1], matched: false })));
        return { left, right, selLeft: null, selRight: null, wrongPair: null };
      }
      if (q.type === 'bug_spot') {
        return { selectedLine: null };
      }
      if (q.type === 'code_mini') {
        return { code: q.starter, lastReport: null };
      }
      return {};
    }

    currentState = initQuestionState(queue[0]);

    function renderHeader() {
      const pct = Math.min(100, Math.round((completedCount / totalUnique) * 100));
      const hearts = H.getHearts();
      const inf = H.isInfiniteHearts();
      const heartDisplay = mode === 'hearts'
        ? `<span class="dl-mode-pill">❤️ Entraînement Cœur</span>`
        : mode === 'mistakes'
          ? `<span class="dl-mode-pill">🔁 Révision Erreurs</span>`
          : `<div class="dl-hearts ${hearts <= 1 && !inf ? 'dl-hearts-low' : ''}" id="dl-hearts-box" title="Vies restantes">
              <span class="dl-heart-ico">❤️</span>
              <span class="dl-heart-num">${inf ? '∞' : hearts}</span>
            </div>`;
      return `
        <header class="dl-top">
          <button class="dl-close" id="dl-close-btn" type="button" aria-label="Quitter la leçon">✕</button>
          <div class="dl-progress-wrap">
            <div class="dl-progress-track">
              <div class="dl-progress-fill" style="width:${Math.max(4, pct)}%">
                <div class="dl-progress-shine"></div>
              </div>
            </div>
            ${combo >= 2 ? `<div class="dl-combo-pill">🔥 ${combo} D'AFFILÉE !</div>` : ''}
          </div>
          ${heartDisplay}
        </header>
      `;
    }

    function isReadyToCheck(q) {
      if (q.type === 'mcq') return currentState.selected !== null;
      if (q.type === 'tokens') return currentState.picked.length > 0;
      if (q.type === 'fill') return currentState.selected !== null;
      if (q.type === 'pairs') return currentState.left.every(x => x.matched);
      if (q.type === 'bug_spot') return currentState.selectedLine !== null;
      if (q.type === 'code_mini') return true;
      return false;
    }

    function renderQuestionBody(q) {
      const typeLabels = {
        mcq: 'CHOIX MULTIPLE',
        tokens: 'CONSTRUIS LE CODE PYTHON',
        fill: 'COMPLÈTE LE CODE',
        pairs: 'ASSOCIE LES PAIRES',
        bug_spot: 'TROUVE LA LIGNE BOGUÉE',
        code_mini: q.fullProgram ? '💻 PROGRAMME COMPLET PYTHON' : 'CODE PYTHON EN DIRECT'
      };
      const badge = `<div class="dl-q-kicker ${q.fullProgram ? 'dl-kicker-prog' : ''}"><span class="dl-q-dot"></span>${typeLabels[q.type] || 'EXERCICE'}</div>`;
      const promptHtml = `
        <div class="dl-prompt-row">
          <div class="dl-prompt-mascot">${mascotSvg(phase === 'checked_ok' ? 'celebrate' : phase === 'checked_ko' ? 'sad' : 'happy', 54)}</div>
          <div class="dl-prompt-bubble">
            ${badge}
            <h2 class="dl-prompt-title">${H.formatProse(q.prompt)}</h2>
          </div>
        </div>
      `;

      if (q.type === 'mcq') {
        const locked = phase !== 'answering';
        return `
          ${promptHtml}
          ${q.code ? `<pre class="code-static dl-code-card">${H.highlightPython(q.code)}</pre>` : ''}
          <div class="dl-mcq-grid">
            ${q.options.map((opt, idx) => {
              let cls = '';
              if (locked) {
                if (idx === q.answer) cls = 'dl-opt-correct';
                else if (idx === currentState.selected) cls = 'dl-opt-wrong';
              } else if (idx === currentState.selected) {
                cls = 'dl-opt-selected';
              }
              return `
                <button class="dl-opt-card ${cls}" data-mcq="${idx}" type="button" ${locked ? 'disabled' : ''}>
                  <span class="dl-opt-key">${idx + 1}</span>
                  <span class="dl-opt-txt">${H.formatProse(opt)}</span>
                </button>
              `;
            }).join('')}
          </div>
        `;
      }

      if (q.type === 'tokens') {
        const locked = phase !== 'answering';
        return `
          ${promptHtml}
          <div class="dl-token-tray ${currentState.picked.length ? 'has-items' : ''}">
            ${currentState.picked.length ? currentState.picked.map((id, pos) => {
              const tok = currentState.pool.find(p => p.id === id);
              return `<button class="dl-tok-chip dl-tok-placed" data-unpick="${pos}" type="button" ${locked ? 'disabled' : ''}>${H.escapeHtml(tok.txt)}</button>`;
            }).join('') : `<span class="dl-tray-hint">Clique sur les blocs ci-dessous dans le bon ordre…</span>`}
          </div>
          <div class="dl-token-bank">
            ${currentState.pool.map(tok => `
              <button class="dl-tok-chip ${tok.used ? 'dl-tok-ghost' : ''}" data-pick="${tok.id}" type="button" ${tok.used || locked ? 'disabled' : ''}>${H.escapeHtml(tok.txt)}</button>
            `).join('')}
          </div>
        `;
      }

      if (q.type === 'fill') {
        const locked = phase !== 'answering';
        const slotTxt = currentState.selected !== null ? H.escapeHtml(currentState.selected) : '________';
        const slotCls = locked
          ? (currentState.selected === q.answer ? 'dl-slot-ok' : 'dl-slot-ko')
          : (currentState.selected !== null ? 'dl-slot-filled' : '');
        return `
          ${promptHtml}
          <div class="dl-fill-code">
            <pre class="code-static"><code>${H.escapeHtml(q.codeBefore)}<span class="dl-fill-slot ${slotCls}">${slotTxt}</span>${H.escapeHtml(q.codeAfter)}</code></pre>
          </div>
          <div class="dl-fill-choices">
            ${currentState.choices.map((ch, idx) => {
              let cls = '';
              if (locked) {
                if (ch === q.answer) cls = 'dl-opt-correct';
                else if (ch === currentState.selected) cls = 'dl-opt-wrong';
              } else if (ch === currentState.selected) {
                cls = 'dl-opt-selected';
              }
              return `
                <button class="dl-opt-card dl-fill-btn ${cls}" data-fill="${idx}" type="button" ${locked ? 'disabled' : ''}>
                  <span class="dl-opt-key">${idx + 1}</span>
                  <code>${H.escapeHtml(ch)}</code>
                </button>
              `;
            }).join('')}
          </div>
        `;
      }

      if (q.type === 'pairs') {
        const locked = phase !== 'answering';
        return `
          ${promptHtml}
          <div class="dl-pairs-grid">
            <div class="dl-pairs-col">
              ${currentState.left.map(item => {
                const isSel = currentState.selLeft === item.id;
                const isWrong = currentState.wrongPair && currentState.wrongPair[0] === item.id;
                return `
                  <button class="dl-pair-tile ${item.matched ? 'dl-pair-done' : ''} ${isSel ? 'dl-pair-sel' : ''} ${isWrong ? 'dl-pair-shake' : ''}" data-pl="${item.id}" type="button" ${item.matched || locked ? 'disabled' : ''}>
                    <code>${H.escapeHtml(item.txt)}</code>
                  </button>
                `;
              }).join('')}
            </div>
            <div class="dl-pairs-col">
              ${currentState.right.map(item => {
                const isSel = currentState.selRight === item.id;
                const isWrong = currentState.wrongPair && currentState.wrongPair[1] === item.id;
                return `
                  <button class="dl-pair-tile ${item.matched ? 'dl-pair-done' : ''} ${isSel ? 'dl-pair-sel' : ''} ${isWrong ? 'dl-pair-shake' : ''}" data-pr="${item.id}" type="button" ${item.matched || locked ? 'disabled' : ''}>
                    <span>${H.formatProse(item.txt)}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }

      if (q.type === 'bug_spot') {
        const locked = phase !== 'answering';
        return `
          ${promptHtml}
          <div class="dl-bug-box">
            ${q.lines.map((ln, idx) => {
              let cls = '';
              if (locked) {
                if (idx === q.bugLine) cls = 'dl-bug-correct';
                else if (idx === currentState.selectedLine) cls = 'dl-bug-wrong';
              } else if (idx === currentState.selectedLine) {
                cls = 'dl-bug-selected';
              }
              return `
                <button class="dl-bug-line ${cls}" data-bl="${idx}" type="button" ${locked ? 'disabled' : ''}>
                  <span class="dl-bl-num">${idx + 1}</span>
                  <code class="dl-bl-code">${H.highlightPython(ln)}</code>
                  <span class="dl-bl-mark">${idx === currentState.selectedLine && !locked ? '🐛' : (locked && idx === q.bugLine ? '✓ Bug' : '')}</span>
                </button>
              `;
            }).join('')}
          </div>
        `;
      }

      if (q.type === 'code_mini') {
        const rep = currentState.lastReport;
        let reportHtml = '';
        if (rep) {
          if (rep.compileError) {
            reportHtml = `
              <div class="diag-error dl-mini-diag">
                <div class="diag-head"><span class="err-badge">${H.escapeHtml(rep.compileError.type)}</span> <span>${rep.compileError.line ? 'Ligne ' + rep.compileError.line + ' — ' : ''}${H.escapeHtml(rep.compileError.message)}</span></div>
                <div class="diag-explain">${H.formatProse(rep.compileError.explanation)}</div>
              </div>
            `;
          } else {
            const chips = rep.results.map(r => `
              <div class="dl-test-chip ${r.passed ? 'ok' : 'ko'}">
                <span>${r.passed ? '✓' : '✗'}</span>
                <code>${H.escapeHtml(r.call)}</code>
                ${!r.passed ? `<span class="dl-tc-exp">→ attendu <code>${H.escapeHtml(r.expected)}</code>, obtenu <code>${H.escapeHtml(r.got)}</code></span>` : ''}
              </div>
            `).join('');
            reportHtml = `<div class="dl-mini-tests">${chips}</div>`;
          }
        } else if (q.tests && q.tests.length) {
          const preview = q.tests.slice(0, 2).map(t => `<code>${H.escapeHtml(t.code)}</code>`).join(' · ');
          reportHtml = `<div class="dl-preview-tests"><span>Tests prévus (${q.tests.length}) :</span> ${preview}${q.tests.length > 2 ? ' …' : ''}</div>`;
        }
        return `
          ${promptHtml}
          <div class="dl-code-mini-card ${q.fullProgram ? 'is-full-prog' : ''}">
            <div class="dl-cm-bar">
              <span class="file-tab"><span class="dot-py"></span>${H.escapeHtml(q.fn || 'solution')}.py</span>
              <div class="dl-cm-btns">
                ${q.hint ? '<button class="btn-ghost btn-xs" id="dl-cm-hint" type="button">💡 Indice</button>' : ''}
                <button class="btn-ghost btn-xs" id="dl-cm-try" type="button" title="Exécuter les tests avant de valider">▶ Tester</button>
                <button class="btn-ghost btn-xs" id="dl-cm-reset" type="button">↺ Reset</button>
                <button class="btn-ghost btn-xs" id="dl-cm-sol" type="button">👁 Solution</button>
              </div>
            </div>
            <div id="dl-cm-editor"></div>
            ${q.hint ? `<div id="dl-cm-hint-box" class="hint-drawer dl-cm-hint hidden"><strong>💡 Piste :</strong> ${H.formatProse(q.hint)}</div>` : ''}
            <div id="dl-cm-sol-box" class="sol-drawer dl-cm-sol hidden">
              <div class="sol-head">
                <strong>Solution de référence</strong>
                <button class="btn-mini" id="dl-cm-copy" type="button">Copier</button>
              </div>
              <pre class="code-static">${H.highlightPython(q.solution)}</pre>
            </div>
            ${reportHtml}
          </div>
        `;
      }

      return '';
    }

    function renderFooter(q) {
      if (phase === 'answering') {
        const ready = isReadyToCheck(q);
        const canSkip = queue.length > 1 && q.type !== 'pairs';
        return `
          <footer class="dl-footer">
            <div class="dl-footer-inner">
              ${canSkip ? `<button class="duo-btn duo-btn-ghost" id="dl-skip-btn" type="button">PASSER</button>` : `<span></span>`}
              <button class="duo-btn duo-btn-blue" id="dl-check-btn" type="button" ${ready ? '' : 'disabled'}>VÉRIFIER</button>
            </div>
          </footer>
        `;
      }
      const ok = phase === 'checked_ok';
      return `
        <footer class="dl-footer ${ok ? 'dl-footer-ok' : 'dl-footer-ko'}">
          <div class="dl-footer-inner dl-fb-inner">
            <div class="dl-fb-text">
              <div class="dl-fb-head">
                <span class="dl-fb-ico">${ok ? '✓' : '✗'}</span>
                <strong>${H.escapeHtml(feedbackInfo.title)}</strong>
              </div>
              ${feedbackInfo.expectedText ? `<div class="dl-fb-expected">Réponse attendue : <code>${H.escapeHtml(feedbackInfo.expectedText)}</code></div>` : ''}
              <div class="dl-fb-explain">${H.formatProse(feedbackInfo.explain)}</div>
            </div>
            <button class="duo-btn ${ok ? 'duo-btn-green' : 'duo-btn-red'}" id="dl-continue-btn" type="button">CONTINUER</button>
          </div>
        </footer>
      `;
    }

    function renderOutOfHearts() {
      const gems = H.getGems();
      overlay.innerHTML = `
        <div class="dl-center-screen">
          <div class="dl-end-card dl-ooh-card">
            ${mascotSvg('sad', 92)}
            <h2 class="dl-end-title">Plus de vies ! 💔</h2>
            <p class="dl-end-sub">Tu as épuisé tes 5 cœurs sur cette leçon. Choisis comment repartir immédiatement :</p>
            <div class="dl-ooh-actions">
              <button class="duo-btn duo-btn-blue" id="dl-ooh-practice" type="button">❤️ Entraînement Cœur gratuit (+1 ❤️)</button>
              <button class="duo-btn duo-btn-amber" id="dl-ooh-refill" type="button" ${gems < 40 ? 'disabled' : ''}>💎 Recharger 5/5 vies (40 💎 · tu as ${gems} 💎)</button>
              <button class="duo-btn duo-btn-ghost" id="dl-ooh-inf" type="button">∞ Activer le mode Vies Infinies</button>
              <button class="duo-btn duo-btn-ghost" id="dl-ooh-quit" type="button">Retour au parcours</button>
            </div>
          </div>
        </div>
      `;
      overlay.querySelector('#dl-ooh-practice').onclick = () => {
        cleanup();
        if (config.onStartHeartPractice) config.onStartHeartPractice();
      };
      const refillBtn = overlay.querySelector('#dl-ooh-refill');
      if (refillBtn && gems >= 40) {
        refillBtn.onclick = () => {
          if (H.refillHeartsWithGems(40)) {
            phase = 'answering';
            render();
          }
        };
      }
      overlay.querySelector('#dl-ooh-inf').onclick = () => {
        H.enableInfiniteHearts();
        phase = 'answering';
        render();
      };
      overlay.querySelector('#dl-ooh-quit').onclick = () => {
        cleanup();
        if (config.onExit) config.onExit();
      };
    }

    function renderDoneScreen() {
      const accuracy = attempts > 0 ? Math.round((correctAttempts / attempts) * 100) : 100;
      const perfect = mistakesInSession === 0;
      const baseXp = config.xpReward || 20;
      const bonusXp = perfect ? 5 : 0;
      const totalXp = baseXp + bonusXp;
      const gemsGain = config.gemsReward || (perfect ? 15 : 10);

      const res = config.onComplete ? config.onComplete({
        nodeId: config.nodeId,
        unitId: config.unitId,
        mode,
        xp: totalXp,
        gems: gemsGain,
        accuracy,
        perfect,
        maxCombo
      }) : { xpAwarded: totalXp, streakJustValidated: false, streakDays: 1, heartsRestored: 0 };

      overlay.innerHTML = `
        <div class="dl-center-screen">
          <div class="dl-end-card dl-win-card">
            <div class="dl-confetti-ring">${mascotSvg('celebrate', 100)}</div>
            <h2 class="dl-end-title">${mode === 'hearts' ? 'Cœur restauré ! ❤️' : mode === 'skip' ? 'Unité débloquée ! 🏆' : perfect ? 'Leçon PARFAITE ! 👑' : 'Leçon terminée ! 🎉'}</h2>
            <p class="dl-end-sub">${H.escapeHtml(config.title)}</p>

            ${res.streakJustValidated ? `
              <div class="dl-flame-banner">
                <span class="dl-fb-flame">🔥</span>
                <div>
                  <strong>Flamme de ${res.streakDays} jour${res.streakDays > 1 ? 's' : ''} allumée !</strong>
                  <div class="dl-fb-sub">Reviens demain pour prolonger ta série de Major.</div>
                </div>
              </div>
            ` : ''}

            ${res.heartsRestored ? `
              <div class="dl-heart-banner">❤️ +${res.heartsRestored} vie${res.heartsRestored > 1 ? 's' : ''} récupérée${res.heartsRestored > 1 ? 's' : ''} !</div>
            ` : ''}

            <div class="dl-stats-trio">
              <div class="dl-stat-box stat-xp">
                <div class="dl-sb-lbl">XP GAGNÉS</div>
                <div class="dl-sb-val">⚡ +${res.xpAwarded || totalXp}</div>
              </div>
              <div class="dl-stat-box stat-acc">
                <div class="dl-sb-lbl">PRÉCISION</div>
                <div class="dl-sb-val">🎯 ${accuracy}%</div>
              </div>
              <div class="dl-stat-box stat-gem">
                <div class="dl-sb-lbl">GEMMES</div>
                <div class="dl-sb-val">💎 +${gemsGain}</div>
              </div>
            </div>

            <button class="duo-btn duo-btn-blue dl-end-cta" id="dl-finish-btn" type="button">CONTINUER</button>
          </div>
        </div>
      `;
      overlay.querySelector('#dl-finish-btn').onclick = () => {
        cleanup();
        if (config.onExit) config.onExit();
      };
    }

    function handleCheck() {
      const q = queue[0];
      if (!q || phase !== 'answering') return;

      let passed = false;
      let expectedText = '';
      let extraExplain = q.explain || '';

      if (q.type === 'mcq') {
        passed = currentState.selected === q.answer;
        expectedText = String(q.options[q.answer] || '').replace(/^`|`$/g, '');
      } else if (q.type === 'tokens') {
        const built = currentState.picked.map(id => currentState.pool.find(p => p.id === id).txt);
        passed = built.length === q.answer.length && built.every((t, i) => t === q.answer[i]);
        expectedText = q.answer.join(' ');
      } else if (q.type === 'fill') {
        passed = currentState.selected === q.answer;
        expectedText = q.answer;
      } else if (q.type === 'pairs') {
        passed = currentState.left.every(x => x.matched);
      } else if (q.type === 'bug_spot') {
        passed = currentState.selectedLine === q.bugLine;
        expectedText = `Ligne ${q.bugLine + 1} : ${q.lines[q.bugLine].trim()}`;
      } else if (q.type === 'code_mini') {
        const code = activeEditor ? activeEditor.getValue() : currentState.code;
        currentState.code = code;
        const rep = Py.gradeExercise(code, q);
        currentState.lastReport = rep;
        passed = !!rep.passed;
        if (!passed) {
          if (rep.compileError) {
            extraExplain = rep.compileError.explanation || q.explain;
          } else {
            const firstFail = rep.results.find(r => !r.passed);
            extraExplain = (firstFail && firstFail.explanation) ? firstFail.explanation : q.explain;
          }
        }
      }

      attempts++;
      if (passed) {
        correctAttempts++;
        combo++;
        if (combo > maxCombo) maxCombo = combo;
        phase = 'checked_ok';
        if (mode === 'mistakes' && H.clearMistake) H.clearMistake(q._uid);
        feedbackInfo = {
          title: PRAISE[(correctAttempts + combo) % PRAISE.length],
          explain: extraExplain
        };
      } else {
        combo = 0;
        mistakesInSession++;
        phase = 'checked_ko';
        if (H.recordMistake && q.type !== 'pairs') H.recordMistake(q, config.title);
        if (usesHearts) {
          const left = H.loseHeart();
          if (left <= 0) {
            phase = 'out_of_hearts';
            render();
            return;
          }
        }
        feedbackInfo = {
          title: 'Pas tout à fait !',
          expectedText,
          explain: extraExplain
        };
      }
      render();
    }

    function handleContinue() {
      const q = queue.shift();
      if (phase === 'checked_ok') {
        completedCount++;
      } else {
        // Re-queue missed question at end of lesson (classic Duolingo mastery loop!)
        queue.push(q);
      }

      if (queue.length === 0) {
        phase = 'done';
        render();
        return;
      }

      phase = 'answering';
      feedbackInfo = null;
      currentState = initQuestionState(queue[0]);
      render();
    }

    function handleSkip() {
      if (queue.length <= 1 || phase !== 'answering') return;
      const q = queue.shift();
      queue.push(q);
      currentState = initQuestionState(queue[0]);
      render();
    }

    function render() {
      if (phase === 'out_of_hearts') {
        renderOutOfHearts();
        return;
      }
      if (phase === 'done') {
        renderDoneScreen();
        return;
      }

      const q = queue[0];
      overlay.innerHTML = `
        <div class="dl-shell">
          ${renderHeader()}
          <main class="dl-stage">
            <div class="dl-stage-inner">
              ${renderQuestionBody(q)}
            </div>
          </main>
          ${renderFooter(q)}
        </div>
      `;

      // Bind header close
      overlay.querySelector('#dl-close-btn').onclick = () => {
        if (completedCount === 0 || confirm('Quitter la leçon en cours ? Ta progression sur cette leçon ne sera pas enregistrée.')) {
          cleanup();
          if (config.onExit) config.onExit();
        }
      };

      // Bind question interactions
      if (phase === 'answering') {
        if (q.type === 'mcq') {
          overlay.querySelectorAll('[data-mcq]').forEach(btn => {
            btn.onclick = () => {
              currentState.selected = Number(btn.dataset.mcq);
              render();
            };
          });
        } else if (q.type === 'tokens') {
          overlay.querySelectorAll('[data-pick]').forEach(btn => {
            btn.onclick = () => {
              const id = Number(btn.dataset.pick);
              const tok = currentState.pool.find(p => p.id === id);
              if (tok && !tok.used) {
                tok.used = true;
                currentState.picked.push(id);
                render();
              }
            };
          });
          overlay.querySelectorAll('[data-unpick]').forEach(btn => {
            btn.onclick = () => {
              const pos = Number(btn.dataset.unpick);
              const [id] = currentState.picked.splice(pos, 1);
              const tok = currentState.pool.find(p => p.id === id);
              if (tok) tok.used = false;
              render();
            };
          });
        } else if (q.type === 'fill') {
          overlay.querySelectorAll('[data-fill]').forEach(btn => {
            btn.onclick = () => {
              currentState.selected = currentState.choices[Number(btn.dataset.fill)];
              render();
            };
          });
        } else if (q.type === 'pairs') {
          const tryPair = () => {
            if (currentState.selLeft === null || currentState.selRight === null) return;
            const lid = currentState.selLeft;
            const rid = currentState.selRight;
            if (lid === rid) {
              currentState.left.find(x => x.id === lid).matched = true;
              currentState.right.find(x => x.id === rid).matched = true;
              currentState.selLeft = null;
              currentState.selRight = null;
              currentState.wrongPair = null;
              if (currentState.left.every(x => x.matched)) {
                handleCheck();
                return;
              }
              render();
            } else {
              currentState.wrongPair = [lid, rid];
              mistakesInSession++;
              combo = 0;
              if (usesHearts) {
                const left = H.loseHeart();
                if (left <= 0) {
                  phase = 'out_of_hearts';
                  render();
                  return;
                }
              }
              render();
              setTimeout(() => {
                if (currentState && currentState.wrongPair) {
                  currentState.wrongPair = null;
                  currentState.selLeft = null;
                  currentState.selRight = null;
                  if (phase === 'answering') render();
                }
              }, 420);
            }
          };
          overlay.querySelectorAll('[data-pl]').forEach(btn => {
            btn.onclick = () => {
              currentState.selLeft = Number(btn.dataset.pl);
              if (currentState.selRight !== null) tryPair();
              else render();
            };
          });
          overlay.querySelectorAll('[data-pr]').forEach(btn => {
            btn.onclick = () => {
              currentState.selRight = Number(btn.dataset.pr);
              if (currentState.selLeft !== null) tryPair();
              else render();
            };
          });
        } else if (q.type === 'bug_spot') {
          overlay.querySelectorAll('[data-bl]').forEach(btn => {
            btn.onclick = () => {
              currentState.selectedLine = Number(btn.dataset.bl);
              render();
            };
          });
        }
      }

      // Mount code_mini editor (both while answering and after checking so user sees their code)
      if (q.type === 'code_mini') {
        const mount = overlay.querySelector('#dl-cm-editor');
        if (mount) {
          activeEditor = H.createCodeEditor(mount, currentState.code, {
            height: q.fullProgram ? '250px' : '185px',
            onChange: (val) => { currentState.code = val; },
            onRun: () => { if (phase === 'answering') handleCheck(); }
          });
        }
        const hintBtn = overlay.querySelector('#dl-cm-hint');
        const hintBox = overlay.querySelector('#dl-cm-hint-box');
        if (hintBtn && hintBox) hintBtn.onclick = () => hintBox.classList.toggle('hidden');
        const tryBtn = overlay.querySelector('#dl-cm-try');
        if (tryBtn) tryBtn.onclick = () => {
          const code = activeEditor ? activeEditor.getValue() : currentState.code;
          currentState.code = code;
          currentState.lastReport = Py.gradeExercise(code, q);
          render();
        };
        const resetBtn = overlay.querySelector('#dl-cm-reset');
        if (resetBtn) resetBtn.onclick = () => {
          currentState.code = q.starter;
          currentState.lastReport = null;
          if (activeEditor) activeEditor.setValue(q.starter);
          render();
        };
        const solBtn = overlay.querySelector('#dl-cm-sol');
        const solBox = overlay.querySelector('#dl-cm-sol-box');
        if (solBtn && solBox) solBtn.onclick = () => solBox.classList.toggle('hidden');
        const copyBtn = overlay.querySelector('#dl-cm-copy');
        if (copyBtn) copyBtn.onclick = () => {
          currentState.code = q.solution;
          if (activeEditor) activeEditor.setValue(q.solution);
        };
      }

      const checkBtn = overlay.querySelector('#dl-check-btn');
      if (checkBtn) checkBtn.onclick = handleCheck;
      const skipBtn = overlay.querySelector('#dl-skip-btn');
      if (skipBtn) skipBtn.onclick = handleSkip;
      const contBtn = overlay.querySelector('#dl-continue-btn');
      if (contBtn) contBtn.onclick = handleContinue;
    }

    // Keyboard shortcuts (1-4 for MCQ/Fill, Enter to check/continue)
    keyListener = (e) => {
      if (phase === 'done' || phase === 'out_of_hearts') return;
      const activeTag = document.activeElement && document.activeElement.tagName;
      if (activeTag === 'TEXTAREA' || activeTag === 'INPUT') return;
      const q = queue[0];
      if (!q) return;
      if (phase === 'answering' && (q.type === 'mcq' || q.type === 'fill')) {
        const num = Number(e.key);
        if (num >= 1 && num <= 4) {
          const max = q.type === 'mcq' ? q.options.length : currentState.choices.length;
          if (num <= max) {
            e.preventDefault();
            currentState.selected = q.type === 'mcq' ? num - 1 : currentState.choices[num - 1];
            render();
          }
        }
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        if (phase === 'answering' && isReadyToCheck(q)) handleCheck();
        else if (phase === 'checked_ok' || phase === 'checked_ko') handleContinue();
      }
    };
    document.addEventListener('keydown', keyListener);

    render();
  }

  root.LessonPlayer = { launchLesson, mascotSvg };
})(typeof globalThis !== 'undefined' ? globalThis : window);

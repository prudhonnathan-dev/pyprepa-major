// Suite de vérification automatique PyPrépa Major
// Teste TOUTES les solutions, TOUS les starters bogués, TOUS les exemples du cours et TOUTES les 24 Unités du Parcours Duolingo !

const Py = require('../src/engine/python_engine.js');
const COURSE = require('../src/data/course.js');
const P1 = require('../src/data/concours_part1.js');
const P2 = require('../src/data/concours_part2.js');
const P3 = require('../src/data/concours_part3.js');
const ACT = require('../src/data/activities.js');
const PARC1 = require('../src/data/parcours_part1.js');
const PARC2 = require('../src/data/parcours_part2.js');
const PARC3 = require('../src/data/parcours_part3.js');
const PARC4 = require('../src/data/parcours_part4.js');
const WORKSHOPS = require('../src/data/parcours_workshops.js');
const FICHES = require('../src/data/major_fiches.js');

const ALL_CONCOURS = [...P1, ...P2, ...P3];
const ALL_PARCOURS = [...PARC1, ...PARC2, ...PARC3, ...PARC4].map(u => {
  const ws = WORKSHOPS[u.id];
  if (!ws) return u;
  const nodes = u.nodes.slice();
  const bIdx = nodes.findIndex(n => n.kind === 'boss');
  if (bIdx >= 0) nodes.splice(bIdx, 0, ws);
  else nodes.push(ws);
  return { ...u, nodes };
});

let totalExercises = 0;
let passedSolutions = 0;
let failures = [];

function checkExercise(ex, label, requireStarterFail = true) {
  totalExercises++;
  const solRes = Py.gradeExercise(ex.solution, ex);
  if (!solRes.passed) {
    failures.push({
      id: ex.id || ex.fn,
      label,
      reason: 'SOLUTION FAILED',
      compileError: solRes.compileError,
      failedTests: solRes.results.filter(r => !r.passed)
    });
  } else {
    passedSolutions++;
  }

  if (requireStarterFail) {
    const startRes = Py.gradeExercise(ex.starter, ex);
    if (startRes.passed) {
      failures.push({
        id: ex.id || ex.fn,
        label,
        reason: 'STARTER UNEXPECTEDLY PASSED (not challenging or bug not caught!)'
      });
    }
  }
}

console.log('=== 1. Vérification des exemples de code du cours ===');
let courseSnippets = 0;
for (const ch of COURSE) {
  for (const sec of ch.sections) {
    if (sec.code) {
      courseSnippets++;
      const r = Py.runFreeCode(sec.code);
      if (!r.ok) {
        failures.push({ id: ch.id, label: sec.title, reason: 'COURSE CODE FAILED', error: r.error });
      }
    }
  }
  for (const ex of ch.exercises) {
    checkExercise(ex, `Cours ${ch.id} - ${ex.title}`);
  }
}
console.log(`Exemples cours testés : ${courseSnippets}`);

console.log('=== 2. Vérification de la Banque Concours (206 exercices) ===');
const ids = new Set();
for (const ex of ALL_CONCOURS) {
  if (ids.has(ex.id)) failures.push({ id: ex.id, label: ex.title, reason: 'DUPLICATE ID' });
  ids.add(ex.id);
  checkExercise(ex, `Concours ${ex.concours} - ${ex.title}`);
}
console.log(`Concours count : ${ALL_CONCOURS.length}`);

console.log('=== 3. Vérification des 12 Mini-Jeux ===');
for (const g of ACT.games) {
  checkExercise(g, `Jeu - ${g.title}`);
}

console.log('=== 4. Vérification des 30 Chasse aux Bugs ===');
for (const d of ACT.debugs) {
  checkExercise(d, `Debug - ${d.title}`, true);
}

console.log('=== 5. Vérification des 24 Défis Flash ===');
console.log(`Défis Flash count : ${ACT.quizzes.length}`);

console.log('=== 6. Vérification du Parcours Duolingo (24 Unités · 132 Leçons) ===');
let parcoursLessons = 0;
let parcoursChests = 0;
let parcoursPureCode = 0;
let parcoursQuestions = 0;
let parcoursCodeCount = 0;
const nodeIds = new Set();
for (const u of ALL_PARCOURS) {
  for (const n of u.nodes) {
    if (nodeIds.has(n.id)) failures.push({ id: n.id, label: n.title, reason: 'DUPLICATE NODE ID' });
    nodeIds.add(n.id);
    if (n.type === 'chest') { parcoursChests++; continue; }
    parcoursLessons++;
    if (n.pureCode) parcoursPureCode++;
    if (!Array.isArray(n.questions) || n.questions.length === 0) {
      failures.push({ id: n.id, label: n.title, reason: 'EMPTY LESSON QUESTIONS' });
      continue;
    }
    for (let qi = 0; qi < n.questions.length; qi++) {
      const q = n.questions[qi];
      parcoursQuestions++;
      if (q.type === 'mcq') {
        if (!Array.isArray(q.options) || q.answer < 0 || q.answer >= q.options.length) {
          failures.push({ id: n.id, label: `Q${qi + 1} mcq`, reason: 'INVALID MCQ OPTIONS/ANSWER' });
        }
      } else if (q.type === 'tokens') {
        if (!Array.isArray(q.answer) || q.answer.length === 0) {
          failures.push({ id: n.id, label: `Q${qi + 1} tokens`, reason: 'INVALID TOKENS ANSWER' });
        }
      } else if (q.type === 'fill') {
        if (!Array.isArray(q.choices) || !q.choices.includes(q.answer)) {
          failures.push({ id: n.id, label: `Q${qi + 1} fill`, reason: 'FILL ANSWER NOT IN CHOICES' });
        }
      } else if (q.type === 'pairs') {
        if (!Array.isArray(q.pairs) || q.pairs.length < 2) {
          failures.push({ id: n.id, label: `Q${qi + 1} pairs`, reason: 'INVALID PAIRS' });
        }
      } else if (q.type === 'bug_spot') {
        if (!Array.isArray(q.lines) || q.bugLine < 0 || q.bugLine >= q.lines.length) {
          failures.push({ id: n.id, label: `Q${qi + 1} bug_spot`, reason: 'INVALID BUG LINE' });
        }
      } else if (q.type === 'code_mini') {
        parcoursCodeCount++;
        checkExercise({ ...q, id: `${n.id}_q${qi}` }, `Parcours ${n.id} - ${q.fn}`);
      } else {
        failures.push({ id: n.id, label: `Q${qi + 1}`, reason: `UNKNOWN QUESTION TYPE ${q.type}` });
      }
    }
  }
}
console.log(`Unités : ${ALL_PARCOURS.length} · Leçons : ${parcoursLessons} (dont ${parcoursPureCode} ateliers 100% Code) · Coffres : ${parcoursChests} · Questions Parcours : ${parcoursQuestions} (${parcoursCodeCount} programmes Python)`);
console.log(`Fiches Major : ${FICHES.complexities.length} tableaux complexités · ${FICHES.proofs.length} preuves · ${FICHES.sqlGuide.length} blocs SQL · ${FICHES.traps.length} pièges`);

const baseCoding = totalExercises - parcoursCodeCount;
console.log('\n========================================');
console.log(`TOTAL EXERCICES CODING TESTÉS : ${totalExercises}`);
console.log(`SOLUTIONS VALIDÉES 100%       : ${passedSolutions}/${totalExercises}`);
console.log(`TOTAL ACTIVITÉS GLOBALES      : ${baseCoding + ACT.quizzes.length + parcoursLessons}`);
console.log(`ÉCHECS                        : ${failures.length}`);
console.log('========================================\n');

if (failures.length > 0) {
  for (const f of failures) {
    console.error('❌ FAIL:', f.id, '|', f.label, '|', f.reason);
    if (f.compileError) console.error('   Compile:', f.compileError);
    if (f.error) console.error('   Error:', f.error);
    if (f.failedTests) console.error('   Tests:', JSON.stringify(f.failedTests, null, 2));
  }
  process.exit(1);
} else {
  console.log('✅ TOUS LES TESTS SONT PASSÉS À 100% !');
}

// Suite de vérification automatique PyPrépa Major
// Teste TOUTES les solutions, TOUS les starters bogués, et TOUS les exemples du cours !

const Py = require('../src/engine/python_engine.js');
const COURSE = require('../src/data/course.js');
const P1 = require('../src/data/concours_part1.js');
const P2 = require('../src/data/concours_part2.js');
const P3 = require('../src/data/concours_part3.js');
const ACT = require('../src/data/activities.js');

const ALL_CONCOURS = [...P1, ...P2, ...P3];

let totalExercises = 0;
let passedSolutions = 0;
let failures = [];

function checkExercise(ex, label, requireStarterFail = true) {
  totalExercises++;
  const solRes = Py.gradeExercise(ex.solution, ex);
  if (!solRes.passed) {
    failures.push({
      id: ex.id,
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
        id: ex.id,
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

console.log('=== 2. Vérification de la Banque Concours (205 exercices) ===');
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

console.log('\n========================================');
console.log(`TOTAL EXERCICES CODING TESTÉS : ${totalExercises}`);
console.log(`SOLUTIONS VALIDÉES 100%       : ${passedSolutions}/${totalExercises}`);
console.log(`TOTAL ACTIVITÉS (+ QUIZ)      : ${totalExercises + ACT.quizzes.length}`);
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

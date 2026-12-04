// Build script: assemble tous les modules en un fichier HTML 100% autonome et vérifie la syntaxe JS.
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const css = fs.readFileSync(path.join(ROOT, 'src/styles.css'), 'utf8');
const jsFiles = [
  'src/engine/python_engine.js',
  'src/data/course.js',
  'src/data/concours_part1.js',
  'src/data/concours_part2.js',
  'src/data/concours_part3.js',
  'src/data/activities.js',
  'src/ui/games_ui.js',
  'src/ui/app.js'
];

const scripts = jsFiles.map(rel => {
  const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  // Validate JS syntax before bundling
  try {
    new Function(src);
  } catch (e) {
    console.error(`Syntax error in ${rel}:`, e);
    process.exit(1);
  }
  // Safely escape any literal </script> inside JS strings
  const safe = src.replace(/<\/script>/gi, '<\\/script>');
  return `<!-- === ${rel} === -->\n<script>\n${safe}\n</script>`;
}).join('\n\n');

const html = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>PyPrépa Major — Cours Complet Python CPGE, 206 Exercices Concours &amp; Mini-Jeux</title>
  <meta name="description" content="Plateforme complète pour majorer en Python en prépa (MPSI/MP, PCSI/PC, PSI, PT, MP2I, BCPST, ECG) : 12 chapitres du niveau zéro à expert, 206 exercices de concours, 12 mini-jeux jouables, 30 défis de débogage et 24 quiz flash." />
  <script src="https://www.gstatic.com/antigravity/web/dev/tailwindcss.min.js"></script>
  <style>
${css}
  </style>
</head>
<body class="bg-[var(--background)] text-[var(--foreground)] antialiased m-0 p-0">
  <div id="app"></div>

${scripts}
<!-- BUILD_MARKER -->
</body>
</html>
`;

const distDir = path.join(ROOT, 'dist');
fs.mkdirSync(distDir, { recursive: true });
const outPath = path.join(distDir, 'pyprepa_major.html');
fs.writeFileSync(outPath, html, 'utf8');

const extraTarget = process.argv[2];
if (extraTarget) {
  fs.mkdirSync(path.dirname(extraTarget), { recursive: true });
  fs.writeFileSync(extraTarget, html, 'utf8');
  console.log(`Synced standalone bundle to: ${extraTarget}`);
}

console.log(`Built ${outPath} (${(html.length / 1024).toFixed(1)} KB, ${jsFiles.length} JS modules verified)`);

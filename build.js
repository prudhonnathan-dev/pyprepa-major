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
  'src/data/major_fiches.js',
  'src/data/parcours_part1.js',
  'src/data/parcours_part2.js',
  'src/data/parcours_part3.js',
  'src/data/parcours_part4.js',
  'src/data/parcours_workshops.js',
  'src/ui/games_ui.js',
  'src/ui/lesson_player.js',
  'src/ui/app.js'
];

const scripts = jsFiles.map(rel => {
  const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  try {
    new Function(src);
  } catch (e) {
    console.error(`Syntax error in ${rel}:`, e);
    process.exit(1);
  }
  const safe = src.replace(/<\/script>/gi, '<\\/script>');
  return `<!-- === ${rel} === -->\n<script>\n${safe}\n</script>`;
}).join('\n\n');

const html = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>PyPrépa Major — Parcours Python CPGE 24 Unités Style Duolingo Bleu</title>
  <meta name="description" content="Plateforme interactive style Duolingo Bleu pour majorer en Python en prépa : 24 unités, 132 leçons dont 29 ateliers 100% Programme Complet, vies et flamme, fiches major, cours complet et 206 concours." />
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

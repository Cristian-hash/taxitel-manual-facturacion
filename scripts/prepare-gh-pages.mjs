import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');
const BROWSER_DIR = path.join(PROJECT_ROOT, 'dist', 'taxitel-capacitacion', 'browser');
const DEFAULT_BASE_HREF = '/taxitel-manual-facturacion/';

function resolveConfiguredBaseHref() {
  const angularJsonPath = path.join(PROJECT_ROOT, 'angular.json');
  if (!fs.existsSync(angularJsonPath)) {
    return DEFAULT_BASE_HREF;
  }
  const angularJson = JSON.parse(fs.readFileSync(angularJsonPath, 'utf8'));
  const configured =
    angularJson?.projects?.['taxitel-capacitacion']?.architect?.build?.configurations?.[
      'github-pages'
    ]?.baseHref;
  if (typeof configured !== 'string' || !configured.trim()) {
    return DEFAULT_BASE_HREF;
  }
  const trimmed = configured.trim();
  const withLeading = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

function listFilesRecursive(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...listFilesRecursive(fullPath));
    } else {
      results.push(fullPath);
    }
  }
  return results;
}

const BASE_HREF = resolveConfiguredBaseHref();
const BASE_PREFIX = BASE_HREF === '/' ? '' : BASE_HREF.replace(/\/+$/, '');

if (!fs.existsSync(BROWSER_DIR)) {
  console.error(`Error: no existe la carpeta de salida ${BROWSER_DIR}.`);
  process.exit(1);
}

const indexPath = path.join(BROWSER_DIR, 'index.html');
if (!fs.existsSync(indexPath)) {
  console.error(`Error: falta ${indexPath}.`);
  process.exit(1);
}

const indexHtml = fs.readFileSync(indexPath, 'utf8');
if (!indexHtml.includes(`<base href="${BASE_HREF}">`)) {
  console.error(`Error: index.html no contiene <base href="${BASE_HREF}">.`);
  process.exit(1);
}

// Evita que Jekyll ignore o procese rutas/archivos estáticos en GitHub Pages.
fs.writeFileSync(path.join(BROWSER_DIR, '.nojekyll'), '', 'utf8');

// Redirección SPA para recargas y acceso directo a rutas Angular en GitHub Pages.
const notFoundHtml = `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="robots" content="noindex, nofollow, noarchive">
  <title>Taxitel Facturación — Redirigiendo...</title>
  <script>
    (function () {
      var prefix = '${BASE_PREFIX}';
      var pathname = window.location.pathname || '/';
      var rel = prefix && pathname.indexOf(prefix) === 0 ? pathname.slice(prefix.length) : pathname;
      if (!rel || rel.charAt(0) !== '/') {
        rel = '/' + (rel || '');
      }
      var target = prefix + '/?p=' + encodeURIComponent(rel + window.location.search) + window.location.hash;
      window.location.replace(target);
    })();
  </script>
</head>
<body>
  <noscript>Habilita JavaScript para abrir el Manual de Facturación de Taxitel.</noscript>
</body>
</html>
`;

fs.writeFileSync(path.join(BROWSER_DIR, '404.html'), notFoundHtml, 'utf8');

const modulesJsonPath = path.join(BROWSER_DIR, 'content', 'modules.json');
if (!fs.existsSync(modulesJsonPath)) {
  console.error(`Error: falta ${modulesJsonPath} en el artefacto compilado.`);
  process.exit(1);
}

const modulesIndex = JSON.parse(fs.readFileSync(modulesJsonPath, 'utf8'));
if (!Array.isArray(modulesIndex) || modulesIndex.length === 0) {
  console.error('Error: content/modules.json no contiene módulos válidos en dist.');
  process.exit(1);
}

const referencedAssets = new Set();
const missingAssets = [];

for (const entry of modulesIndex) {
  const modRel = String(entry.contentUrl || '').replace(/^\/+/, '');
  const modPath = path.join(BROWSER_DIR, modRel);
  if (!fs.existsSync(modPath)) {
    missingAssets.push(entry.contentUrl);
    continue;
  }
  const mod = JSON.parse(fs.readFileSync(modPath, 'utf8'));
  for (const step of mod.steps ?? []) {
    for (const cap of step.captures ?? []) {
      if (!cap?.src) continue;
      const relSrc = String(cap.src).replace(/^\/+/, '');
      referencedAssets.add(relSrc);
      const assetPath = path.join(BROWSER_DIR, relSrc);
      if (!fs.existsSync(assetPath)) {
        missingAssets.push(cap.src);
      }
    }
  }
}

if (missingAssets.length > 0) {
  console.error(`Error: faltan activos referenciados en dist: ${missingAssets.join(', ')}`);
  process.exit(1);
}

const allFiles = listFilesRecursive(BROWSER_DIR);
const jsonCount = allFiles.filter((f) => f.endsWith('.json')).length;
const imageCount = allFiles.filter((f) => /\.(webp|png|jpe?g|svg)$/i.test(f)).length;
const pdfCount = allFiles.filter((f) => f.toLowerCase().endsWith('.pdf')).length;

if (jsonCount < modulesIndex.length + 1) {
  console.error(
    `Error en artefacto GitHub Pages: json=${jsonCount} (esperado al menos ${modulesIndex.length + 1}).`
  );
  process.exit(1);
}

console.log(
  `GitHub Pages preparado en ${BROWSER_DIR}: baseHref=${BASE_HREF}, 404.html y .nojekyll creados (${modulesIndex.length} módulos, ${jsonCount} JSON, ${referencedAssets.size} capturas referenciadas / ${imageCount} imágenes en dist, ${pdfCount} PDF).`
);

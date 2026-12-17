import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');
const PUBLIC_CONTENT = path.join(PROJECT_ROOT, 'public', 'content');

const VALID_STATUSES = new Set(['published', 'draft']);
const RN_PATTERN = /^RN-\d{2,3}$/;
const SECRET_PATTERN = /(ghp_[A-Za-z0-9]{20,}|gho_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|BEGIN PRIVATE KEY)/;
const WRONG_REPO_PREFIX = '/taxitel-capacitacion-demo/';

const errors = [];

function checkRect(rect, label) {
  if (!rect || typeof rect !== 'object') {
    errors.push(`${label}: rect faltante.`);
    return;
  }
  const { x, y, w, h } = rect;
  if ([x, y, w, h].some((v) => typeof v !== 'number' || !Number.isFinite(v))) {
    errors.push(`${label}: coordenadas no numéricas.`);
    return;
  }
  if (x < 0 || y < 0 || w <= 0 || h <= 0 || x + w > 100.0001 || y + h > 100.0001) {
    errors.push(`${label}: rect fuera de rango [0, 100] (${x},${y},${w},${h}).`);
  }
}

const modulesPath = path.join(PUBLIC_CONTENT, 'modules.json');
if (!fs.existsSync(modulesPath)) {
  errors.push('Falta public/content/modules.json.');
}

let modulesIndex = [];
if (fs.existsSync(modulesPath)) {
  const rawIndex = fs.readFileSync(modulesPath, 'utf8');
  if (SECRET_PATTERN.test(rawIndex)) {
    errors.push('Se detectó un patrón de credencial sensible en public/content/modules.json.');
  }
  if (rawIndex.includes(WRONG_REPO_PREFIX)) {
    errors.push(`Referencia indebida a ${WRONG_REPO_PREFIX} en public/content/modules.json.`);
  }
  modulesIndex = JSON.parse(rawIndex);
}

if (!Array.isArray(modulesIndex) || modulesIndex.length === 0) {
  errors.push('modules.json debe contener al menos 1 módulo.');
}

let publishedCount = 0;
let totalProcs = 0;
let totalSteps = 0;
const pageCoverage = new Map();
const verifiedImages = new Set();

const moduleIds = new Set();
const procIds = new Set();
const stepIds = new Set();
const hlIds = new Set();
const hsIds = new Set();

function trackSource(src) {
  if (!src || !src.document || typeof src.page !== 'number') return;
  if (!pageCoverage.has(src.document)) {
    pageCoverage.set(src.document, new Set());
  }
  pageCoverage.get(src.document).add(src.page);

  for (const dup of src.duplicateSources ?? []) {
    if (!dup?.document || typeof dup.page !== 'number') continue;
    if (!pageCoverage.has(dup.document)) {
      pageCoverage.set(dup.document, new Set());
    }
    pageCoverage.get(dup.document).add(dup.page);
  }
}

for (let i = 0; i < modulesIndex.length; i += 1) {
  const entry = modulesIndex[i];
  if (!entry || typeof entry !== 'object') {
    errors.push(`Entrada inválida en modules.json[${i}].`);
    continue;
  }
  if (typeof entry.id !== 'string' || !entry.id.trim()) {
    errors.push(`ID faltante en modules.json[${i}].`);
    continue;
  }
  if (moduleIds.has(entry.id)) {
    errors.push(`ID de módulo duplicado en modules.json: ${entry.id}`);
  }
  moduleIds.add(entry.id);

  if (entry.order !== i + 1) {
    errors.push(`Orden inválido en modules.json[${i}] (${entry.id}): esperado ${i + 1}, actual ${entry.order}.`);
  }
  if (!VALID_STATUSES.has(entry.status)) {
    errors.push(`Estado inválido en ${entry.id}: ${entry.status}`);
  }
  if (entry.status === 'published') {
    publishedCount += 1;
  }
  if (typeof entry.title !== 'string' || !entry.title.trim()) {
    errors.push(`Título faltante en ${entry.id}.`);
  }
  if (typeof entry.sourceDocument !== 'string' || !entry.sourceDocument.trim()) {
    errors.push(`sourceDocument faltante en ${entry.id}.`);
  }
  if (typeof entry.contentUrl !== 'string' || !entry.contentUrl.startsWith('/content/')) {
    errors.push(`contentUrl debe iniciar con /content/ en ${entry.id}: ${entry.contentUrl}`);
    continue;
  }

  const modFile = path.join(PROJECT_ROOT, 'public', entry.contentUrl.replace(/^\/+/, ''));
  if (!fs.existsSync(modFile)) {
    errors.push(`Falta archivo de módulo ${modFile}.`);
    continue;
  }

  const rawText = fs.readFileSync(modFile, 'utf8');
  if (SECRET_PATTERN.test(rawText)) {
    errors.push(`Se detectó un patrón de credencial sensible en ${entry.contentUrl}.`);
  }
  if (rawText.includes(WRONG_REPO_PREFIX)) {
    errors.push(`Referencia indebida a ${WRONG_REPO_PREFIX} en ${entry.contentUrl}.`);
  }

  const mod = JSON.parse(rawText);
  if (mod.id !== entry.id) {
    errors.push(`ID inconsistente en ${entry.contentUrl}: catálogo=${entry.id}, archivo=${mod.id}.`);
  }
  trackSource(mod.source);

  const procedures = Array.isArray(mod.procedures) ? mod.procedures : [];
  const steps = Array.isArray(mod.steps) ? mod.steps : [];

  totalProcs += procedures.length;
  totalSteps += steps.length;

  if (procedures.length === 0 || steps.length === 0) {
    errors.push(`El módulo ${entry.id} debe tener al menos un procedimiento y un paso.`);
  }
  if (procedures.length !== entry.totalProcedures || steps.length !== entry.totalSteps) {
    errors.push(`Conteo inconsistente entre catálogo y module.json para ${entry.id}.`);
  }

  const localProcIds = new Set();
  for (let pi = 0; pi < procedures.length; pi += 1) {
    const p = procedures[pi];
    if (p.order !== pi + 1) errors.push(`${p.id}: order esperado ${pi + 1}.`);
    if (procIds.has(p.id)) errors.push(`procedure.id duplicado: ${p.id}`);
    procIds.add(p.id);
    localProcIds.add(p.id);
  }

  for (let si = 0; si < steps.length; si += 1) {
    const s = steps[si];
    if (s.order !== si + 1) errors.push(`${s.id}: order esperado ${si + 1}.`);
    if (stepIds.has(s.id)) errors.push(`step.id duplicado: ${s.id}`);
    stepIds.add(s.id);
    if (!localProcIds.has(s.procedureId)) {
      errors.push(`${s.id}: procedureId "${s.procedureId}" no existe en ${entry.id}.`);
    }
    if (typeof s.title !== 'string' || !s.title.trim()) {
      errors.push(`${s.id}: falta title.`);
    }
    if (typeof s.instruction !== 'string' || !s.instruction.trim()) {
      errors.push(`${s.id}: falta instruction.`);
    }
    trackSource(s.source);

    for (const rn of s.businessRuleIds ?? []) {
      if (!RN_PATTERN.test(rn)) errors.push(`Regla con formato inválido en ${s.id}: ${rn}`);
    }

    const stepHotspotIds = new Set();
    for (const cap of s.captures ?? []) {
      trackSource(cap.source);
      if (typeof cap.src !== 'string' || !cap.src.startsWith('/content/')) {
        errors.push(`${s.id}: captura con ruta inválida "${cap.src}" (debe iniciar con /content/).`);
        continue;
      }
      const diskPath = path.join(PROJECT_ROOT, 'public', cap.src.replace(/^\/+/, ''));
      if (!fs.existsSync(diskPath)) {
        errors.push(`Imagen faltante en disco: ${cap.src}`);
      } else {
        verifiedImages.add(cap.src);
      }

      for (const hl of cap.highlights ?? []) {
        if (hlIds.has(hl.id)) errors.push(`highlight.id duplicado: ${hl.id}`);
        hlIds.add(hl.id);
        checkRect(hl.rect, hl.id);
      }
      for (const hs of cap.hotspots ?? []) {
        if (hsIds.has(hs.id)) errors.push(`hotspot.id duplicado: ${hs.id}`);
        hsIds.add(hs.id);
        stepHotspotIds.add(hs.id);
        checkRect(hs.rect, hs.id);
      }
    }

    if (s.modality === 'PRACTICO' && !stepHotspotIds.has(s.practiceConfig?.targetHotspotId)) {
      errors.push(`targetHotspotId inexistente en paso práctico ${s.id}.`);
    }
  }
}

if (publishedCount === 0) {
  errors.push('Debe existir al menos un módulo con status "published" en modules.json.');
}

const totalPages = [...pageCoverage.values()].reduce((sum, set) => sum + set.size, 0);

if (errors.length > 0) {
  console.error(`validate-public FALLÓ (${errors.length} errores):`);
  for (const err of errors) console.error(`- ${err}`);
  process.exit(1);
}

console.log(
  `validate-public OK (Manual Facturación): ${modulesIndex.length} módulos (${publishedCount} publicados) | ${totalProcs} procedimientos | ${totalSteps} pasos | ${verifiedImages.size} imágenes verificadas | ${totalPages} páginas cubiertas.`
);

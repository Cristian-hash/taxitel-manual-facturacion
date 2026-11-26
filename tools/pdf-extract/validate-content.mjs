import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { ANONYMIZATION_RULES } from './anonymization.rules.mjs';
import { IMAGE_CATALOG } from './catalog.config.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DEFAULT_PROJECT_ROOT = path.resolve(__dirname, '../..');

const VALID_MODULE_IDS = new Set(['parte1', 'parte2', 'parte3', 'parte4']);
const VALID_STATUS = new Set(['published', 'draft']);
const VALID_DOCS = new Set([
  'PARTE_1.pdf',
  'Parte_2_ok.pdf',
  'PARTE_3_ok.pdf',
  'PARTE_4_ok.pdf',
]);
const VALID_MODALITIES = new Set(['EXPLICATIVO', 'PRACTICO', 'CONDICIONAL']);
const VALID_CLASSIFICATIONS = new Set(['DOC', 'INF', 'PEN']);
const VALID_HIGHLIGHT_KINDS = new Set([
  'box',
  'pulse',
  'pulse-halo',
  'arrow',
  'label',
  'badge-only',
]);
const VALID_HIGHLIGHT_COLORS = new Set(['red', 'green', 'amber', 'blue']);
const RN_PATTERN = /^RN-(0[1-9]|[1-5][0-9]|60)$/;

export function sha256Buffer(buffer) {
  return crypto.createHash('sha256').update(buffer).digest('hex').toLowerCase();
}

export function validateRect(rect, contextLabel, errors) {
  if (!rect || typeof rect !== 'object') {
    errors.push(`${contextLabel}: rect faltante o inválido.`);
    return;
  }

  const { x, y, w, h } = rect;
  for (const [key, val] of Object.entries({ x, y, w, h })) {
    if (typeof val !== 'number' || !Number.isFinite(val)) {
      errors.push(`${contextLabel}: rect.${key} debe ser número finito (recibido: ${val}).`);
      return;
    }
  }

  if (x < 0 || x > 100 || y < 0 || y > 100) {
    errors.push(`${contextLabel}: rect (x=${x}, y=${y}) fuera del rango [0, 100].`);
  }
  if (w <= 0 || w > 100 || h <= 0 || h > 100) {
    errors.push(`${contextLabel}: dimensiones rect (w=${w}, h=${h}) fuera de (0, 100].`);
  }
  if (x + w > 100.0001 || y + h > 100.0001) {
    errors.push(
      `${contextLabel}: rect excede 100% (x+w=${x + w}, y+h=${y + h}).`
    );
  }
}

export function validateModulesIndex(modules, errors) {
  if (!Array.isArray(modules) || modules.length !== 4) {
    errors.push(
      `modules.json: se esperaban 4 módulos, encontrados ${Array.isArray(modules) ? modules.length : typeof modules}.`
    );
    return { totalProcedures: 0, totalSteps: 0 };
  }

  let totalProcedures = 0;
  let totalSteps = 0;
  const seenIds = new Set();

  for (let i = 0; i < modules.length; i += 1) {
    const mod = modules[i];
    if (!mod || typeof mod !== 'object') {
      errors.push(`modules.json[${i}]: entrada inválida.`);
      continue;
    }
    if (!VALID_MODULE_IDS.has(mod.id) || seenIds.has(mod.id)) {
      errors.push(`modules.json[${i}]: id inválido o duplicado (${mod.id}).`);
    }
    seenIds.add(mod.id);

    if (mod.order !== i + 1) {
      errors.push(`modules.json[${mod.id}]: order=${mod.order} esperado ${i + 1}.`);
    }
    if (!VALID_DOCS.has(mod.sourceDocument)) {
      errors.push(`modules.json[${mod.id}]: sourceDocument inválido (${mod.sourceDocument}).`);
    }
    if (!VALID_STATUS.has(mod.status)) {
      errors.push(`modules.json[${mod.id}]: status inválido (${mod.status}).`);
    }
    if (typeof mod.contentUrl !== 'string' || !mod.contentUrl.startsWith('/content/')) {
      errors.push(`modules.json[${mod.id}]: contentUrl inválido (${mod.contentUrl}).`);
    }
    if (!Number.isInteger(mod.totalProcedures) || mod.totalProcedures <= 0) {
      errors.push(`modules.json[${mod.id}]: totalProcedures inválido (${mod.totalProcedures}).`);
    } else {
      totalProcedures += mod.totalProcedures;
    }
    if (!Number.isInteger(mod.totalSteps) || mod.totalSteps <= 0) {
      errors.push(`modules.json[${mod.id}]: totalSteps inválido (${mod.totalSteps}).`);
    } else {
      totalSteps += mod.totalSteps;
    }
  }

  if (totalProcedures !== 19) {
    errors.push(`modules.json: suma de totalProcedures=${totalProcedures}, esperado 19.`);
  }
  if (totalSteps !== 41) {
    errors.push(`modules.json: suma de totalSteps=${totalSteps}, esperado 41.`);
  }

  return { totalProcedures, totalSteps };
}

export async function validateManifestAndRules({
  projectRoot,
  manifest,
  rules = ANONYMIZATION_RULES,
  expectedUniqueIds = null,
  sharpImpl = sharp,
  errors,
}) {
  if (!manifest || typeof manifest !== 'object') {
    errors.push('manifest.json: objeto inválido o vacío.');
    return { uniqueCount: 0, webpCount: 0 };
  }

  if (manifest.schemaVersion !== 2) {
    errors.push(`manifest.json: schemaVersion=${manifest.schemaVersion}, esperado 2.`);
  }

  const images = Array.isArray(manifest.images) ? manifest.images : [];
  if (images.length === 0) {
    errors.push('manifest.json: images[] vacío.');
    return { uniqueCount: 0, webpCount: 0 };
  }

  if (manifest.summary && manifest.summary.needsReview > 0) {
    errors.push(`manifest.json: summary.needsReview=${manifest.summary.needsReview} debe ser 0.`);
  }

  let uniqueCount = 0;
  let webpCount = 0;
  const manifestUniqueIds = new Set();

  for (const item of images) {
    if (!item || typeof item !== 'object') {
      errors.push('manifest.json: entrada nula en images[].');
      continue;
    }
    if (item.duplicateOf) {
      continue;
    }

    uniqueCount += 1;
    manifestUniqueIds.add(item.imageId);

    const rule = rules[item.imageId];
    if (!rule) {
      errors.push(`anonymization.rules.mjs: falta regla para la imagen "${item.imageId}".`);
    } else {
      if (rule.status !== 'clean' && rule.status !== 'anonymized') {
        errors.push(
          `anonymization.rules.mjs[${item.imageId}]: status="${rule.status}" no permitido (requiere clean o anonymized).`
        );
      }
      if (
        rule.status === 'anonymized' &&
        (!Array.isArray(rule.regions) || rule.regions.length === 0)
      ) {
        errors.push(
          `anonymization.rules.mjs[${item.imageId}]: status="anonymized" sin regiones definidas.`
        );
      }
    }

    if (!item.masterPath || !item.masterSha256) {
      errors.push(`manifest.json[${item.imageId}]: falta masterPath o masterSha256.`);
    } else {
      const fullMaster = path.join(projectRoot, item.masterPath);
      if (!fs.existsSync(fullMaster)) {
        errors.push(`Maestra PNG faltante: ${item.masterPath}`);
      } else {
        const masterHash = sha256Buffer(fs.readFileSync(fullMaster));
        if (masterHash !== item.masterSha256) {
          errors.push(
            `Hash alterado en maestra ${item.masterPath}: ${masterHash} !== ${item.masterSha256}`
          );
        }
      }
    }

    if (!item.webpPath || !item.webpSha256) {
      errors.push(`manifest.json[${item.imageId}]: falta webpPath o webpSha256.`);
      continue;
    }

    const fullWebp = path.join(projectRoot, item.webpPath);
    if (!fs.existsSync(fullWebp)) {
      errors.push(`WebP derivada faltante: ${item.webpPath}`);
      continue;
    }

    const webpBuffer = fs.readFileSync(fullWebp);
    const webpHash = sha256Buffer(webpBuffer);
    if (webpHash !== item.webpSha256) {
      errors.push(
        `Hash alterado en WebP ${item.webpPath}: ${webpHash} !== ${item.webpSha256}`
      );
    }

    const maxBytes = (item.composite ? 300 : 200) * 1024;
    if (webpBuffer.length > maxBytes) {
      errors.push(
        `WebP excede presupuesto (${item.webpPath}): ${webpBuffer.length} > ${maxBytes} bytes.`
      );
    }

    try {
      const meta = await sharpImpl(fullWebp).metadata();
      if (meta.format !== 'webp') {
        errors.push(`WebP formato inválido (${item.webpPath}): ${meta.format}.`);
      }
      if (meta.width !== item.width || meta.height !== item.height) {
        errors.push(
          `WebP dimensiones incompatibles (${item.webpPath}): ${meta.width}x${meta.height} !== ${item.width}x${item.height}.`
        );
      }
    } catch (err) {
      errors.push(`Error leyendo metadata WebP (${item.webpPath}): ${err.message}`);
    }

    webpCount += 1;
  }

  if (expectedUniqueIds) {
    for (const id of expectedUniqueIds) {
      if (!manifestUniqueIds.has(id)) {
        errors.push(`manifest.json: falta maestra única del catálogo "${id}".`);
      }
    }
  }

  return { uniqueCount, webpCount };
}

export function validateModuleJson({
  projectRoot,
  moduleData,
  moduleEntry = null,
  errors,
}) {
  const modLabel = moduleData?.id || 'module.json';
  if (!moduleData || typeof moduleData !== 'object') {
    errors.push(`${modLabel}: JSON inválido.`);
    return;
  }

  if (moduleData.schemaVersion !== 2) {
    errors.push(`${modLabel}: schemaVersion=${moduleData.schemaVersion}, esperado 2.`);
  }
  if (!VALID_MODULE_IDS.has(moduleData.id)) {
    errors.push(`${modLabel}: id inválido (${moduleData.id}).`);
  }
  if (!moduleData.source || !VALID_DOCS.has(moduleData.source.document)) {
    errors.push(`${modLabel}: source.document inválido.`);
  }

  const procedures = Array.isArray(moduleData.procedures) ? moduleData.procedures : [];
  const steps = Array.isArray(moduleData.steps) ? moduleData.steps : [];

  if (moduleEntry) {
    if (procedures.length !== moduleEntry.totalProcedures) {
      errors.push(
        `${modLabel}: procedures.length=${procedures.length}, esperado ${moduleEntry.totalProcedures}.`
      );
    }
    if (steps.length !== moduleEntry.totalSteps) {
      errors.push(
        `${modLabel}: steps.length=${steps.length}, esperado ${moduleEntry.totalSteps}.`
      );
    }
  }

  const procedureIds = new Set();
  for (const proc of procedures) {
    if (!proc || !proc.id) {
      errors.push(`${modLabel}: procedimiento sin id.`);
      continue;
    }
    procedureIds.add(proc.id);
  }

  for (const step of steps) {
    const sLabel = `${modLabel}#${step?.id || 'unknown'}`;
    if (!step || !step.id) {
      errors.push(`${modLabel}: paso sin id.`);
      continue;
    }
    if (!procedureIds.has(step.procedureId)) {
      errors.push(`${sLabel}: procedureId "${step.procedureId}" no existe en procedures[].`);
    }
    if (!VALID_MODALITIES.has(step.modality)) {
      errors.push(`${sLabel}: modality inválida (${step.modality}).`);
    }
    if (!step.source || !VALID_CLASSIFICATIONS.has(step.source.classification)) {
      errors.push(`${sLabel}: source.classification inválida.`);
    }

    const rulesList = Array.isArray(step.businessRuleIds) ? step.businessRuleIds : [];
    for (const rn of rulesList) {
      if (typeof rn !== 'string' || !RN_PATTERN.test(rn)) {
        errors.push(`${sLabel}: referencia de regla inválida "${rn}" (esperado RN-01..RN-60).`);
      }
    }

    const captures = Array.isArray(step.captures) ? step.captures : [];
    for (let ci = 0; ci < captures.length; ci += 1) {
      const cap = captures[ci];
      const cLabel = `${sLabel}.captures[${ci}]`;
      if (!cap || typeof cap.src !== 'string' || !cap.src.startsWith('/content/')) {
        errors.push(`${cLabel}: src inválido (${cap?.src}).`);
      } else {
        const fullSrc = path.join(projectRoot, 'public', cap.src.replace(/^\/+/, ''));
        if (!fs.existsSync(fullSrc)) {
          errors.push(`${cLabel}: archivo referido en src no existe (${cap.src}).`);
        }
      }

      if (!Number.isFinite(cap?.width) || cap.width <= 0 || !Number.isFinite(cap?.height) || cap.height <= 0) {
        errors.push(`${cLabel}: width/height inválidos.`);
      }

      const highlights = Array.isArray(cap?.highlights) ? cap.highlights : [];
      for (let hi = 0; hi < highlights.length; hi += 1) {
        const hl = highlights[hi];
        const hLabel = `${cLabel}.highlights[${hi}]`;
        if (!VALID_HIGHLIGHT_KINDS.has(hl?.kind)) {
          errors.push(`${hLabel}: kind inválido (${hl?.kind}).`);
        }
        if (hl?.color !== undefined && !VALID_HIGHLIGHT_COLORS.has(hl.color)) {
          errors.push(`${hLabel}: color inválido (${hl.color}).`);
        }
        validateRect(hl?.rect, hLabel, errors);
      }

      const hotspots = Array.isArray(cap?.hotspots) ? cap.hotspots : [];
      for (let hsi = 0; hsi < hotspots.length; hsi += 1) {
        const hs = hotspots[hsi];
        validateRect(hs?.rect, `${cLabel}.hotspots[${hsi}]`, errors);
      }
    }
  }
}

export function getExpectedCatalogUniqueIds(catalog = IMAGE_CATALOG) {
  const ids = new Set();
  for (const item of catalog) {
    if (item.method === 'embedded' || item.method === 'composite') {
      ids.add(item.imageId);
    } else if (item.method === 'crop' && Array.isArray(item.crops)) {
      for (const cropSpec of item.crops) {
        ids.add(cropSpec.imageId);
      }
    }
  }
  return ids;
}

export async function runValidateContent({
  projectRoot = DEFAULT_PROJECT_ROOT,
  rules = ANONYMIZATION_RULES,
  expectedUniqueIds = getExpectedCatalogUniqueIds(),
  sharpImpl = sharp,
} = {}) {
  const errors = [];

  const modulesPath = path.join(projectRoot, 'public', 'content', 'modules.json');
  let modulesIndex = [];
  if (!fs.existsSync(modulesPath)) {
    errors.push('Falta public/content/modules.json.');
  } else {
    modulesIndex = JSON.parse(fs.readFileSync(modulesPath, 'utf8'));
    validateModulesIndex(modulesIndex, errors);
  }

  const manifestPath = path.join(projectRoot, 'content-source', 'manifest.json');
  let manifestStats = { uniqueCount: 0, webpCount: 0 };
  if (!fs.existsSync(manifestPath)) {
    errors.push('Falta content-source/manifest.json.');
  } else {
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    manifestStats = await validateManifestAndRules({
      projectRoot,
      manifest,
      rules,
      expectedUniqueIds,
      sharpImpl,
      errors,
    });
  }

  let validatedModuleFiles = 0;
  for (const modEntry of Array.isArray(modulesIndex) ? modulesIndex : []) {
    if (!modEntry?.contentUrl) continue;
    const relPath = modEntry.contentUrl.replace(/^\/+/, '');
    const fullModulePath = path.join(projectRoot, 'public', relPath);
    if (!fs.existsSync(fullModulePath)) {
      if (modEntry.status === 'published') {
        errors.push(`Falta ${relPath} para módulo publicado ${modEntry.id}.`);
      }
      continue;
    }
    const moduleData = JSON.parse(fs.readFileSync(fullModulePath, 'utf8'));
    validateModuleJson({ projectRoot, moduleData, moduleEntry: modEntry, errors });
    validatedModuleFiles += 1;
  }

  return {
    ok: errors.length === 0,
    errors,
    stats: {
      modules: Array.isArray(modulesIndex) ? modulesIndex.length : 0,
      uniqueMasters: manifestStats.uniqueCount,
      validatedWebp: manifestStats.webpCount,
      validatedModuleFiles,
    },
  };
}

const isCli =
  process.argv[1] &&
  pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;

if (isCli) {
  const result = await runValidateContent();
  if (!result.ok) {
    console.error(`=== Validación de contenido FALLIDA (${result.errors.length} error(es)) ===`);
    for (const err of result.errors) {
      console.error(`- [FALLO] ${err}`);
    }
    process.exit(1);
  }

  console.log(
    `validate-content OK: ${result.stats.modules} módulos catalogados | ` +
      `${result.stats.uniqueMasters} maestras intactas | ` +
      `${result.stats.validatedWebp} WebP verificadas (0 needs-review) | ` +
      `${result.stats.validatedModuleFiles} module.json validados.`
  );
}

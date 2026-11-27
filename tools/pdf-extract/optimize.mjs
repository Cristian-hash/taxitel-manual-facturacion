import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { ANONYMIZATION_RULES } from './anonymization.rules.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '../..');
const MANIFEST_PATH = path.join(PROJECT_ROOT, 'content-source', 'manifest.json');
const DERIVED_PNG_DIR = path.join(PROJECT_ROOT, 'content-source', 'review', 'derived-png');
const REVIEW_HTML_PATH = path.join(PROJECT_ROOT, 'content-source', 'review', 'index.html');

function sha256Hex(buffer) {
  return crypto.createHash('sha256').update(buffer).digest('hex').toLowerCase();
}

function escapeXml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function buildAnonymizationOverlaySvg(width, height, regions) {
  const elements = regions.map((region) => {
    const rx = region.rx ?? 4;
    const rectEl = `<rect x="${region.x}" y="${region.y}" width="${region.width}" height="${region.height}" rx="${rx}" ry="${rx}" fill="${region.fill}" />`;
    if (!region.label) {
      return rectEl;
    }

    const fontSize = region.fontSize ?? 11;
    const fontWeight = region.fontWeight ?? 'bold';
    const isCenter = region.align === 'center';
    const textX = isCenter ? region.x + region.width / 2 : region.x + 6;
    const textAnchor = isCenter ? 'middle' : 'start';
    const textY = region.y + region.height / 2 + fontSize * 0.34;
    const textEl = `<text x="${textX}" y="${textY}" font-family="Arial,Helvetica,sans-serif" font-size="${fontSize}" font-weight="${fontWeight}" fill="${region.textColor}" text-anchor="${textAnchor}">${escapeXml(region.label)}</text>`;
    return `${rectEl}${textEl}`;
  });

  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${elements.join('')}</svg>`
  );
}

async function encodeWebpWithinBudget(pngBuffer, maxBytes) {
  const qualities = [88, 82, 76, 68];
  let lastBuffer = null;

  for (const quality of qualities) {
    const buf = await sharp(pngBuffer).webp({ quality, effort: 6 }).toBuffer();
    lastBuffer = buf;
    if (buf.length <= maxBytes) {
      return { buffer: buf, quality };
    }
  }

  throw new Error(
    `El archivo WebP superó el presupuesto máximo (${lastBuffer?.length} > ${maxBytes} bytes).`
  );
}

function buildReviewHtml(manifest, blockedItems) {
  const rows = manifest.images
    .map((img) => {
      const rule = ANONYMIZATION_RULES[img.imageId];
      const regionsText =
        rule.regions.length === 0
          ? '<em>Sin regiones sensibles</em>'
          : rule.regions
              .map(
                (reg) =>
                  `<code>${escapeXml(reg.category)} (${reg.x},${reg.y} ${reg.width}x${reg.height}) -> ${escapeXml(reg.label || 'bloque sólido')}</code>`
              )
              .join('<br>');

      const derivedSrc = img.webpPath
        ? `derived-png/${img.imageId}.png`
        : '';

      return `
      <tr>
        <td><strong>${escapeXml(img.imageId)}</strong><br><small>${escapeXml(img.moduleId)} · p.${img.page}</small></td>
        <td>${escapeXml(img.description)}</td>
        <td>${img.width} × ${img.height} px<br>${img.annotationsBaked ? 'Marcas incrustadas' : 'Limpia'}</td>
        <td><span class="badge badge--${escapeXml(rule.status)}">${escapeXml(rule.status)}</span><br><small>${escapeXml(rule.notes)}</small></td>
        <td>${regionsText}</td>
        <td>${img.webpBytes ? `${(img.webpBytes / 1024).toFixed(1)} KB` : 'Detenida'}</td>
        <td><img src="pages/${escapeXml(img.moduleId)}-p${String(img.page).padStart(2, '0')}.png" alt="Página PDF" loading="lazy"></td>
        <td>${derivedSrc ? `<img src="${escapeXml(derivedSrc)}" alt="${escapeXml(img.imageId)}" loading="lazy">` : '<strong>PENDIENTE REVISIÓN</strong>'}</td>
      </tr>`;
    })
    .join('\n');

  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>Taxitel — Revisión Visual de Anonimización (Fase 2)</title>
  <style>
    body { font-family: system-ui, sans-serif; margin: 20px; background: #f8fafc; color: #0f172a; }
    h1 { margin-bottom: 6px; }
    .meta { margin-bottom: 16px; color: #475569; }
    table { width: 100%; border-collapse: collapse; background: #fff; font-size: 13px; }
    th, td { border: 1px solid #cbd5e1; padding: 8px; vertical-align: top; text-align: left; }
    th { background: #1e293b; color: #fff; position: sticky; top: 0; }
    img { max-width: 240px; max-height: 360px; border: 1px solid #cbd5e1; background: #fff; }
    .badge { display: inline-block; padding: 2px 8px; border-radius: 999px; font-weight: 700; font-size: 11px; }
    .badge--clean { background: #dcfce7; color: #166534; }
    .badge--anonymized { background: #dbeafe; color: #1e40af; }
    .badge--needs-review { background: #fee2e2; color: #991b1b; }
  </style>
</head>
<body>
  <h1>Taxitel — Revisión Visual de Anonimización (CA-01 / DA-26 Opción B)</h1>
  <p class="meta">Total maestras: ${manifest.images.length} · Detenidas por revisión: ${blockedItems.length}</p>
  <table>
    <thead>
      <tr>
        <th>ID / Módulo</th>
        <th>Descripción</th>
        <th>Resolución</th>
        <th>Estado</th>
        <th>Regiones aplicadas</th>
        <th>Peso WebP</th>
        <th>Página PDF original</th>
        <th>Imagen derivada anonimizada</th>
      </tr>
    </thead>
    <tbody>
      ${rows}
    </tbody>
  </table>
</body>
</html>
`;
}

async function runOptimize() {
  if (!fs.existsSync(MANIFEST_PATH)) {
    throw new Error(`No existe ${MANIFEST_PATH}. Ejecuta primero extract.mjs.`);
  }

  fs.mkdirSync(DERIVED_PNG_DIR, { recursive: true });
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  const blockedItems = [];
  let processed = 0;

  for (const item of manifest.images) {
    const rule = ANONYMIZATION_RULES[item.imageId];
    if (!rule) {
      throw new Error(`Falta regla en anonymization.rules.mjs para: ${item.imageId}`);
    }

    const masterAbs = path.join(PROJECT_ROOT, item.masterPath);
    if (!fs.existsSync(masterAbs)) {
      throw new Error(`Falta maestra PNG: ${item.masterPath}`);
    }

    const masterBuffer = fs.readFileSync(masterAbs);
    const actualMasterHash = sha256Hex(masterBuffer);
    if (actualMasterHash !== item.masterSha256) {
      throw new Error(
        `La maestra ${item.imageId} fue modificada (${actualMasterHash} !== ${item.masterSha256}). Abortando.`
      );
    }

    if (rule.status === 'needs-review') {
      blockedItems.push(item.imageId);
      delete item.webpPath;
      delete item.webpSha256;
      delete item.webpBytes;
      item.anonymizationStatus = 'needs-review';
      item.redactionsCount = 0;
      continue;
    }

    let processedPng = masterBuffer;
    if (rule.status === 'anonymized' && rule.regions.length > 0) {
      const overlaySvg = buildAnonymizationOverlaySvg(item.width, item.height, rule.regions);
      processedPng = await sharp(masterBuffer)
        .composite([{ input: overlaySvg, top: 0, left: 0 }])
        .png()
        .toBuffer();
    }

    // Copia PNG derivada solo dentro de content-source/review/ para auditoría visual humana
    fs.writeFileSync(path.join(DERIVED_PNG_DIR, `${item.imageId}.png`), processedPng);

    const maxBytes = (item.composite ? 300 : 200) * 1024;
    const { buffer: webpBuffer, quality } = await encodeWebpWithinBudget(processedPng, maxBytes);

    const imgDir = path.join(PROJECT_ROOT, 'public', 'content', item.moduleId, 'img');
    fs.mkdirSync(imgDir, { recursive: true });

    const webpRel = path.posix.join('public', 'content', item.moduleId, 'img', `${item.imageId}.webp`);
    fs.writeFileSync(path.join(PROJECT_ROOT, webpRel), webpBuffer);

    item.webpPath = webpRel;
    item.webpSha256 = sha256Hex(webpBuffer);
    item.webpBytes = webpBuffer.length;
    item.webpQuality = quality;
    item.anonymizationStatus = rule.status;
    item.redactionsCount = rule.regions.length;
    processed += 1;
  }

  manifest.summary.optimizedWebp = processed;
  manifest.summary.needsReview = blockedItems.length;
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  fs.writeFileSync(REVIEW_HTML_PATH, buildReviewHtml(manifest, blockedItems), 'utf8');

  console.log(
    `Optimización completada: ${processed}/${manifest.images.length} WebP generadas (${blockedItems.length} detenidas).`
  );
  if (blockedItems.length > 0) {
    console.warn(`Capturas detenidas para revisión: ${blockedItems.join(', ')}`);
  }
}

runOptimize().catch((err) => {
  console.error('Error en optimize.mjs:', err);
  process.exit(1);
});

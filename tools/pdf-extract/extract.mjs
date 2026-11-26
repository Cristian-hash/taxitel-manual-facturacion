import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as mupdf from 'mupdf';
import sharp from 'sharp';
import { IMAGE_CATALOG } from './catalog.config.mjs';
import { PDF_SOURCES, resolvePdfSourcePath } from './sources.config.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '../..');
const CONTENT_SOURCE_DIR = path.join(PROJECT_ROOT, 'content-source');
const GRIDS_DIR = path.join(CONTENT_SOURCE_DIR, 'review', 'grids');
const PAGES_DIR = path.join(CONTENT_SOURCE_DIR, 'review', 'pages');

function sha256Hex(buffer) {
  return crypto.createHash('sha256').update(buffer).digest('hex').toLowerCase();
}

function buildGridSvg(width, height) {
  const lines = [];
  const labels = [];

  for (let x = 25; x < width; x += 25) {
    const major = x % 50 === 0;
    lines.push(
      `<line x1="${x}" y1="0" x2="${x}" y2="${height}" stroke="${major ? 'rgba(0,180,255,0.6)' : 'rgba(0,180,255,0.22)'}" stroke-width="${major ? 1 : 0.6}" />`
    );
    if (major) {
      labels.push(
        `<rect x="${x - 12}" y="2" width="24" height="12" fill="rgba(0,0,0,0.72)" />`,
        `<text x="${x}" y="11" font-family="Arial,sans-serif" font-size="9" font-weight="bold" fill="#00e5ff" text-anchor="middle">${x}</text>`
      );
    }
  }

  for (let y = 25; y < height; y += 25) {
    const major = y % 50 === 0;
    lines.push(
      `<line x1="0" y1="${y}" x2="${width}" y2="${y}" stroke="${major ? 'rgba(255,80,0,0.6)' : 'rgba(255,80,0,0.22)'}" stroke-width="${major ? 1 : 0.6}" />`
    );
    if (major) {
      labels.push(
        `<rect x="2" y="${y - 6}" width="24" height="12" fill="rgba(0,0,0,0.72)" />`,
        `<text x="14" y="${y + 3}" font-family="Arial,sans-serif" font-size="9" font-weight="bold" fill="#ffcc00" text-anchor="middle">${y}</text>`
      );
    }
  }

  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${lines.join('')}${labels.join('')}</svg>`
  );
}

async function writeMasterAndGrid(moduleId, imageId, pngBuffer) {
  const mastersDir = path.join(CONTENT_SOURCE_DIR, moduleId, 'masters');
  fs.mkdirSync(mastersDir, { recursive: true });
  fs.mkdirSync(GRIDS_DIR, { recursive: true });

  const masterRel = path.posix.join('content-source', moduleId, 'masters', `${imageId}.png`);
  const masterAbs = path.join(PROJECT_ROOT, masterRel);
  fs.writeFileSync(masterAbs, pngBuffer);

  const meta = await sharp(pngBuffer).metadata();
  const gridSvg = buildGridSvg(meta.width, meta.height);
  const gridBuffer = await sharp(pngBuffer)
    .composite([{ input: gridSvg, top: 0, left: 0 }])
    .png()
    .toBuffer();
  fs.writeFileSync(path.join(GRIDS_DIR, `${imageId}.png`), gridBuffer);

  return {
    masterPath: masterRel,
    masterSha256: sha256Hex(pngBuffer),
    masterBytes: pngBuffer.length,
    width: meta.width,
    height: meta.height,
  };
}

async function runExtraction() {
  fs.mkdirSync(PAGES_DIR, { recursive: true });

  const catalogByKey = new Map(IMAGE_CATALOG.map((item) => [item.key, item]));
  const extractedBuffersByKey = new Map();
  const sourceSummaries = [];

  for (const source of PDF_SOURCES) {
    const resolvedPath = resolvePdfSourcePath(source, PROJECT_ROOT);
    if (!resolvedPath) {
      throw new Error(`Falta PDF fuente requerido: ${source.logicalName}`);
    }

    const pdfBytes = fs.readFileSync(resolvedPath);
    const actualHash = sha256Hex(pdfBytes);
    if (actualHash !== source.sha256 || pdfBytes.length !== source.bytes) {
      throw new Error(`El PDF ${source.logicalName} no coincide con los valores verificados en §2.1`);
    }

    const doc = mupdf.Document.openDocument(pdfBytes, 'application/pdf');
    if (doc.countPages() !== source.pages) {
      throw new Error(`Conteo de páginas inválido en ${source.logicalName}`);
    }

    sourceSummaries.push({
      moduleId: source.moduleId,
      document: source.logicalName,
      pages: source.pages,
      bytes: source.bytes,
      sha256: source.sha256,
    });

    for (let pageIdx = 0; pageIdx < source.pages; pageIdx += 1) {
      const pageNum = pageIdx + 1;
      const page = doc.loadPage(pageIdx);

      // Render de referencia para revisión visual lado a lado (content-source/review/pages)
      const refPix = page.toPixmap([1.5, 0, 0, 1.5, 0, 0], mupdf.ColorSpace.DeviceRGB, false, true);
      const refFile = `${source.moduleId}-p${String(pageNum).padStart(2, '0')}.png`;
      fs.writeFileSync(path.join(PAGES_DIR, refFile), refPix.asPNG());

      let imgIndex = 0;
      const prefix = source.moduleId.replace('parte', 'P');
      const device = new mupdf.Device({
        fillImage(image) {
          imgIndex += 1;
          const key = `${prefix}p${pageNum}#${imgIndex}`;
          const png = Buffer.from(image.toPixmap().asPNG());
          const actual12 = sha256Hex(png).slice(0, 12);
          const catalogEntry = catalogByKey.get(key);
          if (!catalogEntry) {
            throw new Error(`Objeto PDF no catalogado encontrado: ${key} (hash ${actual12})`);
          }
          if (catalogEntry.expectedHash12 !== actual12) {
            throw new Error(
              `Hash distinto en ${key}: esperado ${catalogEntry.expectedHash12}, obtenido ${actual12}`
            );
          }
          extractedBuffersByKey.set(key, png);
        },
      });
      page.run(device, mupdf.Matrix.identity);
    }
  }

  // Verificar que todos los 72 objetos del catálogo existan
  for (const item of IMAGE_CATALOG) {
    if (!extractedBuffersByKey.has(item.key)) {
      throw new Error(`Falta objeto esperado en PDF: ${item.key}`);
    }
  }

  const manifestImages = [];
  const duplicates = [];
  const skipped = [];

  for (const item of IMAGE_CATALOG) {
    const rawBuffer = extractedBuffersByKey.get(item.key);

    if (item.method === 'skip' || item.method === 'composite-patch') {
      skipped.push({
        key: item.key,
        moduleId: item.moduleId,
        page: item.page,
        reason: item.description,
      });
      continue;
    }

    if (item.method === 'duplicate') {
      duplicates.push({
        key: item.key,
        moduleId: item.moduleId,
        page: item.page,
        imageId: item.imageId,
        duplicateOf: item.duplicateOf,
        objectSha256: sha256Hex(rawBuffer),
      });
      continue;
    }

    if (item.method === 'embedded') {
      const info = await writeMasterAndGrid(item.moduleId, item.imageId, rawBuffer);
      manifestImages.push({
        imageId: item.imageId,
        moduleId: item.moduleId,
        page: item.page,
        pdfObjectKey: item.key,
        method: 'embedded',
        annotationsBaked: item.annotationsBaked,
        composite: item.composite,
        description: item.description,
        ...info,
      });
      continue;
    }

    if (item.method === 'composite') {
      const patchRaw = extractedBuffersByKey.get(item.patchKey);
      const { left, top, width, height } = item.patchPlacement;
      const resizedPatch = await sharp(patchRaw)
        .resize({ width, height, fit: 'fill' })
        .png()
        .toBuffer();

      const composedPng = await sharp(rawBuffer)
        .composite([{ input: resizedPatch, left, top }])
        .png()
        .toBuffer();

      const info = await writeMasterAndGrid(item.moduleId, item.imageId, composedPng);
      manifestImages.push({
        imageId: item.imageId,
        moduleId: item.moduleId,
        page: item.page,
        pdfObjectKey: item.key,
        method: 'composite',
        patchKey: item.patchKey,
        patchPlacement: item.patchPlacement,
        annotationsBaked: item.annotationsBaked,
        composite: true,
        description: item.description,
        ...info,
      });
      continue;
    }

    if (item.method === 'crop') {
      for (const cropSpec of item.crops) {
        const croppedPng = await sharp(rawBuffer)
          .extract({
            left: cropSpec.left,
            top: cropSpec.top,
            width: cropSpec.width,
            height: cropSpec.height,
          })
          .png()
          .toBuffer();

        const info = await writeMasterAndGrid(item.moduleId, cropSpec.imageId, croppedPng);
        manifestImages.push({
          imageId: cropSpec.imageId,
          moduleId: item.moduleId,
          page: item.page,
          pdfObjectKey: item.key,
          method: 'crop',
          cropBox: {
            left: cropSpec.left,
            top: cropSpec.top,
            width: cropSpec.width,
            height: cropSpec.height,
          },
          annotationsBaked: cropSpec.annotationsBaked,
          composite: false,
          description: cropSpec.description,
          ...info,
        });
      }
    }
  }

  const manifest = {
    schemaVersion: 2,
    policy: 'CA-01 / DA-26 Option B (intact masters + anonymized derived WebP)',
    sources: sourceSummaries,
    summary: {
      totalCatalogEntries: IMAGE_CATALOG.length,
      uniqueMasters: manifestImages.length,
      duplicates: duplicates.length,
      skippedOrPatch: skipped.length,
    },
    images: manifestImages,
    duplicates,
    skipped,
  };

  const manifestPath = path.join(CONTENT_SOURCE_DIR, 'manifest.json');
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');

  console.log(
    `Extracción determinista completada: ${manifestImages.length} maestras PNG únicas, ${duplicates.length} duplicados, ${skipped.length} omitidas/parche.`
  );
}

runExtraction().catch((err) => {
  console.error('Error en extract.mjs:', err);
  process.exit(1);
});

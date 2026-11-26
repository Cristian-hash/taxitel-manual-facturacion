import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as mupdf from 'mupdf';
import { PDF_SOURCES, resolvePdfSourcePath } from './sources.config.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '../..');

function sha256Buffer(buffer) {
  return crypto.createHash('sha256').update(buffer).digest('hex').toLowerCase();
}

function verifySourcesOnly() {
  let totalBytes = 0;
  let totalPages = 0;
  let failures = 0;

  console.log('=== Verificación de fuentes PDF (solo lectura, §2.1) ===');

  for (const entry of PDF_SOURCES) {
    const resolvedPath = resolvePdfSourcePath(entry, PROJECT_ROOT);
    if (!resolvedPath) {
      console.error(
        `[FALLO] ${entry.logicalName}: no se encontró archivo en ruta local ni en .user_uploaded.`
      );
      failures += 1;
      continue;
    }

    const buffer = fs.readFileSync(resolvedPath);
    const actualBytes = buffer.length;
    const actualHash = sha256Buffer(buffer);
    const doc = mupdf.Document.openDocument(buffer, 'application/pdf');
    const actualPages = doc.countPages();

    const bytesOk = actualBytes === entry.bytes;
    const pagesOk = actualPages === entry.pages;
    const hashOk = actualHash === entry.sha256;

    if (!bytesOk || !pagesOk || !hashOk) {
      console.error(
        `[FALLO] ${entry.logicalName} (${resolvedPath}): bytes=${actualBytes}/${entry.bytes}, pages=${actualPages}/${entry.pages}, sha256=${actualHash}/${entry.sha256}`
      );
      failures += 1;
      continue;
    }

    totalBytes += actualBytes;
    totalPages += actualPages;
    console.log(
      `[OK] ${entry.logicalName} <- ${path.basename(resolvedPath)} | ${actualPages} págs. | ${actualBytes} bytes | sha256=${actualHash}`
    );
  }

  if (failures > 0) {
    console.error(`Verificación de fuentes fallida (${failures} error(es)).`);
    process.exit(1);
  }

  console.log(
    `Resumen fuentes: 4/4 PDF verificados | ${totalPages} páginas | ${totalBytes} bytes`
  );
}

function verifyAllArtifacts() {
  verifySourcesOnly();

  const manifestPath = path.join(PROJECT_ROOT, 'content-source', 'manifest.json');
  if (!fs.existsSync(manifestPath)) {
    console.error(
      `[BLOQUEADO] No existe ${manifestPath}. Ejecuta T2.2/T2.3 tras autorización de política de imágenes (DA-26).`
    );
    process.exit(1);
  }

  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const items = Array.isArray(manifest.images) ? manifest.images : [];
  if (items.length === 0) {
    console.error('[FALLO] manifest.json no contiene entradas en images[].');
    process.exit(1);
  }

  let failures = 0;
  for (const item of items) {
    if (item.duplicateOf) {
      continue;
    }

    if (!item.masterPath || !item.masterSha256) {
      console.error(`[FALLO] Entrada ${item.imageId} sin masterPath o masterSha256.`);
      failures += 1;
      continue;
    }

    const fullMaster = path.join(PROJECT_ROOT, item.masterPath);
    if (!fs.existsSync(fullMaster)) {
      console.error(`[FALLO] Falta maestra PNG: ${item.masterPath}`);
      failures += 1;
    } else {
      const actualMasterHash = sha256Buffer(fs.readFileSync(fullMaster));
      if (actualMasterHash !== item.masterSha256) {
        console.error(
          `[FALLO] Hash distinto en maestra ${item.masterPath}: ${actualMasterHash} !== ${item.masterSha256}`
        );
        failures += 1;
      }
    }

    if (!item.webpPath || !item.webpSha256) {
      console.error(`[FALLO] Entrada ${item.imageId} sin webpPath o webpSha256.`);
      failures += 1;
      continue;
    }

    const fullWebp = path.join(PROJECT_ROOT, item.webpPath);
    if (!fs.existsSync(fullWebp)) {
      console.error(`[FALLO] Falta WebP publicado: ${item.webpPath}`);
      failures += 1;
    } else {
      const webpBuffer = fs.readFileSync(fullWebp);
      const actualWebpHash = sha256Buffer(webpBuffer);
      const maxKb = item.composite ? 300 : 200;
      if (actualWebpHash !== item.webpSha256) {
        console.error(
          `[FALLO] Hash distinto en WebP ${item.webpPath}: ${actualWebpHash} !== ${item.webpSha256}`
        );
        failures += 1;
      }
      if (webpBuffer.length > maxKb * 1024) {
        console.error(
          `[FALLO] Peso excedido en ${item.webpPath}: ${webpBuffer.length} bytes > ${maxKb} KB`
        );
        failures += 1;
      }
    }
  }

  if (failures > 0) {
    console.error(`Verificación completa fallida (${failures} error(es)).`);
    process.exit(1);
  }

  console.log(`Resumen completo: ${items.length} entradas de manifest.json verificadas.`);
}

const args = new Set(process.argv.slice(2));
if (args.has('--all')) {
  verifyAllArtifacts();
} else {
  verifySourcesOnly();
}

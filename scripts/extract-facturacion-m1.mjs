import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');

const mupdf = await import('../tools/pdf-extract/node_modules/mupdf/dist/mupdf.js');
const require = createRequire(import.meta.url);
const sharp = require('../tools/pdf-extract/node_modules/sharp');

const PDF_PATH = path.join(
  PROJECT_ROOT,
  'content-source',
  'facturacion',
  'manual-facturacion-modulo-1.pdf'
);
const OUT_DIR = path.join(PROJECT_ROOT, 'public', 'content', 'parte1', 'img');

const PAGES = [
  { page: 2, id: 'f1-pg02-app-sunat', extraW: 2 },
  { page: 3, id: 'f1-pg03-clave-sol', extraW: 0 },
  { page: 4, id: 'f1-pg04-menu-facturas', extraW: 0 },
  { page: 5, id: 'f1-pg05-paso-a-paso', extraW: 0 },
  { page: 6, id: 'f1-pg06-terminos', extraW: 0 },
  { page: 7, id: 'f1-pg07-datos-cliente', extraW: 0 },
  { page: 8, id: 'f1-pg08-datos-comprobante', extraW: 0 },
  { page: 9, id: 'f1-pg09-agregar-producto', extraW: 0 },
  { page: 10, id: 'f1-pg10-campos-con-igv', extraW: 0 },
  { page: 11, id: 'f1-pg11-campos-sin-igv', extraW: 0 },
  { page: 12, id: 'f1-pg12-anadir-catalogo', extraW: 0 },
  { page: 13, id: 'f1-pg13-verificar-igv', extraW: 0 },
  { page: 14, id: 'f1-pg14-resumen-factura', extraW: 0 },
  { page: 15, id: 'f1-pg15-vista-preliminar', extraW: 0 },
  { page: 16, id: 'f1-pg16-lista-productos', extraW: 2 },
  { page: 17, id: 'f1-pg17-detalle-producto', extraW: 0 },
  { page: 18, id: 'f1-pg18-emitir-comprobante', extraW: 0 },
];

const SCALE = 2.5;
const doc = mupdf.Document.openDocument(fs.readFileSync(PDF_PATH), 'application/pdf');
fs.mkdirSync(OUT_DIR, { recursive: true });

const manifest = [];

for (const item of PAGES) {
  const page = doc.loadPage(item.page - 1);
  const st = JSON.parse(page.toStructuredText('preserve-images').asJSON());
  const imgBlocks = (st.blocks || []).filter((b) => b.type === 'image' && b.bbox);
  if (imgBlocks.length === 0) {
    throw new Error(`No image block found on page ${item.page}`);
  }

  // Usar el rectángulo envolvente de las imágenes en la página (p.ej. P7 tiene parche inferior).
  const minX = Math.max(0, Math.min(...imgBlocks.map((b) => b.bbox.x)));
  const minY = Math.max(0, Math.min(...imgBlocks.map((b) => b.bbox.y)));
  const maxX = Math.max(...imgBlocks.map((b) => b.bbox.x + b.bbox.w)) + item.extraW;
  const maxY = Math.max(...imgBlocks.map((b) => b.bbox.y + b.bbox.h));

  const pixmap = page.toPixmap(
    mupdf.Matrix.scale(SCALE, SCALE),
    mupdf.ColorSpace.DeviceRGB,
    false,
    true
  );
  const pngBuffer = pixmap.asPNG();
  const fullW = pixmap.getWidth();
  const fullH = pixmap.getHeight();

  const left = Math.max(0, Math.floor(minX * SCALE));
  const top = Math.max(0, Math.floor(minY * SCALE));
  const width = Math.min(fullW - left, Math.ceil((maxX - minX) * SCALE));
  const height = Math.min(fullH - top, Math.ceil((maxY - minY) * SCALE));

  const outPath = path.join(OUT_DIR, `${item.id}.webp`);
  const info = await sharp(pngBuffer)
    .extract({ left, top, width, height })
    .webp({ quality: 90, effort: 5 })
    .toFile(outPath);

  manifest.push({
    page: item.page,
    id: item.id,
    width: info.width,
    height: info.height,
    bytes: info.size,
  });
}

console.log(JSON.stringify(manifest, null, 2));

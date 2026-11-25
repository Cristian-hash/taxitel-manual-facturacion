import fs from 'fs';
import * as mupdf from 'mupdf';
import path from 'path';

const uploadDir = 'C:/Users/JORGE/.gemini/antigravity/brain/0a83ba60-4879-4cd9-82ec-c3f6758eeb74/.user_uploaded';
const outputDir = 'd:/Usuarios/JORGE/Desktop/APLICATIVO/docs/scratch/parte1_pages';

fs.mkdirSync(outputDir, { recursive: true });

const parte1Path = path.join(uploadDir, 'media_1795206377310_cea06a59.pdf');
const buf = fs.readFileSync(parte1Path);
const doc = mupdf.Document.openDocument(buf, 'application/pdf');

const pageCount = doc.countPages();
console.log(`Renderizando ${pageCount} páginas como PNG...`);

for (let i = 0; i < pageCount; i++) {
  const page = doc.loadPage(i);
  // Render at 150 DPI (scale = 150/72 ≈ 2.08)
  const pixmap = page.toPixmap([2, 0, 0, 2, 0, 0], mupdf.ColorSpace.DeviceRGB, false, true);
  const pngData = pixmap.asPNG();
  const outFile = path.join(outputDir, `page_${String(i + 1).padStart(2, '0')}.png`);
  fs.writeFileSync(outFile, pngData);
  console.log(`Página ${i + 1}: ${pixmap.getWidth()}x${pixmap.getHeight()} -> ${outFile}`);
}

console.log('\nTodas las páginas renderizadas.');

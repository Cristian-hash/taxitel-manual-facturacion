const fs = require('fs');
const mupdf = require('mupdf');
const path = require('path');

const uploadDir = 'C:/Users/JORGE/.gemini/antigravity/brain/0a83ba60-4879-4cd9-82ec-c3f6758eeb74/.user_uploaded';
const outputDir = 'd:/Usuarios/JORGE/Desktop/APLICATIVO/docs/scratch';

const files = {
  'PARTE_1': 'media_1795206377310_cea06a59.pdf',
  'PARTE_2': 'media_1795206377310_188e6014.pdf',
  'PARTE_3': 'media_1795206377486_3a325359.pdf',
  'PARTE_4': 'media_1795206377306_eb2768be.pdf',
};

// Extract text from PARTE 1
const parte1Path = path.join(uploadDir, files['PARTE_1']);
const buf = fs.readFileSync(parte1Path);
const doc = mupdf.Document.openDocument(buf, 'application/pdf');

const pageCount = doc.countPages();
console.log(`PARTE 1: ${pageCount} páginas\n`);

let fullText = '';
for (let i = 0; i < pageCount; i++) {
  const page = doc.loadPage(i);
  const text = page.toStructuredText('preserve-whitespace').asText();
  console.log(`\n=== PÁGINA ${i + 1} ===\n`);
  console.log(text);
  fullText += `\n=== PÁGINA ${i + 1} ===\n\n${text}\n`;
}

fs.writeFileSync(path.join(outputDir, 'parte1_texto.txt'), fullText, 'utf8');
console.log('\n\nTexto guardado.');

// Basic info from other PDFs
console.log('\n=== INFO BÁSICA DE OTROS PDFs ===\n');
for (const [name, file] of Object.entries(files)) {
  if (name === 'PARTE_1') continue;
  const fp = path.join(uploadDir, file);
  const b = fs.readFileSync(fp);
  const d = mupdf.Document.openDocument(b, 'application/pdf');
  console.log(`${name}: ${d.countPages()} páginas, ${(b.length/1024).toFixed(1)} KB`);
}

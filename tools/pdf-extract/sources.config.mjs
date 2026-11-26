import fs from 'node:fs';
import path from 'node:path';

export const DEFAULT_UPLOAD_DIR =
  'C:/Users/JORGE/.gemini/antigravity/brain/0a83ba60-4879-4cd9-82ec-c3f6758eeb74/.user_uploaded';

export const PDF_SOURCES = [
  {
    moduleId: 'parte1',
    logicalName: 'PARTE_1.pdf',
    uploadedName: 'media_1795206377310_cea06a59.pdf',
    bytes: 851462,
    pages: 13,
    sha256: 'b5ffc1b4e34c5516fbd6373f0231f16cf83d2246a4fd27bd9fece9a259fe8a6d',
  },
  {
    moduleId: 'parte2',
    logicalName: 'Parte_2_ok.pdf',
    uploadedName: 'media_1795206377310_188e6014.pdf',
    bytes: 732858,
    pages: 12,
    sha256: '6247462bd701a90700f52284c88924fbdca3fcf2fbca3da5bc7649253b684e23',
  },
  {
    moduleId: 'parte3',
    logicalName: 'PARTE_3_ok.pdf',
    uploadedName: 'media_1795206377486_3a325359.pdf',
    bytes: 1480035,
    pages: 20,
    sha256: '9181beaf44ca8033e9bdd9779296a89fb88c61b185aff518efc7b4c872cc6535',
  },
  {
    moduleId: 'parte4',
    logicalName: 'PARTE_4_ok.pdf',
    uploadedName: 'media_1795206377306_eb2768be.pdf',
    bytes: 265762,
    pages: 6,
    sha256: '33046037d4bd9ddfb777f86fc3c2a29af16d35de63f5a83e2f1073790f3b76a8',
  },
];

/**
 * Resuelve la ruta de lectura de un PDF sin copiar ni modificar archivos originales.
 */
export function resolvePdfSourcePath(entry, projectRoot) {
  const candidates = [];

  if (process.env.TAXITEL_PDF_DIR) {
    candidates.push(path.join(process.env.TAXITEL_PDF_DIR, entry.logicalName));
    candidates.push(path.join(process.env.TAXITEL_PDF_DIR, entry.uploadedName));
  }

  candidates.push(path.join(projectRoot, 'content-source', 'pdf', entry.logicalName));
  candidates.push(path.join(DEFAULT_UPLOAD_DIR, entry.uploadedName));

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }

  return null;
}

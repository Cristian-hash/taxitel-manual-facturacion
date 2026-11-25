import assert from 'node:assert/strict';
import * as mupdf from 'mupdf';
import sharp from 'sharp';

assert.equal(
  typeof mupdf.Document?.openDocument,
  'function',
  'mupdf.Document.openDocument debe estar disponible'
);

const webpBuffer = await sharp({
  create: {
    width: 1,
    height: 1,
    channels: 3,
    background: { r: 0, g: 0, b: 0 }
  }
})
  .webp()
  .toBuffer();

assert.ok(webpBuffer.length > 0, 'sharp debe generar un buffer WebP válido');

console.log(
  `check-tools OK: mupdf cargado correctamente, sharp WebP (${webpBuffer.length} bytes)`
);

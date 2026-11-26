import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, it } from 'node:test';
import sharp from 'sharp';
import {
  runValidateContent,
  sha256Buffer,
  validateManifestAndRules,
  validateModuleJson,
  validateModulesIndex,
  validateRect,
} from './validate-content.mjs';

function makeValidModulesIndex() {
  return [
    {
      id: 'parte1',
      order: 1,
      title: 'Parte 1',
      summary: 'S1',
      icon: 'street-service',
      sourceDocument: 'PARTE_1.pdf',
      pageRange: [1, 13],
      totalProcedures: 6,
      totalSteps: 12,
      estimatedMinutes: 8,
      contentUrl: '/content/parte1/module.json',
      relatedTourId: 'sim-mission-calle',
      status: 'draft',
    },
    {
      id: 'parte2',
      order: 2,
      title: 'Parte 2',
      summary: 'S2',
      icon: 'app-trip',
      sourceDocument: 'Parte_2_ok.pdf',
      pageRange: [1, 12],
      totalProcedures: 5,
      totalSteps: 11,
      estimatedMinutes: 10,
      contentUrl: '/content/parte2/module.json',
      relatedTourId: 'sim-mission-app',
      status: 'draft',
    },
    {
      id: 'parte3',
      order: 3,
      title: 'Parte 3',
      summary: 'S3',
      icon: 'menu-recharges',
      sourceDocument: 'PARTE_3_ok.pdf',
      pageRange: [1, 13],
      totalProcedures: 5,
      totalSteps: 12,
      estimatedMinutes: 10,
      contentUrl: '/content/parte3/module.json',
      relatedTourId: 'sim-mission-menu',
      status: 'draft',
    },
    {
      id: 'parte4',
      order: 4,
      title: 'Parte 4',
      summary: 'S4',
      icon: 'corporate-voucher',
      sourceDocument: 'PARTE_4_ok.pdf',
      pageRange: [1, 6],
      totalProcedures: 3,
      totalSteps: 6,
      estimatedMinutes: 6,
      contentUrl: '/content/parte4/module.json',
      relatedTourId: 'sim-mission-vales',
      status: 'draft',
    },
  ];
}

describe('validate-content', () => {
  it('valida el estado real del repositorio sin errores', async () => {
    const result = await runValidateContent();
    assert.equal(result.ok, true, `Errores inesperados: ${result.errors.join('; ')}`);
    assert.equal(result.stats.modules, 4);
    assert.equal(result.stats.uniqueMasters, 61);
    assert.equal(result.stats.validatedWebp, 61);
  });

  it('rechaza rectángulos fuera de [0, 100] o que exceden x+w > 100', () => {
    const errors = [];
    validateRect({ x: -2, y: 10, w: 20, h: 20 }, 'hl-neg', errors);
    validateRect({ x: 80, y: 10, w: 30, h: 20 }, 'hl-overflow', errors);
    assert.ok(errors.some((e) => e.includes('hl-neg')));
    assert.ok(errors.some((e) => e.includes('hl-overflow')));
  });

  it('rechaza module.json con src faltante, rect inválido y regla RN fuera de rango', () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'taxitel-val-mod-'));
    try {
      const errors = [];
      validateModuleJson({
        projectRoot: tmpDir,
        moduleData: {
          id: 'parte1',
          schemaVersion: 2,
          source: { document: 'PARTE_1.pdf', page: 1, classification: 'DOC' },
          procedures: [{ id: 'p1', order: 1, title: 'P1', summary: 'S', stepIds: ['s1'] }],
          steps: [
            {
              id: 's1',
              order: 1,
              procedureId: 'p1',
              modality: 'EXPLICATIVO',
              title: 'Paso 1',
              instruction: 'Inst',
              tips: [],
              businessRuleIds: ['RN-99'],
              source: { document: 'PARTE_1.pdf', page: 1, classification: 'DOC' },
              captures: [
                {
                  imageId: 'img-inexistente',
                  src: '/content/parte1/img/no-existe.webp',
                  alt: 'Missing',
                  width: 320,
                  height: 640,
                  annotationsBaked: false,
                  source: { document: 'PARTE_1.pdf', page: 1, classification: 'DOC' },
                  highlights: [
                    { id: 'h1', kind: 'box', rect: { x: 90, y: 10, w: 25, h: 10 }, color: 'red' },
                  ],
                  hotspots: [
                    { id: 'hs1', rect: { x: 10, y: 110, w: 10, h: 10 }, ariaLabel: 'H', correct: true },
                  ],
                },
              ],
            },
          ],
        },
        errors,
      });

      assert.ok(errors.some((e) => e.includes('RN-99')));
      assert.ok(errors.some((e) => e.includes('no-existe.webp')));
      assert.ok(errors.some((e) => e.includes('highlights[0]')));
      assert.ok(errors.some((e) => e.includes('hotspots[0]')));
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('rechaza manifest.json cuando falta regla de anonimización o falta WebP en disco', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'taxitel-val-man-'));
    try {
      const masterRel = 'content-source/parte1/masters/demo.png';
      const fullMaster = path.join(tmpDir, masterRel);
      fs.mkdirSync(path.dirname(fullMaster), { recursive: true });
      const pngBuf = await sharp({
        create: { width: 10, height: 10, channels: 3, background: { r: 1, g: 2, b: 3 } },
      })
        .png()
        .toBuffer();
      fs.writeFileSync(fullMaster, pngBuf);

      const errors = [];
      await validateManifestAndRules({
        projectRoot: tmpDir,
        manifest: {
          schemaVersion: 2,
          summary: { needsReview: 0 },
          images: [
            {
              imageId: 'img-sin-regla',
              composite: false,
              width: 10,
              height: 10,
              masterPath: masterRel,
              masterSha256: sha256Buffer(pngBuf),
              webpPath: 'public/content/parte1/img/missing.webp',
              webpSha256: '0'.repeat(64),
            },
          ],
        },
        rules: {},
        errors,
      });

      assert.ok(errors.some((e) => e.includes('falta regla para la imagen "img-sin-regla"')));
      assert.ok(errors.some((e) => e.includes('WebP derivada faltante')));
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('rechaza modules.json si el conteo global difiere de 19 procedimientos y 41 pasos', () => {
    const modules = makeValidModulesIndex();
    modules[0].totalSteps = 99;
    const errors = [];
    validateModulesIndex(modules, errors);
    assert.ok(errors.some((e) => e.includes('esperado 41')));
  });
});

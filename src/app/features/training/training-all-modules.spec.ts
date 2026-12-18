import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import modulesJson from '../../../../public/content/modules.json';
import parte1Json from '../../../../public/content/parte1/module.json';
import { routes } from '../../app.routes';
import { ModuleIndexEntry, Step, TrainingModule } from '../../core/models';
import {
  PROGRESS_STORAGE_KEY,
  ProgressService,
} from '../../core/services/progress.service';
import { TourEngineService } from '../../tour';
import { mapTrainingModuleToTourConfig } from './training-player.helpers';

const modulesCatalog = modulesJson as unknown as readonly ModuleIndexEntry[];
const trainingModules: readonly TrainingModule[] = [
  parte1Json as unknown as TrainingModule,
];

function isRectValid(rect: { x: number; y: number; w: number; h: number }): boolean {
  return (
    rect.x >= 0 &&
    rect.y >= 0 &&
    rect.w > 0 &&
    rect.h > 0 &&
    rect.x + rect.w <= 100 &&
    rect.y + rect.h <= 100
  );
}

describe('Taxitel Manual de Facturación — Integral Validation (Módulo 1: 5 procedimientos, 17 pasos, 18 páginas)', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    window.localStorage.clear();
  });

  describe('1. Content Integrity and Source Traceability', () => {
    it('publishes Facturación Módulo 1 with exact totals (5 procedures, 17 steps, 18 PDF pages)', () => {
      expect(modulesCatalog).toHaveLength(1);
      const entry = modulesCatalog[0];
      expect(entry.id).toBe('parte1');
      expect(entry.order).toBe(1);
      expect(entry.status).toBe('published');
      expect(entry.totalProcedures).toBe(5);
      expect(entry.totalSteps).toBe(17);
      expect(entry.sourceDocument).toBe('manual-facturacion-modulo-1.pdf');

      const mod = trainingModules[0];
      expect(mod.id).toBe('parte1');
      expect(mod.procedures).toHaveLength(5);
      expect(mod.steps).toHaveLength(17);

      const coveredPages = new Set<number>();
      coveredPages.add(mod.source.page);
      for (const step of mod.steps) {
        coveredPages.add(step.source.page);
        for (const cap of step.captures) {
          coveredPages.add(cap.source.page);
        }
      }
      expect(coveredPages.size).toBe(18);
    });

    it('enforces globally unique IDs, valid coordinates, WebP assets and key IGV/no-IGV rules', () => {
      const procedureIds = new Set<string>();
      const stepIds = new Set<string>();
      const highlightIds = new Set<string>();
      const hotspotIds = new Set<string>();

      const mod = trainingModules[0];
      const mappedStepIds = new Set(mod.procedures.flatMap((p) => p.stepIds));
      expect(mappedStepIds.size).toBe(mod.steps.length);

      mod.procedures.forEach((proc, idx) => {
        expect(proc.order).toBe(idx + 1);
        expect(proc.title.trim().length).toBeGreaterThan(0);
        expect(proc.stepIds.length).toBeGreaterThan(0);
        expect(procedureIds.has(proc.id)).toBe(false);
        procedureIds.add(proc.id);

        for (const sid of proc.stepIds) {
          const matched = mod.steps.find((s) => s.id === sid);
          expect(matched).toBeDefined();
          expect(matched?.procedureId).toBe(proc.id);
        }
      });

      mod.steps.forEach((step: Step, idx: number) => {
        expect(step.order).toBe(idx + 1);
        expect(step.title.trim().length).toBeGreaterThan(0);
        expect(step.instruction.trim().length).toBeGreaterThan(0);
        expect(step.businessRuleIds.length).toBeGreaterThan(0);
        expect(mappedStepIds.has(step.id)).toBe(true);
        expect(stepIds.has(step.id)).toBe(false);
        stepIds.add(step.id);

        const stepHotspotIds = new Set<string>();
        expect(step.captures.length).toBeGreaterThan(0);

        for (const cap of step.captures) {
          expect(cap.src).toMatch(/^\/content\/parte1\/img\/f1-pg\d{2}-.+\.webp$/);
          expect(cap.width).toBeGreaterThan(0);
          expect(cap.height).toBeGreaterThan(0);
          expect(cap.alt.trim().length).toBeGreaterThan(0);

          for (const hl of cap.highlights) {
            expect(highlightIds.has(hl.id)).toBe(false);
            highlightIds.add(hl.id);
            expect(isRectValid(hl.rect)).toBe(true);
          }

          for (const hs of cap.hotspots) {
            expect(hotspotIds.has(hs.id)).toBe(false);
            hotspotIds.add(hs.id);
            stepHotspotIds.add(hs.id);
            expect(isRectValid(hs.rect)).toBe(true);
            expect(hs.ariaLabel.trim().length).toBeGreaterThan(0);
          }
        }

        if (step.modality === 'PRACTICO') {
          expect(step.practiceConfig).toBeDefined();
          expect(stepHotspotIds.has(step.practiceConfig!.targetHotspotId)).toBe(true);
        }
      });

      // Reglas clave de IGV (paso 9) y Sin IGV (paso 10)
      const igvStep = mod.steps.find((s) => s.id === 'f1-s09');
      expect(igvStep?.instruction).toContain('1.18');
      expect((igvStep?.tips ?? []).join(' ')).toContain('16.95');

      const sinIgvStep = mod.steps.find((s) => s.id === 'f1-s10');
      expect(sinIgvStep?.instruction).toContain('SERVICIO DE TAXI');
      expect((sinIgvStep?.tips ?? []).join(' ')).toContain('20.00');

      const tourConfig = mapTrainingModuleToTourConfig(mod);
      expect(tourConfig.id).toBe('training-parte1');
      expect(tourConfig.steps).toHaveLength(17);
    });
  });

  describe('2. Full TrainingPlayerComponent Walkthrough (17 Steps)', () => {
    beforeEach(() => {
      TestBed.configureTestingModule({
        providers: [
          provideRouter(routes, withComponentInputBinding()),
          provideHttpClient(),
          provideHttpClientTesting(),
        ],
      });
      TestBed.inject(ProgressService).reset();
    });

    it('walks through all 17 steps with Back/Next, interactive hotspots, completion redirect and free review', async () => {
      const httpTesting = TestBed.inject(HttpTestingController);
      const progress = TestBed.inject(ProgressService);
      const tourEngine = TestBed.inject(TourEngineService);
      const router = TestBed.inject(Router);

      const harness = await RouterTestingHarness.create('/');
      httpTesting.expectOne('/content/modules.json').flush(modulesCatalog);
      await harness.fixture.whenStable();
      harness.fixture.detectChanges();

      const mod = trainingModules[0];
      await harness.navigateByUrl('/capacitacion/parte1/paso/1');
      httpTesting.expectOne('/content/parte1/module.json').flush(mod);
      await harness.fixture.whenStable();
      harness.fixture.detectChanges();

      const hostEl = harness.routeNativeElement as HTMLElement;
      expect(hostEl.querySelector('.module-title')?.textContent?.trim()).toBe(mod.title);

      for (let idx = 0; idx < mod.steps.length; idx += 1) {
        const step = mod.steps[idx];
        expect(tourEngine.currentStepIndex()).toBe(idx);
        expect(tourEngine.currentStep()?.id).toBe(step.id);

        const renderedImgs = hostEl.querySelectorAll('app-capture-stage img');
        expect(renderedImgs.length).toBe(step.captures.length);

        if (idx === 1) {
          const prevBtn = hostEl.querySelector(
            '.tooltip-actions .btn-secondary'
          ) as HTMLButtonElement | null;
          expect(prevBtn).not.toBeNull();
          prevBtn!.click();
          await harness.fixture.whenStable();
          harness.fixture.detectChanges();
          expect(tourEngine.currentStepIndex()).toBe(0);

          const nextAfterBack = hostEl.querySelector(
            '.tooltip-actions .btn-primary'
          ) as HTMLButtonElement;
          nextAfterBack.click();
          await harness.fixture.whenStable();
          harness.fixture.detectChanges();
          expect(tourEngine.currentStepIndex()).toBe(1);
        }

        if (step.modality === 'PRACTICO' && step.practiceConfig) {
          const hotspotBtn = hostEl.querySelector(
            `[data-hotspot-id="${step.practiceConfig.targetHotspotId}"]`
          ) as HTMLButtonElement | null;
          expect(hotspotBtn).not.toBeNull();
          hotspotBtn!.click();
          await harness.fixture.whenStable();
          harness.fixture.detectChanges();
          expect(tourEngine.isCurrentStepUnlocked()).toBe(true);
        }

        const primaryBtn = hostEl.querySelector(
          '.tooltip-actions .btn-primary'
        ) as HTMLButtonElement | null;
        expect(primaryBtn).not.toBeNull();
        expect(primaryBtn!.disabled).toBe(false);

        const isLast = idx === mod.steps.length - 1;
        if (isLast) {
          expect(primaryBtn!.textContent?.trim()).toBe('Finalizar');
        }

        primaryBtn!.click();
        await harness.fixture.whenStable();
        harness.fixture.detectChanges();

        if (isLast) {
          expect(router.url).toBe('/');
          await harness.fixture.whenStable();
        }
      }

      expect(progress.getModuleProgress('parte1').status).toBe('completed');
      expect(progress.getOverallCompletionPercent(modulesCatalog)).toBe(100);

      // Reingresar a repasar desde paso 1 y saltar libremente al paso 17 sin bloqueo
      await harness.navigateByUrl('/capacitacion/parte1/paso/1');
      await harness.fixture.whenStable();
      harness.fixture.detectChanges();
      expect(tourEngine.currentStepIndex()).toBe(0);

      await harness.navigateByUrl('/capacitacion/parte1/paso/17');
      await harness.fixture.whenStable();
      harness.fixture.detectChanges();
      expect(tourEngine.currentStepIndex()).toBe(16);
      expect((harness.routeNativeElement as HTMLElement).querySelector('.notice-banner')).toBeNull();

      httpTesting.verify();
    });
  });

  describe('3. Isolated Persistence under taxitel.facturacion.progress.v1', () => {
    it('persists and recovers safely under the dedicated Facturación storage key', () => {
      const progress = TestBed.inject(ProgressService);
      expect(PROGRESS_STORAGE_KEY).toBe('taxitel.facturacion.progress.v1');

      progress.markStepCompleted('parte1', 'f1-s01', 2, 17);
      expect(window.localStorage.getItem('taxitel.facturacion.progress.v1')).not.toBeNull();
      expect(window.localStorage.getItem('taxitel.progress.v1')).toBeNull();

      TestBed.resetTestingModule();
      const reloaded = TestBed.inject(ProgressService);
      expect(reloaded.getModuleProgress('parte1').lastStepIndex).toBe(2);
      expect(reloaded.getModuleProgress('parte1').completedStepIds).toEqual(['f1-s01']);

      window.localStorage.setItem(PROGRESS_STORAGE_KEY, '{"schemaVersion":1,"modules":null}');
      TestBed.resetTestingModule();
      const recovered = TestBed.inject(ProgressService);
      expect(recovered.getModuleProgress('parte1').status).toBe('not-started');
    });
  });
});

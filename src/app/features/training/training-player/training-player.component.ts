import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { take } from 'rxjs';
import { ModuleId, TrainingModule } from '../../../core/models';
import { ContentService } from '../../../core/services/content.service';
import { ProgressService } from '../../../core/services/progress.service';
import {
  ResolvedTarget,
  TourEngineService,
  TourOverlayComponent,
  TourProgressComponent,
  TourTargetResolverService,
  TourTooltipComponent,
} from '../../../tour';
import { CaptureStageComponent } from '../capture-stage/capture-stage.component';
import { ProcedureIndexComponent } from '../procedure-index/procedure-index.component';
import {
  computeMaxAllowedStepIndex,
  isStepAccessible,
  mapTrainingModuleToTourConfig,
} from '../training-player.helpers';

const VALID_MODULE_IDS: ReadonlySet<string> = new Set([
  'parte1',
  'parte2',
  'parte3',
  'parte4',
]);

@Component({
  selector: 'app-training-player',
  standalone: true,
  imports: [
    RouterLink,
    CaptureStageComponent,
    ProcedureIndexComponent,
    TourProgressComponent,
    TourOverlayComponent,
    TourTooltipComponent,
  ],
  templateUrl: './training-player.component.html',
  styleUrl: './training-player.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrainingPlayerComponent {
  private readonly doc = inject(DOCUMENT);
  private readonly contentService = inject(ContentService);
  private readonly progressService = inject(ProgressService);
  private readonly targetResolver = inject(TourTargetResolverService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly tourEngine = inject(TourEngineService);
  readonly isWideViewport = signal<boolean>(this.readIsWide());
  readonly isMobileViewport = signal<boolean>(this.readIsMobile());

  readonly moduleId = input<string>('parte1');
  readonly stepIndex = input<string>('1');

  readonly loading = signal<boolean>(true);
  readonly loadError = signal<string | null>(null);
  readonly loadedModule = signal<TrainingModule | null>(null);
  readonly da09Notice = signal<string | null>(null);
  readonly resolvedTarget = signal<ResolvedTarget | null>(null);

  readonly parsedModuleId = computed<ModuleId | null>(() => {
    const raw = this.moduleId();
    return VALID_MODULE_IDS.has(raw) ? (raw as ModuleId) : null;
  });

  readonly requestedZeroBasedStep = computed<number>(() => {
    const parsed = Number.parseInt(this.stepIndex(), 10);
    if (!Number.isFinite(parsed) || parsed < 1) {
      return 0;
    }
    return parsed - 1;
  });

  readonly moduleProgress = computed(() => {
    const modId = this.parsedModuleId();
    if (!modId) {
      return null;
    }
    return this.progressService.state().modules[modId];
  });

  readonly moduleCompleted = computed(
    () => this.moduleProgress()?.status === 'completed'
  );

  readonly completedStepIdsSet = computed<ReadonlySet<string>>(
    () => new Set(this.moduleProgress()?.completedStepIds ?? [])
  );

  readonly skippedStepIdsSet = computed<ReadonlySet<string>>(
    () => new Set(this.moduleProgress()?.skippedStepIds ?? [])
  );

  readonly maxAllowedStepIndex = computed<number>(() => {
    const mod = this.loadedModule();
    const record = this.moduleProgress();
    if (!mod || !record) {
      return 0;
    }
    return computeMaxAllowedStepIndex(mod.steps, record);
  });

  readonly activeStep = computed(() => {
    const mod = this.loadedModule();
    const idx = this.tourEngine.currentStepIndex();
    if (!mod || idx < 0 || idx >= mod.steps.length) {
      return null;
    }
    return mod.steps[idx];
  });

  readonly currentStepHotspotId = computed(
    () => this.activeStep()?.practiceConfig?.targetHotspotId ?? null
  );

  readonly isInteractiveCapture = computed(
    () => this.activeStep()?.modality === 'PRACTICO'
  );

  readonly isTourPaused = computed(() => this.tourEngine.status() === 'paused');
  readonly isTourCompleted = computed(() => this.tourEngine.status() === 'completed');

  constructor() {
    const win = this.doc?.defaultView;
    if (win) {
      const onResize = () => {
        this.isWideViewport.set(this.readIsWide());
        this.isMobileViewport.set(this.readIsMobile());
      };
      win.addEventListener('resize', onResize, { passive: true });
      this.destroyRef.onDestroy(() => win.removeEventListener('resize', onResize));
    }

    this.destroyRef.onDestroy(() => {
      this.tourEngine.reset();
    });

    this.tourEngine.stepChanged$
      .pipe(takeUntilDestroyed())
      .subscribe((event) => {
        const mod = this.loadedModule();
        if (!mod || event.tourId !== `training-${mod.id}`) {
          return;
        }
        const targetRouteStep = event.stepIndex + 1;
        if (String(targetRouteStep) !== this.stepIndex()) {
          void this.router.navigate(
            ['/capacitacion', mod.id, 'paso', targetRouteStep],
            { replaceUrl: true }
          );
        }
      });

    // Carga del módulo cuando cambia :moduleId
    effect((onCleanup) => {
      const modId = this.parsedModuleId();
      this.loading.set(true);
      this.loadError.set(null);
      this.da09Notice.set(null);
      this.loadedModule.set(null);
      this.tourEngine.reset();

      if (!modId) {
        this.loading.set(false);
        this.loadError.set('El módulo solicitado no existe en el catálogo.');
        return;
      }

      const sub = this.contentService
        .getModule(modId)
        .pipe(take(1))
        .subscribe({
          next: (mod) => {
            this.loadedModule.set(mod);
            this.loading.set(false);

            const record = untracked(() => this.progressService.getModuleProgress(mod.id));
            const maxAllowed = computeMaxAllowedStepIndex(mod.steps, record);
            const reqIdx = untracked(() => this.requestedZeroBasedStep());
            const modCompleted = record.status === 'completed';

            let startIdx = reqIdx;
            if (
              reqIdx >= mod.steps.length ||
              !isStepAccessible(reqIdx, maxAllowed, modCompleted)
            ) {
              startIdx = Math.max(0, Math.min(mod.steps.length - 1, maxAllowed));
              this.da09Notice.set(
                'Primero completa los pasos anteriores.'
              );
              void this.router.navigate(
                ['/capacitacion', mod.id, 'paso', startIdx + 1],
                { replaceUrl: true }
              );
            }

            const initialOutcomes = mod.steps.map((step) => {
              if (record.completedStepIds.includes(step.id)) return 'completed' as const;
              if (record.skippedStepIds.includes(step.id)) return 'skipped' as const;
              return 'pending' as const;
            });

            this.tourEngine.start(
              mapTrainingModuleToTourConfig(mod),
              startIdx,
              initialOutcomes
            );
          },
          error: () => {
            this.loading.set(false);
            this.loadError.set(
              'Este módulo todavía no tiene contenido publicado o no pudo cargarse.'
            );
          },
        });

      onCleanup(() => sub.unsubscribe());
    });

    // Sincronización ruta -> motor cuando cambia :stepIndex en el mismo módulo
    effect(() => {
      const mod = this.loadedModule();
      const reqIdx = this.requestedZeroBasedStep();
      if (!mod) {
        return;
      }
      const engineTourId = untracked(() => this.tourEngine.currentTour()?.id);
      if (engineTourId !== `training-${mod.id}`) {
        return;
      }

      const currentIdx = untracked(() => this.tourEngine.currentStepIndex());
      if (reqIdx === currentIdx) {
        return;
      }

      const record = untracked(() => this.progressService.getModuleProgress(mod.id));
      const maxAllowed = computeMaxAllowedStepIndex(mod.steps, record);
      const modCompleted = record.status === 'completed';

      if (
        reqIdx >= mod.steps.length ||
        !isStepAccessible(reqIdx, maxAllowed, modCompleted)
      ) {
        const fallbackIdx = Math.max(0, Math.min(mod.steps.length - 1, maxAllowed));
        this.da09Notice.set(
          'Primero completa los pasos anteriores.'
        );
        void this.router.navigate(
          ['/capacitacion', mod.id, 'paso', fallbackIdx + 1],
          { replaceUrl: true }
        );
        return;
      }

      this.da09Notice.set(null);
      this.tourEngine.goToStep(reqIdx);
    });

    // Persistencia de progreso cuando cambian los resultados o finaliza el tour
    effect(() => {
      const outcomes = this.tourEngine.stepOutcomes();
      const status = this.tourEngine.status();
      const activeIdx = this.tourEngine.currentStepIndex();
      const mod = untracked(() => this.loadedModule());
      const engineTourId = untracked(() => this.tourEngine.currentTour()?.id);

      if (!mod || engineTourId !== `training-${mod.id}`) {
        return;
      }

      const record = untracked(() => this.progressService.getModuleProgress(mod.id));

      outcomes.forEach((outcome, idx) => {
        const step = mod.steps[idx];
        if (!step) {
          return;
        }
        if (outcome === 'completed' && !record.completedStepIds.includes(step.id)) {
          this.progressService.markStepCompleted(
            mod.id,
            step.id,
            activeIdx + 1,
            mod.steps.length
          );
        } else if (
          outcome === 'skipped' &&
          !record.completedStepIds.includes(step.id) &&
          !record.skippedStepIds.includes(step.id)
        ) {
          this.progressService.markStepSkipped(mod.id, step.id, activeIdx + 1);
        }
      });

      if (status === 'completed' && record.status !== 'completed') {
        this.progressService.markModuleCompleted(mod.id);
      }
    });

    // Resolución reactiva del objetivo visual para overlay + tooltip
    effect((onCleanup) => {
      const step = this.tourEngine.currentStep();
      const status = this.tourEngine.status();
      if (!step || status !== 'running') {
        this.resolvedTarget.set(null);
        return;
      }

      let ensuredOnce = false;
      const dispose = this.targetResolver.observeTarget(step.target, (resolved) => {
        this.resolvedTarget.set(resolved);
        if (!ensuredOnce && resolved.found && resolved.scrollNeeded) {
          ensuredOnce = true;
          this.targetResolver.ensureVisible(resolved);
        }
      });

      onCleanup(dispose);
    });
  }

  onHotspotSelected(hotspotId: string): void {
    this.da09Notice.set(null);
    this.tourEngine.submitAction({ targetId: hotspotId });
  }

  onSelectStep(targetZeroBasedIndex: number): void {
    const mod = this.loadedModule();
    if (!mod) {
      return;
    }
    const maxAllowed = this.maxAllowedStepIndex();
    const completed = this.moduleCompleted();

    if (
      targetZeroBasedIndex >= mod.steps.length ||
      !isStepAccessible(targetZeroBasedIndex, maxAllowed, completed)
    ) {
      this.da09Notice.set(
        'Primero completa los pasos anteriores.'
      );
      return;
    }

    this.da09Notice.set(null);
    this.tourEngine.goToStep(targetZeroBasedIndex);
  }

  onTogglePause(): void {
    if (this.tourEngine.status() === 'running') {
      this.tourEngine.pause();
    } else if (this.tourEngine.status() === 'paused') {
      this.tourEngine.resume();
    }
  }

  onRestart(): void {
    this.da09Notice.set(null);
    this.tourEngine.restart();
  }

  onReviewStep(zeroBasedIndex: number): void {
    const mod = this.loadedModule();
    if (!mod) {
      return;
    }
    this.tourEngine.goToStep(zeroBasedIndex);
  }

  private readIsWide(): boolean {
    const mq = this.doc?.defaultView?.matchMedia?.('(min-width: 1024px)');
    return mq ? mq.matches : true;
  }

  private readIsMobile(): boolean {
    const mq = this.doc?.defaultView?.matchMedia?.('(max-width: 767px)');
    return mq ? mq.matches : false;
  }
}

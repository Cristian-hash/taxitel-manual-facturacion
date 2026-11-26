import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  effect,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import { TourStep } from '../../core/models';
import { TargetRectPx, TourFeedback, ViewportRect } from '../tour.types';
import { TooltipSize, computeTooltipPosition } from './tooltip-position';

const DEFAULT_CENTER_RECT: TargetRectPx = {
  left: 0,
  top: 0,
  width: 0,
  height: 0,
  right: 0,
  bottom: 0,
};

function isEditableTarget(target: EventTarget | null): boolean {
  const el = target as { tagName?: string; isContentEditable?: boolean } | null;
  if (!el) return false;
  if (el.isContentEditable) return true;
  const tag = el.tagName?.toUpperCase() ?? '';
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
}

function isInteractiveControl(target: EventTarget | null): boolean {
  const el = target as {
    tagName?: string;
    isContentEditable?: boolean;
    getAttribute?: (name: string) => string | null;
  } | null;
  if (!el) return false;
  if (isEditableTarget(target)) return true;
  const tag = el.tagName?.toUpperCase() ?? '';
  if (tag === 'BUTTON' || tag === 'A') return true;
  return el.getAttribute?.('role') === 'button';
}

@Component({
  selector: 'app-tour-tooltip',
  standalone: true,
  templateUrl: './tour-tooltip.component.html',
  styleUrl: './tour-tooltip.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(keydown)': 'onKeydown($event)',
  },
})
export class TourTooltipComponent {
  private readonly doc = inject(DOCUMENT);

  readonly dialogEl = viewChild<ElementRef<HTMLElement>>('dialogEl');

  readonly step = input.required<TourStep>();
  readonly stepIndex = input<number>(0);
  readonly totalSteps = input<number>(1);
  readonly targetRect = input<TargetRectPx | null>(null);
  readonly canGoPrev = input<boolean>(false);
  readonly canGoNext = input<boolean>(true);
  readonly canSkip = input<boolean>(false);
  readonly feedback = input<TourFeedback | null>(null);
  readonly viewport = input<ViewportRect | null>(null);
  readonly tooltipSize = input<TooltipSize>({ width: 340, height: 260 });

  readonly prevClicked = output<void>();
  readonly nextClicked = output<void>();
  readonly skipClicked = output<void>();
  readonly closeClicked = output<void>();

  readonly effectiveViewport = computed<ViewportRect>(() => {
    const custom = this.viewport();
    if (custom) {
      return custom;
    }
    const win = this.doc.defaultView;
    return {
      width: win?.innerWidth ?? 1280,
      height: win?.innerHeight ?? 720,
    };
  });

  readonly maxHeightPx = computed(() => Math.max(160, this.effectiveViewport().height - 24));

  readonly modalityLabel = computed(() => {
    switch (this.step().modality) {
      case 'PRACTICO':
        return 'Práctica guiada';
      case 'CONDICIONAL':
        return 'Misión interactiva';
      default:
        return 'Explicación';
    }
  });

  readonly isLastStep = computed(() => this.stepIndex() >= this.totalSteps() - 1);

  readonly position = computed(() => {
    const vp = this.effectiveViewport();
    const rect = this.targetRect() ?? DEFAULT_CENTER_RECT;
    const isStageCenter = this.step().target.kind === 'stage-center' || this.targetRect() === null;
    return computeTooltipPosition(
      rect,
      this.tooltipSize(),
      vp,
      this.step().preferredPlacement,
      isStageCenter
    );
  });

  constructor() {
    effect(() => {
      this.step().id;
      const dialog = this.dialogEl()?.nativeElement;
      if (!dialog) {
        return;
      }
      queueMicrotask(() => {
        dialog.focus({ preventScroll: true });
      });
    });
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      event.preventDefault();
      this.closeClicked.emit();
      return;
    }

    if (event.key === 'Enter') {
      if (
        this.step().modality === 'EXPLICATIVO' &&
        this.canGoNext() &&
        !isInteractiveControl(event.target)
      ) {
        event.preventDefault();
        this.nextClicked.emit();
      }
      return;
    }

    if (isEditableTarget(event.target)) {
      return;
    }

    if (event.key === 'ArrowRight' && this.canGoNext()) {
      event.preventDefault();
      this.nextClicked.emit();
    } else if (event.key === 'ArrowLeft' && this.canGoPrev()) {
      event.preventDefault();
      this.prevClicked.emit();
    }
  }
}

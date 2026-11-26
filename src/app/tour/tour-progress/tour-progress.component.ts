import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { TourStepOutcome } from '../tour.types';

@Component({
  selector: 'app-tour-progress',
  standalone: true,
  templateUrl: './tour-progress.component.html',
  styleUrl: './tour-progress.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TourProgressComponent {
  readonly title = input<string>('Progreso del recorrido');
  readonly currentStepIndex = input<number>(0);
  readonly totalSteps = input<number>(0);
  readonly outcomes = input<readonly TourStepOutcome[]>([]);

  readonly restartClicked = output<void>();
  readonly stepSelected = output<number>();

  readonly completedCount = computed(
    () => this.outcomes().filter((item) => item === 'completed').length
  );

  readonly skippedCount = computed(
    () => this.outcomes().filter((item) => item === 'skipped').length
  );

  readonly resolvedCount = computed(() => this.completedCount() + this.skippedCount());

  readonly percent = computed(() => {
    const total = this.totalSteps();
    if (total <= 0) return 0;
    return Math.round((this.resolvedCount() / total) * 100);
  });

  readonly segments = computed(() => {
    const outcomes = this.outcomes();
    const activeIdx = this.currentStepIndex();
    return Array.from({ length: this.totalSteps() }, (_, index) => ({
      index,
      state: index === activeIdx ? 'active' : (outcomes[index] ?? 'pending'),
    }));
  });
}

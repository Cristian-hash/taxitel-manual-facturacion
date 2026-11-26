import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, of } from 'rxjs';
import { ContentService } from '../../core/services/content.service';
import { ProgressService } from '../../core/services/progress.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  private readonly contentService = inject(ContentService);
  private readonly progressService = inject(ProgressService);

  readonly loadError = signal(false);

  readonly modules = toSignal(
    this.contentService.getModules().pipe(
      catchError(() => {
        this.loadError.set(true);
        return of([]);
      })
    ),
    { initialValue: [] }
  );

  readonly totalProcedures = computed(() =>
    this.modules().reduce((sum, item) => sum + item.totalProcedures, 0)
  );

  readonly totalSteps = computed(() =>
    this.modules().reduce((sum, item) => sum + item.totalSteps, 0)
  );

  readonly overallPercent = computed(() =>
    this.progressService.getOverallCompletionPercent(this.modules())
  );
}

import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, shareReplay, throwError } from 'rxjs';
import {
  ModuleId,
  ModuleIndexEntry,
  SimulationSeedData,
  TourConfig,
  TrainingModule,
} from '../models';

@Injectable({ providedIn: 'root' })
export class ContentService {
  private readonly http = inject(HttpClient);

  private modulesCache$: Observable<readonly ModuleIndexEntry[]> | null = null;
  private readonly moduleCache = new Map<ModuleId, Observable<TrainingModule>>();
  private simulatorToursCache$: Observable<readonly TourConfig[]> | null = null;
  private simulationSeedCache$: Observable<SimulationSeedData> | null = null;

  getModules(): Observable<readonly ModuleIndexEntry[]> {
    if (!this.modulesCache$) {
      this.modulesCache$ = this.http
        .get<readonly ModuleIndexEntry[]>('/content/modules.json')
        .pipe(
          catchError((err: unknown) => {
            this.modulesCache$ = null;
            return throwError(() => err);
          }),
          shareReplay(1)
        );
    }
    return this.modulesCache$;
  }

  getModule(id: ModuleId): Observable<TrainingModule> {
    const cached = this.moduleCache.get(id);
    if (cached) {
      return cached;
    }

    const request$ = this.http
      .get<TrainingModule>(`/content/${id}/module.json`)
      .pipe(
        catchError((err: unknown) => {
          this.moduleCache.delete(id);
          return throwError(() => err);
        }),
        shareReplay(1)
      );

    this.moduleCache.set(id, request$);
    return request$;
  }

  getSimulatorTours(): Observable<readonly TourConfig[]> {
    if (!this.simulatorToursCache$) {
      this.simulatorToursCache$ = this.http
        .get<readonly TourConfig[]>('/content/tours/simulator-tours.json')
        .pipe(
          catchError((err: unknown) => {
            this.simulatorToursCache$ = null;
            return throwError(() => err);
          }),
          shareReplay(1)
        );
    }
    return this.simulatorToursCache$;
  }

  getSimulationSeedData(): Observable<SimulationSeedData> {
    if (!this.simulationSeedCache$) {
      this.simulationSeedCache$ = this.http
        .get<SimulationSeedData>('/content/simulation/seed-data.json')
        .pipe(
          catchError((err: unknown) => {
            this.simulationSeedCache$ = null;
            return throwError(() => err);
          }),
          shareReplay(1)
        );
    }
    return this.simulationSeedCache$;
  }

  clearCache(): void {
    this.modulesCache$ = null;
    this.moduleCache.clear();
    this.simulatorToursCache$ = null;
    this.simulationSeedCache$ = null;
  }
}

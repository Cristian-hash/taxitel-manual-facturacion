import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-exploration-placeholder',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="placeholder-card">
      <h1>Modo Exploración — Simulador H-E2</h1>
      <p>
        El simulador interactivo gobernado por la máquina de estados (31 estados y 70
        transiciones) se implementará en las Fases 6 y 7.
      </p>
      <a routerLink="/modulos">← Volver al catálogo de módulos</a>
    </section>
  `,
  styles: `
    .placeholder-card {
      background: var(--tx-bg-surface);
      border: 1px solid var(--tx-border);
      border-radius: var(--tx-radius-md);
      padding: 1.5rem;
    }
    a {
      color: var(--tx-brand-blue-strong);
      font-weight: 700;
      text-decoration: none;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExplorationPlaceholderComponent {}

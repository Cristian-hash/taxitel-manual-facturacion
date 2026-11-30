import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { Capture } from '../../core/models';
import { HighlightOverlayComponent } from '../highlight-overlay/highlight-overlay.component';
import { HotspotLayerComponent } from '../hotspot-layer/hotspot-layer.component';

const MAX_RENDER_SCALE = 1.3;

@Component({
  selector: 'app-screen-capture',
  standalone: true,
  imports: [HighlightOverlayComponent, HotspotLayerComponent],
  templateUrl: './screen-capture.component.html',
  styleUrl: './screen-capture.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScreenCaptureComponent {
  readonly capture = input.required<Capture>();
  readonly interactive = input<boolean>(false);
  readonly showHighlights = input<boolean>(true);
  readonly activeHotspotId = input<string | null>(null);
  readonly lazy = input<boolean>(false);

  readonly hotspotClicked = output<string>();

  /**
   * Regla DA-24: límite de ampliación máxima 1.3x del ancho nativo de la captura.
   */
  readonly maxWidthPx = computed(() => Math.round(this.capture().width * MAX_RENDER_SCALE));
  readonly aspectRatio = computed(() => `${this.capture().width} / ${this.capture().height}`);
  readonly isPortrait = computed(() => this.capture().height > this.capture().width);
  readonly numericRatio = computed(() => this.capture().width / this.capture().height);

  onHotspotClicked(hotspotId: string): void {
    this.hotspotClicked.emit(hotspotId);
  }
}

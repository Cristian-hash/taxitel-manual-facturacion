import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  input,
  output,
  signal,
} from '@angular/core';
import { Capture, SimulatorTheme } from '../../../core/models';
import { PhoneFrameComponent, ScreenCaptureComponent } from '../../../engine';

@Component({
  selector: 'app-capture-stage',
  standalone: true,
  imports: [PhoneFrameComponent, ScreenCaptureComponent],
  templateUrl: './capture-stage.component.html',
  styleUrl: './capture-stage.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CaptureStageComponent {
  readonly captures = input.required<readonly Capture[]>();
  readonly interactive = input<boolean>(false);
  readonly showHighlights = input<boolean>(true);
  readonly activeHotspotId = input<string | null>(null);
  readonly theme = input<SimulatorTheme>('light');

  readonly hotspotSelected = output<string>();

  readonly activeCaptureIndex = signal<number>(0);
  readonly hasMultipleCaptures = computed(() => this.captures().length > 1);
  readonly isActionResultFlow = computed(() => {
    const caps = this.captures();
    const targetId = this.activeHotspotId();
    return caps.length === 2 && !!targetId && caps[0].hotspots.some((hs) => hs.id === targetId);
  });
  readonly showCaptureTabs = computed(
    () => this.hasMultipleCaptures() && !this.isActionResultFlow()
  );
  readonly isModalResult = computed(
    () =>
      this.isActionResultFlow() &&
      this.isPortraitCapture(this.captures()[0]) &&
      !this.isPortraitCapture(this.captures()[1])
  );

  constructor() {
    effect(() => {
      const caps = this.captures();
      const targetHotspotId = this.activeHotspotId();
      if (!targetHotspotId || caps.length <= 1) {
        this.activeCaptureIndex.set(0);
        return;
      }
      const targetIdx = caps.findIndex((cap) =>
        cap.hotspots.some((hs) => hs.id === targetHotspotId)
      );
      this.activeCaptureIndex.set(targetIdx >= 0 ? targetIdx : 0);
    });
  }

  isPortraitCapture(capture: Capture): boolean {
    return capture.height >= capture.width;
  }

  captureTabLabel(capture: Capture, index: number): string {
    return capture.caption?.trim() || `Vista ${index + 1}`;
  }

  selectCapture(index: number): void {
    if (index >= 0 && index < this.captures().length) {
      this.activeCaptureIndex.set(index);
    }
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.selectCapture(0);
    }
  }

  onHotspotClicked(hotspotId: string): void {
    this.hotspotSelected.emit(hotspotId);

    const caps = this.captures();
    if (caps.length > 1 && hotspotId === this.activeHotspotId()) {
      const idx = caps.findIndex((cap) => cap.hotspots.some((hs) => hs.id === hotspotId));
      if (idx >= 0 && idx < caps.length - 1) {
        this.activeCaptureIndex.set(idx + 1);
      }
    }
  }
}

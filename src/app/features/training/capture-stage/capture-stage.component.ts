import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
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

  isPortraitCapture(capture: Capture): boolean {
    return capture.height >= capture.width;
  }

  onHotspotClicked(hotspotId: string): void {
    this.hotspotSelected.emit(hotspotId);
  }
}

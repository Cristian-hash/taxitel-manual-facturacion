import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TextSizeLevel, TextSizeService } from '../../core/services/text-size.service';

interface TextSizeOption {
  readonly level: TextSizeLevel;
  readonly label: string;
  readonly previewPx: number;
}

@Component({
  selector: 'app-text-size-control',
  standalone: true,
  templateUrl: './text-size-control.component.html',
  styleUrl: './text-size-control.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TextSizeControlComponent {
  protected readonly textSize = inject(TextSizeService);

  protected readonly options: readonly TextSizeOption[] = [
    { level: 'normal', label: 'Letra normal', previewPx: 17 },
    { level: 'large', label: 'Letra grande', previewPx: 23 },
    { level: 'xlarge', label: 'Letra muy grande', previewPx: 30 },
  ];
}

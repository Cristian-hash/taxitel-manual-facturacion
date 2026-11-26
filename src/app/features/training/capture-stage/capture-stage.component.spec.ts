import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { Capture } from '../../../core/models';
import { CaptureStageComponent } from './capture-stage.component';

describe('CaptureStageComponent', () => {
  const portraitCapture: Capture = {
    imageId: 'p1-pg04-no-disp-btn',
    src: '/content/parte1/img/p1-pg04-no-disp-btn.webp',
    alt: 'Pantalla NO DISPONIBLE',
    width: 468,
    height: 896,
    annotationsBaked: true,
    source: { document: 'PARTE_1.pdf', page: 4, classification: 'DOC' },
    highlights: [],
    hotspots: [
      {
        id: 'hs-switch',
        rect: { x: 40, y: 85, w: 20, h: 10 },
        ariaLabel: 'Cambiar estado',
        correct: true,
      },
    ],
  };

  const panoramicCapture: Capture = {
    imageId: 'p2-pg04-distancias',
    src: '/content/parte2/img/p2-pg04-distancias.webp',
    alt: 'Lámina de las dos distancias',
    width: 1451,
    height: 746,
    annotationsBaked: true,
    source: { document: 'Parte_2_ok.pdf', page: 4, classification: 'DOC' },
    highlights: [],
    hotspots: [],
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [CaptureStageComponent],
    });
  });

  it('wraps portrait captures in PhoneFrame, renders panoramic captures directly, and forwards hotspotSelected', () => {
    const fixture = TestBed.createComponent(CaptureStageComponent);
    const spy = vi.fn();
    fixture.componentInstance.hotspotSelected.subscribe(spy);
    fixture.componentRef.setInput('captures', [portraitCapture, panoramicCapture]);
    fixture.componentRef.setInput('interactive', true);
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelectorAll('app-phone-frame').length).toBe(1);
    expect(host.querySelectorAll('.panoramic-frame').length).toBe(1);

    const hotspotBtn = host.querySelector('[data-hotspot-id="hs-switch"]') as HTMLButtonElement;
    hotspotBtn.click();
    expect(spy).toHaveBeenCalledWith('hs-switch');
  });
});

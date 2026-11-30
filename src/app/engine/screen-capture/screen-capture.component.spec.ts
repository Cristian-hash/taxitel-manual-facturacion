import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { Capture } from '../../core/models';
import { ScreenCaptureComponent } from './screen-capture.component';

describe('ScreenCaptureComponent', () => {
  const sampleCapture: Capture = {
    imageId: 'p2-pg07-en-sitio',
    src: '/content/parte2/img/p2-pg07-en-sitio.webp',
    alt: 'Pantalla de viaje con botón EN SITIO',
    caption: 'Pulsa EN SITIO al llegar al punto de recojo.',
    width: 300,
    height: 600,
    annotationsBaked: true,
    source: { document: 'Parte_2_ok.pdf', page: 7, classification: 'DOC' },
    highlights: [
      { id: 'hl-1', kind: 'box', rect: { x: 10, y: 80, w: 80, h: 12 }, color: 'blue' },
    ],
    hotspots: [
      {
        id: 'hs-1',
        rect: { x: 10, y: 80, w: 80, h: 12 },
        ariaLabel: 'EN SITIO',
        correct: true,
      },
    ],
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ScreenCaptureComponent],
    });
  });

  it('enforces 1.3x max-scale rule (DA-24), renders layers and forwards hotspot clicks', () => {
    const fixture = TestBed.createComponent(ScreenCaptureComponent);
    const spy = vi.fn();
    fixture.componentInstance.hotspotClicked.subscribe(spy);
    fixture.componentRef.setInput('capture', sampleCapture);
    fixture.componentRef.setInput('interactive', true);
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    const stage = host.querySelector('[data-capture-id="p2-pg07-en-sitio"]') as HTMLElement;
    expect(stage.style.maxWidth).toBe('390px');
    expect(host.querySelector('.capture-caption')).toBeNull();

    const highlight = host.querySelector('[data-highlight-id="hl-1"]') as HTMLElement;
    expect(highlight.getAttribute('data-kind')).toBe('pulse-halo');

    const hotspotBtn = host.querySelector('[data-hotspot-id="hs-1"]') as HTMLButtonElement;
    hotspotBtn.click();
    expect(spy).toHaveBeenCalledWith('hs-1');
  });

  it('supports lazy image loading with async decoding and renders without zoom controls', () => {
    const fixture = TestBed.createComponent(ScreenCaptureComponent);
    fixture.componentRef.setInput('capture', sampleCapture);
    fixture.componentRef.setInput('lazy', true);
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    const img = host.querySelector('.capture-img') as HTMLImageElement;
    expect(img.getAttribute('loading')).toBe('lazy');
    expect(img.getAttribute('decoding')).toBe('async');
    expect(host.querySelector('.zoom-trigger-btn')).toBeNull();
    expect(host.querySelector('.zoom-modal')).toBeNull();
  });
});

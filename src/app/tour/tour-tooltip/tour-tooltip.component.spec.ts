import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { TourStep } from '../../core/models';
import { computeTooltipPosition } from './tooltip-position';
import { TourTooltipComponent } from './tour-tooltip.component';

describe('TourTooltipComponent & computeTooltipPosition', () => {
  const sampleStep: TourStep = {
    id: 'step-quote',
    order: 2,
    modality: 'PRACTICO',
    title: 'Ajustar tarifa',
    body: 'Usa los botones - y + para cotizar.',
    tips: ['Revisa la distancia', 'Pulsa ACEPTAR al finalizar'],
    target: { kind: 'dom-selector', tourId: 'btn-plus' },
    preferredPlacement: 'bottom',
    allowSkip: true,
    source: { document: 'Parte_2_ok.pdf', page: 5, classification: 'DOC' },
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TourTooltipComponent],
    });
  });

  it('computes placements across 4 directions, collision flip and mobile bottom-sheet fallback', () => {
    const size = { width: 320, height: 200 };
    const desktop = { width: 1200, height: 800 };

    const bottomPos = computeTooltipPosition(
      { left: 400, top: 100, width: 120, height: 50, right: 520, bottom: 150 },
      size,
      desktop,
      'bottom'
    );
    expect(bottomPos.placement).toBe('bottom');
    expect(bottomPos.isSheet).toBe(false);

    // Target cerca del borde inferior -> rota hacia 'top'
    const flippedTop = computeTooltipPosition(
      { left: 400, top: 680, width: 120, height: 50, right: 520, bottom: 730 },
      size,
      desktop,
      'bottom'
    );
    expect(flippedTop.placement).toBe('top');

    // Direcciones explícitas right y left
    const rightPos = computeTooltipPosition(
      { left: 100, top: 300, width: 100, height: 60, right: 200, bottom: 360 },
      size,
      desktop,
      'right'
    );
    expect(rightPos.placement).toBe('right');

    const leftPos = computeTooltipPosition(
      { left: 900, top: 300, width: 100, height: 60, right: 1000, bottom: 360 },
      size,
      desktop,
      'left'
    );
    expect(leftPos.placement).toBe('left');

    // Fallback móvil cuando objetivo ocupa > 55% de alto
    const mobileSheet = computeTooltipPosition(
      { left: 20, top: 40, width: 320, height: 480, right: 340, bottom: 520 },
      size,
      { width: 375, height: 700 },
      'right'
    );
    expect(mobileSheet.isSheet).toBe(true);
    expect(mobileSheet.placement).toBe('bottom-sheet');
  });

  it('renders ARIA attributes, source reference, feedback and handles keyboard shortcuts', () => {
    const fixture = TestBed.createComponent(TourTooltipComponent);
    const onNext = vi.fn();
    const onPrev = vi.fn();
    const onSkip = vi.fn();
    const onClose = vi.fn();

    fixture.componentInstance.nextClicked.subscribe(onNext);
    fixture.componentInstance.prevClicked.subscribe(onPrev);
    fixture.componentInstance.skipClicked.subscribe(onSkip);
    fixture.componentInstance.closeClicked.subscribe(onClose);

    fixture.componentRef.setInput('step', sampleStep);
    fixture.componentRef.setInput('stepIndex', 1);
    fixture.componentRef.setInput('totalSteps', 3);
    fixture.componentRef.setInput('canGoPrev', true);
    fixture.componentRef.setInput('canGoNext', true);
    fixture.componentRef.setInput('canSkip', true);
    fixture.componentRef.setInput('viewport', { width: 1200, height: 800 });
    fixture.componentRef.setInput('targetRect', {
      left: 400,
      top: 100,
      width: 120,
      height: 50,
      right: 520,
      bottom: 150,
    });
    fixture.componentRef.setInput('feedback', {
      kind: 'error',
      message: 'Pulsa el botón +',
      timestamp: 1,
    });
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    const dialog = host.querySelector('[role="dialog"]') as HTMLElement;
    expect(dialog.getAttribute('aria-labelledby')).toBe('tour-step-title-step-quote');
    expect(host.textContent).toContain('Paso 2 de 3');
    expect(host.textContent).toContain('Fuente: Parte_2_ok.pdf, pág. 5');
    expect(host.querySelector('[aria-live="assertive"]')?.textContent).toContain('Pulsa el botón +');

    host.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    host.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
    host.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    expect(onNext).toHaveBeenCalledTimes(1);
    expect(onPrev).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);

    (host.querySelector('.btn-ghost') as HTMLButtonElement).click();
    expect(onSkip).toHaveBeenCalledTimes(1);
  });

  it('sets adaptive max-height, focuses dialog on step change, handles Enter on EXPLICATIVO without conflicting with buttons', async () => {
    const doc = TestBed.inject(DOCUMENT);
    const fixture = TestBed.createComponent(TourTooltipComponent);
    const onNext = vi.fn();
    const onPrev = vi.fn();
    fixture.componentInstance.nextClicked.subscribe(onNext);
    fixture.componentInstance.prevClicked.subscribe(onPrev);

    const explanatoryStep: TourStep = {
      ...sampleStep,
      id: 'step-exp',
      modality: 'EXPLICATIVO',
    };

    fixture.componentRef.setInput('step', explanatoryStep);
    fixture.componentRef.setInput('canGoPrev', true);
    fixture.componentRef.setInput('canGoNext', true);
    fixture.componentRef.setInput('viewport', { width: 1024, height: 420 });
    fixture.detectChanges();
    await Promise.resolve();

    const host = fixture.nativeElement as HTMLElement;
    const dialog = host.querySelector('.tour-tooltip') as HTMLElement;
    expect(dialog.style.maxHeight).toBe('396px');
    expect(doc.activeElement).toBe(dialog);

    // Enter sobre el diálogo en paso EXPLICATIVO avanza
    dialog.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    expect(onNext).toHaveBeenCalledTimes(1);

    // Enter sobre un botón interno ("Anterior") NO dispara nextClicked
    const prevBtn = host.querySelector('.btn-secondary') as HTMLButtonElement;
    prevBtn.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    expect(onNext).toHaveBeenCalledTimes(1);

    // Cambio a paso PRACTICO vuelve a enfocar el diálogo y desactiva Enter para avanzar
    fixture.componentRef.setInput('step', { ...sampleStep, id: 'step-prac-2', modality: 'PRACTICO' });
    fixture.detectChanges();
    await Promise.resolve();
    expect(doc.activeElement).toBe(dialog);

    dialog.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    expect(onNext).toHaveBeenCalledTimes(1);
  });
});

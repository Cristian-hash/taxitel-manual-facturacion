import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { TourTargetResolverService } from './tour-target-resolver.service';

describe('TourTargetResolverService', () => {
  let service: TourTargetResolverService;
  let doc: Document;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TourTargetResolverService);
    doc = TestBed.inject(DOCUMENT);
  });

  afterEach(() => {
    doc.body.innerHTML = '';
    vi.restoreAllMocks();
  });

  it('converts capture-rect percentage coordinates into pixels and detects scrollNeeded', () => {
    const el = doc.createElement('div');
    el.setAttribute('data-capture-id', 'p1-pg04-no-disp-btn');
    vi.spyOn(el, 'getBoundingClientRect').mockReturnValue({
      left: 100,
      top: 50,
      width: 400,
      height: 800,
      right: 500,
      bottom: 850,
      x: 100,
      y: 50,
      toJSON: () => ({}),
    });
    doc.body.appendChild(el);

    const resolved = service.resolveTarget(
      {
        kind: 'capture-rect',
        captureId: 'p1-pg04-no-disp-btn',
        rect: { x: 25, y: 50, w: 50, h: 10 },
      },
      { width: 1024, height: 768 }
    );

    expect(resolved.found).toBe(true);
    expect(resolved.rectPx).toEqual({
      left: 200,
      top: 450,
      width: 200,
      height: 80,
      right: 400,
      bottom: 530,
    });
    expect(resolved.scrollNeeded).toBe(false);

    const offscreen = service.resolveTarget(
      {
        kind: 'capture-rect',
        captureId: 'p1-pg04-no-disp-btn',
        rect: { x: 10, y: 95, w: 50, h: 10 },
      },
      { width: 1024, height: 768 }
    );
    expect(offscreen.scrollNeeded).toBe(true);
  });

  it('resolves dom-selector elements and stage-center fallback', () => {
    const btn = doc.createElement('button');
    btn.setAttribute('data-tour-id', 'btn-aceptar');
    vi.spyOn(btn, 'getBoundingClientRect').mockReturnValue({
      left: 40,
      top: 900,
      width: 120,
      height: 44,
      right: 160,
      bottom: 944,
      x: 40,
      y: 900,
      toJSON: () => ({}),
    });
    const scrollMock = vi.fn();
    btn.scrollIntoView = scrollMock;
    doc.body.appendChild(btn);

    const resolvedDom = service.resolveTarget(
      { kind: 'dom-selector', tourId: 'btn-aceptar' },
      { width: 800, height: 600 }
    );
    expect(resolvedDom.found).toBe(true);
    expect(resolvedDom.scrollNeeded).toBe(true);
    expect(resolvedDom.rectPx.width).toBe(120);

    service.ensureVisible(resolvedDom);
    expect(scrollMock).toHaveBeenCalledWith({
      behavior: 'smooth',
      block: 'center',
      inline: 'nearest',
    });

    const missing = service.resolveTarget({ kind: 'dom-selector', tourId: 'missing' });
    expect(missing.found).toBe(false);

    const center = service.resolveTarget({ kind: 'stage-center' }, { width: 1000, height: 700 });
    expect(center.found).toBe(true);
    expect(center.rectPx.left).toBe(500);
    expect(center.rectPx.top).toBe(350);
  });

  it('observes target and cleans up listeners on dispose', () => {
    const el = doc.createElement('div');
    el.setAttribute('data-tour-id', 'observed-target');
    vi.spyOn(el, 'getBoundingClientRect').mockReturnValue({
      left: 50,
      top: 50,
      width: 100,
      height: 40,
      right: 150,
      bottom: 90,
      x: 50,
      y: 50,
      toJSON: () => ({}),
    });
    doc.body.appendChild(el);

    const updates: number[] = [];
    const cleanup = service.observeTarget({ kind: 'dom-selector', tourId: 'observed-target' }, (res) => {
      updates.push(res.rectPx.left);
    });

    expect(updates).toEqual([50]);
    cleanup();
  });
});

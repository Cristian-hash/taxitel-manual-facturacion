import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { TourTarget } from '../core/models';
import { ResolvedTarget, TargetRectPx, ViewportRect } from './tour.types';

const SAFE_VIEWPORT_MARGIN_PX = 24;

const ZERO_RECT: TargetRectPx = {
  left: 0,
  top: 0,
  width: 0,
  height: 0,
  right: 0,
  bottom: 0,
};

function escapeAttrValue(value: string): string {
  if (typeof CSS !== 'undefined' && typeof CSS.escape === 'function') {
    return CSS.escape(value);
  }
  return value.replace(/["\\]/g, '\\$&');
}

function isOutOfViewport(rectPx: TargetRectPx, viewport: ViewportRect): boolean {
  return (
    rectPx.top < SAFE_VIEWPORT_MARGIN_PX ||
    rectPx.left < SAFE_VIEWPORT_MARGIN_PX ||
    rectPx.bottom > viewport.height - SAFE_VIEWPORT_MARGIN_PX ||
    rectPx.right > viewport.width - SAFE_VIEWPORT_MARGIN_PX
  );
}

@Injectable({ providedIn: 'root' })
export class TourTargetResolverService {
  private readonly doc = inject(DOCUMENT);

  getViewport(): ViewportRect {
    const win = this.doc.defaultView;
    const width = win?.innerWidth ?? this.doc.documentElement?.clientWidth ?? 1280;
    const height = win?.innerHeight ?? this.doc.documentElement?.clientHeight ?? 720;
    return { width, height };
  }

  resolveTarget(target: TourTarget, viewport: ViewportRect = this.getViewport()): ResolvedTarget {
    if (target.kind === 'stage-center') {
      const cx = Math.round(viewport.width / 2);
      const cy = Math.round(viewport.height / 2);
      return {
        found: true,
        targetKind: 'stage-center',
        element: null,
        rectPx: { left: cx, top: cy, width: 0, height: 0, right: cx, bottom: cy },
        scrollNeeded: false,
      };
    }

    if (target.kind === 'capture-rect') {
      const selector = `[data-capture-id="${escapeAttrValue(target.captureId)}"]`;
      const element = this.doc.querySelector<HTMLElement>(selector);
      if (!element) {
        return {
          found: false,
          targetKind: 'capture-rect',
          element: null,
          rectPx: ZERO_RECT,
          scrollNeeded: false,
        };
      }

      const hostRect = element.getBoundingClientRect();
      const left = hostRect.left + (target.rect.x / 100) * hostRect.width;
      const top = hostRect.top + (target.rect.y / 100) * hostRect.height;
      const width = (target.rect.w / 100) * hostRect.width;
      const height = (target.rect.h / 100) * hostRect.height;
      const rectPx: TargetRectPx = {
        left,
        top,
        width,
        height,
        right: left + width,
        bottom: top + height,
      };

      return {
        found: true,
        targetKind: 'capture-rect',
        element,
        rectPx,
        scrollNeeded: isOutOfViewport(rectPx, viewport),
      };
    }

    const selector = `[data-tour-id="${escapeAttrValue(target.tourId)}"]`;
    const element = this.doc.querySelector<HTMLElement>(selector);
    if (!element) {
      return {
        found: false,
        targetKind: 'dom-selector',
        element: null,
        rectPx: ZERO_RECT,
        scrollNeeded: false,
      };
    }

    const domRect = element.getBoundingClientRect();
    const rectPx: TargetRectPx = {
      left: domRect.left,
      top: domRect.top,
      width: domRect.width,
      height: domRect.height,
      right: domRect.left + domRect.width,
      bottom: domRect.top + domRect.height,
    };

    return {
      found: true,
      targetKind: 'dom-selector',
      element,
      rectPx,
      scrollNeeded: isOutOfViewport(rectPx, viewport),
    };
  }

  ensureVisible(resolved: ResolvedTarget): void {
    if (!resolved.found || !resolved.scrollNeeded || !resolved.element) {
      return;
    }

    const win = this.doc.defaultView;
    const prefersReducedMotion =
      typeof win?.matchMedia === 'function' &&
      win.matchMedia('(prefers-reduced-motion: reduce)').matches;

    resolved.element.scrollIntoView?.({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'center',
      inline: 'nearest',
    });
  }

  observeTarget(target: TourTarget, onUpdate: (resolved: ResolvedTarget) => void): () => void {
    const win = this.doc.defaultView;
    let rafId: number | null = null;

    const initial = this.resolveTarget(target);
    onUpdate(initial);

    const scheduleUpdate = () => {
      if (typeof win?.requestAnimationFrame === 'function') {
        if (rafId !== null) {
          win.cancelAnimationFrame(rafId);
        }
        rafId = win.requestAnimationFrame(() => {
          rafId = null;
          onUpdate(this.resolveTarget(target));
        });
      } else {
        onUpdate(this.resolveTarget(target));
      }
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' && initial.element
        ? new ResizeObserver(() => scheduleUpdate())
        : null;

    if (resizeObserver && initial.element) {
      resizeObserver.observe(initial.element);
    }

    win?.addEventListener('resize', scheduleUpdate, { passive: true });
    win?.addEventListener('scroll', scheduleUpdate, { passive: true, capture: true });

    return () => {
      if (rafId !== null && typeof win?.cancelAnimationFrame === 'function') {
        win.cancelAnimationFrame(rafId);
      }
      resizeObserver?.disconnect();
      win?.removeEventListener('resize', scheduleUpdate);
      win?.removeEventListener('scroll', scheduleUpdate, { capture: true });
    };
  }
}

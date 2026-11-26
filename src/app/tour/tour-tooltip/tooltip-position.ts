import { TooltipPlacement } from '../../core/models';
import { TargetRectPx, ViewportRect } from '../tour.types';

export interface TooltipSize {
  readonly width: number;
  readonly height: number;
}

export type TooltipPlacementMode =
  | 'top'
  | 'bottom'
  | 'left'
  | 'right'
  | 'center'
  | 'bottom-sheet'
  | 'top-sheet';

export interface TooltipPosition {
  readonly left: number;
  readonly top: number;
  readonly placement: TooltipPlacementMode;
  readonly isSheet: boolean;
}

const VIEWPORT_MARGIN_PX = 12;
const TARGET_GAP_PX = 12;
const MOBILE_BREAKPOINT_PX = 768;

function clamp(value: number, min: number, max: number): number {
  if (max < min) return min;
  return Math.min(max, Math.max(min, value));
}

function fitsViewport(
  left: number,
  top: number,
  size: TooltipSize,
  viewport: ViewportRect
): boolean {
  return (
    left >= VIEWPORT_MARGIN_PX &&
    top >= VIEWPORT_MARGIN_PX &&
    left + size.width <= viewport.width - VIEWPORT_MARGIN_PX &&
    top + size.height <= viewport.height - VIEWPORT_MARGIN_PX
  );
}

function candidateCoords(
  direction: 'top' | 'bottom' | 'left' | 'right',
  targetRect: TargetRectPx,
  size: TooltipSize
): { readonly left: number; readonly top: number } {
  const centerX = targetRect.left + targetRect.width / 2 - size.width / 2;
  const centerY = targetRect.top + targetRect.height / 2 - size.height / 2;

  switch (direction) {
    case 'bottom':
      return { left: centerX, top: targetRect.bottom + TARGET_GAP_PX };
    case 'top':
      return { left: centerX, top: targetRect.top - size.height - TARGET_GAP_PX };
    case 'right':
      return { left: targetRect.right + TARGET_GAP_PX, top: centerY };
    case 'left':
      return { left: targetRect.left - size.width - TARGET_GAP_PX, top: centerY };
  }
}

/**
 * Calcula una posición determinista para el tooltip dentro del viewport visible,
 * aplicando rotación automática ante colisiones y fallback de bottom/top sheet en móvil.
 */
export function computeTooltipPosition(
  targetRect: TargetRectPx,
  tooltipSize: TooltipSize,
  viewport: ViewportRect,
  preferred: TooltipPlacement = 'auto',
  isStageCenter = false
): TooltipPosition {
  const effectiveW = Math.min(tooltipSize.width, Math.max(200, viewport.width - VIEWPORT_MARGIN_PX * 2));
  const effectiveH = Math.min(tooltipSize.height, Math.max(120, viewport.height - VIEWPORT_MARGIN_PX * 2));
  const size: TooltipSize = { width: effectiveW, height: effectiveH };

  if (isStageCenter || (targetRect.width === 0 && targetRect.height === 0)) {
    return {
      left: Math.round(clamp((viewport.width - size.width) / 2, VIEWPORT_MARGIN_PX, viewport.width - size.width - VIEWPORT_MARGIN_PX)),
      top: Math.round(clamp((viewport.height - size.height) / 2, VIEWPORT_MARGIN_PX, viewport.height - size.height - VIEWPORT_MARGIN_PX)),
      placement: 'center',
      isSheet: false,
    };
  }

  if (viewport.width < MOBILE_BREAKPOINT_PX && targetRect.height > viewport.height * 0.55) {
    const placeTop = targetRect.top > viewport.height * 0.35;
    return {
      left: VIEWPORT_MARGIN_PX,
      top: placeTop
        ? VIEWPORT_MARGIN_PX
        : Math.max(VIEWPORT_MARGIN_PX, viewport.height - size.height - VIEWPORT_MARGIN_PX),
      placement: placeTop ? 'top-sheet' : 'bottom-sheet',
      isSheet: true,
    };
  }

  const baseOrder: readonly ('bottom' | 'top' | 'right' | 'left')[] = ['bottom', 'top', 'right', 'left'];
  const order =
    preferred === 'auto'
      ? baseOrder
      : [preferred, ...baseOrder.filter((dir) => dir !== preferred)];

  for (const dir of order) {
    const coords = candidateCoords(dir, targetRect, size);
    const clampedLeft = clamp(coords.left, VIEWPORT_MARGIN_PX, viewport.width - size.width - VIEWPORT_MARGIN_PX);
    if (fitsViewport(clampedLeft, coords.top, size, viewport)) {
      return {
        left: Math.round(clampedLeft),
        top: Math.round(coords.top),
        placement: dir,
        isSheet: false,
      };
    }
  }

  const fallbackDir = order[0];
  const fallback = candidateCoords(fallbackDir, targetRect, size);
  return {
    left: Math.round(clamp(fallback.left, VIEWPORT_MARGIN_PX, viewport.width - size.width - VIEWPORT_MARGIN_PX)),
    top: Math.round(clamp(fallback.top, VIEWPORT_MARGIN_PX, viewport.height - size.height - VIEWPORT_MARGIN_PX)),
    placement: fallbackDir,
    isSheet: false,
  };
}

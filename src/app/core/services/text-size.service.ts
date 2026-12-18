import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';
import { PROGRESS_STORAGE_KEY } from './progress.service';

export type TextSizeLevel = 'normal' | 'large' | 'xlarge';

/** Tamaño base (px) del elemento <html>; todo el texto en rem escala a partir de este valor. */
export const TEXT_SIZE_PX: Readonly<Record<TextSizeLevel, number>> = {
  normal: 17,
  large: 19.5,
  xlarge: 22,
};

/** Clave propia de cada manual (mismo origen en GitHub Pages): derivada de la clave de progreso. */
export const TEXT_SIZE_STORAGE_KEY = PROGRESS_STORAGE_KEY.replace('.progress.', '.textsize.');

function isTextSizeLevel(value: unknown): value is TextSizeLevel {
  return value === 'normal' || value === 'large' || value === 'xlarge';
}

@Injectable({ providedIn: 'root' })
export class TextSizeService {
  private readonly doc = inject(DOCUMENT);

  readonly level = signal<TextSizeLevel>(this.readStored());

  constructor() {
    this.apply(this.level());
  }

  setLevel(level: TextSizeLevel): void {
    this.level.set(level);
    this.apply(level);
    try {
      this.doc.defaultView?.localStorage.setItem(TEXT_SIZE_STORAGE_KEY, level);
    } catch {
      // Sin almacenamiento disponible: el tamaño solo se conserva durante la sesión.
    }
  }

  private apply(level: TextSizeLevel): void {
    this.doc.documentElement.style.fontSize = `${TEXT_SIZE_PX[level]}px`;
  }

  private readStored(): TextSizeLevel {
    try {
      const raw = this.doc.defaultView?.localStorage.getItem(TEXT_SIZE_STORAGE_KEY);
      return isTextSizeLevel(raw) ? raw : 'normal';
    } catch {
      return 'normal';
    }
  }
}

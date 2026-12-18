import { TestBed } from '@angular/core/testing';
import {
  TEXT_SIZE_PX,
  TEXT_SIZE_STORAGE_KEY,
  TextSizeService,
} from './text-size.service';

describe('TextSizeService', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.style.fontSize = '';
  });

  afterEach(() => {
    window.localStorage.clear();
    document.documentElement.style.fontSize = '';
  });

  it('defaults to normal size and applies it to <html>', () => {
    const service = TestBed.inject(TextSizeService);
    expect(service.level()).toBe('normal');
    expect(document.documentElement.style.fontSize).toBe(`${TEXT_SIZE_PX.normal}px`);
  });

  it('applies and persists the chosen level, and restores it after reload', () => {
    TestBed.inject(TextSizeService).setLevel('xlarge');
    expect(document.documentElement.style.fontSize).toBe(`${TEXT_SIZE_PX.xlarge}px`);
    expect(window.localStorage.getItem(TEXT_SIZE_STORAGE_KEY)).toBe('xlarge');

    TestBed.resetTestingModule();
    const reloaded = TestBed.inject(TextSizeService);
    expect(reloaded.level()).toBe('xlarge');
  });

  it('ignores invalid stored values and uses a key separate from the progress key', () => {
    window.localStorage.setItem(TEXT_SIZE_STORAGE_KEY, 'gigante');
    expect(TestBed.inject(TextSizeService).level()).toBe('normal');
    expect(TEXT_SIZE_STORAGE_KEY).not.toContain('.progress.');
  });
});

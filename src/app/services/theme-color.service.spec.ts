import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { PaletteColors } from '../models/color-palette.model';
import { DEFAULT_PALETTE_COLORS, DEFAULT_PALETTE_ID } from './data/default-palettes.data';
import { ThemeColorService } from './theme-color.service';

const PALETTES_STORAGE_KEY = 'sistemas-programas.colors.palettes';
const ACTIVE_STORAGE_KEY = 'sistemas-programas.colors.active';

describe('ThemeColorService', () => {
  let service: ThemeColorService;

  beforeEach(() => {
    localStorage.clear();
    document.documentElement.style.removeProperty('--app-font-size-body');

    for (let index = 1; index <= 5; index += 1) {
      document.documentElement.style.removeProperty(`--app-color-${index}`);
    }

    TestBed.configureTestingModule({
      providers: [{ provide: PLATFORM_ID, useValue: 'browser' }],
    });

    service = TestBed.inject(ThemeColorService);
  });

  afterEach(() => {
    localStorage.clear();
    document.documentElement.style.removeProperty('--app-font-size-body');
  });

  it('applies the default palette when there is no stored preference', () => {
    expect(service.activeId()).toBe(DEFAULT_PALETTE_ID);
    expect(document.documentElement.style.getPropertyValue('--app-color-1')).toBe(
      DEFAULT_PALETTE_COLORS[0],
    );
    expect(localStorage.getItem(PALETTES_STORAGE_KEY)).toBeNull();
  });

  it('selects a palette, recolors the app and persists the selection', () => {
    service.selectPalette('oceano-profundo');

    expect(document.documentElement.style.getPropertyValue('--app-color-1')).toBe('#EFF6FB');
    expect(localStorage.getItem(ACTIVE_STORAGE_KEY)).toBe('oceano-profundo');
  });

  it('rejects a palette that does not contain exactly five colors', () => {
    const invalidColors = ['#000000', '#111111', '#222222', '#333333'] as unknown as PaletteColors;
    const saved = service.savePalette({ name: 'Incompleta', colors: invalidColors });

    expect(saved).toBeNull();
    expect(service.error()).toContain('exactamente 5 colores');
  });

  it('protects the default palette from deletion', () => {
    expect(service.deletePalette(DEFAULT_PALETTE_ID)).toBe(false);
    expect(service.palettes().some((palette) => palette.id === DEFAULT_PALETTE_ID)).toBe(true);
  });

  it('reapplies the active palette when it is edited and saved', () => {
    service.selectPalette(DEFAULT_PALETTE_ID);

    const saved = service.savePalette(
      {
        name: 'Base editada',
        colors: ['#010203', '#111213', '#141516', '#171819', '#1A1B1C'],
      },
      DEFAULT_PALETTE_ID,
    );

    expect(saved?.name).toBe('Base editada');
    expect(document.documentElement.style.getPropertyValue('--app-color-1')).toBe('#010203');
  });

  it('does not modify typography variables', () => {
    document.documentElement.style.setProperty('--app-font-size-body', '17px');

    service.selectPalette('bosque-serrano');

    expect(document.documentElement.style.getPropertyValue('--app-font-size-body')).toBe('17px');
  });
});

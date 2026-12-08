import { isPlatformBrowser } from '@angular/common';
import { computed, DOCUMENT, effect, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import type {
  ColorPalette,
  ColorPaletteDraft,
  PaletteColors,
} from '../models/color-palette.model';
import { normalizePaletteColors } from './color-palette.utils';
import { DEFAULT_PALETTE_ID, DEFAULT_PALETTES } from './data/default-palettes.data';

const PALETTES_STORAGE_KEY = 'sistemas-programas.colors.palettes';
const ACTIVE_STORAGE_KEY = 'sistemas-programas.colors.active';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function toColorPalette(value: unknown): ColorPalette | null {
  if (!isRecord(value)) {
    return null;
  }

  const id = value['id'];
  const name = value['name'];
  const colors = normalizePaletteColors(value['colors']);

  if (
    typeof id !== 'string' ||
    id.trim().length === 0 ||
    typeof name !== 'string' ||
    name.trim().length === 0 ||
    !colors
  ) {
    return null;
  }

  return {
    id,
    name: name.trim().slice(0, 60),
    colors,
    isDefault: value['isDefault'] === true,
    isCustom: value['isCustom'] === true,
  };
}

@Injectable({ providedIn: 'root' })
export class ThemeColorService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  private readonly _palettes = signal<readonly ColorPalette[]>(DEFAULT_PALETTES);
  private readonly _activeId = signal<string>(DEFAULT_PALETTE_ID);
  private readonly _error = signal<string | null>(null);

  private initialized = false;

  readonly palettes = this._palettes.asReadonly();
  readonly activeId = this._activeId.asReadonly();
  readonly error = this._error.asReadonly();

  readonly activePalette = computed<ColorPalette | null>(() => {
    const palettes = this._palettes();
    const activeId = this._activeId();

    return (
      palettes.find((palette) => palette.id === activeId) ??
      palettes.find((palette) => palette.isDefault) ??
      palettes[0] ??
      null
    );
  });

  constructor() {
    this.initialize();

    effect(() => {
      const palette = this.activePalette();

      if (palette) {
        this.applyPalette(palette);
      }
    });
  }

  initialize(): void {
    if (this.initialized) {
      return;
    }

    this.initialized = true;

    if (!this.isBrowser) {
      return;
    }

    this.restore();
  }

  selectPalette(id: string): void {
    const palette = this._palettes().find((candidate) => candidate.id === id);

    if (!palette) {
      return;
    }

    this._activeId.set(palette.id);
    this.applyPalette(palette);
    this.persist();
  }

  savePalette(draft: ColorPaletteDraft, editingId?: string): ColorPalette | null {
    const normalized = this.normalizeDraft(draft);

    if (!normalized) {
      this._error.set('La paleta necesita un nombre y exactamente 5 colores HEX válidos.');
      return null;
    }

    const current = this._palettes();
    const existing = editingId
      ? current.find((palette) => palette.id === editingId)
      : undefined;

    let saved: ColorPalette;

    if (existing) {
      saved = { ...existing, name: normalized.name, colors: normalized.colors };
      this._palettes.set(
        current.map((palette) => (palette.id === existing.id ? saved : palette)),
      );
    } else {
      saved = {
        id: this.createId(),
        name: normalized.name,
        colors: normalized.colors,
        isCustom: true,
      };
      this._palettes.set([...current, saved]);
    }

    if (this._activeId() === saved.id) {
      this.applyPalette(saved);
    }

    this.persist();

    return saved;
  }

  deletePalette(id: string): boolean {
    const palette = this._palettes().find((candidate) => candidate.id === id);

    if (!palette || palette.isDefault) {
      return false;
    }

    const remaining = this._palettes().filter((candidate) => candidate.id !== id);
    this._palettes.set(remaining);

    if (this._activeId() === id) {
      const fallback = remaining.find((candidate) => candidate.isDefault) ?? remaining[0];

      if (fallback) {
        this._activeId.set(fallback.id);
        this.applyPalette(fallback);
      }
    }

    this.persist();

    return true;
  }

  private restore(): void {
    try {
      const palettesRaw = localStorage.getItem(PALETTES_STORAGE_KEY);
      const activeRaw = localStorage.getItem(ACTIVE_STORAGE_KEY);

      if (palettesRaw) {
        const parsed: unknown = JSON.parse(palettesRaw);

        if (Array.isArray(parsed)) {
          const valid = parsed
            .map((item) => toColorPalette(item))
            .filter((item): item is ColorPalette => item !== null);

          if (valid.length > 0) {
            this._palettes.set(this.withDefaultPalette(valid));
          }
        }
      }

      const palettes = this._palettes();
      const activeExists =
        activeRaw !== null && palettes.some((palette) => palette.id === activeRaw);
      const activeId = activeExists
        ? activeRaw
        : (palettes.find((palette) => palette.isDefault)?.id ?? palettes[0]?.id);

      if (activeId) {
        this._activeId.set(activeId);
      }

      const palette = this.activePalette();

      if (palette) {
        this.applyPalette(palette);
      }
    } catch {
      this._error.set('No se pudo recuperar la configuración de colores guardada.');
    }
  }

  private persist(): void {
    if (!this.isBrowser) {
      return;
    }

    try {
      localStorage.setItem(PALETTES_STORAGE_KEY, JSON.stringify(this._palettes()));
      localStorage.setItem(ACTIVE_STORAGE_KEY, this._activeId());
      this._error.set(null);
    } catch {
      this._error.set(
        'No se pudo guardar en el navegador. La configuración sigue activa en esta sesión.',
      );
    }
  }

  private applyPalette(palette: ColorPalette): void {
    if (!this.isBrowser) {
      return;
    }

    const root = this.document.documentElement;

    palette.colors.forEach((color, index) => {
      root.style.setProperty(`--app-color-${index + 1}`, color);
    });
  }

  private withDefaultPalette(palettes: readonly ColorPalette[]): readonly ColorPalette[] {
    if (palettes.some((palette) => palette.isDefault)) {
      return palettes;
    }

    const fallback = DEFAULT_PALETTES.find((palette) => palette.isDefault);

    return fallback ? [fallback, ...palettes] : palettes;
  }

  private normalizeDraft(draft: ColorPaletteDraft): ColorPaletteDraft | null {
    const name = draft.name.trim().slice(0, 60);
    const colors: PaletteColors | null = normalizePaletteColors(draft.colors);

    if (name.length === 0 || !colors) {
      return null;
    }

    return { name, colors };
  }

  private createId(): string {
    const uuid = globalThis.crypto?.randomUUID?.();

    return uuid
      ? `custom-${uuid}`
      : `custom-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  }
}

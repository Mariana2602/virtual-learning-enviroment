import { isPlatformBrowser } from '@angular/common';
import { computed, DOCUMENT, effect, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import type {
  CustomFont,
  TypographyDraft,
  TypographyFontOption,
  TypographyPreset,
} from '../models/typography.model';
import { DEFAULT_TYPOGRAPHIES, SYSTEM_FONT_OPTIONS } from './data/default-typographies.data';

const PRESETS_STORAGE_KEY = 'sistemas-programas.typography.presets';
const ACTIVE_STORAGE_KEY = 'sistemas-programas.typography.active';
const FONTS_STORAGE_KEY = 'sistemas-programas.typography.fonts';

const MIN_FONT_SIZE = 8;
const MAX_FONT_SIZE = 120;
const MAX_FONT_FILE_SIZE = 5 * 1024 * 1024;

const FONT_FORMATS: Readonly<Record<string, string>> = {
  ttf: 'truetype',
  otf: 'opentype',
  woff: 'woff',
  woff2: 'woff2',
};

const DEFAULT_PRESET_ID = 'system-ui';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isTypographyPreset(value: unknown): value is TypographyPreset {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value['id'] === 'string' &&
    typeof value['name'] === 'string' &&
    typeof value['fontFamily'] === 'string' &&
    typeof value['titleSize'] === 'number' &&
    typeof value['subtitleSize'] === 'number' &&
    typeof value['bodySize'] === 'number'
  );
}

function isCustomFont(value: unknown): value is CustomFont {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value['id'] === 'string' &&
    typeof value['name'] === 'string' &&
    typeof value['family'] === 'string' &&
    typeof value['dataUrl'] === 'string' &&
    typeof value['format'] === 'string'
  );
}

@Injectable({ providedIn: 'root' })
export class TypographyService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  private readonly _presets = signal<readonly TypographyPreset[]>(DEFAULT_TYPOGRAPHIES);
  private readonly _activeId = signal<string>(DEFAULT_PRESET_ID);
  private readonly _customFonts = signal<readonly CustomFont[]>([]);
  private readonly _error = signal<string | null>(null);

  private initialized = false;

  readonly presets = this._presets.asReadonly();
  readonly activeId = this._activeId.asReadonly();
  readonly customFonts = this._customFonts.asReadonly();
  readonly error = this._error.asReadonly();

  readonly activePreset = computed<TypographyPreset | null>(() => {
    const presets = this._presets();
    const activeId = this._activeId();

    return (
      presets.find((preset) => preset.id === activeId) ??
      presets.find((preset) => preset.isDefault) ??
      presets[0] ??
      null
    );
  });

  readonly fontOptions = computed<readonly TypographyFontOption[]>(() => {
    const options = new Map<string, TypographyFontOption>();

    const addOption = (option: TypographyFontOption): void => {
      const key = option.family.trim().toLowerCase();

      if (key.length > 0 && !options.has(key)) {
        options.set(key, option);
      }
    };

    SYSTEM_FONT_OPTIONS.forEach(addOption);
    this._presets().forEach((preset) =>
      addOption({ label: preset.name, family: preset.fontFamily }),
    );
    this._customFonts().forEach((font) =>
      addOption({ label: font.name, family: `"${font.family}"` }),
    );

    return [...options.values()];
  });

  constructor() {
    this.initialize();

    effect(() => {
      const preset = this.activePreset();

      if (preset) {
        this.applyVariables(preset);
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

  applyPreset(id: string): void {
    const preset = this._presets().find((candidate) => candidate.id === id);

    if (!preset) {
      return;
    }

    this._activeId.set(preset.id);
    this.applyVariables(preset);
    this.persist();
  }

  resetToDefault(): void {
    const original = DEFAULT_TYPOGRAPHIES.find((preset) => preset.isDefault);

    if (!original) {
      return;
    }

    const restored: TypographyPreset = { ...original };
    const current = this._presets();
    const hasDefault = current.some((preset) => preset.isDefault);

    this._presets.set(
      hasDefault
        ? current.map((preset) => (preset.isDefault ? restored : preset))
        : [restored, ...current],
    );
    this._activeId.set(restored.id);
    this.applyVariables(restored);
    this.persist();
  }

  savePreset(draft: TypographyDraft, editingId?: string): TypographyPreset {
    const normalized = this.normalizeDraft(draft);
    const current = this._presets();
    const existing = editingId ? current.find((preset) => preset.id === editingId) : undefined;

    let saved: TypographyPreset;

    if (existing) {
      saved = { ...existing, ...normalized };
      this._presets.set(current.map((preset) => (preset.id === existing.id ? saved : preset)));
    } else {
      saved = { id: this.createId(), ...normalized, isCustom: true };
      this._presets.set([...current, saved]);
    }

    this._activeId.set(saved.id);
    this.applyVariables(saved);
    this.persist();

    return saved;
  }

  deletePreset(id: string): boolean {
    const preset = this._presets().find((candidate) => candidate.id === id);

    if (!preset || preset.isDefault) {
      return false;
    }

    const remaining = this._presets().filter((candidate) => candidate.id !== id);
    this._presets.set(remaining);

    if (this._activeId() === id) {
      const fallback = remaining.find((candidate) => candidate.isDefault) ?? remaining[0];

      if (fallback) {
        this._activeId.set(fallback.id);
        this.applyVariables(fallback);
      }
    }

    this.persist();

    return true;
  }

  async addCustomFont(file: File): Promise<CustomFont | null> {
    this._error.set(null);

    const extension = file.name.split('.').pop()?.toLowerCase() ?? '';
    const format = FONT_FORMATS[extension];

    if (!format) {
      this._error.set('Formato no válido. Usá .ttf, .otf, .woff o .woff2.');
      return null;
    }

    if (file.size > MAX_FONT_FILE_SIZE) {
      this._error.set('La fuente supera el límite de 5 MB.');
      return null;
    }

    try {
      const dataUrl = await this.readFileAsDataUrl(file);
      const baseName = file.name.replace(/\.[^.]+$/, '');
      const family = this.uniqueFamily(this.sanitizeFamilyName(baseName));
      const font: CustomFont = {
        id: this.createId(),
        name: family,
        family,
        dataUrl,
        format,
      };

      this.injectFontFace(font);
      this._customFonts.set([...this._customFonts(), font]);
      this.persist();

      return font;
    } catch {
      this._error.set('No se pudo leer el archivo de la fuente.');
      return null;
    }
  }

  loadFontsToDocument(): void {
    if (!this.isBrowser) {
      return;
    }

    this._customFonts().forEach((font) => this.injectFontFace(font));
  }

  private restore(): void {
    try {
      const presetsRaw = localStorage.getItem(PRESETS_STORAGE_KEY);
      const fontsRaw = localStorage.getItem(FONTS_STORAGE_KEY);
      const activeRaw = localStorage.getItem(ACTIVE_STORAGE_KEY);

      if (presetsRaw) {
        const parsed: unknown = JSON.parse(presetsRaw);

        if (Array.isArray(parsed)) {
          const valid = parsed.filter(isTypographyPreset);

          if (valid.length > 0) {
            this._presets.set(this.withDefaultPreset(valid));
          }
        }
      }

      if (fontsRaw) {
        const parsed: unknown = JSON.parse(fontsRaw);

        if (Array.isArray(parsed)) {
          this._customFonts.set(parsed.filter(isCustomFont));
        }
      }

      this.loadFontsToDocument();

      const presets = this._presets();
      const activeExists = activeRaw !== null && presets.some((preset) => preset.id === activeRaw);
      const activeId = activeExists
        ? activeRaw
        : (presets.find((preset) => preset.isDefault)?.id ?? presets[0]?.id);

      if (activeId) {
        this._activeId.set(activeId);
      }

      const preset = this.activePreset();

      if (preset) {
        this.applyVariables(preset);
      }
    } catch {
      this._error.set('No se pudo recuperar la configuración guardada.');
    }
  }

  private persist(): void {
    if (!this.isBrowser) {
      return;
    }

    try {
      localStorage.setItem(PRESETS_STORAGE_KEY, JSON.stringify(this._presets()));
      localStorage.setItem(ACTIVE_STORAGE_KEY, this._activeId());
      localStorage.setItem(FONTS_STORAGE_KEY, JSON.stringify(this._customFonts()));
      this._error.set(null);
    } catch {
      this._error.set(
        'No se pudo guardar en el navegador. La configuración sigue activa en esta sesión.',
      );
    }
  }

  private applyVariables(preset: TypographyPreset): void {
    if (!this.isBrowser) {
      return;
    }

    const root = this.document.documentElement;
    root.style.setProperty('--app-font-family', preset.fontFamily);
    root.style.setProperty('--font-sans', preset.fontFamily);
    root.style.setProperty('--font-display', preset.fontFamily);
    root.style.setProperty('--app-font-size-title', `${preset.titleSize}px`);
    root.style.setProperty('--app-font-size-subtitle', `${preset.subtitleSize}px`);
    root.style.setProperty('--app-font-size-body', `${preset.bodySize}px`);
  }

  private injectFontFace(font: CustomFont): void {
    if (!this.isBrowser) {
      return;
    }

    const styleId = `app-font-face-${font.id}`;

    if (this.document.getElementById(styleId)) {
      return;
    }

    const style = this.document.createElement('style');
    style.id = styleId;
    style.textContent = `@font-face{font-family:"${font.family}";src:url("${font.dataUrl}") format("${font.format}");font-display:swap;}`;
    this.document.head.appendChild(style);
  }

  private withDefaultPreset(presets: readonly TypographyPreset[]): readonly TypographyPreset[] {
    if (presets.some((preset) => preset.isDefault)) {
      return presets;
    }

    const fallback = DEFAULT_TYPOGRAPHIES.find((preset) => preset.isDefault);

    return fallback ? [fallback, ...presets] : presets;
  }

  private normalizeDraft(draft: TypographyDraft): TypographyDraft {
    const name = draft.name.trim().slice(0, 60);

    return {
      name: name.length > 0 ? name : 'Configuración personalizada',
      fontFamily: this.sanitizeFontFamily(draft.fontFamily),
      titleSize: this.clampSize(draft.titleSize),
      subtitleSize: this.clampSize(draft.subtitleSize),
      bodySize: this.clampSize(draft.bodySize),
    };
  }

  private sanitizeFontFamily(value: string): string {
    const cleaned = value
      .replace(/[{}<>;\\\r\n]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    return cleaned.length > 0 ? cleaned : 'system-ui, sans-serif';
  }

  private sanitizeFamilyName(value: string): string {
    const cleaned = value
      .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    return cleaned.length > 0 ? cleaned : 'Fuente personalizada';
  }

  private uniqueFamily(base: string): string {
    const existing = new Set(this._customFonts().map((font) => font.family.toLowerCase()));

    if (!existing.has(base.toLowerCase())) {
      return base;
    }

    let index = 2;
    let candidate = `${base} ${index}`;

    while (existing.has(candidate.toLowerCase())) {
      index += 1;
      candidate = `${base} ${index}`;
    }

    return candidate;
  }

  private clampSize(value: number): number {
    if (!Number.isFinite(value)) {
      return MIN_FONT_SIZE;
    }

    return Math.min(MAX_FONT_SIZE, Math.max(MIN_FONT_SIZE, Math.round(value)));
  }

  private createId(): string {
    const uuid = globalThis.crypto?.randomUUID?.();

    return uuid
      ? `custom-${uuid}`
      : `custom-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  }

  private readFileAsDataUrl(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => {
        if (typeof reader.result === 'string') {
          resolve(reader.result);
        } else {
          reject(new Error('Resultado de lectura inválido.'));
        }
      };

      reader.onerror = () => reject(reader.error ?? new Error('Error de lectura.'));
      reader.readAsDataURL(file);
    });
  }
}

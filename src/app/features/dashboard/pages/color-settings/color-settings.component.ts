import { Component, computed, inject, signal } from '@angular/core';
import type {
  ColorPalette,
  PaletteColors,
} from '../../../../models/color-palette.model';
import { PALETTE_SIZE } from '../../../../models/color-palette.model';
import {
  mixHexColors,
  normalizeHexColor,
  normalizePaletteColors,
} from '../../../../services/color-palette.utils';
import { DEFAULT_PALETTE_COLORS } from '../../../../services/data/default-palettes.data';
import { ThemeColorService } from '../../../../services/theme-color.service';
import { ThemeService } from '../../../../services/theme.service';
import { ConfirmDialog } from '../../../../shared/components/confirm-dialog/confirm-dialog';
import { Icon } from '../../../../shared/components/icon/icon';

interface PreviewTokens {
  readonly surface: string;
  readonly raised: string;
  readonly accent: string;
  readonly muted: string;
  readonly foreground: string;
}

const PAGE_SIZE = 3;

@Component({
  selector: 'app-color-settings',
  imports: [ConfirmDialog, Icon],
  templateUrl: './color-settings.component.html',
})
export class ColorSettingsComponent {
  private readonly themeColorService = inject(ThemeColorService);
  private readonly themeService = inject(ThemeService);

  protected readonly paletteSize = PALETTE_SIZE;
  protected readonly palettes = this.themeColorService.palettes;
  protected readonly activeId = this.themeColorService.activeId;
  protected readonly persistenceError = this.themeColorService.error;
  protected readonly isDark = this.themeService.isDark;

  protected readonly draftName = signal('');
  protected readonly draftColors = signal<PaletteColors>(DEFAULT_PALETTE_COLORS);
  protected readonly editingId = signal<string | null>(null);
  protected readonly pendingDelete = signal<ColorPalette | null>(null);
  protected readonly page = signal(1);

  protected readonly isEditing = computed(() => this.editingId() !== null);
  protected readonly total = computed(() => this.palettes().length);
  protected readonly totalPages = computed(() => Math.max(1, Math.ceil(this.total() / PAGE_SIZE)));
  protected readonly pagedPalettes = computed(() => {
    const start = (this.page() - 1) * PAGE_SIZE;

    return this.palettes().slice(start, start + PAGE_SIZE);
  });
  protected readonly pageStart = computed(() =>
    this.total() === 0 ? 0 : (this.page() - 1) * PAGE_SIZE + 1,
  );
  protected readonly pageEnd = computed(() => Math.min(this.page() * PAGE_SIZE, this.total()));

  protected readonly canSave = computed(
    () =>
      this.draftName().trim().length > 0 &&
      normalizePaletteColors(this.draftColors()) !== null,
  );

  protected readonly saveLabel = computed(() =>
    this.editingId() ? 'Actualizar paleta' : 'Guardar paleta',
  );

  protected readonly deleteMessage = computed(
    () => `Se eliminará “${this.pendingDelete()?.name ?? ''}”. Esta acción no se puede deshacer.`,
  );

  protected readonly previewTokens = computed<PreviewTokens>(() => {
    const [surface, raised, accent, muted, foreground] = this.draftColors();

    if (!this.isDark()) {
      return { surface, raised, accent, muted, foreground };
    }

    return {
      surface: mixHexColors(foreground, '#000000', 0.82),
      raised: mixHexColors(foreground, raised, 0.92),
      accent: mixHexColors(accent, '#FFFFFF', 0.82),
      muted: mixHexColors(muted, surface, 0.42),
      foreground: mixHexColors(surface, '#FFFFFF', 0.82),
    };
  });

  constructor() {
    const active = this.themeColorService.activePalette();

    if (active) {
      this.draftColors.set(active.colors);
    }
  }

  protected onNameInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.draftName.set(target.value);
  }

  protected onColorChange(index: number, event: Event): void {
    const target = event.target as HTMLInputElement;
    this.setColor(index, target.value);
  }

  protected onHexInput(index: number, event: Event): void {
    const target = event.target as HTMLInputElement;

    if (!/^#?[0-9a-f]{6}$/i.test(target.value.trim())) {
      return;
    }

    const normalized = normalizeHexColor(target.value);
    const current = this.draftColors()[index];

    if (normalized && current?.toUpperCase() !== normalized) {
      this.setColor(index, normalized);
    }
  }

  protected onHexChange(index: number, event: Event): void {
    const target = event.target as HTMLInputElement;
    const normalized = normalizeHexColor(target.value);

    if (!normalized) {
      target.value = this.draftColors()[index] ?? '';
      return;
    }

    target.value = normalized;
    this.setColor(index, normalized);
  }

  protected save(): void {
    if (!this.canSave()) {
      return;
    }

    const saved = this.themeColorService.savePalette(
      { name: this.draftName(), colors: this.draftColors() },
      this.editingId() ?? undefined,
    );

    if (!saved) {
      return;
    }

    const savedIndex = this.palettes().findIndex((palette) => palette.id === saved.id);

    if (savedIndex >= 0) {
      this.page.set(Math.floor(savedIndex / PAGE_SIZE) + 1);
    }

    if (this.editingId()) {
      this.draftName.set(saved.name);
    } else {
      this.draftName.set('');
    }
  }

  protected selectPalette(palette: ColorPalette): void {
    this.themeColorService.selectPalette(palette.id);
  }

  protected goToPage(target: number): void {
    this.page.set(Math.min(this.totalPages(), Math.max(1, target)));
  }

  protected startEdit(palette: ColorPalette): void {
    this.editingId.set(palette.id);
    this.draftName.set(palette.name);
    this.draftColors.set(palette.colors);
  }

  protected cancelEdit(): void {
    const active = this.themeColorService.activePalette();

    this.editingId.set(null);
    this.draftName.set('');
    this.draftColors.set(active?.colors ?? DEFAULT_PALETTE_COLORS);
  }

  protected requestDelete(palette: ColorPalette): void {
    if (palette.isDefault) {
      return;
    }

    this.pendingDelete.set(palette);
  }

  protected confirmDelete(): void {
    const palette = this.pendingDelete();
    this.pendingDelete.set(null);

    if (!palette) {
      return;
    }

    const deleted = this.themeColorService.deletePalette(palette.id);

    if (deleted) {
      this.page.set(Math.min(this.page(), this.totalPages()));
    }

    if (deleted && this.editingId() === palette.id) {
      this.cancelEdit();
    }
  }

  protected cancelDelete(): void {
    this.pendingDelete.set(null);
  }

  private setColor(index: number, value: string): void {
    const normalized = normalizeHexColor(value);

    if (!normalized) {
      return;
    }

    const next = [...this.draftColors()] as [string, string, string, string, string];
    next[index] = normalized;
    this.draftColors.set(next);
  }
}

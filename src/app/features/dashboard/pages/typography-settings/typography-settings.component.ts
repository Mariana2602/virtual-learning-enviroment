import { Component, computed, inject, signal } from '@angular/core';
import type { TypographyDraft, TypographyPreset } from '../../../../models/typography.model';
import { TypographyService } from '../../../../services/typography.service';
import { ConfirmDialog } from '../../../../shared/components/confirm-dialog/confirm-dialog';
import { Icon } from '../../../../shared/components/icon/icon';

type SizeField = 'title' | 'subtitle' | 'body';

type PendingAction =
  | { readonly type: 'apply'; readonly draft: TypographyDraft }
  | { readonly type: 'delete'; readonly preset: TypographyPreset }
  | { readonly type: 'edit'; readonly preset: TypographyPreset }
  | { readonly type: 'reset' };

const PAGE_SIZE = 3;

@Component({
  selector: 'app-typography-settings',
  imports: [ConfirmDialog, Icon],
  templateUrl: './typography-settings.component.html',
})
export class TypographySettingsComponent {
  private readonly typographyService = inject(TypographyService);

  protected readonly presets = this.typographyService.presets;
  protected readonly activeId = this.typographyService.activeId;
  protected readonly fontOptions = this.typographyService.fontOptions;
  protected readonly persistenceError = this.typographyService.error;

  protected readonly uploading = signal(false);
  protected readonly uploadError = signal<string | null>(null);
  protected readonly editingId = signal<string | null>(null);
  protected readonly page = signal(1);
  protected readonly pendingAction = signal<PendingAction | null>(null);

  protected readonly draftName = signal('');
  protected readonly draftFamily = signal('');
  protected readonly draftTitle = signal(36);
  protected readonly draftSubtitle = signal(20);
  protected readonly draftBody = signal(15);

  protected readonly total = computed(() => this.presets().length);

  protected readonly totalPages = computed(() => Math.max(1, Math.ceil(this.total() / PAGE_SIZE)));

  protected readonly pagedPresets = computed(() => {
    const start = (this.page() - 1) * PAGE_SIZE;

    return this.presets().slice(start, start + PAGE_SIZE);
  });

  protected readonly pageStart = computed(() =>
    this.total() === 0 ? 0 : (this.page() - 1) * PAGE_SIZE + 1,
  );

  protected readonly pageEnd = computed(() => Math.min(this.page() * PAGE_SIZE, this.total()));

  protected readonly selectedFontLabel = computed(() => {
    const family = this.draftFamily();
    const option = this.fontOptions().find((item) => item.family === family);

    return option?.label ?? family;
  });

  protected readonly confirmOpen = computed(() => this.pendingAction() !== null);

  protected readonly confirmTitle = computed(() => {
    const action = this.pendingAction();

    if (!action) {
      return '';
    }

    if (action.type === 'apply') {
      return this.editingId() ? 'Guardar cambios' : 'Crear configuración';
    }

    if (action.type === 'delete') {
      return 'Eliminar configuración';
    }

    if (action.type === 'edit') {
      return 'Editar configuración';
    }

    return 'Restablecer tipografía';
  });

  protected readonly confirmMessage = computed(() => {
    const action = this.pendingAction();

    if (!action) {
      return '';
    }

    if (action.type === 'apply') {
      return `Se aplicará “${action.draft.name}” con tt ${action.draft.titleSize}px, ts ${action.draft.subtitleSize}px y tp ${action.draft.bodySize}px en toda la aplicación.`;
    }

    if (action.type === 'delete') {
      return `Se eliminará “${action.preset.name}”. Esta acción no se puede deshacer.`;
    }

    if (action.type === 'edit') {
      return `Se cargará “${action.preset.name}” en el formulario para editarla.`;
    }

    return 'Se restaurarán la familia y los tamaños predeterminados en toda la aplicación. Las configuraciones guardadas se mantendrán.';
  });

  protected readonly confirmLabel = computed(() => {
    const action = this.pendingAction();

    if (!action) {
      return 'Confirmar';
    }

    if (action.type === 'apply') {
      return 'Aplicar';
    }

    if (action.type === 'delete') {
      return 'Eliminar';
    }

    if (action.type === 'edit') {
      return 'Editar';
    }

    return 'Restablecer';
  });

  constructor() {
    const active = this.typographyService.activePreset();

    if (active) {
      this.loadDraft(active);
      this.editingId.set(active.id);
    }
  }

  protected goToPage(target: number): void {
    this.page.set(Math.min(this.totalPages(), Math.max(1, target)));
  }

  protected onFamilyChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.draftFamily.set(target.value);
  }

  protected onSizeInput(field: SizeField, event: Event): void {
    const target = event.target as HTMLInputElement;
    const raw = target.value.trim();

    if (raw.length === 0) {
      return;
    }

    const parsed = Number(raw);

    if (!Number.isFinite(parsed)) {
      return;
    }

    const value = Math.min(999, Math.max(1, Math.round(parsed)));

    if (field === 'title') {
      this.draftTitle.set(value);
    } else if (field === 'subtitle') {
      this.draftSubtitle.set(value);
    } else {
      this.draftBody.set(value);
    }
  }

  protected onSizeBlur(field: SizeField): void {
    const clamp = (value: number): number => Math.min(120, Math.max(8, Math.round(value)));

    if (field === 'title') {
      this.draftTitle.update(clamp);
    } else if (field === 'subtitle') {
      this.draftSubtitle.update(clamp);
    } else {
      this.draftBody.update(clamp);
    }
  }

  protected async onUpload(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) {
      return;
    }

    this.uploading.set(true);
    this.uploadError.set(null);

    const font = await this.typographyService.addCustomFont(file);

    this.uploading.set(false);
    input.value = '';

    if (!font) {
      this.uploadError.set(this.typographyService.error());
      return;
    }

    this.draftFamily.set(`"${font.family}"`);
  }

  protected requestApply(): void {
    const draft: TypographyDraft = {
      name: this.draftName() || this.selectedFontLabel(),
      fontFamily: this.draftFamily(),
      titleSize: this.draftTitle(),
      subtitleSize: this.draftSubtitle(),
      bodySize: this.draftBody(),
    };

    this.pendingAction.set({ type: 'apply', draft });
  }

  protected requestEdit(preset: TypographyPreset): void {
    this.pendingAction.set({ type: 'edit', preset });
  }

  protected requestDelete(preset: TypographyPreset): void {
    if (preset.isDefault) {
      return;
    }

    this.pendingAction.set({ type: 'delete', preset });
  }

  protected requestReset(): void {
    this.pendingAction.set({ type: 'reset' });
  }

  protected cancelAction(): void {
    this.pendingAction.set(null);
  }

  protected confirmAction(): void {
    const action = this.pendingAction();

    if (!action) {
      return;
    }

    this.pendingAction.set(null);

    if (action.type === 'apply') {
      this.applyChanges(action.draft);
    } else if (action.type === 'delete') {
      this.deletePreset(action.preset);
    } else if (action.type === 'edit') {
      this.editPreset(action.preset);
    } else {
      this.resetToDefault();
    }
  }

  protected selectPreset(preset: TypographyPreset): void {
    this.typographyService.applyPreset(preset.id);
    this.editingId.set(preset.id);
    this.loadDraft(preset);
  }

  private applyChanges(draft: TypographyDraft): void {
    const saved = this.typographyService.savePreset(draft, this.editingId() ?? undefined);
    const savedIndex = this.presets().findIndex((preset) => preset.id === saved.id);

    if (savedIndex >= 0) {
      this.page.set(Math.floor(savedIndex / PAGE_SIZE) + 1);
    }

    this.editingId.set(saved.id);
    this.loadDraft(saved);
  }

  private editPreset(preset: TypographyPreset): void {
    this.editingId.set(preset.id);
    this.loadDraft(preset);
  }

  private deletePreset(preset: TypographyPreset): void {
    if (preset.isDefault) {
      return;
    }

    const deleted = this.typographyService.deletePreset(preset.id);

    this.page.set(Math.min(this.page(), this.totalPages()));

    if (deleted && this.editingId() === preset.id) {
      const active = this.typographyService.activePreset();

      if (active) {
        this.editingId.set(active.id);
        this.loadDraft(active);
      }
    }
  }

  private resetToDefault(): void {
    this.typographyService.resetToDefault();

    const active = this.typographyService.activePreset();

    if (!active) {
      return;
    }

    this.editingId.set(active.id);
    this.loadDraft(active);

    const index = this.presets().findIndex((preset) => preset.id === active.id);

    if (index >= 0) {
      this.page.set(Math.floor(index / PAGE_SIZE) + 1);
    }
  }

  private loadDraft(preset: TypographyPreset): void {
    this.draftName.set(preset.name);
    this.draftFamily.set(preset.fontFamily);
    this.draftTitle.set(preset.titleSize);
    this.draftSubtitle.set(preset.subtitleSize);
    this.draftBody.set(preset.bodySize);
  }
}

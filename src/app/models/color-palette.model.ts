export const PALETTE_SIZE = 5;

export type PaletteColors = readonly [string, string, string, string, string];

export interface ColorPalette {
  readonly id: string;
  readonly name: string;
  readonly colors: PaletteColors;
  readonly isDefault?: boolean;
  readonly isCustom?: boolean;
}

export interface ColorPaletteDraft {
  readonly name: string;
  readonly colors: PaletteColors;
}

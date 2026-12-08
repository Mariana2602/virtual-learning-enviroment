import type { ColorPalette, PaletteColors } from '../../models/color-palette.model';

export const DEFAULT_PALETTE_ID = 'project-base';

export const DEFAULT_PALETTE_COLORS: PaletteColors = [
  '#F4F7FB',
  '#E3EAF2',
  '#2F6FC9',
  '#5A6F85',
  '#1C2938',
];

export const DEFAULT_PALETTES: readonly ColorPalette[] = [
  {
    id: DEFAULT_PALETTE_ID,
    name: 'Base del proyecto',
    colors: DEFAULT_PALETTE_COLORS,
    isDefault: true,
  },
  {
    id: 'oceano-profundo',
    name: 'Océano profundo',
    colors: ['#EFF6FB', '#D7E8F4', '#0F7D9A', '#4C6B7A', '#0B2533'],
  },
  {
    id: 'bosque-serrano',
    name: 'Bosque serrano',
    colors: ['#F3F8F1', '#DDEBD7', '#3B7A46', '#5B6E56', '#1D2E1F'],
  },
];

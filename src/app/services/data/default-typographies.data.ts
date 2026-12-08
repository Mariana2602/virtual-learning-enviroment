import type { TypographyFontOption, TypographyPreset } from '../../models/typography.model';

export const DEFAULT_TYPOGRAPHIES: readonly TypographyPreset[] = [
  {
    id: 'system-ui',
    name: 'Sistema (UI)',
    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    titleSize: 36,
    subtitleSize: 20,
    bodySize: 15,
    isDefault: true,
  },
  {
    id: 'georgia',
    name: 'Georgia',
    fontFamily: 'Georgia, "Times New Roman", serif',
    titleSize: 36,
    subtitleSize: 20,
    bodySize: 15,
  },
  {
    id: 'courier-new',
    name: 'Courier New',
    fontFamily: '"Courier New", Courier, monospace',
    titleSize: 36,
    subtitleSize: 20,
    bodySize: 15,
  },
];

export const SYSTEM_FONT_OPTIONS: readonly TypographyFontOption[] = [
  {
    label: 'Sistema (UI)',
    family: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
  {
    label: 'Inter',
    family: "'Inter', ui-sans-serif, system-ui, sans-serif",
  },
  {
    label: 'Georgia',
    family: 'Georgia, "Times New Roman", serif',
  },
  {
    label: 'Courier New',
    family: '"Courier New", Courier, monospace',
  },
];

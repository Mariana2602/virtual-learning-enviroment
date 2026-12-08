import type { PaletteColors } from '../models/color-palette.model';
import { PALETTE_SIZE } from '../models/color-palette.model';

const SHORT_HEX_PATTERN = /^#[0-9a-f]{3}$/i;
const FULL_HEX_PATTERN = /^#[0-9a-f]{6}$/i;

function toChannel(value: number): string {
  return value.toString(16).padStart(2, '0');
}

export function normalizeHexColor(value: string): string | null {
  const trimmed = value.trim();
  const withHash = trimmed.startsWith('#') ? trimmed : `#${trimmed}`;

  if (SHORT_HEX_PATTERN.test(withHash)) {
    const expanded = withHash
      .slice(1)
      .split('')
      .map((character) => `${character}${character}`)
      .join('');

    return `#${expanded.toUpperCase()}`;
  }

  if (FULL_HEX_PATTERN.test(withHash)) {
    return withHash.toUpperCase();
  }

  return null;
}

export function normalizePaletteColors(value: unknown): PaletteColors | null {
  if (!Array.isArray(value) || value.length !== PALETTE_SIZE) {
    return null;
  }

  const colors: string[] = [];

  for (const item of value) {
    if (typeof item !== 'string') {
      return null;
    }

    const normalized = normalizeHexColor(item);

    if (!normalized) {
      return null;
    }

    colors.push(normalized);
  }

  const [color1, color2, color3, color4, color5] = colors;

  if (!color1 || !color2 || !color3 || !color4 || !color5) {
    return null;
  }

  return [color1, color2, color3, color4, color5];
}

export function mixHexColors(
  base: string,
  mix: string,
  baseWeight: number,
): string {
  const normalizedBase = normalizeHexColor(base);
  const normalizedMix = normalizeHexColor(mix);

  if (!normalizedBase || !normalizedMix) {
    return base;
  }

  const weight = Math.min(1, Math.max(0, baseWeight));
  const mixWeight = 1 - weight;

  const baseRed = Number.parseInt(normalizedBase.slice(1, 3), 16);
  const baseGreen = Number.parseInt(normalizedBase.slice(3, 5), 16);
  const baseBlue = Number.parseInt(normalizedBase.slice(5, 7), 16);
  const mixRed = Number.parseInt(normalizedMix.slice(1, 3), 16);
  const mixGreen = Number.parseInt(normalizedMix.slice(3, 5), 16);
  const mixBlue = Number.parseInt(normalizedMix.slice(5, 7), 16);

  const red = Math.round(baseRed * weight + mixRed * mixWeight);
  const green = Math.round(baseGreen * weight + mixGreen * mixWeight);
  const blue = Math.round(baseBlue * weight + mixBlue * mixWeight);

  return `#${toChannel(red)}${toChannel(green)}${toChannel(blue)}`.toUpperCase();
}

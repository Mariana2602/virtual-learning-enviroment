export interface TypographyPreset {
  readonly id: string;
  readonly name: string;
  readonly fontFamily: string;
  readonly titleSize: number;
  readonly subtitleSize: number;
  readonly bodySize: number;
  readonly isDefault?: boolean;
  readonly isCustom?: boolean;
}

export interface TypographyDraft {
  readonly name: string;
  readonly fontFamily: string;
  readonly titleSize: number;
  readonly subtitleSize: number;
  readonly bodySize: number;
}

export interface CustomFont {
  readonly id: string;
  readonly name: string;
  readonly family: string;
  readonly dataUrl: string;
  readonly format: string;
}

export interface TypographyFontOption {
  readonly label: string;
  readonly family: string;
}

import { Component, inject } from '@angular/core';
import { ThemeService } from '../../../../services/theme.service';
import { Icon } from '../../../../shared/components/icon/icon';

interface PaletteColor {
  readonly name: string;
  readonly token: string;
  readonly hex: string;
}

@Component({
  selector: 'app-colors-page',
  imports: [Icon],
  templateUrl: './colors-page.html',
})
export class ColorsPage {
  private readonly themeService = inject(ThemeService);

  protected readonly theme = this.themeService.theme;
  protected readonly isDark = this.themeService.isDark;

  protected readonly lightPalette: readonly PaletteColor[] = [
    { name: 'Fondo', token: '--color-surface', hex: '#F4F7FB' },
    { name: 'Superficie', token: '--color-surface-raised', hex: '#E3EAF2' },
    { name: 'Primario', token: '--color-accent', hex: '#2F6FC9' },
    { name: 'Secundario', token: '--color-muted', hex: '#5A6F85' },
    { name: 'Texto', token: '--color-foreground', hex: '#1C2938' },
  ];

  protected readonly darkPalette: readonly PaletteColor[] = [
    { name: 'Fondo', token: '--color-surface', hex: '#111213' },
    { name: 'Superficie', token: '--color-surface-raised', hex: '#1C1D20' },
    { name: 'Primario', token: '--color-accent', hex: '#4186F0' },
    { name: 'Secundario', token: '--color-muted', hex: '#76A8E1' },
    { name: 'Texto', token: '--color-foreground', hex: '#BEC6CF' },
  ];

  protected toggleTheme(): void {
    this.themeService.toggleTheme();
  }
}

import { isPlatformBrowser } from '@angular/common';
import { computed, DOCUMENT, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import type { Theme } from '../models/theme.model';

const THEME_STORAGE_KEY = 'sistemas-programas.theme';
const THEME_COLORS: Record<Theme, string> = {
  light: '#F4F7FB',
  dark: '#111213',
};
const THEME_FAVICONS: Record<Theme, string> = {
  light: 'lightBranch2.ico',
  dark: 'darkBranch2.ico',
};

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly _theme = signal<Theme>(this.getInitialTheme());

  readonly theme = this._theme.asReadonly();
  readonly isDark = computed(() => this._theme() === 'dark');

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.applyTheme(this._theme());
    }
  }

  setTheme(theme: Theme): void {
    this._theme.set(theme);

    if (isPlatformBrowser(this.platformId)) {
      this.applyTheme(theme);
    }
  }

  toggleTheme(): void {
    this.setTheme(this._theme() === 'dark' ? 'light' : 'dark');
  }

  private getInitialTheme(): Theme {
    if (!isPlatformBrowser(this.platformId)) {
      return 'light';
    }

    try {
      const stored = localStorage.getItem(THEME_STORAGE_KEY);

      if (stored === 'light' || stored === 'dark') {
        return stored;
      }
    } catch {
      return 'light';
    }

    return 'light';
  }

  private applyTheme(theme: Theme): void {
    this.document.documentElement.classList.toggle('dark', theme === 'dark');
    this.document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', THEME_COLORS[theme]);
    this.document
      .querySelector<HTMLLinkElement>('link[rel="icon"]')
      ?.setAttribute('href', THEME_FAVICONS[theme]);

    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // La persistencia es opcional; el tema sigue funcionando en memoria.
    }
  }
}

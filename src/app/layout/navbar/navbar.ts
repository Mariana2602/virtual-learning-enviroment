import { afterNextRender, Component, DestroyRef, inject, signal } from '@angular/core';
import { AuthDialogService } from '../../services/auth-dialog.service';
import { ContentService } from '../../services/content.service';
import { ThemeService } from '../../services/theme.service';
import { Icon } from '../../shared/components/icon/icon';
import { Logo } from '../../shared/components/logo/logo';

@Component({
  selector: 'app-navbar',
  imports: [Icon, Logo],
  templateUrl: './navbar.html',
})
export class Navbar {
  protected readonly navigation = inject(ContentService).navigation;
  private readonly authDialog = inject(AuthDialogService);
  protected readonly themeService = inject(ThemeService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly isDark = this.themeService.isDark;
  protected readonly isMenuOpen = signal(false);
  protected readonly activeSection = signal('inicio');

  constructor() {
    afterNextRender(() => {
      if (!('IntersectionObserver' in window)) {
        return;
      }

      const sections = ['inicio', 'servicios', 'portafolio', 'contacto']
        .map((id) => document.getElementById(id))
        .filter((section): section is HTMLElement => section !== null);

      if (sections.length === 0) {
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

          if (visible) {
            this.activeSection.set(visible.target.id);
          }
        },
        { rootMargin: '-30% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] },
      );

      for (const section of sections) {
        observer.observe(section);
      }

      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  protected isActive(id: string): boolean {
    return this.activeSection() === id;
  }

  protected navLinkClass(id: string): string {
    const base = 'rounded-xl px-3.5 py-2 text-sm font-medium transition-colors';

    return this.isActive(id)
      ? `${base} bg-accent/10 text-accent`
      : `${base} text-muted hover:bg-surface-raised/50 hover:text-foreground`;
  }

  protected toggleMenu(): void {
    this.isMenuOpen.update((open) => !open);
  }

  protected toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  protected closeMenu(): void {
    this.isMenuOpen.set(false);
  }

  protected openLogin(): void {
    this.closeMenu();
    this.authDialog.open();
  }
}

import { Component, computed, inject, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../../services/auth.service';
import { ThemeService } from '../../../../services/theme.service';
import { Icon } from '../../../../shared/components/icon/icon';
import { Logo } from '../../../../shared/components/logo/logo';

@Component({
  selector: 'app-dashboard-navbar',
  imports: [Icon, Logo, RouterLink],
  templateUrl: './dashboard-navbar.html',
  host: { class: 'sticky top-0 z-30 block' },
})
export class DashboardNavbar {
  private readonly authService = inject(AuthService);
  protected readonly themeService = inject(ThemeService);

  protected readonly session = this.authService.session;
  protected readonly isDark = this.themeService.isDark;
  protected readonly initials = computed(() => this.toInitials(this.session()?.name ?? 'Usuario'));
  protected readonly menuToggle = output<void>();

  protected toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  private toInitials(name: string): string {
    return name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join('');
  }
}

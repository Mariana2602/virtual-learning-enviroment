import { Component, inject, input, output } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../../services/auth.service';
import { DASHBOARD_NAV_ITEMS } from '../../../../services/data/dashboard-navigation.data';
import { Icon } from '../../../../shared/components/icon/icon';
import { Logo } from '../../../../shared/components/logo/logo';

@Component({
  selector: 'app-dashboard-sidebar',
  imports: [Icon, Logo, RouterLink, RouterLinkActive],
  templateUrl: './dashboard-sidebar.html',
})
export class DashboardSidebar {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly open = input(false);
  readonly close = output<void>();

  protected readonly navItems = DASHBOARD_NAV_ITEMS;

  protected logout(): void {
    this.authService.logout();
    this.close.emit();
    void this.router.navigate(['/']);
  }
}

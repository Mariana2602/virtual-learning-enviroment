import { Component, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { DASHBOARD_NAV_ITEMS } from '../../../../services/data/dashboard-navigation.data';
import { Icon } from '../../../../shared/components/icon/icon';
import { Logo } from '../../../../shared/components/logo/logo';

@Component({
  selector: 'app-dashboard-sidebar',
  imports: [Icon, Logo, RouterLink, RouterLinkActive],
  templateUrl: './dashboard-sidebar.html',
})
export class DashboardSidebar {
  readonly open = input(false);
  readonly close = output<void>();

  protected readonly navItems = DASHBOARD_NAV_ITEMS;
}

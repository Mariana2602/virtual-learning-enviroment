import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../../services/auth.service';
import { Icon } from '../../../../shared/components/icon/icon';

@Component({
  selector: 'app-dashboard-overview',
  imports: [Icon, RouterLink],
  templateUrl: './dashboard-overview.html',
})
export class DashboardOverview {
  private readonly authService = inject(AuthService);

  protected readonly session = this.authService.session;
  protected readonly firstName = computed(() => {
    const name = this.session()?.name.trim();

    return name ? (name.split(/\s+/)[0] ?? name) : 'estudiante';
  });
}

import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DashboardNavbar } from './components/dashboard-navbar/dashboard-navbar';
import { DashboardSidebar } from './components/dashboard-sidebar/dashboard-sidebar';

@Component({
  selector: 'app-dashboard-layout',
  imports: [DashboardNavbar, DashboardSidebar, RouterOutlet],
  templateUrl: './dashboard-layout.html',
})
export class DashboardLayout {
  protected readonly sidebarOpen = signal(false);

  protected openSidebar(): void {
    this.sidebarOpen.set(true);
  }

  protected closeSidebar(): void {
    this.sidebarOpen.set(false);
  }
}

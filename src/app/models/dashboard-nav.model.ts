import type { IconName } from './icon.model';

export interface DashboardNavItem {
  readonly label: string;
  readonly description: string;
  readonly route: string;
  readonly icon: IconName;
}

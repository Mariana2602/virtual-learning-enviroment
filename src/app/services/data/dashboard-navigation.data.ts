import type { DashboardNavItem } from '../../models/dashboard-nav.model';

export const DASHBOARD_NAV_ITEMS = [
  {
    label: 'Tipografía',
    description: 'Familias, escala y pesos',
    route: '/dashboard/tipografia',
    icon: 'type',
  },
  {
    label: 'Colores',
    description: 'Constructor de paletas de 5 colores',
    route: '/dashboard/colores',
    icon: 'palette',
  },
] as const satisfies readonly DashboardNavItem[];

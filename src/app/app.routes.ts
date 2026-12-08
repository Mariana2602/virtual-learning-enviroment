import { Routes } from '@angular/router';
import { authGuard } from './services/auth.guard';

export const routes: Routes = [
  {
    path: '',
    title: 'Sistemas de Programas | Ingeniería en Computación',
    loadComponent: () =>
      import('./features/landing/landing-page').then((module) => module.LandingPage),
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/dashboard/dashboard-layout').then((module) => module.DashboardLayout),
    children: [
      {
        path: '',
        title: 'Panel | Sistemas de Programas',
        loadComponent: () =>
          import('./features/dashboard/pages/dashboard-overview/dashboard-overview').then(
            (module) => module.DashboardOverview,
          ),
      },
      {
        path: 'tipografia',
        title: 'Tipografía | Sistemas de Programas',
        loadComponent: () =>
          import('./features/dashboard/pages/typography-settings/typography-settings.component').then(
            (module) => module.TypographySettingsComponent,
          ),
      },
      {
        path: 'colores',
        title: 'Colores | Sistemas de Programas',
        loadComponent: () =>
          import('./features/dashboard/pages/color-settings/color-settings.component').then(
            (module) => module.ColorSettingsComponent,
          ),
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];

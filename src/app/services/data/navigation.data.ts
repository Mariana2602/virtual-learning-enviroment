import type { NavLink } from '../../models/navigation.model';

export const NAV_LINKS = [
  { id: 'inicio', label: 'Inicio', href: '#inicio' },
  { id: 'servicios', label: 'Servicios', href: '#servicios' },
  { id: 'contacto', label: 'Contacto', href: '#contacto' },
] as const satisfies readonly NavLink[];

import type { Brand, ContactInfo, SocialLink } from '../../models/brand.model';

export const BRAND = {
  name: 'Sistemas de Programas',
  shortName: 'SP',
  program: 'Ingeniería en Computación',
  tagline: 'Arquitectura, algoritmos y software real.',
} as const satisfies Brand;

export const SOCIAL_LINKS = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com',
    icon: 'github',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com',
    icon: 'linkedin',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com',
    icon: 'instagram',
  },
] as const satisfies readonly SocialLink[];

export const CONTACT_INFO = {
  email: 'contacto@sistemasdeprogramas.edu',
  phone: '+54 11 5555 0198',
  location: 'Ciudad Universitaria · Aula 204',
  schedule: 'Lunes a viernes · 08:00 a 20:00',
} as const satisfies ContactInfo;

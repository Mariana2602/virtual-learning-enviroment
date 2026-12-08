import type { ServiceItem } from '../../models/service-item.model';

export const SERVICES = [
  {
    id: 'desarrollo-web',
    title: 'Desarrollo web moderno',
    description:
      'Interfaces rápidas, accesibles y reactivas con componentes reutilizables y estado predecible.',
    icon: 'code',
    topics: ['Angular', 'TypeScript', 'Signals', 'SSR'],
    featured: true,
  },
  {
    id: 'apis-backend',
    title: 'APIs y backend',
    description:
      'Servicios robustos, contratos claros y persistencia segura para aplicaciones que crecen.',
    icon: 'server',
    topics: ['Node.js', 'REST', 'Validación', 'Autenticación'],
    featured: true,
  },
  {
    id: 'bases-datos',
    title: 'Bases de datos',
    description:
      'Modelado relacional, consultas eficientes y criterios para elegir la persistencia correcta.',
    icon: 'database',
    topics: ['SQL', 'Modelado', 'Índices', 'Migraciones'],
    featured: true,
  },
  {
    id: 'arquitectura',
    title: 'Arquitectura y patrones',
    description:
      'Diseño de sistemas con responsabilidades claras, testeables y preparados para el cambio.',
    icon: 'layers',
    topics: ['SOLID', 'Clean Architecture', 'Testing', 'Refactor'],
    featured: false,
  },
  {
    id: 'cloud',
    title: 'Cloud y despliegue',
    description:
      'Del entorno local a producción con automatización, observabilidad y builds reproducibles.',
    icon: 'cloud',
    topics: ['Docker', 'CI/CD', 'Logs', 'Monitoreo'],
    featured: false,
  },
  {
    id: 'proyecto-integrador',
    title: 'Proyecto integrador',
    description:
      'Un equipo, un problema real y un producto funcional presentado al final del ciclo.',
    icon: 'rocket',
    topics: ['Sprints', 'Mentoría', 'Demo day', 'Portafolio'],
    featured: false,
  },
] as const satisfies readonly ServiceItem[];

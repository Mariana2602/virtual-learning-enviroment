import type { Project, ProjectCategoryOption } from '../../models/project.model';

export const PROJECT_FILTERS = [
  { id: 'all', label: 'Todos' },
  { id: 'web', label: 'Web' },
  { id: 'backend', label: 'Backend' },
  { id: 'datos', label: 'Datos' },
  { id: 'automatizacion', label: 'Automatización' },
  { id: 'producto', label: 'Producto' },
] as const satisfies readonly ProjectCategoryOption[];

export const PROJECTS = [
  {
    id: 'gestion-academica',
    title: 'Sistema de Gestión Académica',
    summary: 'Inscripciones, calificaciones y seguimiento de estudiantes en una sola plataforma.',
    description:
      'Proyecto integrador del módulo de arquitectura. Se diseñó un dominio académico completo, una API REST y una interfaz administrativa con roles y auditoría.',
    category: 'web',
    categoryLabel: 'Web',
    year: 2026,
    initials: 'SGA',
    icon: 'graduation',
    cover:
      'linear-gradient(135deg, var(--color-surface-raised) 0%, var(--color-surface) 55%, var(--color-accent) 140%)',
    topics: ['Angular', 'Node.js', 'PostgreSQL', 'RBAC'],
  },
  {
    id: 'api-reservas',
    title: 'API de Reservas',
    summary: 'Motor de disponibilidad y turnos con reglas de negocio y concurrencia segura.',
    description:
      'Servicio backend construido por equipos del módulo de APIs. Incluye autenticación, validación de solapamientos, pruebas de integración y documentación OpenAPI.',
    category: 'backend',
    categoryLabel: 'Backend',
    year: 2026,
    initials: 'APR',
    icon: 'server',
    cover:
      'linear-gradient(135deg, var(--color-surface) 0%, var(--color-surface-raised) 60%, var(--color-muted) 150%)',
    topics: ['Express', 'REST', 'JWT', 'Vitest'],
  },
  {
    id: 'panel-analitica',
    title: 'Panel de Analítica',
    summary: 'Visualización de métricas académicas para detectar trayectorias en riesgo.',
    description:
      'Tablero que consolida datos de asistencia y evaluaciones. Se trabajó con consultas agregadas, limpieza de datos y visualizaciones comprensibles para coordinación.',
    category: 'datos',
    categoryLabel: 'Datos',
    year: 2026,
    initials: 'PDA',
    icon: 'cpu',
    cover:
      'linear-gradient(135deg, var(--color-surface) 0%, var(--color-surface-raised) 45%, var(--color-accent) 120%, var(--color-foreground) 180%)',
    topics: ['SQL', 'ETL', 'Chart.js', 'Métricas'],
  },
  {
    id: 'inventario',
    title: 'App de Inventario',
    summary: 'Control de stock con alertas, movimientos y trazabilidad por sucursal.',
    description:
      'Producto interno desarrollado como práctica de estado reactivo. El equipo resolvió sincronización de movimientos, filtros combinados y exportación de reportes.',
    category: 'producto',
    categoryLabel: 'Producto',
    year: 2025,
    initials: 'INV',
    icon: 'package',
    cover:
      'linear-gradient(135deg, var(--color-surface-raised) 0%, var(--color-muted) 70%, var(--color-foreground) 150%)',
    topics: ['Signals', 'LocalStorage', 'CSV', 'UX'],
  },
  {
    id: 'reportes-automaticos',
    title: 'Automatización de Reportes',
    summary: 'Generación programada de informes y notificaciones para coordinación.',
    description:
      'Pipeline que recopila datos, aplica plantillas y distribuye reportes. El foco estuvo en idempotencia, manejo de errores y observabilidad del proceso.',
    category: 'automatizacion',
    categoryLabel: 'Automatización',
    year: 2025,
    initials: 'AUT',
    icon: 'zap',
    cover:
      'linear-gradient(135deg, var(--color-surface) 0%, var(--color-surface-raised) 50%, var(--color-accent) 135%)',
    topics: ['Cron', 'Node.js', 'Templates', 'Logs'],
  },
  {
    id: 'plataforma-cursos',
    title: 'Plataforma de Cursos',
    summary: 'Contenido modular, progreso del estudiante y seguimiento de entregables.',
    description:
      'Producto final del ciclo. Incluye autenticación, rutas protegidas, contenido modular y una experiencia responsive pensada para estudiar desde cualquier dispositivo.',
    category: 'web',
    categoryLabel: 'Web',
    year: 2025,
    initials: 'PLC',
    icon: 'book-open',
    cover:
      'linear-gradient(135deg, var(--color-surface-raised) 0%, var(--color-surface) 50%, var(--color-muted) 130%)',
    topics: ['Angular', 'SSR', 'Auth', 'Diseño'],
  },
] as const satisfies readonly Project[];

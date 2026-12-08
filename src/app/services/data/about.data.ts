import type { AboutContent } from '../../models/about.model';

export const ABOUT = {
  eyebrow: 'Sobre el programa',
  title: 'Un espacio para pensar, diseñar y construir software serio.',
  description: [
    'Sistemas de Programas es el eje integrador de la carrera de Ingeniería en Computación. Aquí las ideas se convierten en sistemas: se modelan problemas reales, se diseñan arquitecturas mantenibles y se implementan soluciones con estándares de la industria.',
    'La propuesta combina fundamentos sólidos con práctica constante. Cada módulo cierra con un entregable funcional, revisión de código y una instancia de reflexión sobre las decisiones técnicas tomadas.',
  ],
  mission:
    'Formar profesionales capaces de transformar problemas complejos en sistemas confiables, legibles y preparados para evolucionar.',
  vision:
    'Ser el espacio de referencia donde la ingeniería de software se enseña construyendo, midiendo y compartiendo conocimiento abierto.',
  pillars: [
    {
      id: 'pensamiento',
      title: 'Pensamiento de ingeniería',
      description:
        'Modelado del dominio, análisis de trade-offs y decisiones técnicas justificadas antes de escribir la primera línea.',
      icon: 'compass',
    },
    {
      id: 'arquitectura',
      title: 'Arquitectura mantenible',
      description:
        'Separación de responsabilidades, bajo acoplamiento y patrones que sostienen el producto en el tiempo.',
      icon: 'layers',
    },
    {
      id: 'equipo',
      title: 'Trabajo en equipo',
      description:
        'Sprints, revisiones cruzadas y documentación viva para que el conocimiento no dependa de una sola persona.',
      icon: 'users',
    },
  ],
  stats: [
    { id: 'horas', value: '120', label: 'horas de práctica', icon: 'clock' },
    { id: 'proyectos', value: '06', label: 'proyectos publicados', icon: 'rocket' },
  ],
} as const satisfies AboutContent;

import type { Instructor } from '../../models/instructor.model';

export const INSTRUCTOR = {
  id: 'lucia-fernandez',
  name: 'Lucía Fernández',
  role: 'Docente de Sistemas de Programas',
  bio: 'Ingeniera de plataforma con foco en diseño de sistemas y evolución de productos de largo plazo. Acompaña el programa combinando fundamentos, revisión de código y proyectos reales.',
  initials: 'LF',
  focus: ['Arquitectura', 'Node.js', 'Buenas prácticas'],
} as const satisfies Instructor;

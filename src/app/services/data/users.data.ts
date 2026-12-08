import type { UserRecord } from '../../models/auth.model';

export const USERS = [
  {
    id: 'usr-estudiante',
    name: 'Mariana Estudiante',
    email: 'estudiante@sistemas.edu',
    role: 'Estudiante',
    passwordHash: 'fecb7af5facd1671781ff775da365e7c188a50965e28a2b5ec6842234cf6cd85',
  },
  {
    id: 'usr-docente',
    name: 'Lucía Fernández',
    email: 'docente@sistemas.edu',
    role: 'Docente',
    passwordHash: '25e21824b1d79e8fea66b207fc636071c2e2716761043614036de2639f197f72',
  },
] as const satisfies readonly UserRecord[];

export const DEMO_CREDENTIALS = {
  email: 'estudiante@sistemas.edu',
  password: 'Sistemas2026*',
} as const;

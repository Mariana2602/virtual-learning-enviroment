export type CourseId = 'arquitectura' | 'algoritmos' | 'datos' | 'web' | 'calidad' | 'proyecto';

export type CodeTone = 'plain' | 'comment' | 'keyword' | 'string' | 'type' | 'function' | 'number';

export interface CodeToken {
  readonly text: string;
  readonly tone: CodeTone;
}

export interface CodeLine {
  readonly tokens: readonly CodeToken[];
}

export interface HeroModule {
  readonly id: CourseId;
  readonly label: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly highlights: readonly string[];
  readonly code: readonly CodeLine[];
}

export interface Course {
  readonly id: CourseId;
  readonly title: string;
  readonly summary: string;
  readonly level: 'Base' | 'Intermedio' | 'Avanzado';
  readonly duration: string;
  readonly featured: boolean;
  readonly topics: readonly string[];
}

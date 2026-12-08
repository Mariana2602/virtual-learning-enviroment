import type { IconName } from './icon.model';

export type ProjectCategory = 'web' | 'backend' | 'datos' | 'automatizacion' | 'producto';

export type ProjectFilterId = ProjectCategory | 'all';

export interface ProjectCategoryOption {
  readonly id: ProjectFilterId;
  readonly label: string;
}

export interface Project {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly description: string;
  readonly category: ProjectCategory;
  readonly categoryLabel: string;
  readonly year: number;
  readonly initials: string;
  readonly icon: IconName;
  readonly cover: string;
  readonly topics: readonly string[];
}

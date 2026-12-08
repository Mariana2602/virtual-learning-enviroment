import { computed, Injectable, signal } from '@angular/core';
import type { AboutContent } from '../models/about.model';
import type { ContactInfo, Brand, SocialLink } from '../models/brand.model';
import type { Instructor } from '../models/instructor.model';
import type { NavLink } from '../models/navigation.model';
import type { Project, ProjectCategoryOption, ProjectFilterId } from '../models/project.model';
import type { ServiceItem } from '../models/service-item.model';
import { ABOUT } from './data/about.data';
import { BRAND, CONTACT_INFO, SOCIAL_LINKS } from './data/brand.data';
import { INSTRUCTOR } from './data/instructor.data';
import { NAV_LINKS } from './data/navigation.data';
import { PROJECTS, PROJECT_FILTERS } from './data/projects.data';
import { SERVICES } from './data/services.data';

@Injectable({ providedIn: 'root' })
export class ContentService {
  readonly brand: Brand = BRAND;
  readonly navigation: readonly NavLink[] = NAV_LINKS;
  readonly socialLinks: readonly SocialLink[] = SOCIAL_LINKS;
  readonly contact: ContactInfo = CONTACT_INFO;
  readonly projectFilters: readonly ProjectCategoryOption[] = PROJECT_FILTERS;

  private readonly _about = signal<AboutContent>(ABOUT);
  private readonly _services = signal<readonly ServiceItem[]>(SERVICES);
  private readonly _projects = signal<readonly Project[]>(PROJECTS);
  private readonly _instructor = signal<Instructor>(INSTRUCTOR);

  readonly about = this._about.asReadonly();
  readonly services = this._services.asReadonly();
  readonly projects = this._projects.asReadonly();
  readonly instructor = this._instructor.asReadonly();

  readonly featuredServices = computed(() =>
    this._services().filter((service) => service.featured),
  );

  readonly stats = computed(() => this._about().stats);

  getServices(): readonly ServiceItem[] {
    return this._services();
  }

  findServiceById(id: string): ServiceItem | undefined {
    return this._services().find((service) => service.id === id);
  }

  getProjects(): readonly Project[] {
    return this._projects();
  }

  getProjectsByCategory(category: ProjectFilterId): readonly Project[] {
    const projects = this._projects();

    if (category === 'all') {
      return projects;
    }

    return projects.filter((project) => project.category === category);
  }

  findProjectById(id: string): Project | undefined {
    return this._projects().find((project) => project.id === id);
  }
}

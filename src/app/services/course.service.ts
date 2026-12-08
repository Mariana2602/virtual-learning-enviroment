import { computed, Injectable, signal } from '@angular/core';
import type { Course, CourseId, HeroModule } from '../models/course.model';
import { COURSES, HERO_MODULES } from './data/courses.data';

@Injectable({ providedIn: 'root' })
export class CourseService {
  private readonly _courses = signal<readonly Course[]>(COURSES);
  private readonly _heroModules = signal<readonly HeroModule[]>(HERO_MODULES);

  readonly courses = this._courses.asReadonly();
  readonly heroModules = this._heroModules.asReadonly();

  readonly featuredCourses = computed(() => this._courses().filter((course) => course.featured));

  readonly totalCourses = computed(() => this._courses().length);
  readonly totalModules = computed(() => this._heroModules().length);

  getCourses(): readonly Course[] {
    return this._courses();
  }

  getFeaturedCourses(): readonly Course[] {
    return this._courses().filter((course) => course.featured);
  }

  findCourseById(id: CourseId): Course | undefined {
    return this._courses().find((course) => course.id === id);
  }

  getHeroModules(): readonly HeroModule[] {
    return this._heroModules();
  }

  findHeroModule(id: CourseId): HeroModule | undefined {
    return this._heroModules().find((module) => module.id === id);
  }

  getDefaultHeroModule(): HeroModule | undefined {
    return this._heroModules()[0];
  }

  searchCourses(query: string): readonly Course[] {
    const normalized = query.trim().toLowerCase();

    if (!normalized) {
      return this._courses();
    }

    return this._courses().filter((course) => {
      const searchable = [course.title, course.summary, course.level, ...course.topics]
        .join(' ')
        .toLowerCase();

      return searchable.includes(normalized);
    });
  }
}

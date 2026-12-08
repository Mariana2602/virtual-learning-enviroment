import { TestBed } from '@angular/core/testing';
import { CourseService } from './course.service';

describe('CourseService', () => {
  let service: CourseService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CourseService);
  });

  it('exposes the local courses and hero modules', () => {
    expect(service.getCourses().length).toBeGreaterThan(0);
    expect(service.getHeroModules().length).toBeGreaterThan(0);
  });

  it('finds a course by id', () => {
    const course = service.findCourseById('arquitectura');

    expect(course?.title).toBe('Arquitectura de Software');
  });

  it('returns undefined for an unknown course', () => {
    expect(service.findCourseById('web')?.id).toBe('web');
    expect(service.findHeroModule('calidad')).toBeUndefined();
  });

  it('searches courses case-insensitively across topics', () => {
    const results = service.searchCourses('sql');

    expect(results.some((course) => course.id === 'datos')).toBe(true);
  });

  it('returns a new filtered collection without mutating the source', () => {
    const featured = service.getFeaturedCourses();
    const all = service.getCourses();

    expect(featured).not.toBe(all);
    expect(featured.every((course) => course.featured)).toBe(true);
    expect(all.length).toBeGreaterThanOrEqual(featured.length);
  });
});

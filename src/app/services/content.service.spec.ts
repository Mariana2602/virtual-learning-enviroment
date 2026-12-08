import { TestBed } from '@angular/core/testing';
import { ContentService } from './content.service';

describe('ContentService', () => {
  let service: ContentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ContentService);
  });

  it('exposes typed site content', () => {
    expect(service.brand.name).toBe('Sistemas de Programas');
    expect(service.getServices().length).toBeGreaterThan(0);
    expect(service.instructor().name).toBe('Lucía Fernández');
  });

  it('filters projects by category', () => {
    const webProjects = service.getProjectsByCategory('web');

    expect(webProjects.length).toBeGreaterThan(0);
    expect(webProjects.every((project) => project.category === 'web')).toBe(true);
  });

  it('finds a project by id', () => {
    const project = service.findProjectById('gestion-academica');

    expect(project?.title).toBe('Sistema de Gestión Académica');
  });

  it('returns all projects when category is all', () => {
    expect(service.getProjectsByCategory('all')).toHaveLength(service.getProjects().length);
  });
});

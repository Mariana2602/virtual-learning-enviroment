import { Component, computed, HostListener, inject, signal } from '@angular/core';
import type { Project, ProjectFilterId } from '../../../../models/project.model';
import { ContentService } from '../../../../services/content.service';
import { Icon } from '../../../../shared/components/icon/icon';
import { ProjectCard } from '../../../../shared/components/project-card/project-card';
import { SectionHeading } from '../../../../shared/components/section-heading/section-heading';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-portfolio-section',
  imports: [Icon, ProjectCard, SectionHeading, RevealOnScrollDirective],
  templateUrl: './portfolio-section.html',
})
export class PortfolioSection {
  private readonly contentService = inject(ContentService);

  protected readonly filters = this.contentService.projectFilters;
  protected readonly activeFilter = signal<ProjectFilterId>('all');
  protected readonly selectedProject = signal<Project | null>(null);

  protected readonly filteredProjects = computed(() =>
    this.contentService.getProjectsByCategory(this.activeFilter()),
  );

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.closeProject();
  }

  protected selectFilter(id: ProjectFilterId): void {
    this.activeFilter.set(id);
  }

  protected filterClass(id: ProjectFilterId): string {
    const base = 'rounded-full border px-4 py-2 text-sm font-medium transition-colors';

    return this.activeFilter() === id
      ? `${base} border-accent/40 bg-accent/15 text-accent`
      : `${base} border-muted/15 bg-surface-raised/20 text-muted hover:border-accent/30 hover:text-foreground`;
  }

  protected openProject(project: Project): void {
    this.selectedProject.set(project);
  }

  protected closeProject(): void {
    this.selectedProject.set(null);
  }

  protected onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closeProject();
    }
  }
}

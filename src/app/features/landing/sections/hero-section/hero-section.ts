import { Component, computed, inject, signal } from '@angular/core';
import type { CodeTone, CourseId, HeroModule } from '../../../../models/course.model';
import { ContentService } from '../../../../services/content.service';
import { CourseService } from '../../../../services/course.service';
import { Icon } from '../../../../shared/components/icon/icon';

@Component({
  selector: 'app-hero-section',
  imports: [Icon],
  templateUrl: './hero-section.html',
})
export class HeroSection {
  private readonly courseService = inject(CourseService);
  private readonly contentService = inject(ContentService);

  protected readonly modules = this.courseService.heroModules;
  protected readonly stats = this.contentService.stats;
  protected readonly showreel = ['Angular', 'TypeScript', 'SQL', 'Node.js'];
  protected readonly activeTab = signal<CourseId>('arquitectura');

  protected readonly activeModule = computed<HeroModule | null>(
    () =>
      this.courseService.findHeroModule(this.activeTab()) ??
      this.courseService.getDefaultHeroModule() ??
      null,
  );

  protected selectTab(id: CourseId): void {
    this.activeTab.set(id);
  }

  protected onTabKeydown(event: KeyboardEvent, index: number): void {
    const modules = this.modules();

    if (modules.length === 0) {
      return;
    }

    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % modules.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + modules.length) % modules.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = modules.length - 1;
    }

    if (nextIndex === null) {
      return;
    }

    event.preventDefault();
    const nextModule = modules[nextIndex];

    if (!nextModule) {
      return;
    }

    this.activeTab.set(nextModule.id);
    document.getElementById(`hero-tab-${nextModule.id}`)?.focus();
  }

  protected tabClass(id: CourseId): string {
    const base =
      'shrink-0 rounded-lg px-3 py-1.5 font-mono text-[0.7rem] font-medium transition-colors';

    return this.activeTab() === id
      ? `${base} bg-accent/15 text-accent`
      : `${base} text-muted hover:bg-surface-raised/50 hover:text-foreground`;
  }

  protected tokenClass(tone: CodeTone): string {
    switch (tone) {
      case 'comment':
        return 'text-muted/55 italic';
      case 'keyword':
        return 'text-accent';
      case 'string':
        return 'text-foreground/90';
      case 'type':
        return 'font-medium text-foreground';
      case 'function':
        return 'text-accent/90';
      case 'number':
        return 'text-muted';
      default:
        return 'text-foreground/75';
    }
  }

  protected lineNumber(index: number): string {
    return (index + 1).toString().padStart(2, '0');
  }
}

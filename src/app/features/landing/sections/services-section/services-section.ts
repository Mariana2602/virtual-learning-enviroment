import { Component, inject } from '@angular/core';
import { ContentService } from '../../../../services/content.service';
import { Icon } from '../../../../shared/components/icon/icon';
import { SectionHeading } from '../../../../shared/components/section-heading/section-heading';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-services-section',
  imports: [Icon, SectionHeading, RevealOnScrollDirective],
  templateUrl: './services-section.html',
})
export class ServicesSection {
  private readonly contentService = inject(ContentService);

  protected readonly services = this.contentService.services;

  protected cardClass(featured: boolean): string {
    const base =
      'card-hover group relative flex h-full flex-col overflow-hidden rounded-3xl border p-6 sm:p-7';

    return featured
      ? `${base} border-accent/30 bg-accent/5`
      : `${base} border-muted/15 bg-surface-raised/20`;
  }
}

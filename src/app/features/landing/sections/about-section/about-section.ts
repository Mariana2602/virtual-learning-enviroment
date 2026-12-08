import { Component, inject } from '@angular/core';
import { ContentService } from '../../../../services/content.service';
import { Icon } from '../../../../shared/components/icon/icon';
import { SectionHeading } from '../../../../shared/components/section-heading/section-heading';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-about-section',
  imports: [Icon, SectionHeading, RevealOnScrollDirective],
  templateUrl: './about-section.html',
})
export class AboutSection {
  private readonly contentService = inject(ContentService);

  protected readonly about = this.contentService.about;
  protected readonly instructor = this.contentService.instructor;
}

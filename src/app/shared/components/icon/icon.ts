import { Component, computed, input } from '@angular/core';
import type { IconName } from '../../../models/icon.model';

@Component({
  selector: 'app-icon',
  templateUrl: './icon.html',
  host: { class: 'inline-flex shrink-0' },
})
export class Icon {
  readonly name = input.required<IconName>();
  readonly size = input(20);

  protected readonly isFilled = computed(
    () => this.name() === 'github' || this.name() === 'linkedin',
  );
}

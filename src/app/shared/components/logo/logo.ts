import { Component, inject, input } from '@angular/core';
import { ContentService } from '../../../services/content.service';

@Component({
  selector: 'app-logo',
  templateUrl: './logo.html',
})
export class Logo {
  readonly compact = input(false);
  readonly full = input(false);
  protected readonly brand = inject(ContentService).brand;
}

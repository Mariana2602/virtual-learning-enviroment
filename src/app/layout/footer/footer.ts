import { Component, inject } from '@angular/core';
import { AuthDialogService } from '../../services/auth-dialog.service';
import { ContentService } from '../../services/content.service';
import { Icon } from '../../shared/components/icon/icon';
import { Logo } from '../../shared/components/logo/logo';

@Component({
  selector: 'app-footer',
  imports: [Icon, Logo],
  templateUrl: './footer.html',
})
export class Footer {
  private readonly contentService = inject(ContentService);
  private readonly authDialog = inject(AuthDialogService);

  protected readonly brand = this.contentService.brand;
  protected readonly navigation = this.contentService.navigation;
  protected readonly socialLinks = this.contentService.socialLinks;
  protected readonly contact = this.contentService.contact;
  protected readonly year = new Date().getFullYear();

  protected openLogin(): void {
    this.authDialog.open();
  }
}

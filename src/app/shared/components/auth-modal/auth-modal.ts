import { Component, computed, HostListener, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthDialogService } from '../../../services/auth-dialog.service';
import { AuthService } from '../../../services/auth.service';
import { DEMO_CREDENTIALS } from '../../../services/data/users.data';
import { Icon } from '../icon/icon';
import { Logo } from '../logo/logo';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

@Component({
  selector: 'app-auth-modal',
  imports: [Icon, Logo],
  templateUrl: './auth-modal.html',
})
export class AuthModal {
  protected readonly dialog = inject(AuthDialogService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly demoCredentials = DEMO_CREDENTIALS;
  protected readonly email = signal('');
  protected readonly password = signal('');
  protected readonly showPassword = signal(false);
  protected readonly submitted = signal(false);
  protected readonly isSubmitting = signal(false);
  protected readonly serverError = signal<string | null>(null);

  protected readonly emailError = computed(() => {
    if (!this.submitted()) {
      return null;
    }

    const value = this.email().trim();

    if (!value) {
      return 'Ingresá tu correo electrónico.';
    }

    if (!EMAIL_PATTERN.test(value)) {
      return 'Ingresá un correo válido.';
    }

    return null;
  });

  protected readonly passwordError = computed(() => {
    if (!this.submitted()) {
      return null;
    }

    if (!this.password()) {
      return 'Ingresá tu contraseña.';
    }

    if (this.password().length < 8) {
      return 'La contraseña debe tener al menos 8 caracteres.';
    }

    return null;
  });

  protected readonly canSubmit = computed(
    () =>
      EMAIL_PATTERN.test(this.email().trim()) &&
      this.password().length >= 8 &&
      !this.isSubmitting(),
  );

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    if (this.dialog.isOpen()) {
      this.close();
    }
  }

  protected onEmailInput(event: Event): void {
    this.email.set((event.target as HTMLInputElement).value);
    this.serverError.set(null);
  }

  protected onPasswordInput(event: Event): void {
    this.password.set((event.target as HTMLInputElement).value);
    this.serverError.set(null);
  }

  protected togglePassword(): void {
    this.showPassword.update((visible) => !visible);
  }

  protected useDemoCredentials(): void {
    this.email.set(this.demoCredentials.email);
    this.password.set(this.demoCredentials.password);
    this.submitted.set(false);
    this.serverError.set(null);
  }

  protected onSubmit(event: Event): void {
    event.preventDefault();
    void this.submit();
  }

  protected onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close();
    }
  }

  protected close(): void {
    this.dialog.close();
    this.submitted.set(false);
    this.isSubmitting.set(false);
    this.showPassword.set(false);
    this.serverError.set(null);
  }

  private async submit(): Promise<void> {
    this.submitted.set(true);
    this.serverError.set(null);

    if (!this.canSubmit()) {
      return;
    }

    this.isSubmitting.set(true);

    try {
      const result = await this.authService.login(this.email(), this.password());

      if (!result.ok) {
        this.serverError.set(result.message);
        return;
      }

      this.close();
      await this.router.navigate(['/dashboard']);
    } finally {
      this.isSubmitting.set(false);
    }
  }
}

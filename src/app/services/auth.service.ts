import { isPlatformBrowser } from '@angular/common';
import { computed, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import type { LoginResult, SessionUser, UserRecord } from '../models/auth.model';
import { USERS } from './data/users.data';

const SESSION_STORAGE_KEY = 'sistemas-programas.session';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly _session = signal<SessionUser | null>(null);

  readonly session = this._session.asReadonly();
  readonly isAuthenticated = computed(() => this._session() !== null);

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.restoreSession();
    }
  }

  async login(email: string, password: string): Promise<LoginResult> {
    const normalizedEmail = email.trim().toLowerCase();
    const user = USERS.find((candidate) => candidate.email.toLowerCase() === normalizedEmail);
    const invalidCredentials: LoginResult = {
      ok: false,
      message: 'Credenciales incorrectas. Verificá el correo y la contraseña.',
    };

    if (!user) {
      return invalidCredentials;
    }

    const passwordHash = await this.hashPassword(password);

    if (passwordHash !== user.passwordHash) {
      return invalidCredentials;
    }

    const sessionUser = this.toSessionUser(user);
    this._session.set(sessionUser);
    this.persistSession(sessionUser);

    return { ok: true, user: sessionUser };
  }

  logout(): void {
    this._session.set(null);

    if (isPlatformBrowser(this.platformId)) {
      sessionStorage.removeItem(SESSION_STORAGE_KEY);
    }
  }

  private toSessionUser(user: UserRecord): SessionUser {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };
  }

  private async hashPassword(password: string): Promise<string> {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const digest = await globalThis.crypto.subtle.digest('SHA-256', data);

    return Array.from(new Uint8Array(digest))
      .map((byte) => byte.toString(16).padStart(2, '0'))
      .join('');
  }

  private persistSession(user: SessionUser): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(user));
  }

  private restoreSession(): void {
    const raw = sessionStorage.getItem(SESSION_STORAGE_KEY);

    if (!raw) {
      return;
    }

    try {
      const parsed: unknown = JSON.parse(raw);

      if (this.isSessionUser(parsed)) {
        this._session.set(parsed);
      } else {
        sessionStorage.removeItem(SESSION_STORAGE_KEY);
      }
    } catch {
      sessionStorage.removeItem(SESSION_STORAGE_KEY);
    }
  }

  private isSessionUser(value: unknown): value is SessionUser {
    if (typeof value !== 'object' || value === null) {
      return false;
    }

    const candidate = value as Record<string, unknown>;

    return (
      typeof candidate['id'] === 'string' &&
      typeof candidate['name'] === 'string' &&
      typeof candidate['email'] === 'string' &&
      typeof candidate['role'] === 'string'
    );
  }
}

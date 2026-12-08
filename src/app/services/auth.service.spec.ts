import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthService);
  });

  afterEach(() => {
    service.logout();
  });

  it('authenticates the demo student', async () => {
    const result = await service.login('estudiante@sistemas.edu', 'Sistemas2026*');

    expect(result.ok).toBe(true);
    expect(service.isAuthenticated()).toBe(true);

    if (result.ok) {
      expect(result.user.role).toBe('Estudiante');
    }
  });

  it('rejects invalid credentials without revealing whether the user exists', async () => {
    const wrongPassword = await service.login('estudiante@sistemas.edu', 'incorrecta');
    const unknownUser = await service.login('nadie@sistemas.edu', 'Sistemas2026*');

    expect(wrongPassword.ok).toBe(false);
    expect(unknownUser.ok).toBe(false);
    expect(service.isAuthenticated()).toBe(false);
  });

  it('clears the session on logout', async () => {
    await service.login('docente@sistemas.edu', 'Docente2026*');
    expect(service.isAuthenticated()).toBe(true);

    service.logout();

    expect(service.isAuthenticated()).toBe(false);
    expect(service.session()).toBeNull();
  });
});

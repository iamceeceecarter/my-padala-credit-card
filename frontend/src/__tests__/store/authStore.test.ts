import { describe, it, expect, beforeEach } from 'vitest';
import { useAuthStore } from '../../store/authStore';

describe('authStore', () => {
  beforeEach(() => {
    useAuthStore.setState({ token: null, email: null, role: null, fullName: null });
  });

  it('initial state is unauthenticated', () => {
    const { token, email, role, fullName } = useAuthStore.getState();
    expect(token).toBeNull();
    expect(email).toBeNull();
    expect(role).toBeNull();
    expect(fullName).toBeNull();
  });

  it('setAuth stores token and user info', () => {
    useAuthStore.getState().setAuth('jwt-abc', 'cecilia@test.com', 'Member', 'Cecilia Carter');
    const { token, email, role, fullName } = useAuthStore.getState();
    expect(token).toBe('jwt-abc');
    expect(email).toBe('cecilia@test.com');
    expect(role).toBe('Member');
    expect(fullName).toBe('Cecilia Carter');
  });

  it('logout clears all auth state', () => {
    useAuthStore.getState().setAuth('jwt-abc', 'cecilia@test.com', 'Member', 'Cecilia Carter');
    useAuthStore.getState().logout();
    const { token, email, role, fullName } = useAuthStore.getState();
    expect(token).toBeNull();
    expect(email).toBeNull();
    expect(role).toBeNull();
    expect(fullName).toBeNull();
  });

  it('setAuth overwrites previous auth state', () => {
    useAuthStore.getState().setAuth('old-token', 'old@test.com', 'Member', 'Old User');
    useAuthStore.getState().setAuth('new-token', 'new@test.com', 'Admin',  'New User');
    expect(useAuthStore.getState().token).toBe('new-token');
    expect(useAuthStore.getState().email).toBe('new@test.com');
  });
});

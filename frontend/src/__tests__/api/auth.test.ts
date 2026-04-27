import { describe, it, expect, beforeEach } from 'vitest';
import { loginApi, registerApi } from '../../api/auth';
import { useAuthStore } from '../../store/authStore';
import { mockUser } from '../mocks/handlers';

describe('auth API', () => {
  beforeEach(() => {
    useAuthStore.setState({ token: null, email: null, role: null, fullName: null });
  });

  it('loginApi returns token and user data on success', async () => {
    const res = await loginApi('cecilia@test.com', 'Password1!');
    expect(res.status).toBe(200);
    expect(res.data.token).toBe(mockUser.token);
    expect(res.data.email).toBe('cecilia@test.com');
    expect(res.data.fullName).toBe('Cecilia Carter');
  });

  it('registerApi returns token and user data on success', async () => {
    const res = await registerApi({
      firstName: 'Cecilia', lastName: 'Carter',
      email: 'cecilia@test.com', password: 'Password1!',
    });
    expect(res.status).toBe(200);
    expect(res.data.token).toBeDefined();
  });
});

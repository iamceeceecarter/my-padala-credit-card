import api from './client';

export const loginApi    = (email: string, password: string) =>
  api.post('/auth/login',    { email, password });

export const registerApi = (data: object) =>
  api.post('/auth/register', data);

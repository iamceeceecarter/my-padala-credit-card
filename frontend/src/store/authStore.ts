import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
  token:    string | null;
  email:    string | null;
  role:     string | null;
  fullName: string | null;
  setAuth:  (token: string, email: string, role: string, fullName: string) => void;
  logout:   () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token:    null,
      email:    null,
      role:     null,
      fullName: null,
      setAuth: (token, email, role, fullName) =>
        set({ token, email, role, fullName }),
      logout: () => set({ token: null, email: null, role: null, fullName: null }),
    }),
    { name: 'padala-auth' }
  )
);

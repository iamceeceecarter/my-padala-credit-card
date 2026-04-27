import React from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAuthStore } from '../../store/authStore';

interface Options extends Omit<RenderOptions, 'wrapper'> {
  route?:       string;
  authenticated?: boolean;
}

function makeQueryClient() {
  return new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
}

export function renderWithProviders(
  ui: React.ReactElement,
  { route = '/', authenticated = false, ...opts }: Options = {}
) {
  // Set auth state if needed
  if (authenticated) {
    useAuthStore.setState({
      token:    'mock-jwt-token',
      email:    'cecilia@test.com',
      role:     'Member',
      fullName: 'Cecilia Carter',
    });
  } else {
    useAuthStore.setState({ token: null, email: null, role: null, fullName: null });
  }

  const qc = makeQueryClient();

  function Wrapper({ children }: { children: React.ReactNode }) {
    return (
      <QueryClientProvider client={qc}>
        <MemoryRouter initialEntries={[route]}>
          {children}
          <Toaster />
        </MemoryRouter>
      </QueryClientProvider>
    );
  }

  return { ...render(ui, { wrapper: Wrapper, ...opts }), queryClient: qc };
}

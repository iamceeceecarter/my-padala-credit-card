import { describe, it, expect, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Routes, Route, Outlet } from 'react-router-dom';
import Layout from '../../components/shared/Layout';
import { renderWithProviders } from '../utils/renderWithProviders';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return { ...actual, useNavigate: () => mockNavigate };
});

function LayoutWrapper() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<div>Dashboard Content</div>} />
      </Route>
    </Routes>
  );
}

describe('Layout', () => {
  it('renders the brand name', () => {
    renderWithProviders(<LayoutWrapper />, { authenticated: true });
    expect(screen.getByText('💳 My Padala')).toBeInTheDocument();
  });

  it('renders all navigation items', () => {
    renderWithProviders(<LayoutWrapper />, { authenticated: true });
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText('My Cards')).toBeInTheDocument();
    expect(screen.getByText('Payments')).toBeInTheDocument();
    expect(screen.getByText('Disclosures')).toBeInTheDocument();
  });

  it('renders user full name in sidebar', () => {
    renderWithProviders(<LayoutWrapper />, { authenticated: true });
    expect(screen.getByText('Cecilia Carter')).toBeInTheDocument();
  });

  it('renders Sign Out button', () => {
    renderWithProviders(<LayoutWrapper />, { authenticated: true });
    expect(screen.getByText(/sign out/i)).toBeInTheDocument();
  });

  it('navigates to login on Sign Out click', async () => {
    renderWithProviders(<LayoutWrapper />, { authenticated: true });
    const user = userEvent.setup();
    await user.click(screen.getByText(/sign out/i));
    expect(mockNavigate).toHaveBeenCalledWith('/login');
  });
});

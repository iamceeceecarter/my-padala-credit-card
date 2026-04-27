import { describe, it, expect } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import DashboardPage from '../../../features/dashboard/DashboardPage';
import { renderWithProviders } from '../../utils/renderWithProviders';

describe('DashboardPage', () => {
  it('shows welcome message with first name', async () => {
    renderWithProviders(<DashboardPage />, { authenticated: true });
    await waitFor(() =>
      expect(screen.getByText(/welcome back, cecilia/i)).toBeInTheDocument()
    );
  });

  it('renders KPI cards — Total Balance, Available Credit, Active Cards', async () => {
    renderWithProviders(<DashboardPage />, { authenticated: true });
    await waitFor(() => {
      expect(screen.getByText('Total Balance')).toBeInTheDocument();
      expect(screen.getByText('Available Credit')).toBeInTheDocument();
      expect(screen.getByText('Active Cards')).toBeInTheDocument();
    });
  });

  it('displays credit card list from API', async () => {
    renderWithProviders(<DashboardPage />, { authenticated: true });
    await waitFor(() =>
      expect(screen.getByText('**** **** **** 4521')).toBeInTheDocument()
    );
  });

  it('shows card status badge', async () => {
    renderWithProviders(<DashboardPage />, { authenticated: true });
    await waitFor(() =>
      expect(screen.getByText('Active')).toBeInTheDocument()
    );
  });

  it('shows minimum payment and due date', async () => {
    renderWithProviders(<DashboardPage />, { authenticated: true });
    await waitFor(() => {
      expect(screen.getByText('Min Payment')).toBeInTheDocument();
      expect(screen.getByText('Due Date')).toBeInTheDocument();
    });
  });
});

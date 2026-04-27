import { describe, it, expect } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { Route, Routes } from 'react-router-dom';
import TransactionsPage from '../../../features/transactions/TransactionsPage';
import { renderWithProviders } from '../../utils/renderWithProviders';

function TransactionsWithRoute() {
  return (
    <Routes>
      <Route path='/cards/:id/transactions' element={<TransactionsPage />} />
    </Routes>
  );
}

describe('TransactionsPage', () => {
  it('renders Transaction History heading', async () => {
    renderWithProviders(<TransactionsWithRoute />, {
      authenticated: true,
      route: '/cards/1/transactions',
    });
    await waitFor(() =>
      expect(screen.getByText('Transaction History')).toBeInTheDocument()
    );
  });

  it('displays Walmart transaction from API', async () => {
    renderWithProviders(<TransactionsWithRoute />, {
      authenticated: true,
      route: '/cards/1/transactions',
    });
    await waitFor(() =>
      expect(screen.getByText('Walmart')).toBeInTheDocument()
    );
  });

  it('displays all 3 seeded transactions', async () => {
    renderWithProviders(<TransactionsWithRoute />, {
      authenticated: true,
      route: '/cards/1/transactions',
    });
    await waitFor(() => {
      expect(screen.getByText('Walmart')).toBeInTheDocument();
      expect(screen.getByText('Amazon')).toBeInTheDocument();
      expect(screen.getByText('Nike')).toBeInTheDocument();
    });
  });

  it('shows Posted and Pending status badges', async () => {
    renderWithProviders(<TransactionsWithRoute />, {
      authenticated: true,
      route: '/cards/1/transactions',
    });
    await waitFor(() => {
      expect(screen.getAllByText('Posted').length).toBeGreaterThanOrEqual(1);
      expect(screen.getByText('Pending')).toBeInTheDocument();
    });
  });

  it('shows table headers', async () => {
    renderWithProviders(<TransactionsWithRoute />, {
      authenticated: true,
      route: '/cards/1/transactions',
    });
    await waitFor(() => {
      expect(screen.getByText('Merchant')).toBeInTheDocument();
      expect(screen.getByText('Amount')).toBeInTheDocument();
      expect(screen.getByText('Status')).toBeInTheDocument();
    });
  });
});

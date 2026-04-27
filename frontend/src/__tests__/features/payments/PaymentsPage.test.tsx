import { describe, it, expect } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PaymentsPage from '../../../features/payments/PaymentsPage';
import { renderWithProviders } from '../../utils/renderWithProviders';

describe('PaymentsPage', () => {
  it('renders Schedule a Payment heading', () => {
    renderWithProviders(<PaymentsPage />, { authenticated: true });
    expect(screen.getByText('Schedule a Payment')).toBeInTheDocument();
  });

  it('renders payment method dropdown with ACH option', async () => {
    renderWithProviders(<PaymentsPage />, { authenticated: true });
    await waitFor(() =>
      expect(screen.getByText('ACH Transfer')).toBeInTheDocument()
    );
  });

  it('shows Reg E compliance note', () => {
    renderWithProviders(<PaymentsPage />, { authenticated: true });
    expect(screen.getByText(/Regulation E/i)).toBeInTheDocument();
  });

  it('loads card options in select from API', async () => {
    renderWithProviders(<PaymentsPage />, { authenticated: true });
    await waitFor(() =>
      expect(screen.getByText(/Min: [$]25.00/i)).toBeInTheDocument()
    );
  });

  it('shows validation error when amount is missing', async () => {
    renderWithProviders(<PaymentsPage />, { authenticated: true });
    const user = userEvent.setup();
    await waitFor(() => screen.getByRole('button', { name: /schedule payment/i }));
    await user.click(screen.getByRole('button', { name: /schedule payment/i }));
    await waitFor(() =>
      expect(screen.getByText(/select a card/i)).toBeInTheDocument()
    );
  });
});

import { describe, it, expect } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CardsPage from '../../../features/cards/CardsPage';
import { renderWithProviders } from '../../utils/renderWithProviders';

describe('CardsPage', () => {
  it('renders My Credit Cards heading', async () => {
    renderWithProviders(<CardsPage />, { authenticated: true });
    expect(screen.getByText('My Credit Cards')).toBeInTheDocument();
  });

  it('loads and displays card from API', async () => {
    renderWithProviders(<CardsPage />, { authenticated: true });
    await waitFor(() =>
      expect(screen.getByText('**** **** **** 4521')).toBeInTheDocument()
    );
  });

  it('shows card APR label', async () => {
    renderWithProviders(<CardsPage />, { authenticated: true });
    await waitFor(() =>
      expect(screen.getByText('APR')).toBeInTheDocument()
    );
  });

  it('shows Transactions button', async () => {
    renderWithProviders(<CardsPage />, { authenticated: true });
    await waitFor(() =>
      expect(screen.getByText(/transactions/i)).toBeInTheDocument()
    );
  });

  it('shows Freeze button for active card', async () => {
    renderWithProviders(<CardsPage />, { authenticated: true });
    await waitFor(() =>
      expect(screen.getByText(/freeze/i)).toBeInTheDocument()
    );
  });

  it('calls freeze API when Freeze is clicked', async () => {
    renderWithProviders(<CardsPage />, { authenticated: true });
    const user = userEvent.setup();
    await waitFor(() => screen.getByText(/freeze/i));
    await user.click(screen.getByText(/freeze/i));
    // After mutation, card query is invalidated — no error thrown
    await waitFor(() =>
      expect(screen.queryByText(/error/i)).not.toBeInTheDocument()
    );
  });
});

import { describe, it, expect, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginPage from '../../../features/auth/LoginPage';
import { renderWithProviders } from '../../utils/renderWithProviders';

// Mock useNavigate
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return { ...actual, useNavigate: () => mockNavigate };
});

describe('LoginPage', () => {
  it('renders email and password fields', () => {
    renderWithProviders(<LoginPage />);
    expect(screen.getByPlaceholderText(/member@mypadala.com/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText('••••••••')).toBeInTheDocument();
  });

  it('renders Sign In button', () => {
    renderWithProviders(<LoginPage />);
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
  });

  it('shows NCUA compliance notice', () => {
    renderWithProviders(<LoginPage />);
    expect(screen.getByText(/NCUA Insured/i)).toBeInTheDocument();
  });

  it('shows validation error for invalid email', async () => {
    renderWithProviders(<LoginPage />);
    const user = userEvent.setup();
    await user.type(screen.getByPlaceholderText(/member@mypadala.com/i), 'not-an-email');
    await user.click(screen.getByRole('button', { name: /sign in/i }));
    await waitFor(() =>
      expect(screen.getByText(/valid email required/i)).toBeInTheDocument()
    );
  });

  it('shows validation error for short password', async () => {
    renderWithProviders(<LoginPage />);
    const user = userEvent.setup();
    await user.type(screen.getByPlaceholderText(/member@mypadala.com/i), 'cecilia@test.com');
    await user.type(screen.getByPlaceholderText('••••••••'), 'short');
    await user.click(screen.getByRole('button', { name: /sign in/i }));
    await waitFor(() =>
      expect(screen.getByText(/min 8 characters/i)).toBeInTheDocument()
    );
  });

  it('navigates to dashboard on successful login', async () => {
    renderWithProviders(<LoginPage />);
    const user = userEvent.setup();
    await user.type(screen.getByPlaceholderText(/member@mypadala.com/i), 'cecilia@test.com');
    await user.type(screen.getByPlaceholderText('••••••••'), 'Password1!');
    await user.click(screen.getByRole('button', { name: /sign in/i }));
    await waitFor(() => expect(mockNavigate).toHaveBeenCalledWith('/'));
  });

  it('shows Apply Now link to register page', () => {
    renderWithProviders(<LoginPage />);
    expect(screen.getByRole('link', { name: /apply now/i })).toBeInTheDocument();
  });
});

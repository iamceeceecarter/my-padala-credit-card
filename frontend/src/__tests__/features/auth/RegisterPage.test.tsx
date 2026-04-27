import { describe, it, expect, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import RegisterPage from '../../../features/auth/RegisterPage';
import { renderWithProviders } from '../../utils/renderWithProviders';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return { ...actual, useNavigate: () => mockNavigate };
});

describe('RegisterPage', () => {
  it('renders all required fields', () => {
    renderWithProviders(<RegisterPage />);
    expect(screen.getByText('First Name')).toBeInTheDocument();
    expect(screen.getByText('Last Name')).toBeInTheDocument();
    expect(screen.getByText('Email Address')).toBeInTheDocument();
    expect(screen.getByText('Password')).toBeInTheDocument();
    expect(screen.getByText('Confirm Password')).toBeInTheDocument();
  });

  it('renders federal regulations consent checkbox', () => {
    renderWithProviders(<RegisterPage />);
    expect(screen.getByText(/Reg Z/i)).toBeInTheDocument();
    expect(screen.getByText(/FCRA/i)).toBeInTheDocument();
    expect(screen.getByText(/ECOA/i)).toBeInTheDocument();
  });

  it('shows error when terms not agreed', async () => {
    renderWithProviders(<RegisterPage />);
    const user = userEvent.setup();
    // Fill required fields but skip terms
    const inputs = screen.getAllByRole('textbox');
    await user.type(inputs[0], 'Cecilia');
    await user.type(inputs[1], 'Carter');
    await user.type(inputs[2], 'cecilia@test.com');
    await user.click(screen.getByRole('button', { name: /apply for card/i }));
    await waitFor(() =>
      expect(screen.getByText(/must agree to terms/i)).toBeInTheDocument()
    );
  });

  it('shows password mismatch error', async () => {
    renderWithProviders(<RegisterPage />);
    const user = userEvent.setup();
    const pwInputs = screen.getAllByPlaceholderText('');
    // Find password fields specifically
    const allInputs = document.querySelectorAll('input[type="password"]');
    await user.type(allInputs[0], 'Password1!');
    await user.type(allInputs[1], 'DifferentPass1!');
    await user.click(screen.getByRole('button', { name: /apply for card/i }));
    await waitFor(() =>
      expect(screen.getByText(/passwords do not match/i)).toBeInTheDocument()
    );
  });

  it('navigates to dashboard on successful registration', async () => {
    renderWithProviders(<RegisterPage />);
    const user = userEvent.setup();
    const textInputs = screen.getAllByRole('textbox');
    await user.type(textInputs[0], 'Cecilia');
    await user.type(textInputs[1], 'Carter');
    await user.type(textInputs[2], 'cecilia@test.com');

    const pwFields = document.querySelectorAll('input[type="password"]');
    await user.type(pwFields[0], 'Password1!');
    await user.type(pwFields[1], 'Password1!');
    await user.click(screen.getByRole('checkbox'));
    await user.click(screen.getByRole('button', { name: /apply for card/i }));
    await waitFor(() => expect(mockNavigate).toHaveBeenCalledWith('/'));
  });
});

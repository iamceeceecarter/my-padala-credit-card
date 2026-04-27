import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import CompliancePage from '../../../features/compliance/CompliancePage';
import { renderWithProviders } from '../../utils/renderWithProviders';

describe('CompliancePage', () => {
  it('renders page heading', () => {
    renderWithProviders(<CompliancePage />);
    expect(screen.getByText(/Federal Disclosures/i)).toBeInTheDocument();
  });

  it('displays Regulation Z (TILA) section', () => {
    renderWithProviders(<CompliancePage />);
    expect(screen.getByText(/Truth in Lending Act.*TILA/i)).toBeInTheDocument();
  });

  it('displays ECOA section', () => {
    renderWithProviders(<CompliancePage />);
    expect(screen.getByText(/Equal Credit Opportunity Act/i)).toBeInTheDocument();
  });

  it('displays FCRA section', () => {
    renderWithProviders(<CompliancePage />);
    expect(screen.getByText(/Fair Credit Reporting Act/i)).toBeInTheDocument();
  });

  it('displays NCUA insurance section', () => {
    renderWithProviders(<CompliancePage />);
    expect(screen.getByText(/NCUA Share Insurance/i)).toBeInTheDocument();
  });

  it('displays GLBA privacy section', () => {
    renderWithProviders(<CompliancePage />);
    expect(screen.getByText(/Gramm-Leach-Bliley/i)).toBeInTheDocument();
  });

  it('displays Regulation E section', () => {
    renderWithProviders(<CompliancePage />);
    expect(screen.getByText(/Electronic Fund Transfer Act/i)).toBeInTheDocument();
  });

  it('displays BSA/AML section', () => {
    renderWithProviders(<CompliancePage />);
    expect(screen.getByText(/Anti-Money Laundering/i)).toBeInTheDocument();
  });

  it('displays ADA accessibility section', () => {
    renderWithProviders(<CompliancePage />);
    expect(screen.getByText(/Americans with Disabilities Act/i)).toBeInTheDocument();
  });

  it('shows NCUA Insured badge', () => {
    renderWithProviders(<CompliancePage />);
    expect(screen.getByText(/NCUA Insured/i)).toBeInTheDocument();
  });

  it('renders external resource links', () => {
    renderWithProviders(<CompliancePage />);
    const links = screen.getAllByText('Official Resource');
    expect(links.length).toBeGreaterThanOrEqual(8);
  });
});

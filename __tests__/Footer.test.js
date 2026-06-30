import React from 'react';
import { render, screen } from '@testing-library/react';
import Footer from '../src/components/Common/NewFooter';

describe('Footer component', () => {
  test('renders and displays branding text', () => {
    render(<Footer />);
    const branding = screen.getByText(/Raj chavda/i);
    expect(branding).toBeInTheDocument();
    expect(branding).toBeVisible();
  });

  test('shows copyright year 2026', () => {
    render(<Footer />);
    const year = screen.getByText(/2026/);
    expect(year).toBeInTheDocument();
    expect(year).toBeVisible();
  });
});
import React from 'react';
import { render, screen } from '@testing-library/react';
import Header from '../src/components/global-header';

describe('Header component', () => {
  test('renders and displays branding text', () => {
    render(<Header />);
    const branding = screen.getByText(/Raj chavda the developer/i);
    expect(branding).toBeInTheDocument();
    expect(branding).toBeVisible();
  });
});
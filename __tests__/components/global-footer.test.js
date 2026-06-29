import React from 'react';
import { render } from '@testing-library/react';
import Footer from '../../src/components/global-footer/index.js';

describe('Global Footer', () => {
  it('renders the footer with correct brand name and copyright year', () => {
    const { getByText } = render(<Footer />);
    expect(getByText(/Raj chavda/i)).toBeInTheDocument();
    expect(getByText(/Copyright © 2026 Raj chavda. All rights reserved./i)).toBeInTheDocument();
  });
});
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import ContactPage from '@/components/Pages/ContactPage';

describe('ContactPage', () => {
  it('ends with the footer, like every other page', () => {
    render(<ContactPage lang="en" />);

    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });
});

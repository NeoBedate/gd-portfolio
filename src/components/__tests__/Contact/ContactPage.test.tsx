import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import ContactPage from '@/components/Pages/ContactPage';

describe('ContactPage', () => {
  it('ends with the footer, like every other page', () => {
    render(<ContactPage lang="en" />);

    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('keeps the title and the ways to reach me apart from Open to work', () => {
    render(<ContactPage lang="en" />);

    const reach = document.querySelector('.contact-page > .contact-content');
    expect(reach?.querySelector('h1')).toHaveTextContent('Get in Touch');
    expect(reach?.querySelector('.contact-email-link')).not.toBeNull();
    expect(reach?.textContent).toContain('LinkedIn');
    expect(reach?.textContent).toContain('CV in English');

    const open = screen.getByRole('region', { name: 'Open to work' });
    expect(open.parentElement).toHaveClass('contact-page');
    expect(reach?.contains(open)).toBe(false);
  });
});

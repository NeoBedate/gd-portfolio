import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { homeTestimonials, tmntTestimonial } from '@/content/testimonials';

import Testimonials from '../Home/Testimonials';
import Testimonial from '../Testimonial/Testimonial';

describe('Testimonial', () => {
  it('shows the words, who said them and a link to the full text', () => {
    render(<Testimonial testimonial={tmntTestimonial} />);

    expect(screen.getByText(tmntTestimonial.text)).toBeInTheDocument();
    expect(screen.getByText('Ricardo Caballero')).toBeInTheDocument();
    expect(
      screen.getByText('Level Designer at AHEARTFULOFGAMES'),
    ).toBeInTheDocument();

    const link = screen.getByRole('link', {
      name: /read the full recommendation on linkedin/i,
    });
    expect(link).toHaveAttribute('href', tmntTestimonial.source);
    expect(link).toHaveAttribute('target', '_blank');
  });

  it('keeps the original words on Spanish pages, marked as English', () => {
    render(<Testimonial testimonial={tmntTestimonial} lang="es" />);

    const quote = screen.getByText(tmntTestimonial.text).closest('blockquote');
    expect(quote).toHaveAttribute('lang', 'en');
    expect(
      screen.getByText('Level Designer en AHEARTFULOFGAMES'),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', {
        name: /leer la recomendación completa en linkedin/i,
      }),
    ).toBeInTheDocument();
  });

  it('adds no lang attribute when the page is in the same language', () => {
    render(<Testimonial testimonial={tmntTestimonial} />);

    const quote = screen.getByText(tmntTestimonial.text).closest('blockquote');
    expect(quote).not.toHaveAttribute('lang');
  });
});

describe('Testimonials (home page)', () => {
  it('shows every home-page testimonial under its heading', () => {
    render(<Testimonials />);

    expect(
      screen.getByRole('heading', { level: 2, name: 'What colleagues say' }),
    ).toBeInTheDocument();
    for (const testimonial of homeTestimonials) {
      expect(screen.getByText(testimonial.text)).toBeInTheDocument();
    }
  });
});

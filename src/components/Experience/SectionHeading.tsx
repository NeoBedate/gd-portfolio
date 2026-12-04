import type { ReactNode } from 'react';

/**
 * A section's title on the Experience page. The text sits in its own span,
 * which carries the pivot square (utilities.css), so a title raised to keep
 * its rule level (experience.css, from 1024 px) keeps the square on its line.
 */
export default function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="experience-heading">
      <span className="experience-heading-text">{children}</span>
    </h2>
  );
}

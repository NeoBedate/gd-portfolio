import { type AnchorHTMLAttributes, useId } from 'react';

/**
 * A link to someone's website that shows its full address in a tooltip, on
 * hover and on keyboard focus. The address is also the link's accessible
 * description, so it isn't for mouse users only.
 */
export default function SiteLink({
  href = '',
  children,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const tooltipId = useId();

  return (
    <span className="site-link">
      <a {...rest} href={href} aria-describedby={tooltipId}>
        {children}
      </a>
      <span id={tooltipId} role="tooltip" className="site-link-tooltip">
        {href}
      </span>
    </span>
  );
}

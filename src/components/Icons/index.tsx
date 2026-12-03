interface IconProps {
  size?: number;
  className?: string;
  style?: string;
}

export function SunIcon({ size = 20, className }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

export function MoonIcon({ size = 20, className }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

/**
 * The media controls' icons (previous, next, play, pause, close): one
 * 2-unit line on a 24-unit grid, with sharp, mitred corners, like a level
 * editor's toolbar. They draw in the text colour, so the CSS sets their
 * colour in both themes.
 */
function MediaIcon({ size = 20, className, d }: IconProps & { d: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="miter"
      strokeMiterlimit="10"
      strokeLinecap="butt"
      className={className}
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

export function PreviousIcon(props: IconProps) {
  return <MediaIcon {...props} d="M20 12H4.5M11 5.5 4.5 12l6.5 6.5" />;
}

export function NextIcon(props: IconProps) {
  return <MediaIcon {...props} d="M4 12h15.5M13 5.5l6.5 6.5-6.5 6.5" />;
}

export function PlayIcon(props: IconProps) {
  return <MediaIcon {...props} d="M6.5 4v16l13-8z" />;
}

export function PauseIcon(props: IconProps) {
  return <MediaIcon {...props} d="M5 4h5v16H5zM14 4h5v16h-5z" />;
}

export function CloseIcon(props: IconProps) {
  return <MediaIcon {...props} d="M5 5l14 14M19 5 5 19" />;
}

/** Points at something to the right: the language switch, from the CV. */
export function ChevronRightIcon(props: IconProps) {
  return <MediaIcon {...props} d="M9 5.5 15.5 12 9 18.5" />;
}

/** Points down: what opens below, or what sits below. */
export function ChevronDownIcon(props: IconProps) {
  return <MediaIcon {...props} d="M5.5 9 12 15.5 18.5 9" />;
}

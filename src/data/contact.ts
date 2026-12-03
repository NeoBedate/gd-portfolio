import { IconDefinition } from '@fortawesome/fontawesome-common-types';
import { faGithub } from '@fortawesome/free-brands-svg-icons/faGithub';
import { faLinkedinIn } from '@fortawesome/free-brands-svg-icons/faLinkedinIn';
import { faEnvelope } from '@fortawesome/free-regular-svg-icons/faEnvelope';

import { type AnalyticsEvent, analyticsEvents } from './analytics';

export interface ContactItem {
  link: string;
  label: string;
  icon: IconDefinition;
  /** Counted on click: a recruiter reaching out. GitHub isn't. */
  event?: AnalyticsEvent;
}

const data: ContactItem[] = [
  {
    link: 'https://www.linkedin.com/in/santiagorbedate',
    label: 'LinkedIn',
    icon: faLinkedinIn,
    event: analyticsEvents.linkedIn,
  },
  {
    link: 'https://github.com/NeoBedate',
    label: 'GitHub',
    icon: faGithub,
  },
  {
    link: 'mailto:santiago.rodriguez.bedate@gmail.com',
    label: 'Email',
    icon: faEnvelope,
    event: analyticsEvents.email,
  },
];

export default data;

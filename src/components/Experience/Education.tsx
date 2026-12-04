import React from 'react';

import type { Degree as DegreeType } from '@/data/experience/degrees';
import { t } from '@/data/i18n/ui';
import type { Lang } from '@/lib/i18n';

import Degree from './Education/Degree';
import SectionHeading from './SectionHeading';

interface EducationProps {
  data: DegreeType[];
  lang?: Lang;
}

const Education: React.FC<EducationProps> = ({ data, lang = 'en' }) => (
  <div className="education">
    <SectionHeading>{t(lang).experience.education}</SectionHeading>
    {data.map((degree) => (
      <Degree data={degree} key={degree.school} />
    ))}
  </div>
);

export default Education;

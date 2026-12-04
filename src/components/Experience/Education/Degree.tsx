import type React from 'react';

import type { Degree as DegreeType } from '@/data/experience/degrees';

interface DegreeProps {
  data: DegreeType;
}

/** One degree: its name, linked to the programme, then the school and year. */
const Degree: React.FC<DegreeProps> = ({ data }) => (
  <div className="degree-container">
    <p className="degree">
      <a href={data.degreeLink}>{data.degree}</a>
    </p>
    <p className="school">
      <a href={data.uniLink}>{data.school}</a>, {data.year}
    </p>
  </div>
);

export default Degree;

import React from 'react';

import type { Skill } from '@/data/experience/skills';

interface SkillTagProps {
  data: Skill;
}

/**
 * One skill, weighted by competency. Every tag wears the site's one accent
 * (tags.css), whatever its category: the groups' titles already say which
 * is which.
 */
const SkillTag: React.FC<SkillTagProps> = ({ data }) => {
  const { competency, title } = data;

  // Size based on competency (5 = large, 4 = medium, 3 = small)
  const sizeClass =
    competency >= 5
      ? 'skill-tag--lg'
      : competency >= 4
        ? 'skill-tag--md'
        : 'skill-tag--sm';

  return (
    <span className={`skill-tag ${sizeClass}`}>
      <span className="skill-tag-name">{title}</span>
    </span>
  );
};

export default SkillTag;

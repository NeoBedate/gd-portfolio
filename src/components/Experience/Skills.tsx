import type { SkillGroup } from '@/content/en/experience';
import type { Lang } from '@/lib/i18n';
import { localizeSkillGroups } from '@/lib/localized';
import { t } from '@/lib/ui';

import SectionHeading from './SectionHeading';

interface SkillsProps {
  groups: SkillGroup[];
  lang?: Lang;
}

/** What I do, in groups: tags in the text face, set apart from the tools. */
export default function Skills({ groups, lang = 'en' }: SkillsProps) {
  return (
    <div className="skills">
      <SectionHeading>{t(lang).experience.skills}</SectionHeading>
      <div className="tag-groups">
        {localizeSkillGroups(groups, lang).map((group) => (
          <div key={group.name} className="tag-group">
            <h3 className="tag-group-title">{group.name}</h3>
            <ul className="tag-list">
              {group.skills.map((skill) => (
                <li key={skill} className="skill-tag">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

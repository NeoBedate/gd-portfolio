import type { Tool, ToolCategory } from '@/data/experience/tools';
import { t } from '@/data/i18n/ui';
import { toolCategoryLabel } from '@/data/localized';
import type { Lang } from '@/lib/i18n';

import SectionHeading from './SectionHeading';
import ToolTag from './Tools/ToolTag';

interface ToolsProps {
  tools: Tool[];
  categories: ToolCategory[];
  lang?: Lang;
}

/** Most used first, then by name. */
const byCompetency = (a: Tool, b: Tool) =>
  b.competency - a.competency || a.title.localeCompare(b.title);

/**
 * The software I work with, every category shown at once under its name
 * (there used to be a filter), each tool weighted by how well I know it.
 */
export default function Tools({ tools, categories, lang = 'en' }: ToolsProps) {
  const groups = categories
    .map(({ name }) => ({
      name,
      tools: tools.filter((tool) => tool.category.includes(name)),
    }))
    .filter((group) => group.tools.length > 0);

  return (
    <div className="tools">
      <SectionHeading>{t(lang).experience.tools}</SectionHeading>
      <div className="tag-groups">
        {groups.map((group) => (
          <div key={group.name} className="tag-group">
            <h3 className="tag-group-title">
              {toolCategoryLabel(group.name, lang)}
            </h3>
            <ul className="tag-list">
              {[...group.tools].sort(byCompetency).map((tool) => (
                <li key={tool.title}>
                  <ToolTag data={tool} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

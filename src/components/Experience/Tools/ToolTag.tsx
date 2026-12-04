import type { Tool } from '@/data/experience/tools';

interface ToolTagProps {
  data: Tool;
}

/**
 * One tool, weighted by competency: 5 in bold, 4 plain, 3 and under dim
 * (tags.css). The group's title already says what kind of tool it is.
 */
export default function ToolTag({ data }: ToolTagProps) {
  const { competency, title } = data;

  const sizeClass =
    competency >= 5
      ? 'tool-tag--lg'
      : competency >= 4
        ? 'tool-tag--md'
        : 'tool-tag--sm';

  return <span className={`tool-tag ${sizeClass}`}>{title}</span>;
}

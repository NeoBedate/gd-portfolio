import type { Course as CourseType } from '@/data/experience/courses';

interface CourseProps {
  data: CourseType;
  /** "Code" or "Código", before the university's code for the subject. */
  codeLabel?: string;
}

/** One subject I taught: its code, its name, and its syllabus in a new tab. */
export default function Course({ data, codeLabel = 'Code' }: CourseProps) {
  return (
    <li className="course-container">
      <a href={data.link} target="_blank" rel="noopener noreferrer">
        <span className="course-number">
          {codeLabel}: {data.number}
        </span>
        <span className="course-name">
          {data.title}
          <span aria-hidden="true"> ↗</span>
        </span>
      </a>
    </li>
  );
}

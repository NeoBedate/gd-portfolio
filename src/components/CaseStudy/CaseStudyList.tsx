interface CaseStudyListProps {
  /** The heading's id (caseStudyOutline). */
  headingId?: string;
  title: string;
  items?: string[];
}

/** A titled list of short points: context, results, lessons… */
export default function CaseStudyList({
  headingId,
  title,
  items,
}: CaseStudyListProps) {
  if (!items || items.length === 0 || !headingId) return null;

  return (
    <section
      className="game-detail-section case-study-list"
      aria-labelledby={headingId}
    >
      <h2 id={headingId} className="game-detail-section-title">
        {title}
      </h2>
      <ul className="game-detail-tasks case-study-list-items">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

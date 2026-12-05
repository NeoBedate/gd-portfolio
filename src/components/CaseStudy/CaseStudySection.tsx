import ProjectMedia from '@/components/Projects/ProjectMedia';
import type {
  AnnotatedMap as AnnotatedMapData,
  ProjectResponsibilities,
} from '@/content/en/projects';

import AnnotatedMap from './AnnotatedMap';
import BeatChart from './BeatChart';
import BeforeAfterSlider from './BeforeAfterSlider';
import CameraDiagrams from './CameraDiagrams';
import { LightboxLink } from './Lightbox';
import MetricsSheet from './MetricsSheet';
import PipelineChart from './PipelineChart';
import SectionGallery from './SectionGallery';

/** Which side a section's text takes beside its visual, from 1024 px. */
export type TextSide = 'start' | 'end';

interface CaseStudySectionProps {
  section: ProjectResponsibilities;
  /** The heading's id (caseStudyOutline). */
  headingId: string;
  textSide?: TextSide;
}

/**
 * The level maps in rows: a map without a beat chart joins the next map's
 * row, so the layers of one level (the bridge's deck and what's under it)
 * sit together beside their chart.
 */
export function mapRows(maps: AnnotatedMapData[]): AnnotatedMapData[][] {
  const rows: AnnotatedMapData[][] = [];
  let row: AnnotatedMapData[] = [];
  for (const map of maps) {
    row.push(map);
    if (map.beatChart) {
      rows.push(row);
      row = [];
    }
  }
  if (row.length > 0) rows.push(row);
  return rows;
}

/** Whether the section has something to show beside its text. */
export function hasVisual(section: ProjectResponsibilities): boolean {
  return Boolean(
    section.taskImage ||
      section.comparisons?.length ||
      section.pipeline ||
      section.metrics ||
      section.cameraDiagrams,
  );
}

/**
 * One section of a case study, laid out in portfolio.css. The title runs
 * across the page. From 1024 px a section with a visual (its image and
 * caption, a comparison, a chart or a drawing) splits in two halves under
 * it, the text on one, the visual on the other; a section without one
 * gives its text the full width. Each level then takes a row of its own, its maps on the left and
 * its beat chart on the right, and the pairs of clips close the section
 * at the full width.
 */
export default function CaseStudySection({
  section,
  headingId,
  textSide = 'start',
}: CaseStudySectionProps) {
  const split = hasVisual(section);
  const layout = split
    ? `case-study-section--split case-study-section--text-${textSide}`
    : 'case-study-section--full';

  return (
    <section
      className={`game-detail-section case-study-section ${layout}`}
      aria-labelledby={headingId}
    >
      <h2 id={headingId} className="game-detail-section-title">
        {section.task}
      </h2>
      <div className="case-study-section-text">
        {section.taskExecution.map((paragraph) => (
          <p
            className="game-detail-section-task"
            key={paragraph}
            // Our own data, with <b> for emphasis.
            dangerouslySetInnerHTML={{ __html: paragraph }}
          />
        ))}
      </div>
      {split && (
        <div className="case-study-section-visual">
          {section.taskImage && (
            <figure className="game-detail-section-taskImage">
              <LightboxLink src={section.taskImage}>
                <ProjectMedia
                  src={section.taskImage}
                  alt={section.taskImageAlt ?? ''}
                  width={section.taskImageSize?.width ?? 512}
                  height={section.taskImageSize?.height ?? 512}
                  className="game-detail-section-taskImage-image"
                />
              </LightboxLink>
              {section.taskCaption && (
                <figcaption className="game-detail-section-caption">
                  {section.taskCaption}
                </figcaption>
              )}
            </figure>
          )}
          {section.comparisons?.map((comparison) => (
            <BeforeAfterSlider key={comparison.after} comparison={comparison} />
          ))}
          {section.pipeline && <PipelineChart chart={section.pipeline} />}
          {section.metrics && <MetricsSheet sheet={section.metrics} />}
          {section.cameraDiagrams && (
            <CameraDiagrams diagrams={section.cameraDiagrams} />
          )}
        </div>
      )}
      {mapRows(section.maps ?? []).map((row) => {
        const chart = row.at(-1)?.beatChart;
        return (
          <div key={row[0]?.image} className="case-study-map-row">
            <div className="case-study-map-row-maps">
              {row.map((map) => (
                <AnnotatedMap key={map.image} map={map} />
              ))}
            </div>
            {chart && <BeatChart chart={chart} />}
          </div>
        );
      })}
      <SectionGallery
        pairs={section.gifs}
        alts={section.alts}
        captions={section.captions}
      />
    </section>
  );
}

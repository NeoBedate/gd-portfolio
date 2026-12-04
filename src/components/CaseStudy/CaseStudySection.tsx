import { Fragment } from 'react';

import ProjectMedia from '@/components/Projects/ProjectMedia';
import type { ProjectResponsibilities } from '@/data/projects';

import AnnotatedMap from './AnnotatedMap';
import BeatChart from './BeatChart';
import BeforeAfterSlider from './BeforeAfterSlider';
import CameraDiagrams from './CameraDiagrams';
import { LightboxLink } from './Lightbox';
import MetricsSheet from './MetricsSheet';
import PipelineChart from './PipelineChart';
import SectionGallery from './SectionGallery';

interface CaseStudySectionProps {
  section: ProjectResponsibilities;
  /** The heading's id (caseStudyOutline). */
  headingId: string;
}

/** One section of a case study: its text, an optional image, and its media pairs. */
export default function CaseStudySection({
  section,
  headingId,
}: CaseStudySectionProps) {
  return (
    <section className="game-detail-section" aria-labelledby={headingId}>
      <h2 id={headingId} className="game-detail-section-title">
        {section.task}
      </h2>
      <div className="game-detail-section-body">
        <div className="game-detail-section-taskText">
          {section.taskExecution.map((paragraph) => (
            <p
              className="game-detail-section-task"
              key={paragraph}
              // Our own data, with <b> for emphasis.
              dangerouslySetInnerHTML={{ __html: paragraph }}
            />
          ))}
        </div>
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
      </div>
      {section.pipeline && <PipelineChart chart={section.pipeline} />}
      {section.metrics && <MetricsSheet sheet={section.metrics} />}
      {section.cameraDiagrams && (
        <CameraDiagrams diagrams={section.cameraDiagrams} />
      )}
      {section.maps?.map((map) => (
        <Fragment key={map.image}>
          <AnnotatedMap map={map} />
          {map.beatChart && <BeatChart chart={map.beatChart} />}
        </Fragment>
      ))}
      {section.comparisons?.map((comparison) => (
        <BeforeAfterSlider key={comparison.after} comparison={comparison} />
      ))}
      <SectionGallery
        pairs={section.gifs}
        alts={section.alts}
        captions={section.captions}
      />
    </section>
  );
}

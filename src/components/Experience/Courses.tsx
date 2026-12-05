import React from 'react';

import type { Course as CourseType } from '@/content/en/experience';
import type { Lang } from '@/lib/i18n';
import { courseTitle } from '@/lib/localized';
import { t } from '@/lib/ui';

import Course from './Courses/Course';
import SectionHeading from './SectionHeading';

interface CoursesProps {
  data: CourseType[];
  lang?: Lang;
}

const getRows = (courses: CourseType[], lang: Lang) =>
  courses
    .sort((a, b) => {
      let ret = 0;
      if (a.university > b.university) ret = -1;
      else if (a.university < b.university) ret = 1;
      else if (a.number > b.number) ret = 1;
      else if (a.number < b.number) ret = -1;
      return ret;
    })
    .map((course) => (
      <Course
        data={{ ...course, title: courseTitle(course, lang) }}
        codeLabel={t(lang).experience.code}
        key={course.title}
      />
    ));

const Courses: React.FC<CoursesProps> = ({ data, lang = 'en' }) => (
  <div className="courses">
    <SectionHeading>{t(lang).experience.coursesTitle}</SectionHeading>
    <ul className="course-list">{getRows(data, lang)}</ul>
  </div>
);

export default Courses;

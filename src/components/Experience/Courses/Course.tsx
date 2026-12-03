import React from 'react';

import type { Course as CourseType } from '@/data/experience/courses';

interface CourseProps {
  data: CourseType;
  last?: boolean;
}

const Course: React.FC<CourseProps> = ({ data, last = false }) => (
  <li className="course-container">
    <div className="course-dot">
      <a href={data.link}>
        <span className="course-number">{data.number}:</span>
        <p className="course-name">{data.title}</p>
      </a>
    </div>
  </li>
);

export default Course;

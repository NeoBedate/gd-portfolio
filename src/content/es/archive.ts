/**
 * The Archive page in Spanish: the Spanish version of `../en/archive.ts`.
 * Its games are in `projects.ts`.
 */

import { AUTHOR_NAME } from '@/lib/utils';

import type { ArchiveText } from '../en/archive';

export const archive: ArchiveText = {
  title: 'Archivo',
  description: `Primeros proyectos profesionales y amateur de ${AUTHOR_NAME} (2017 y anteriores).`,
  intro: [
    'Cursos de formación, fútbol fantasy y un reino sin corona: los proyectos que vinieron antes de los juegos de consola.',
    'Aquí encontrarás mis primeros pasos como profesional, desde producir niveles de puzles a destajo hasta diseñar juegos serios, junto con los juegos indie que (tratamos) de crear en Pelta Games para aprender el oficio. En definitiva, donde empezó todo.',
  ],
  otherProjects: 'Otros proyectos',
  learningProjects: 'Proyectos de aprendizaje',
};

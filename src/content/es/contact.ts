/**
 * The Contact page in Spanish: the Spanish version of `../en/contact.ts`.
 */

import profile from '@/data/profile.json';

import type { ContactText } from '../en/contact';

export const contact: ContactText = {
  title: 'Trabajemos juntos',
  description: `Contacta con ${profile.name} por email en ${profile.email}.`,
  intro:
    'Estoy abierto a unirme a un estudio a jornada completa o a ayudar en un proyecto como freelance. Cuéntame qué tienes en mente y lo vemos.',
  fullTime: {
    label: 'Jornada completa',
    title: 'Unirme a tu equipo',
    button: 'Escríbeme sobre un puesto',
    subject: 'Puesto a jornada completa',
  },
  freelance: {
    label: 'Freelance',
    title: 'Ayudar en tu proyecto',
    services: [
      {
        label: 'Niveles',
        value: 'Blockouts, traversal, arenas de combate y cámaras',
      },
      {
        label: 'Bases',
        value: 'Métricas de traversal, diagramas de flujo y reglas de blockout',
      },
      {
        label: 'Producción',
        value: 'Pipelines en Jira, outsourcing y localización',
      },
    ],
    rightNow: 'Ahora mismo',
    available: {
      label: 'Disponibilidad',
      value: 'Desde finales de enero de 2027',
    },
    button: 'Escríbeme sobre un proyecto',
    subject: 'Proyecto freelance',
  },
  direct: {
    writeTo: 'O escríbeme a',
    findMeOn: 'o encuéntrame en',
    responseTime: 'Suelo responder en menos de 24 horas.',
  },
};

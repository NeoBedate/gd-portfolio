/**
 * The Contact page in Spanish: the Spanish version of `../en/contact.ts`.
 */

import profile from '@/data/profile.json';

import type { ContactText } from '../en/contact';

export const contact: ContactText = {
  title: 'Hablemos',
  description: `Contacta con ${profile.name} por email en ${profile.email}.`,
  responseTime: 'Suelo responder en menos de 24 horas',
  findMeOn: 'O encuéntrame en',
  openToWork: 'Qué busco',
};

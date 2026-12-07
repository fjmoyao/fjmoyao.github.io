import type { Lang } from '../i18n';

type L = Record<Lang, string>;

// Only the public outline lives here. Links and lesson material are stored in
// Supabase and returned once the course code has been checked.
export interface Course {
  slug: string;
  title: L;
  summary: L;
  modules: { name: string; detail: L; count: number; unit: L }[];
}

export const courses: Course[] = [
  {
    slug: 'aprender-ia-practicando',
    title: { es: 'Aprender IA, practicando', en: 'Learning AI by doing' },
    summary: {
      es: 'Tres herramientas interactivas para practicar cómo escribir prompts y cómo elegir el modelo adecuado para cada tarea.',
      en: 'Three interactive tools to practice writing prompts and choosing the right model for each task.',
    },
    modules: [
      {
        name: 'Prompt Lab',
        detail: { es: 'Ejercicios para escribir y mejorar prompts.', en: 'Exercises for writing and improving prompts.' },
        count: 5,
        unit: { es: 'ejercicios', en: 'exercises' },
      },
      {
        name: 'Prompt Studio',
        detail: { es: 'Misiones que recorren cinco habilidades.', en: 'Missions covering five skills.' },
        count: 8,
        unit: { es: 'misiones', en: 'missions' },
      },
      {
        name: 'Model Match',
        detail: { es: 'Escenarios para elegir el modelo adecuado.', en: 'Scenarios for choosing the right model.' },
        count: 8,
        unit: { es: 'escenarios', en: 'scenarios' },
      },
    ],
  },
];

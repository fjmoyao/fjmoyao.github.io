import type { Lang } from '../i18n';

type L = Record<Lang, string>;

export interface CourseModule {
  id: string;
  name: string;
  detail: L;
  count: number;
  unit: L;
  url: string;
  tag: L;
}

export interface Course {
  slug: string;
  title: L;
  summary: L;
  video?: string;
  poster?: string;
  modules: CourseModule[];
}

export const courses: Course[] = [
  {
    slug: 'aprender-ia-practicando',
    title: { es: 'Laboratorio de IA', en: 'AI Practice Lab' },
    summary: {
      es: 'Tres aplicaciones interactivas construidas para mis clases en Universidad de los Andes y EAFIT: practica cómo escribir prompts claros y cómo elegir el modelo correcto para cada tarea.',
      en: 'Three interactive web apps built for my applied AI classes at Universidad de los Andes and EAFIT: practice writing clear prompts and choosing the right model for every task.',
    },
    video: '/media/ai-lab-demo.mp4',
    poster: '/images/project-ai-lab.jpg',
    modules: [
      {
        id: 'prompt-lab',
        name: 'Prompt Lab',
        tag: { es: 'Clase 1 · Fundamentos', en: 'Class 1 · Fundamentals' },
        detail: {
          es: 'Cinco ejercicios guiados para estructurar, diagnosticar y mejorar prompts desde cero.',
          en: 'Five guided exercises to structure, diagnose, and sharpen prompts from scratch.',
        },
        count: 5,
        unit: { es: 'ejercicios', en: 'exercises' },
        url: 'https://fjmoyao.github.io/prompt-lab/estudiante.html',
      },
      {
        id: 'prompt-studio',
        name: 'Prompt Studio',
        tag: { es: 'Clase 2 · Habilidades', en: 'Class 2 · Skills' },
        detail: {
          es: 'Ocho misiones prácticas que recorren cinco habilidades clave para trabajar con LLMs en ambientes profesionales.',
          en: 'Eight practical missions covering five core skills for working with LLMs in professional workflows.',
        },
        count: 8,
        unit: { es: 'misiones', en: 'missions' },
        url: 'https://fjmoyao.github.io/prompt-studio/estudiante.html',
      },
      {
        id: 'model-match',
        name: 'Model Match',
        tag: { es: 'Clase 3 · Selección de modelos', en: 'Class 3 · Model selection' },
        detail: {
          es: 'Ocho casos reales para elegir el modelo adecuado según tarea, privacidad, actualidad y ecosistema.',
          en: 'Eight real-world scenarios to pick the right model based on task, privacy, freshness, and ecosystem.',
        },
        count: 8,
        unit: { es: 'escenarios', en: 'scenarios' },
        url: 'https://fjmoyao.github.io/model-match/estudiante.html',
      },
    ],
  },
];

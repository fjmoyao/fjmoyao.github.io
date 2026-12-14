import type { Lang } from '../i18n';

type L = Record<Lang, string>;
export interface Service {
  id: 'talks' | 'training' | 'community';
  title: L;
  lead: L;
  body: L;
  includes: Record<Lang, string[]>;
  tools: string;
  related: string[];
}

export const services: Service[] = [
  {
    id: 'talks',
    title: { es: 'Charlas y keynotes', en: 'Talks & keynotes' },
    lead: {
      es: 'IA sin humo para conferencias, universidades y comunidades: fundamentos, agentes y criterio real.',
      en: 'Hype-free AI for conferences, universities, and communities: fundamentals, agents, and real judgment.',
    },
    body: {
      es: 'Hablo desde la experiencia construyendo herramientas propias, enseñando IA aplicada y trabajando con datos a diario, para que la audiencia salga con criterio propio y no solo con palabras de moda.',
      en: 'I speak from hands-on experience building tools, teaching applied AI, and working with data every day—so audiences leave with real judgment, not just buzzwords.',
    },
    includes: {
      es: [
        'Keynotes sobre IA aplicada con los lentes oscuros puestos (criterio antes que hype)',
        'Cómo los flujos agénticos están transformando el trabajo con datos y software',
        'Cómo usar IA en ambientes profesionales sin miedo y sin automatizar errores',
        'Paneles, podcasts, preguntas en vivo y demos con proyectos propios',
      ],
      en: [
        'Keynotes on applied AI with sunglasses on (judgment over hype)',
        'How agentic workflows are changing the way we build with data and software',
        'Using AI in professional environments without fear—or automating mistakes',
        'Panels, podcasts, live Q&A, and demos of personal builds',
      ],
    },
    tools: 'Keynotes · Conferencias · Paneles · Podcasts · @frankai.lab',
    related: ['museo-pacifico', 'frank', 'escucha'],
  },
  {
    id: 'training',
    title: { es: 'Talleres y docencia en IA', en: 'AI workshops & teaching' },
    lead: {
      es: 'Cómo se usa la IA en ambientes profesionales y cómo es que eso se come, sin miedo.',
      en: 'How AI actually works in professional environments—learned by doing, without the fear.',
    },
    body: {
      es: 'Diseño cursos y talleres educativos para universidades, comunidades y espacios de formación donde nadie se queda solo viendo diapositivas: se practica en vivo con herramientas interactivas que construyo yo mismo.',
      en: 'I design courses and hands-on workshops for universities, communities, and learning programs where nobody just watches slides—everyone practices live with interactive tools I build myself.',
    },
    includes: {
      es: [
        'Talleres prácticos de prompting, evaluación y criterio para elegir modelos',
        'Cursos para universidades, educación continua y comunidades tech',
        'Ejercicios interactivos propios para practicar en tiempo real durante la sesión',
        'Casos aterrizados para perderle el miedo a la IA y usarla con criterio',
      ],
      en: [
        'Hands-on workshops on prompting, evaluation, and model selection',
        'Courses for universities, continuing education, and tech communities',
        'Custom interactive web apps to practice live during the session',
        'Grounded exercises to remove fear and build practical AI intuition',
      ],
    },
    tools: 'Prompt Lab · Prompt Studio · Model Match · Talleres y cursos en vivo',
    related: ['teaching'],
  },
  {
    id: 'community',
    title: { es: 'Mentoría y colaboraciones', en: 'Mentoring & collaborations' },
    lead: {
      es: 'Hackathons, mentoría de talento tech y proyectos abiertos con impacto cultural o comunitario.',
      en: 'Hackathons, mentoring emerging tech talent, and open or community-driven builds.',
    },
    body: {
      es: 'Disfruto participar como mentor o jurado en hackathons, conversar con builders que están creando productos desde cero y colaborar en iniciativas de comunidad, cultura y educación tecnológica.',
      en: 'I enjoy mentoring and judging at hackathons, jamming with builders shipping products from scratch, and collaborating on community, cultural, and tech-education initiatives.',
    },
    includes: {
      es: [
        'Mentoría y jurado en hackathons, bootcamps y programas de formación',
        'Conversaciones abiertas sobre carrera en datos, IA y construcción de portafolio',
        'Colaboraciones creativas y proyectos abiertos de comunidad o impacto cultural',
        'Espacios de divulgación y contenido conjunto con creadores y comunidades',
      ],
      en: [
        'Mentoring and judging at hackathons, bootcamps, and learning programs',
        'Open conversations on data careers, applied AI, and portfolio building',
        'Creative collaborations and open community or cultural projects',
        'Joint educational content with creators and tech communities',
      ],
    },
    tools: 'Hackathons · Mentoría · Comunidades · Divulgación · Open Source',
    related: ['tnc', 'kana', 'research'],
  },
];

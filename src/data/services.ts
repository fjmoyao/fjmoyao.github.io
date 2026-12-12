import type { Lang } from '../i18n';

type L = Record<Lang, string>;
export interface Service {
  id: 'talks' | 'training' | 'advisory';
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
      es: 'IA sin humo para audiencias técnicas y de negocio: fundamentos, agentes y casos reales.',
      en: 'Hype-free AI for technical and business audiences: fundamentals, agents, and real-world lessons.',
    },
    body: {
      es: 'Hablo desde la práctica —migraciones de plataformas de datos a escala, flujos agénticos y experimentación constante— para que tu audiencia salga con criterio propio, no solo con palabras de moda.',
      en: 'I speak from hands-on work—large-scale data migrations, agentic workflows, and constant experimentation—so audiences leave with judgment, not just buzzwords.',
    },
    includes: {
      es: [
        'Keynotes sobre IA aplicada con los lentes oscuros puestos (criterio antes que hype)',
        'Agentes y migraciones agénticas en sistemas reales de datos y analítica',
        'Cómo usar IA en ambientes profesionales sin miedo y sin automatizar errores',
        'Sesiones de preguntas en vivo y demostraciones con herramientas reales',
      ],
      en: [
        'Keynotes on applied AI with sunglasses on (judgment over hype)',
        'Agents and agentic migrations in real data and analytics platforms',
        'Using AI in professional environments without fear—or automating mistakes',
        'Live Q&A and real tool demonstrations on stage',
      ],
    },
    tools: 'Keynotes · Conferencias · Paneles · Eventos corporativos · @frankai.lab',
    related: ['museo-pacifico', 'frank', 'escucha'],
  },
  {
    id: 'training',
    title: { es: 'Talleres prácticos de IA', en: 'Hands-on AI workshops' },
    lead: {
      es: 'Cómo se usa la IA en ambientes profesionales y cómo es que eso se come, sin miedo.',
      en: 'How AI actually works in professional environments—learned by doing, without the fear.',
    },
    body: {
      es: 'Diseño cursos y talleres para universidades y equipos donde nadie se queda solo viendo diapositivas. Cada grupo practica en vivo con herramientas interactivas que desarrollo yo mismo.',
      en: 'I design courses and workshops for universities and teams where nobody just watches slides. Every cohort practices live with interactive tools I build myself.',
    },
    includes: {
      es: [
        'Talleres prácticos de prompting, evaluación y criterio para elegir modelos',
        'Cursos para universidades, educación continua y equipos técnicos o de negocio',
        'Ejercicios interactivos propios para practicar en tiempo real durante la sesión',
        'Casos aterrizados al día a día de cada industria y rol',
      ],
      en: [
        'Hands-on workshops on prompting, evaluation, and model selection',
        'Courses for universities, continuing education, and technical or business teams',
        'Custom interactive web apps to practice live during the session',
        'Use cases grounded in each industry and team workflow',
      ],
    },
    tools: 'Prompt Lab · Prompt Studio · Model Match · Universidad de los Andes · EAFIT',
    related: ['teaching'],
  },
  {
    id: 'advisory',
    title: { es: 'Asesoría en datos e IA', en: 'Data & AI advisory' },
    lead: {
      es: 'Separar el ruido del valor real antes de invertir tiempo o automatizar el error.',
      en: 'Separating signal from noise before investing time—or automating the wrong thing.',
    },
    body: {
      es: 'Como en el barequeo, el valor aparece cuando lavas el ruido y dejas los fundamentos limpios. Acompaño a líderes y equipos técnicos a evaluar qué datos tienen listos, qué casos de uso sí brillan con IA y qué evitar.',
      en: 'Like river gold-panning, value shows up once you wash away the noise and get the fundamentals right. I advise leaders and technical teams on what data foundations are ready, which AI use cases truly shine, and what to skip.',
    },
    includes: {
      es: [
        'Revisión honesta de casos de uso: dónde la IA aporta y dónde sobra',
        'Criterio sobre fundamentos de datos antes de saltar a LLMs o agentes',
        'Feedback de arquitectura para productos con IA, prototipos y flujos agénticos',
        'Sesiones de sparring técnico con fundadores y líderes de analítica',
      ],
      en: [
        'Honest use-case reviews: where AI actually helps and where it gets in the way',
        'Data fundamentals readiness before jumping into LLMs or agents',
        'Architecture feedback for AI products, prototypes, and agentic workflows',
        'Technical sparring sessions with founders and analytics leaders',
      ],
    },
    tools: 'Databricks · Python · SQL · PySpark · LLMs · Arquitectura de datos',
    related: ['tnc', 'kana', 'research'],
  },
];

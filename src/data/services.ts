import type { Lang } from '../i18n';

type L = Record<Lang, string>;
export interface Service {
  id: 'consulting' | 'product' | 'training';
  title: L;
  lead: L;
  body: L;
  includes: Record<Lang, string[]>;
  tools: string;
  related: string[];
}

export const services: Service[] = [
  {
    id: 'consulting',
    title: { es: 'Consultoría en datos e IA', en: 'Data & AI consulting' },
    lead: {
      es: 'Decidir dónde la analítica y la IA sí aportan, y cómo llevarlas a la práctica.',
      en: 'Deciding where analytics and AI actually help, and how to put them into practice.',
    },
    body: {
      es: 'Acompaño a equipos desde la pregunta de negocio hasta una solución que se puede usar: qué datos hay, qué vale la pena construir y con qué herramientas.',
      en: 'I work with teams from the business question to a solution they can use: what data exists, what is worth building, and with which tools.',
    },
    includes: {
      es: [
        'Revisión de casos de uso y de los datos disponibles',
        'Diseño de flujos y modelos de datos',
        'Modelos de lenguaje aplicados a procesos concretos',
        'Tableros y reportes para seguir los resultados',
      ],
      en: [
        'Review of use cases and available data',
        'Design of data pipelines and data models',
        'Language models applied to specific processes',
        'Dashboards and reports to track results',
      ],
    },
    tools: 'Python · SQL · PySpark · Databricks · Power BI · Looker Studio · Azure · Google Cloud',
    related: ['research'],
  },
  {
    id: 'product',
    title: { es: 'Desarrollo de productos', en: 'Product development' },
    lead: {
      es: 'Del prototipo al producto: aplicaciones con datos e IA dentro.',
      en: 'From prototype to product: applications with data and AI inside.',
    },
    body: {
      es: 'Construyo aplicaciones web y de escritorio, desde un prototipo para probar una idea hasta una plataforma con varios tipos de usuario.',
      en: 'I build web and desktop applications, from a prototype to test an idea to a platform with several types of user.',
    },
    includes: {
      es: [
        'Prototipos funcionales para validar una idea',
        'Aplicaciones web con interfaces para cada tipo de usuario',
        'Herramientas de escritorio y procesamiento local',
        'Integración de modelos: transcripción, lectura de documentos, agentes',
      ],
      en: [
        'Working prototypes to validate an idea',
        'Web applications with interfaces for each type of user',
        'Desktop tools and local processing',
        'Model integration: transcription, document reading, agents',
      ],
    },
    tools: 'React · TypeScript · Rust · Tauri · Python · FastAPI · Supabase · Cloudflare Workers',
    related: ['frank', 'tnc', 'naema', 'kana', 'escucha'],
  },
  {
    id: 'training',
    title: { es: 'Formación y talleres', en: 'Training & workshops' },
    lead: {
      es: 'Cursos y talleres de IA en los que se aprende practicando.',
      en: 'AI courses and workshops where people learn by doing.',
    },
    body: {
      es: 'Enseño a usar la IA con ejercicios interactivos que desarrollo yo mismo. Cada grupo tiene su espacio en el Aula, con el material y la práctica en un solo lugar.',
      en: 'I teach people to use AI with interactive exercises I build myself. Each group gets its own space in the Classroom, with materials and practice in one place.',
    },
    includes: {
      es: [
        'Talleres de prompts y de elección de modelos',
        'Cursos para universidades y educación continua',
        'Ejercicios interactivos para practicar en clase',
        'Acceso al Aula con un código por curso',
      ],
      en: [
        'Workshops on prompting and model selection',
        'Courses for universities and continuing education',
        'Interactive exercises to practice in class',
        'Classroom access with a code per course',
      ],
    },
    tools: 'Prompt Lab · Prompt Studio · Model Match',
    related: ['teaching'],
  },
];

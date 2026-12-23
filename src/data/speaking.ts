import type { Lang } from '../i18n';

type L = Record<Lang, string>;

export interface VideoHighlight {
  id: string;
  platform: 'instagram' | 'youtube';
  url: string;
  embedUrl: string;
  tag: L;
  title: L;
  featured?: boolean;
}

export interface TalkTopic {
  num: string;
  title: L;
  subtitle: L;
  audience: L;
  takeaway: L;
}

export interface StageAppearance {
  year: string;
  event: string;
  kind: L;
  location: L;
  /** Session title and summary, shown as the featured talk. */
  session?: { title: string; summary: L };
  links?: { label: L; url: string }[];
}

export const featuredVideos: VideoHighlight[] = [
  {
    id: 'DaBV9a4OVo4',
    platform: 'instagram',
    url: 'https://www.instagram.com/reel/DaBV9a4OVo4/',
    embedUrl: 'https://www.instagram.com/reel/DaBV9a4OVo4/embed/',
    tag: { es: 'Instagram Reel', en: 'Instagram Reel' },
    title: { es: 'Tu prompt hace que la IA invente', en: 'Your prompt makes AI hallucinate (in Spanish)' },
    featured: true,
  },
  {
    id: 'DdE4luaOh_O',
    platform: 'instagram',
    url: 'https://www.instagram.com/reel/DdE4luaOh_O/',
    embedUrl: 'https://www.instagram.com/reel/DdE4luaOh_O/embed/',
    tag: { es: 'Instagram Reel', en: 'Instagram Reel' },
    title: { es: 'Redes neuronales: cómo aprende una IA', en: 'Neural networks: how AI learns (in Spanish)' },
  },
];

export const talkTopics: TalkTopic[] = [
  {
    num: '01',
    title: { es: 'Con los lentes oscuros puestos', en: 'With sunglasses on' },
    subtitle: {
      es: 'Cómo separar el ruido del valor real en IA: fundamentos antes que hype.',
      en: 'Separating signal from hype in AI: fundamentals before automation.',
    },
    audience: { es: 'Líderes, equipos de negocio y tecnología', en: 'Leaders, business & tech teams' },
    takeaway: {
      es: 'Por qué «basura entra, basura sale» sigue vigente en la era de los LLMs y los agentes, y qué preparar antes de automatizar para no llegar al error más rápido.',
      en: 'Why garbage in, garbage out still rules in the era of LLMs and agents, and what to get right before automating so you do not reach mistakes faster.',
    },
  },
  {
    num: '02',
    title: { es: 'Flujos agénticos en datos', en: 'Agentic workflows in data' },
    subtitle: {
      es: 'Cómo la IA y los agentes aceleran la modernización de sistemas de datos y analítica.',
      en: 'How AI and agentic workflows accelerate modernizing data and analytics ecosystems.',
    },
    audience: { es: 'Comunidades de datos, analítica e ingeniería', en: 'Data, analytics & engineering communities' },
    takeaway: {
      es: 'Patrones y criterios prácticos sobre dónde los agentes multiplican la productividad al auditar código y sistemas heredados, y dónde el criterio humano sigue siendo irremplazable.',
      en: 'Practical patterns on where AI agents multiply productivity when auditing legacy code and systems, and where human engineering judgment remains irreplaceable.',
    },
  },
  {
    num: '03',
    title: { es: 'IA en el trabajo, sin miedo', en: 'AI at work, without fear' },
    subtitle: {
      es: 'Cómo es que la IA se come en ambientes profesionales: demos en vivo y práctica real.',
      en: 'How AI actually fits into professional workflows: live demos and hands-on practice.',
    },
    audience: { es: 'Empresas, universidades y equipos multidisciplinarios', en: 'Companies, universities & cross-functional teams' },
    takeaway: {
      es: 'Pasar del asombro pasivo a usar modelos y prompts con método, criterio y herramientas interactivas que la audiencia puede probar en tiempo real.',
      en: 'Moving from passive amazement to using models and prompts with method, judgment, and interactive tools the audience tries live.',
    },
  },
  {
    num: '04',
    title: { es: 'Construyendo con IA en público', en: 'Building with AI in public' },
    subtitle: {
      es: 'Qué aprendí creando mi propio editor de video en Rust y un museo 3D del Pacífico.',
      en: 'What I learned building my own Rust video editor and a 3D museum of the Colombian Pacific.',
    },
    audience: { es: 'Comunidades tech, builders y hackathons', en: 'Tech communities, builders & hackathons' },
    takeaway: {
      es: 'Cómo combinar ingeniería, skills de IA y creatividad personal para construir software que se usa: desde pipelines locales de video hasta experiencias culturales en Three.js.',
      en: 'How to blend engineering, AI skills, and personal heritage to ship software people use, from local video pipelines to 3D cultural experiences in Three.js.',
    },
  },
];

export const stageAppearances: StageAppearance[] = [
  {
    year: '2026',
    event: 'PyCon Colombia 2026',
    kind: { es: 'Workshop · Conferencia nacional de Python', en: 'Workshop · National Python Conference' },
    location: { es: 'Universidad EAFIT, Medellín', en: 'Universidad EAFIT, Medellín' },
    session: {
      title: 'Dashboards That Think: Build Agentic Analytics with Sigma',
      summary: {
        es: 'Un dashboard normal solo responde lo que ya sabías preguntar. En este workshop se construye uno que razona sobre los datos, aplica reglas de negocio y ejecuta acciones: agentes en Sigma, preguntas en lenguaje natural y conexión con otras herramientas por MCP.',
        en: 'A regular dashboard only answers the questions you already knew to ask. In this workshop you build one that reasons over the data, applies business rules, and takes action: Sigma agents, natural-language questions, and connections to other tools through MCP.',
      },
    },
    links: [
      { label: { es: 'Ver workshop', en: 'View workshop' }, url: 'https://2026.pycon.co/talks/55/' },
      { label: { es: 'Perfil de speaker', en: 'Speaker profile' }, url: 'https://2026.pycon.co/speakers/francisco-javier-moya-ortiz/' },
    ],
  },
  {
    year: '2026',
    event: 'Universidad de los Andes',
    kind: { es: 'Instructor · Educación Continua (IA aplicada)', en: 'Instructor · Continuing Education (Applied AI)' },
    location: { es: 'Colombia', en: 'Colombia' },
  },
  {
    year: '2025',
    event: 'EAFIT nodo',
    kind: { es: 'Ex-docente · Datos e IA aplicada', en: 'Former Lecturer · Data & Applied AI' },
    location: { es: 'Medellín, Colombia', en: 'Medellín, Colombia' },
  },
  {
    year: '2022',
    event: 'Correlation One',
    kind: { es: 'Teaching Assistant · Ciencia de Datos', en: 'Teaching Assistant · Data Science' },
    location: { es: 'LATAM', en: 'LATAM' },
  },
];

export const speakerBio: L = {
  es: 'Francisco Moya es Lead Analytics Consultant en Aimpoint Digital, donde moderniza plataformas de datos y analítica. Enseña IA aplicada en Educación Continua de la Universidad de los Andes, es co-founder y CTO de The Network Community y explica IA en español en @frankai.lab. En PyCon Colombia 2026 dictó el workshop «Dashboards That Think», sobre analítica agéntica. Es ingeniero biomédico de los Andes, magíster en Ciencia de Datos de EAFIT y Claude Certified Architect. Es de Quibdó, Chocó, y se presenta como barequero de datos.',
  en: 'Francisco Moya is a Lead Analytics Consultant at Aimpoint Digital, where he modernizes data and analytics platforms. He teaches applied AI in Continuing Education at Universidad de los Andes, is Co-founder & CTO of The Network Community, and explains AI in Spanish on @frankai.lab. At PyCon Colombia 2026 he led “Dashboards That Think,” a workshop on agentic analytics. He holds a BSc in Biomedical Engineering from Universidad de los Andes, an MSc in Data Science from EAFIT, and is a Claude Certified Architect. He is from Quibdó, on Colombia’s Pacific side, and calls himself a barequero, a gold panner, of data.',
};

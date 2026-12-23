import type { Lang } from '../i18n';
type L = Record<Lang, string>;

export interface ExperienceItem {
  date: L;
  company: string;
  role: L;
  detail: L;
  bullets: Record<Lang, string[]>;
}

export const experience: ExperienceItem[] = [
  {
    date: { es: 'Jul 2024 / actualidad', en: 'Jul 2024 / present' },
    company: 'Aimpoint Digital',
    role: {
      es: 'Lead Analytics Consultant (ascendido desde Senior en Jul 2025)',
      en: 'Lead Analytics Consultant (promoted from Senior in Jul 2025)',
    },
    detail: {
      es: 'Consultoría de analítica y modernización de plataformas de datos y BI para organizaciones de distintas industrias.',
      en: 'Analytics consulting and cloud data & BI platform modernization for enterprise organizations across industries.',
    },
    bullets: {
      es: [
        'Liderazgo de punta a punta en iniciativas de modernización y migración de ecosistemas de BI y analítica en la nube, desde el levantamiento técnico hasta la entrega y habilitación de los equipos internos.',
        'Racionalización de catálogos heredados de alto volumen, evaluando complejidad, duplicados y prioridades de negocio, para concentrar los esfuerzos en los activos que realmente generan valor.',
        'Uso de herramientas de IA y flujos agénticos para acelerar la auditoría de lógica heredada, la documentación y las transiciones entre plataformas.',
      ],
      en: [
        'End-to-end delivery leadership on cloud BI and analytics modernization engagements, from technical discovery through production launch and internal team enablement.',
        'Rationalization of high-volume legacy reporting catalogs, assessing complexity, duplicates, and business priority, to focus transitions on the assets that truly matter.',
        'Application of AI tools and agentic workflows to accelerate legacy code review, documentation, and platform transitions.',
      ],
    },
  },
  {
    date: { es: 'Jun 2023 / Jul 2024', en: 'Jun 2023 / Jul 2024' },
    company: 'IFCO Systems',
    role: { es: 'Data Analyst', en: 'Data Analyst' },
    detail: {
      es: 'Simulación de cadenas de suministro e integración de datos de dispositivos IoT para operación diaria.',
      en: 'Supply-chain simulation modeling and IoT device data integration for daily operations.',
    },
    bullets: {
      es: [
        'Desarrollé y refiné un modelo de simulación para predecir movimientos en cadena de suministro y optimizar planeación de recursos.',
        'Lideré la integración y gestión de datos de dispositivos IoT en la plataforma corporativa para analítica operativa diaria.',
      ],
      en: [
        'Developed and refined a simulation model to predict supply-chain movements and improve resource planning.',
        'Led the integration and management of IoT device telemetry in the company platform for daily operational analytics.',
      ],
    },
  },
  {
    date: { es: 'Oct 2021 / Jun 2023', en: 'Oct 2021 / Jun 2023' },
    company: 'Koggi Technologies',
    role: { es: 'Data Analyst', en: 'Data Analyst' },
    detail: {
      es: 'Automatización de reportes, procesos ETL en la nube, calidad de datos y formación en linaje.',
      en: 'Reporting automation, cloud ETL pipelines, data quality controls, and data lineage onboarding.',
    },
    bullets: {
      es: [
        'Diseñé y automaticé reportes y tableros que redujeron en un 80% el tiempo dedicado a tareas operativas de gestión.',
        'Implementé controles de calidad de datos, procesos ETL en la nube y sesiones de onboarding sobre estructura y linaje de datos.',
      ],
      en: [
        'Designed and automated reports and dashboards, reducing time spent on management tasks by 80%.',
        'Implemented cloud ETL pipelines, data quality controls, and team training on data structure and lineage.',
      ],
    },
  },
];

export const teaching: { place: string; detail: L; note: L }[] = [
  {
    place: 'PyCon Colombia 2026',
    detail: { es: 'Speaker de workshop · Jul 2026', en: 'Workshop speaker · Jul 2026' },
    note: {
      es: '«Dashboards That Think: Build Agentic Analytics with Sigma», en la conferencia nacional de Python. Universidad EAFIT, Medellín.',
      en: '“Dashboards That Think: Build Agentic Analytics with Sigma,” at Colombia’s national Python conference. Universidad EAFIT, Medellín.',
    },
  },
  {
    place: 'Universidad de los Andes',
    detail: { es: 'Docente Educación Continua · 2026', en: 'Adjunct Lecturer · Continuing Education · 2026' },
    note: {
      es: 'Curso «Mastering Artificial Intelligence: Beyond ChatGPT» (~40 profesionales por cohorte): prompting, GenAI empresarial y regulación.',
      en: 'Taught “Mastering Artificial Intelligence: Beyond ChatGPT” (~40 professionals per cohort): prompting, enterprise GenAI, and AI regulation.',
    },
  },
  {
    place: 'Universidad EAFIT · nodo',
    detail: { es: 'Ex-docente · 2025', en: 'Former Adjunct Lecturer · 2025' },
    note: {
      es: 'Impartí cursos prácticos de Python, procesamiento y análisis de datos con IA (~30 estudiantes por cohorte).',
      en: 'Taught practical Python, data processing, and data analysis courses with applied AI (~30 learners per cohort).',
    },
  },
  {
    place: 'Correlation One',
    detail: { es: 'Teaching Assistant · Mar–Jun 2022', en: 'Teaching Assistant · Mar–Jun 2022' },
    note: {
      es: 'Mentoría a más de 50 fellows en proyectos reales de ciencia de datos, estadística y machine learning.',
      en: 'Mentored 50+ fellows on real-world data science projects; taught interactive statistics and machine learning sessions.',
    },
  },
];

export const education: { title: L; detail: string; note: L }[] = [
  {
    title: { es: 'Maestría en Ciencia de Datos y Analítica', en: 'MSc in Data Science and Analytics' },
    detail: 'Universidad EAFIT · 2021–2024',
    note: {
      es: 'Tesis en NLP y modelos de atención (RoBERTa) para identificar señales lingüísticas de estrés en texto.',
      en: 'Thesis on applied NLP and attention models (RoBERTa) to identify linguistic stress signals in text.',
    },
  },
  {
    title: { es: 'Ingeniería Biomédica', en: 'Biomedical Engineering' },
    detail: 'Universidad de los Andes · 2016–2021',
    note: {
      es: 'Beca Bachilleres Ecopetrol · Proyecto de grado: segmentación de tractos de materia blanca en resonancias magnéticas con deep learning y visión por computador.',
      en: 'Bachilleres Ecopetrol Scholar · Thesis: white matter tract segmentation on brain MRI scans using deep learning and computer vision.',
    },
  },
];

export const capabilities: { title: L; items: string }[] = [
  { title: { es: 'Analítica, BI e Ingeniería de Datos', en: 'Analytics, BI & Data Engineering' }, items: 'Python · SQL · PySpark · dbt · Databricks · Sigma · Power BI · Looker Studio · Azure · GCP' },
  { title: { es: 'IA Aplicada y Agentes', en: 'Applied AI & Agents' }, items: 'LLMs · AI Agents · Claude · Codex · NLP · Prompt Design · Evaluaciones' },
  { title: { es: 'Desarrollo de Producto', en: 'Product Development' }, items: 'React · TypeScript · Rust · Tauri · Three.js · FastAPI · Firebase · Supabase · Cloudflare Workers' },
];

export const credentials: { name: string; issuer: string; date?: L; url?: string }[] = [
  {
    name: 'Claude Certified Architect – Foundations',
    issuer: 'Anthropic',
    date: { es: 'May 2026', en: 'May 2026' },
  },
  {
    name: 'Databricks Certified Generative AI Engineer Associate',
    issuer: 'Databricks',
    date: { es: '12 feb 2026', en: 'Feb 12, 2026' },
    url: 'https://credentials.databricks.com/8eb2ab5f-1e05-4532-ac4b-eb02eb530cb6',
  },
  {
    name: 'Databricks Data Analyst Associate',
    issuer: 'Databricks',
    date: { es: '8 feb 2026', en: 'Feb 8, 2026' },
    url: 'https://credentials.databricks.com/86cc0355-186e-4d00-920b-50d51dc89fd6',
  },
  {
    name: 'Sigma AI Apps',
    issuer: 'Sigma',
  },
  {
    name: 'Data Science for All (DS4A), with honors',
    issuer: 'Correlation One',
    date: { es: 'Sep 2021', en: 'Sep 2021' },
  },
];

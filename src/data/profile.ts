import type { Lang } from '../i18n';
type L = Record<Lang, string>;

export const experience: { date: L; company: string; role: string; detail: L }[] = [
  {
    date: { es: 'Jul 2024 / actualidad', en: 'Jul 2024 / present' },
    company: 'Aimpoint Digital',
    role: 'Lead Analytics Consultant',
    detail: {
      es: 'Me incorporé a Aimpoint Digital en julio de 2024. Mi cargo actual es Lead Analytics Consultant, con foco en consultoría de analítica y productos de datos.',
      en: 'I joined Aimpoint Digital in July 2024. My current role is Lead Analytics Consultant, focusing on analytics consulting and data products.',
    },
  },
  {
    date: { es: 'Jun 2023 / Jul 2024', en: 'Jun 2023 / Jul 2024' },
    company: 'IFCO Systems',
    role: 'Data Analyst',
    detail: {
      es: 'Analítica de cadenas de suministro, integración de datos y trabajo con información de dispositivos IoT.',
      en: 'Supply-chain analytics, data integration, and work with IoT device data.',
    },
  },
  {
    date: { es: 'Oct 2021 / Jun 2023', en: 'Oct 2021 / Jun 2023' },
    company: 'Koggi Technologies',
    role: 'Data Analyst',
    detail: {
      es: 'Procesos ETL, calidad de datos y sistemas de reportes.',
      en: 'ETL pipelines, data quality, and reporting systems.',
    },
  },
];

export const teaching: { place: string; detail: L }[] = [
  { place: 'Universidad de los Andes', detail: { es: 'Educación Continua · Instructor · 2026', en: 'Continuing Education · Instructor · 2026' } },
  { place: 'EAFIT nodo', detail: { es: 'Instructor · 2025', en: 'Instructor · 2025' } },
  { place: 'Correlation One', detail: { es: 'Teaching Assistant · Mar–Jun 2022', en: 'Teaching Assistant · Mar–Jun 2022' } },
];

export const education: { title: L; detail: string }[] = [
  { title: { es: 'Maestría en Ciencia de Datos y Analítica', en: 'MSc in Data Science and Analytics' }, detail: 'EAFIT · 2021–2024' },
  { title: { es: 'Ingeniería Biomédica', en: 'Biomedical Engineering' }, detail: 'Universidad de los Andes · 2016–2021' },
];

export const capabilities: { title: L; items: string }[] = [
  { title: { es: 'Datos e IA', en: 'Data & AI' }, items: 'Python, SQL, PySpark, Databricks, NLP' },
  { title: { es: 'Desarrollo de producto', en: 'Product development' }, items: 'React, TypeScript, Rust, APIs' },
  { title: { es: 'Analítica y nube', en: 'Analytics & cloud' }, items: 'Power BI, Looker Studio, Azure, Google Cloud' },
];

export const credentials = [
  { name: 'Databricks Generative AI Engineer Associate', date: { es: '12 feb 2026', en: 'Feb 12, 2026' }, url: 'https://credentials.databricks.com/8eb2ab5f-1e05-4532-ac4b-eb02eb530cb6' },
  { name: 'Databricks Data Analyst Associate', date: { es: '8 feb 2026', en: 'Feb 8, 2026' }, url: 'https://credentials.databricks.com/86cc0355-186e-4d00-920b-50d51dc89fd6' },
];

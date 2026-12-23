import type { Lang } from '../i18n';

type L = Record<Lang, string>;

export interface Article {
  id: string;
  date: L;
  year: string;
  originalLang: Lang;
  topic: L;
  title: string;
  summary: L;
  url: string;
  platform: string;
}

export const articles: Article[] = [
  {
    id: 'soaring-in-data',
    date: { es: 'May 2024', en: 'May 2024' },
    year: '2024',
    originalLang: 'en',
    topic: { es: 'Analítica · Datos de industria', en: 'Analytics · Industry Data' },
    title: 'Soaring in Data: Exploring the Airline Market in Colombia',
    summary: {
      es: 'Un recorrido analítico por una década de datos del mercado aéreo colombiano para destapar tendencias, cambios competitivos e insights reales más allá de los titulares.',
      en: 'An analytical deep dive into a decade of Colombian aviation market data, uncovering demand patterns, competitive shifts, and insights beyond the headlines.',
    },
    url: 'https://medium.com/@frankj.mortiz/soaring-in-data-exploring-the-airline-market-in-colombia-7068fd0f255f',
    platform: 'Medium',
  },
  {
    id: 'yolo-nas',
    date: { es: 'May 2023', en: 'May 2023' },
    year: '2023',
    originalLang: 'es',
    topic: { es: 'Visión por computador · Deep Learning', en: 'Computer Vision · Deep Learning' },
    title: 'YOLO-NAS: el nuevo estado del arte en detección de objetos',
    summary: {
      es: 'Cómo Neural Architecture Search llevó la familia YOLO a un nuevo equilibrio entre precisión y latencia para detección de objetos en tiempo real.',
      en: 'How Neural Architecture Search pushed the YOLO family to a new accuracy-latency frontier for real-time object detection.',
    },
    url: 'https://medium.com/@frankj.mortiz/yolo-nas-el-nuevo-estado-del-arte-en-detecci%C3%B3n-de-objetos-4f50f4a4e922',
    platform: 'Medium',
  },
  {
    id: 'mas-alla-de-la-linealidad',
    date: { es: 'Abr 2023', en: 'Apr 2023' },
    year: '2023',
    originalLang: 'es',
    topic: { es: 'Fundamentos · Ciencia de Datos', en: 'Fundamentals · Data Science' },
    title: 'Más allá de la linealidad',
    summary: {
      es: '«Hay vida fuera de la linealidad»: por qué asumir relaciones estrictamente lineales en datos reales introduce puntos ciegos y errores analíticos que se pueden evitar.',
      en: '“There is life beyond linearity”: why defaulting to linear assumptions on real-world data creates analytical blind spots and modeling mistakes.',
    },
    url: 'https://medium.com/@frankj.mortiz/m%C3%A1s-all%C3%A1-de-la-linealidad-943f324bd787',
    platform: 'Medium',
  },
];

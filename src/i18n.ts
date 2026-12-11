export type Lang = 'es' | 'en';
export type PageKey = 'home' | 'projects' | 'services' | 'classroom' | 'about';

export const routes: Record<PageKey, Record<Lang, string>> = {
  home: { es: '/', en: '/en/' },
  projects: { es: '/proyectos/', en: '/en/projects/' },
  services: { es: '/servicios/', en: '/en/services/' },
  classroom: { es: '/aula/', en: '/en/classroom/' },
  about: { es: '/sobre-mi/', en: '/en/about/' },
};

export const courseRoute = (lang: Lang, slug: string) => `${routes.classroom[lang]}${slug}/`;

export const ui = {
  es: {
    skip: 'Saltar al contenido',
    navLabel: 'Principal',
    homeLabel: 'Francisco Moya, inicio',
    nav: { projects: 'Proyectos', services: 'Servicios', classroom: 'Aula', about: 'Sobre mí' },
    talk: 'Hablemos',
    menu: 'Menú',
    close: 'Cerrar',
    switchLang: 'Switch to English',
    otherLang: 'EN',
    viewCode: 'Ver código',
    viewSite: 'Ver sitio',
    private: 'Proyecto privado',
    openClassroom: 'Abrir en el Aula',
    contactTitle: 'Hablemos.',
    contactIntro: 'Para conversar sobre un proyecto de datos, IA aplicada o formación.',
    footerTag: 'IA aplicada, productos de datos y enseñanza.',
    top: 'Volver arriba',
  },
  en: {
    skip: 'Skip to content',
    navLabel: 'Main',
    homeLabel: 'Francisco Moya, home',
    nav: { projects: 'Projects', services: 'Services', classroom: 'Classroom', about: 'About' },
    talk: 'Let’s talk',
    menu: 'Menu',
    close: 'Close',
    switchLang: 'Cambiar a español',
    otherLang: 'ES',
    viewCode: 'View code',
    viewSite: 'Visit site',
    private: 'Private project',
    openClassroom: 'Open in the Classroom',
    contactTitle: 'Let’s talk.',
    contactIntro: 'For conversations about data projects, applied AI, or training.',
    footerTag: 'Applied AI, data products, and teaching.',
    top: 'Back to top',
  },
} as const;

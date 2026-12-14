export type Lang = 'es' | 'en';
export type PageKey = 'home' | 'projects' | 'services' | 'writing' | 'classroom' | 'about';

export const routes: Record<PageKey, Record<Lang, string>> = {
  home: { es: '/', en: '/en/' },
  projects: { es: '/proyectos/', en: '/en/projects/' },
  services: { es: '/charlas/', en: '/en/speaking/' },
  writing: { es: '/escritos/', en: '/en/writing/' },
  classroom: { es: '/aula/', en: '/en/classroom/' },
  about: { es: '/sobre-mi/', en: '/en/about/' },
};

export const courseRoute = (lang: Lang, slug: string) => `${routes.classroom[lang]}${slug}/`;
export const projectRoute = (lang: Lang, slug: string) => `${routes.projects[lang]}${slug}/`;

export const ui = {
  es: {
    skip: 'Saltar al contenido',
    navLabel: 'Principal',
    homeLabel: 'Francisco Moya, inicio',
    nav: { projects: 'Proyectos', services: 'Videos y charlas', writing: 'Escritos', classroom: 'Aula', about: 'Sobre mí' },
    talk: 'Hablemos',
    menu: 'Menú',
    close: 'Cerrar',
    switchLang: 'Switch to English',
    otherLang: 'EN',
    viewCode: 'Ver código',
    viewSite: 'Ver sitio',
    readStory: 'Ver historia',
    private: 'Proyecto privado',
    openClassroom: 'Abrir en el Aula',
    contactTitle: 'Hablemos.',
    contactIntro: 'Para invitarme a una charla, un taller de IA, un podcast o conversar sobre proyectos y comunidad.',
    footerTag: 'Barequero de datos e IA · @frankai.lab · Quibdó, Colombia.',
    top: 'Volver arriba',
  },
  en: {
    skip: 'Skip to content',
    navLabel: 'Main',
    homeLabel: 'Francisco Moya, home',
    nav: { projects: 'Projects', services: 'Videos & talks', writing: 'Writing', classroom: 'Classroom', about: 'About' },
    talk: 'Let’s talk',
    menu: 'Menu',
    close: 'Close',
    switchLang: 'Cambiar a español',
    otherLang: 'ES',
    viewCode: 'View code',
    viewSite: 'Visit site',
    readStory: 'Read case study',
    private: 'Private project',
    openClassroom: 'Open in the Classroom',
    contactTitle: 'Let’s talk.',
    contactIntro: 'For talks, keynotes, hands-on AI workshops, podcasts, or community & open collaborations.',
    footerTag: 'Panning for gold in data & AI · @frankai.lab · Colombia.',
    top: 'Back to top',
  },
} as const;

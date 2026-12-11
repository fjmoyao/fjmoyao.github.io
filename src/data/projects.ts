import type { Lang } from '../i18n';

type L = Record<Lang, string>;
export interface Project {
  id: 'frank' | 'tnc' | 'naema' | 'kana' | 'escucha' | 'teaching' | 'research';
  title: L;
  kind: L;
  description: L;
  stack: string;
  code?: string;
  /** Public URL of a live product. */
  site?: string;
  private?: boolean;
  classroom?: boolean;
  /** Direct links, shown until the Classroom gate is connected. */
  links?: { label: string; url: string }[];
  service: 'product' | 'training' | 'consulting';
}

export const projects: Project[] = [
  {
    id: 'frank',
    title: { es: 'Frank Studio', en: 'Frank Studio' },
    kind: { es: 'Software creativo', en: 'Creative software' },
    description: {
      es: 'Editor de video de escritorio con varias pistas. Combina clips, B-roll y subtítulos, con cortes desde la transcripción e historial para deshacer cambios.',
      en: 'A multitrack desktop video editor. Combines clips, B-roll, and subtitles, with transcript-based cuts and an undo history.',
    },
    stack: 'Tauri · Rust · React · FFmpeg',
    private: true,
    service: 'product',
  },
  {
    id: 'tnc',
    title: { es: 'The Network Community', en: 'The Network Community' },
    kind: { es: 'Directorio de comunidades', en: 'Community directory' },
    description: {
      es: 'Directorio público, en inglés y español, para encontrar comunidades por ciudad e intereses. Cada comunidad tiene su página y su canal oficial; los organizadores envían la suya y el equipo la revisa antes de publicarla.',
      en: 'A public directory, in English and Spanish, for finding communities by city and interests. Each community has its own page and official channel; organizers submit theirs and the team reviews it before it goes live.',
    },
    stack: 'React Router · TypeScript · Supabase · Cloudflare Workers',
    site: 'https://thenetwork.community/',
    service: 'product',
  },
  {
    id: 'naema',
    title: { es: 'NAEMA', en: 'NAEMA' },
    kind: { es: 'Plataforma de energía solar', en: 'Solar energy platform' },
    description: {
      es: 'Plataforma con interfaces para clientes y administración, conectadas a un backend compartido. Incluye flujos de datos y componentes para cada tipo de usuario.',
      en: 'A platform with customer and administration interfaces connected to a shared backend. Includes data flows and components for each type of user.',
    },
    stack: 'React · Supabase · SQL · Cloudflare Workers',
    private: true,
    service: 'product',
  },
  {
    id: 'kana',
    title: { es: 'Kana', en: 'Kana' },
    kind: { es: 'Prototipo de hackathon', en: 'Hackathon prototype' },
    description: {
      es: 'Prototipo de hackathon que lee facturas de servicios en PDF y genera vistas con agentes. Explora cómo pasar de un documento a información que se puede consultar.',
      en: 'A hackathon prototype that reads utility bills in PDF format and generates views with agents. Explores how to turn a document into information people can query.',
    },
    stack: 'Next.js · TypeScript · CopilotKit · A2UI',
    code: 'https://github.com/fjmoyao/Kana',
    service: 'product',
  },
  {
    id: 'escucha',
    title: { es: 'Escucha', en: 'Escucha' },
    kind: { es: 'Audio y lenguaje', en: 'Audio & language' },
    description: {
      es: 'Transcripción con Whisper y separación de hablantes con pyannote. Exporta TXT y SRT; prioriza el procesamiento local y permite usar Claude en la nube.',
      en: 'Transcription with Whisper and speaker diarization with pyannote. Exports TXT and SRT; prioritizes local processing and supports optional cloud-based Claude.',
    },
    stack: 'Python · FastAPI · Whisper · pyannote',
    code: 'https://github.com/fjmoyao/escucha',
    service: 'product',
  },
  {
    id: 'teaching',
    title: { es: 'Aprender IA, practicando', en: 'Learning AI by doing' },
    kind: { es: 'Herramientas de enseñanza', en: 'Teaching tools' },
    description: {
      es: 'Prompt Lab reúne cinco ejercicios de prompts; Prompt Studio, ocho misiones sobre cinco habilidades; Model Match, ocho escenarios para elegir modelos.',
      en: 'Prompt Lab has five prompt exercises; Prompt Studio, eight missions across five skills; Model Match, eight model-selection scenarios.',
    },
    stack: 'HTML · CSS · JavaScript · Firebase',
    classroom: true,
    links: [
      { label: 'Prompt Lab', url: 'https://fjmoyao.github.io/prompt-lab/estudiante.html' },
      { label: 'Prompt Studio', url: 'https://fjmoyao.github.io/prompt-studio/estudiante.html' },
      { label: 'Model Match', url: 'https://fjmoyao.github.io/model-match/estudiante.html' },
    ],
    service: 'training',
  },
  {
    id: 'research',
    title: { es: 'Lenguaje y estrés', en: 'Language & stress' },
    kind: { es: 'Investigación aplicada', en: 'Applied research' },
    description: {
      es: 'Demo de clasificación de texto con RoBERTa y publicaciones anotadas de Reddit. Explora señales lingüísticas en un contexto de investigación; no es una herramienta de diagnóstico.',
      en: 'Text-classification demo using RoBERTa and annotated Reddit posts. Explores linguistic signals in a research setting; it is not a diagnostic tool.',
    },
    stack: 'Python · PyTorch · Transformers · Streamlit',
    code: 'https://github.com/fjmoyao/stress-detection-streamlit',
    service: 'consulting',
  },
];

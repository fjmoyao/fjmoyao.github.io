import type { Lang } from '../i18n';

type L = Record<Lang, string>;

export interface Project {
  id: 'museo-pacifico' | 'tnc' | 'frank' | 'escucha' | 'teaching' | 'kana' | 'research';
  slug: string;
  year: string;
  role: L;
  title: L;
  kind: L;
  description: L;
  stack: string;
  /** Optional real screenshot or demo GIF inside public/images/. */
  image?: string;
  imageAlt?: L;
  /** Optional demo video inside public/media/. */
  video?: string;
  /** Optional gallery screenshots displayed on the case-study page. */
  gallery?: { src: string; caption: L }[];
  code?: string;
  /** Public URL of a live product. */
  site?: string;
  private?: boolean;
  classroom?: boolean;
  /** Direct links to live sub-apps or tools. */
  links?: { label: string; url: string }[];
  /** Cross-linked companion project slugs (e.g., Frank Studio <-> Escucha). */
  tandem?: { slug: string; note: L };
  story: {
    why: L;
    how: L;
    highlights: Record<Lang, string[]>;
  };
  service: 'product' | 'training' | 'consulting';
}

export const projects: Project[] = [
  {
    id: 'museo-pacifico',
    slug: 'museo-vivo-del-pacifico',
    year: '2026',
    role: { es: 'Creador · Hackathon (Build Day)', en: 'Creator · Hackathon (Build Day)' },
    title: { es: 'Museo Vivo del Pacífico', en: 'Living Museum of the Pacific' },
    kind: { es: 'Museo 3D interactivo', en: 'Interactive 3D museum' },
    description: {
      es: 'Un museo virtual en 3D, de bolsillo, sobre pilotes en un río del Pacífico colombiano: recorres una casa de madera entre selva y río, y vives las piezas con los sensores del celular —soplas la cerbatana, tocas la marimba de chonta y agitas el guasá.',
      en: 'A pocket-sized 3D virtual museum on stilts over a Colombian Pacific river: walk through a wooden stilt house surrounded by rainforest, and experience Afro-Colombian and Indigenous heritage with phone sensors—blow a dart gun, play the marimba de chonta, and shake a guasá.',
    },
    stack: 'Three.js · Web Audio API · Phone Sensors · Vanilla JS',
    image: '/images/project-museo-pacifico.jpg',
    imageAlt: {
      es: 'Vista interior en 3D del Museo Vivo del Pacífico sobre el río y la selva',
      en: '3D interior view of the Living Museum of the Pacific overlooking the river and rainforest',
    },
    site: 'https://fjmoyao.github.io/build-day-museo-pacifico/',
    story: {
      why: {
        es: 'Nació en un hackathon (Build Day) desde mis raíces en Quibdó, Chocó. Quería demostrar que la cultura afro e indígena del Pacífico colombiano no tiene por qué quedarse en texto plano o fotos estáticas: merece un espacio vivo donde no solo se mire, sino que se sienta y se juegue con el cuerpo.',
        en: 'Born during a Build Day hackathon out of my roots in Quibdó, Chocó. I wanted Afro-Colombian and Indigenous Pacific culture to live beyond static text and photos—inside an interactive space you walk through and physically play with.',
      },
      how: {
        es: 'Construido con Three.js puro y desarrollo guiado por especificaciones (SDD), optimizado para móvil vertical. Todo el sonido está sintetizado en el navegador con Web Audio API y las experiencias usan sensores reales del teléfono: micrófono para soplar la cerbatana Emberá/Wounaan, pantalla táctil para la marimba de chonta y acelerómetro para agitar el guasá.',
        en: 'Built with vanilla Three.js and spec-driven development, tuned for vertical mobile play. All audio is synthesized in the browser via the Web Audio API, paired with real phone sensors: microphone input to blow the Emberá/Wounaan blowgun, touch for the marimba de chonta, and accelerometer motion to shake the guasá.',
      },
      highlights: {
        es: [
          'Sala 3D sobre pilotes con río animado, selva, vitrinas y recorrido táctil en Three.js',
          'Tres experiencias físicas con sensores reales: micrófono (cerbatana), tacto (marimba de chonta) y acelerómetro (guasá)',
          'Audio 100% sintetizado con Web Audio API, sin archivos pesados externos',
          'Desarrollado con arquitectura modular y 75 pruebas automáticas sobre la lógica pura',
        ],
        en: [
          '3D stilt-house gallery with animated river, rainforest, display cases, and touch navigation in Three.js',
          'Three sensor-driven cultural experiences: microphone (blowgun), touch (marimba de chonta), and accelerometer (guasá)',
          '100% synthesized sound via Web Audio API with zero heavy audio bundles',
          'Spec-driven modular architecture backed by 75 automated tests on pure logic',
        ],
      },
    },
    service: 'product',
  },
  {
    id: 'tnc',
    slug: 'the-network-community',
    year: '2026',
    role: { es: 'Co-founder & CTO', en: 'Co-founder & CTO' },
    title: { es: 'The Network Community', en: 'The Network Community' },
    kind: { es: 'Plataforma de comunidades', en: 'Community platform' },
    description: {
      es: 'Directorio público y bilingüe para descubrir comunidades reales por ciudad e intereses. Soy co-founder y CTO: junto a Elky convertimos su experiencia creando comunidades en una plataforma donde encontrar a tu gente es mucho más fácil.',
      en: 'A public, bilingual directory for discovering real communities by city and interests. I’m Co-founder & CTO: alongside Elky, we turned her community-building vision into a platform that makes finding your people effortless.',
    },
    stack: 'React Router · TypeScript · Supabase · Cloudflare Workers',
    image: '/images/project-tnc.jpg',
    imageAlt: {
      es: 'Portada de The Network Community — Find your people. Anywhere.',
      en: 'The Network Community homepage — Find your people. Anywhere.',
    },
    video: '/media/tnc-demo.mp4',
    gallery: [
      {
        src: '/images/tnc-search.jpg',
        caption: { es: 'Búsqueda en vivo por ciudad e intereses', en: 'Live search by city and interests' },
      },
      {
        src: '/images/tnc-ecosystem.jpg',
        caption: { es: 'Ecosistema oficial de ciudades TNC', en: 'Official TNC city ecosystem' },
      },
      {
        src: '/images/tnc-story.jpg',
        caption: { es: 'Nuestra historia — Elky y Francisco', en: 'Our story — Elky & Francisco' },
      },
    ],
    site: 'https://thenetwork.community/',
    story: {
      why: {
        es: 'Todo empezó con personas —y la primera conexión ocurrió entre nosotros. Antes de existir el sitio, Elky ya creaba y lideraba comunidades, y así fue como nos conocimos: a través de una de sus comunidades. Ella tenía la visión y el pulso de la gente; necesitaba a alguien capaz de convertir esa visión en producto real. Unimos su entendimiento de las comunidades con mi experiencia técnica para ayudar a más personas a encontrar su tribu en cualquier ciudad.',
        en: 'It started with people—and the first connection happened to us. Before the website existed, Elky was already bringing people together, and we met through one of the communities she built. She had the vision and human craft; she needed a technical partner to turn it into a real platform. We combined her community instincts with my engineering background so more people can find belonging wherever they live.',
      },
      how: {
        es: 'Me encargo de toda la arquitectura y el desarrollo técnico de punta a punta: aplicación web bilingüe (ES/EN) con React Router y TypeScript desplegada en Cloudflare Workers, respaldada por Supabase. Cada comunidad tiene su propia página pública y canal oficial, con un flujo de envío y moderación para que el equipo revise cada comunidad antes de publicarla.',
        en: 'I own the full technical stack end-to-end: a bilingual (EN/ES) React Router + TypeScript application running on Cloudflare Workers with Supabase underneath. Each community gets its own public page and official link, backed by a submission and review workflow so every listing is vetted before going live.',
      },
      highlights: {
        es: [
          'Co-founder & CTO responsable de arquitectura, frontend, backend y despliegue',
          'Búsqueda pública y bilingüe (español e inglés) filtrada por ciudad e intereses',
          'Flujo completo de registro para organizadores con curaduría y aprobación del equipo',
          'Infraestructura ligera y rápida sobre Cloudflare Workers y Supabase',
        ],
        en: [
          'Co-founder & CTO owning architecture, frontend, backend, and deployment',
          'Public bilingual (ES/EN) discovery filtered by city and shared interests',
          'End-to-end organizer submission pipeline with team moderation before publishing',
          'Fast, lightweight edge infrastructure on Cloudflare Workers and Supabase',
        ],
      },
    },
    service: 'product',
  },
  {
    id: 'frank',
    slug: 'frank-studio',
    year: '2026',
    role: { es: 'Creador · Flujo @frankai.lab', en: 'Creator · @frankai.lab Workflow' },
    title: { es: 'Frank Studio', en: 'Frank Studio' },
    kind: { es: 'Editor de video con IA', en: 'AI-assisted video editor' },
    description: {
      es: 'Editor de video de escritorio con varias pistas que construí para editar mis videos de @frankai.lab con IA —sin trabajar a ciegas en la terminal. Me permite ver visualmente qué hace cada skill de edición (cortar silencios, B-roll, subtítulos) en tiempo real.',
      en: 'A multitrack desktop video editor I built to edit my @frankai.lab videos with AI—without flying blind in a terminal. It lets me visually inspect what my custom editing skills (silence trimming, B-roll, transcript cuts) actually do on the timeline.',
    },
    stack: 'Tauri · Rust · React · FFmpeg',
    private: true,
    tandem: {
      slug: 'escucha',
      note: {
        es: 'Funciona en tándem con Escucha, que extrae la transcripción local y los subtítulos base antes de editar.',
        en: 'Works in tandem with Escucha, which runs local transcription and generates base subtitles before editing.',
      },
    },
    story: {
      why: {
        es: 'Edito mis videos de @frankai.lab apoyándome en IA, pero empezar cada video desde cero era lento y repetitivo. Creé mis propios frameworks y skills —por ejemplo, una skill para recortar silencios automáticamente—, pero ejecutar eso desde la terminal o en un chat de IA sin ver el resultado era incómodo. Construí Frank Studio para tener una interfaz local donde ver y controlar visualmente lo que hace la IA sobre mis clips.',
        en: 'I edit my @frankai.lab videos with AI, but starting from scratch every time was slow and tedious. I built reusable editing skills—like automatically trimming silences—but running them blindly in a terminal or chat app broke my creative flow. I built Frank Studio so I could visually inspect and control what my AI editing skills are doing locally.',
      },
      how: {
        es: 'Aplicación de escritorio nativa sobre Tauri y Rust para el procesamiento pesado con FFmpeg, con una interfaz multipista en React. Combina clips principales, B-roll y subtítulos, soporta cortes directos desde la transcripción generada por Escucha e incluye historial completo para deshacer cambios.',
        en: 'A native desktop app powered by Tauri and Rust for heavy FFmpeg processing, paired with a multitrack React timeline UI. It combines main footage, B-roll, and subtitles, supports transcript-driven cuts fed by Escucha, and maintains full undo history.',
      },
      highlights: {
        es: [
          'Construido a medida para mi flujo real de creación de videos en @frankai.lab',
          'Puente visual entre skills de IA (recorte de silencios, edición por texto) y una línea de tiempo multipista',
          'Procesamiento nativo y local con Rust + Tauri + FFmpeg, sin subir archivos crudos a la nube',
          'Integrado en tándem con Escucha para editar directamente desde la transcripción',
        ],
        en: [
          'Purpose-built for my real @frankai.lab video production pipeline',
          'Visual bridge between custom AI editing skills (silence cuts, text-driven edits) and a multitrack timeline',
          'Fast local-first processing with Rust + Tauri + FFmpeg without uploading raw footage',
          'Paired in tandem with Escucha to cut video directly from transcripts',
        ],
      },
    },
    service: 'product',
  },
  {
    id: 'escucha',
    slug: 'escucha',
    year: '2026',
    role: { es: 'Creador · Open Source', en: 'Creator · Open Source' },
    title: { es: 'Escucha', en: 'Escucha' },
    kind: { es: 'Transcripción local y subtítulos', en: 'Local transcription & subtitles' },
    description: {
      es: 'La otra mitad de mi flujo de video: saca transcripciones locales con Whisper, separa hablantes con pyannote y genera subtítulos TXT/SRT para construir y editar mis videos directamente desde el texto.',
      en: 'The other half of my video pipeline: runs local Whisper transcription and pyannote speaker diarization, exporting TXT/SRT subtitles so I can structure and edit videos directly from text.',
    },
    stack: 'Python · FastAPI · Whisper · pyannote',
    code: 'https://github.com/fjmoyao/escucha',
    tandem: {
      slug: 'frank-studio',
      note: {
        es: 'Alimenta a Frank Studio con transcripciones y subtítulos locales para editar visualmente desde el texto.',
        en: 'Feeds local transcripts and subtitles into Frank Studio for visual transcript-based editing.',
      },
    },
    story: {
      why: {
        es: 'Cuando grabas videos con frecuencia, transcribir, subtitular y ubicar las mejores tomas a mano consume horas. Quería una herramienta rápida, repetible y local-first que convirtiera cualquier grabación en texto y subtítulos listos para editar mis videos de @frankai.lab sin depender de suscripciones externas.',
        en: 'When you record videos regularly, manually transcribing, subtitling, and hunting for the best takes burns hours. I wanted a fast, repeatable, local-first tool to turn raw recordings into clean text and subtitles for my @frankai.lab workflow without relying on paid cloud subscriptions.',
      },
      how: {
        es: 'Backend en Python y FastAPI que ejecuta Whisper localmente para transcripción precisa y pyannote para separación de hablantes. Exporta TXT y SRT listos para subtitulado y edición por transcripción en Frank Studio, con opción de conectar Claude en la nube para pulir textos o resúmenes.',
        en: 'A Python and FastAPI service running Whisper locally for accurate transcription and pyannote for speaker diarization. It exports TXT and SRT files ready for subtitling and transcript-based editing in Frank Studio, with optional cloud Claude support for post-processing.',
      },
      highlights: {
        es: [
          'Procesamiento local-first con Whisper y diarización de hablantes con pyannote',
          'Exportación limpia a TXT y SRT para subtitulado y edición basada en texto',
          'Pieza base de mi pipeline repetible de edición junto con Frank Studio',
          'Código abierto en GitHub con soporte opcional de Claude en la nube',
        ],
        en: [
          'Local-first processing with Whisper and speaker diarization via pyannote',
          'Clean TXT and SRT exports for subtitling and text-driven video editing',
          'Core foundation of my repeatable editing pipeline alongside Frank Studio',
          'Open source on GitHub with optional cloud Claude integration',
        ],
      },
    },
    service: 'product',
  },
  {
    id: 'teaching',
    slug: 'laboratorio-de-ia',
    year: '2025–2026',
    role: { es: 'Instructor y creador · Uniandes & EAFIT', en: 'Instructor & Builder · Uniandes & EAFIT' },
    title: { es: 'Laboratorio de IA', en: 'AI Practice Lab' },
    kind: { es: 'Herramientas interactivas de clase', en: 'Interactive classroom tools' },
    description: {
      es: 'Tres aplicaciones web interactivas que construí para mis clases de IA: Prompt Lab (5 ejercicios), Prompt Studio (8 misiones) y Model Match (8 escenarios para elegir el modelo correcto). Aprender IA haciéndolo, sin miedo.',
      en: 'Three interactive web apps I built for my applied AI classes: Prompt Lab (5 exercises), Prompt Studio (8 missions), and Model Match (8 model-selection scenarios). Learning AI by doing, without the fear.',
    },
    stack: 'HTML · CSS · JavaScript · Firebase',
    image: '/images/project-ai-lab.jpg',
    imageAlt: {
      es: 'Demo de Laboratorio de IA: Model Match, Prompt Studio y Prompt Lab',
      en: 'AI Practice Lab demo: Model Match, Prompt Studio, and Prompt Lab',
    },
    video: '/media/ai-lab-demo.mp4',
    classroom: true,
    links: [
      { label: 'Prompt Lab', url: 'https://fjmoyao.github.io/prompt-lab/estudiante.html' },
      { label: 'Prompt Studio', url: 'https://fjmoyao.github.io/prompt-studio/estudiante.html' },
      { label: 'Model Match', url: 'https://fjmoyao.github.io/model-match/estudiante.html' },
    ],
    story: {
      why: {
        es: 'Enseñar IA solo con diapositivas no funciona: la gente se deslumbra 20 minutos y al día siguiente sigue sin saber cómo usarla en su trabajo. Construí el Laboratorio de IA para que mis estudiantes en Universidad de los Andes y EAFIT practiquen en vivo, cometan errores seguros y desarrollen criterio real.',
        en: 'Teaching AI with slides alone does not stick: people feel amazed for 20 minutes and still do not know how to apply it at work the next day. I built AI Practice Lab so my students at Universidad de los Andes and EAFIT practice live, make safe mistakes, and build real intuition.',
      },
      how: {
        es: 'Tres micro-aplicaciones web ligeras diseñadas para abrirse directo en clase sin instalaciones ni fricción: Prompt Lab entrena estructura y claridad en prompts; Prompt Studio propone misiones guiadas sobre cinco habilidades clave; Model Match enfrenta a los estudiantes a escenarios reales para elegir qué modelo usar y por qué.',
        en: 'Three lightweight web apps built to launch immediately in class with zero installs or friction: Prompt Lab trains prompt structure and clarity; Prompt Studio runs guided missions across five core skills; Model Match puts students in real scenarios to decide which model fits best and why.',
      },
      highlights: {
        es: [
          '21 actividades interactivas en total repartidas en 3 herramientas web en vivo',
          'Prompt Lab (5 ejercicios), Prompt Studio (8 misiones) y Model Match (8 escenarios)',
          'Usadas en vivo en cursos de IA aplicada en Universidad de los Andes y EAFIT',
          'Cero fricción para el estudiante: funcionan directo en el navegador',
        ],
        en: [
          '21 interactive activities across 3 live browser-based teaching tools',
          'Prompt Lab (5 exercises), Prompt Studio (8 missions), and Model Match (8 scenarios)',
          'Used live in applied AI courses at Universidad de los Andes and EAFIT',
          'Zero student friction—runs straight in the browser with no setup',
        ],
      },
    },
    service: 'training',
  },
  {
    id: 'kana',
    slug: 'kana',
    year: '2026',
    role: { es: 'Creador · Hackathon', en: 'Creator · Hackathon' },
    title: { es: 'Kana', en: 'Kana' },
    kind: { es: 'Prototipo agéntico de hackathon', en: 'Agentic hackathon prototype' },
    description: {
      es: 'Prototipo de hackathon que lee facturas de servicios públicos en PDF y genera interfaces interactivas con agentes usando A2UI y CopilotKit: pasar de un documento estático a información consultable al instante.',
      en: 'A hackathon prototype that reads PDF utility bills and generates interactive UI views on the fly with agents via A2UI and CopilotKit—turning static documents into queryable insight.',
    },
    stack: 'Next.js · TypeScript · CopilotKit · A2UI',
    code: 'https://github.com/fjmoyao/Kana',
    story: {
      why: {
        es: 'Construido en un hackathon para explorar una idea concreta: ¿por qué seguimos leyendo facturas y documentos densos en PDF cuando un agente puede extraer la estructura y renderizar la vista exacta que necesitas consultar?',
        en: 'Built during a hackathon to test a concrete question: why do we still squint through dense PDF utility bills when an agent can extract the structure and render the exact interactive view you need?',
      },
      how: {
        es: 'Aplicación en Next.js y TypeScript conectada con CopilotKit y el protocolo A2UI para que el agente no solo responda con texto, sino que genere componentes visuales y vistas estructuradas a partir del PDF cargado.',
        en: 'A Next.js and TypeScript app combining CopilotKit with the A2UI protocol so the agent goes beyond plain-text chat and dynamically generates structured visual views directly from an uploaded PDF.',
      },
      highlights: {
        es: [
          'Ingesta directa de facturas de servicios en PDF hacia vistas interactivas generadas por agentes',
          'Experimentación temprana con interfaces generativas usando CopilotKit + A2UI',
          'Construido bajo presión de hackathon y publicado en código abierto en GitHub',
        ],
        en: [
          'Turns raw PDF utility bills into agent-generated interactive views',
          'Hands-on exploration of generative UI using CopilotKit + A2UI',
          'Shipped under hackathon time constraints and open-sourced on GitHub',
        ],
      },
    },
    service: 'product',
  },
  {
    id: 'research',
    slug: 'lenguaje-y-estres',
    year: '2024',
    role: { es: 'Investigación · Maestría EAFIT', en: 'Research · MSc EAFIT' },
    title: { es: 'Lenguaje y estrés', en: 'Language & stress' },
    kind: { es: 'Investigación aplicada en NLP', en: 'Applied NLP research' },
    description: {
      es: 'Demo de clasificación de texto con RoBERTa sobre publicaciones anotadas de Reddit. Explora señales lingüísticas asociadas al estrés en un contexto académico —con la rigurosidad clara de que no es una herramienta clínica.',
      en: 'Text-classification demo using RoBERTa on annotated Reddit posts. Explores linguistic signals of stress in an academic research setting—with clear boundaries that it is not a diagnostic tool.',
    },
    stack: 'Python · PyTorch · Transformers · Streamlit',
    image: '/images/stress_inference.gif',
    imageAlt: {
      es: 'Demo en vivo del clasificador RoBERTa de señales lingüísticas de estrés en Streamlit',
      en: 'Live demo of the RoBERTa linguistic stress signals classifier running in Streamlit',
    },
    code: 'https://github.com/fjmoyao/stress-detection-streamlit',
    story: {
      why: {
        es: 'Una intersección directa entre mis dos mundos académicos: Ingeniería Biomédica y Ciencia de Datos. Quería explorar hasta dónde un modelo Transformer puede detectar señales lingüísticas de estrés en texto abierto —y también dónde están los límites éticos y técnicos de este tipo de modelos.',
        en: 'A direct bridge between my two academic worlds: Biomedical Engineering and Data Science. I wanted to test how well a Transformer model picks up linguistic signals of stress in open text—and be explicit about where its technical and ethical boundaries lie.',
      },
      how: {
        es: 'Fine-tuning de RoBERTa en PyTorch y Hugging Face Transformers sobre corpus anotado de Reddit, empaquetado en una interfaz interactiva en Streamlit para probar textos en tiempo real e inspeccionar la inferencia del modelo.',
        en: 'Fine-tuned RoBERTa using PyTorch and Hugging Face Transformers on an annotated Reddit dataset, wrapped in an interactive Streamlit app to test text inputs live and inspect model predictions.',
      },
      highlights: {
        es: [
          'Modelo RoBERTa entrenado en PyTorch y Transformers sobre texto anotado',
          'Interfaz interactiva en Streamlit para demostrar inferencia en tiempo real',
          'Enfoque responsable: delimitado explícitamente como investigación lingüística, no diagnóstico médico',
        ],
        en: [
          'Fine-tuned RoBERTa model in PyTorch and Transformers on annotated text',
          'Interactive Streamlit app demonstrating live text inference',
          'Responsible framing: explicitly scoped as linguistic research, not medical diagnosis',
        ],
      },
    },
    service: 'consulting',
  },
];

import type { Lang } from '../i18n';

type L = Record<Lang, string>;

export interface Project {
  id: 'museo-pacifico' | 'air-traffic' | 'tnc' | 'frank' | 'escucha' | 'teaching' | 'kana' | 'research';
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
  /** Group used by the filters on the projects page. */
  area: 'data' | 'ai' | 'product';
  /** Shows the false-alarm chart on the case study and as the card cover. */
  evaluation?: boolean;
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
      es: 'Un museo virtual en 3D, de bolsillo, sobre pilotes en un río del Pacífico colombiano: recorres una casa de madera entre selva y río, y vives las piezas con los sensores del celular: soplas la cerbatana, tocas la marimba de chonta y agitas el guasá.',
      en: 'A pocket-sized 3D virtual museum on stilts over a Colombian Pacific river: walk through a wooden stilt house surrounded by rainforest, and experience Afro-Colombian and Indigenous heritage with phone sensors: blow a dart gun, play the marimba de chonta, and shake a guasá.',
    },
    stack: 'Three.js · Web Audio API · Phone Sensors · Vanilla JS',
    image: '/images/project-museo-pacifico.webp',
    imageAlt: {
      es: 'Vista interior en 3D del Museo Vivo del Pacífico sobre el río y la selva',
      en: '3D interior view of the Living Museum of the Pacific overlooking the river and rainforest',
    },
    site: 'https://fjmoyao.github.io/build-day-museo-pacifico/',
    story: {
      why: {
        es: 'Nació en un hackathon (Build Day) desde mis raíces en Quibdó, Chocó. Quería demostrar que la cultura afro e indígena del Pacífico colombiano no tiene por qué quedarse en texto plano o fotos estáticas: merece un espacio vivo donde no solo se mire, sino que se sienta y se juegue con el cuerpo.',
        en: 'Born during a Build Day hackathon out of my roots in Quibdó, Chocó. I wanted Afro-Colombian and Indigenous Pacific culture to live beyond static text and photos, inside an interactive space you walk through and physically play with.',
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
    area: 'product',
  },
  {
    id: 'air-traffic',
    slug: 'trafico-aereo-colombia',
    year: '2024',
    role: { es: 'Creador · Datos abiertos', en: 'Creator · Open data' },
    title: { es: 'Tráfico aéreo en Colombia', en: 'Air traffic in Colombia' },
    kind: { es: 'Analítica de punta a punta', en: 'End-to-end analytics' },
    description: {
      es: 'Una década de vuelos publicada en Excels que casi nunca coinciden entre sí. Construí el pipeline que los junta en una sola tabla y el dashboard que muestra quién vuela, por dónde y con qué aerolínea.',
      en: 'A decade of flights published in spreadsheets that rarely agree with each other. I built the pipeline that turns them into one table, and the dashboard that shows who flies, where, and with which airline.',
    },
    stack: 'Python · Polars · PostgreSQL · Sigma',
    image: '/images/project-air-traffic.webp',
    imageAlt: {
      es: 'Dashboard en Sigma con participación por aerolínea, tipo de tráfico y flujo de pasajeros entre ciudades en 2023',
      en: 'Sigma dashboard with airline share, traffic type, and passenger flow between cities in 2023',
    },
    code: 'https://github.com/fjmoyao/air.traffic.trends-CO',
    links: [
      { label: 'Medium', url: 'https://medium.com/@frankj.mortiz/soaring-in-data-exploring-the-airline-market-in-colombia-7068fd0f255f' },
    ],
    story: {
      why: {
        es: 'La Aerocivil publica los datos del mercado aéreo, pero publicar no es lo mismo que poder responder. Cada archivo trae sus propias columnas, sus propias fechas y sus propios nombres. Quería ver el mercado completo, y para eso primero había que lavar mucha arena.',
        en: 'Colombia’s aviation authority publishes the market data, but published does not mean answerable. Every file has its own columns, date formats, and names. I wanted to see the whole market, and that meant washing a lot of sand first.',
      },
      how: {
        es: 'Un scraper encuentra y descarga en paralelo los archivos desde 2014. El pipeline detecta qué esquema usa cada uno, lo lleva a un formato común, normaliza fechas y nombres con Polars, y carga el resultado en PostgreSQL. Encima va un dashboard en Sigma con participación por aerolínea, tráfico nacional e internacional y flujo de pasajeros entre ciudades.',
        en: 'A scraper finds and downloads every file since 2014 in parallel. The pipeline detects which schema each one uses, maps it to a common format, normalizes dates and names with Polars, and loads the result into PostgreSQL. On top sits a Sigma dashboard with airline share, domestic versus international traffic, and passenger flow between cities.',
      },
      highlights: {
        es: [
          '15 esquemas distintos de Excel unificados en una sola tabla',
          'Descarga automática de los archivos públicos de la Aerocivil desde 2014',
          'Fechas en varios formatos e idiomas llevadas a un estándar',
          'Del dato crudo al dashboard y al artículo, con el código abierto',
        ],
        en: [
          '15 different spreadsheet schemas unified into a single table',
          'Automated download of the public Aerocivil files since 2014',
          'Dates in mixed formats and languages brought to one standard',
          'From raw data to dashboard to article, with the code in the open',
        ],
      },
    },
    area: 'data',
  },
  {
    id: 'research',
    slug: 'lenguaje-y-estres',
    year: '2024',
    role: { es: 'Investigación · Maestría EAFIT', en: 'Research · MSc, EAFIT' },
    title: { es: 'Lenguaje y estrés', en: 'Language & stress' },
    kind: { es: 'NLP y evaluación de modelos', en: 'NLP & model evaluation' },
    description: {
      es: '¿Puede un modelo reconocer estrés en lo que alguien escribe? En mi tesis comparé 28 combinaciones de modelos clásicos, RoBERTa y Llama 3 sobre los mismos textos. Llama 3, con solo un prompt, vio estrés en 123 de 175 publicaciones que no lo tenían.',
      en: 'Can a model recognize stress in what someone writes? For my thesis I compared 28 classic model setups, RoBERTa, and Llama 3 on the same texts. Llama 3, given only a prompt, saw stress in 123 of 175 posts that had none.',
    },
    stack: 'Python · PyTorch · Transformers · scikit-learn · Streamlit',
    video: '/media/stress-demo.mp4',
    evaluation: true,
    code: 'https://github.com/fjmoyao/depression_detection',
    story: {
      why: {
        es: 'Esta tesis junta mis dos carreras: ingeniería biomédica y ciencia de datos. Quería saber hasta dónde llega un modelo leyendo señales de estrés en texto abierto, y también dónde conviene no creerle. En salud, una falsa alarma le cuesta algo a una persona.',
        en: 'This thesis joins my two degrees: biomedical engineering and data science. I wanted to know how far a model can go reading signs of stress in open text, and where you should stop believing it. In health, a false alarm costs a person something.',
      },
      how: {
        es: 'Primero probé con estadística si el lenguaje cambia con el estrés: pronombres en singular, longitud de palabras, diversidad léxica. Después ajusté RoBERTa en PyTorch y lo comparé con siete algoritmos clásicos, cada uno con cuatro formas de representar el texto, y con Llama 3, siempre sobre las mismas 355 publicaciones de Reddit, reservadas para la prueba. La demo en Streamlit deja probar textos en vivo.',
        en: 'I first tested statistically whether language shifts with stress: singular pronouns, word length, lexical diversity. Then I fine-tuned RoBERTa in PyTorch and compared it with seven classic algorithms, each with four ways of representing the text, and with Llama 3, always on the same 355 Reddit posts, set aside for testing. A Streamlit demo lets you try texts live.',
      },
      highlights: {
        es: [
          'RoBERTa ajustado llegó a un F1 de 0,82, contra 0,74 de Llama 3 con un prompt',
          'Un SVM lineal sobre embeddings de DistilRoBERTa quedó empatado con RoBERTa y es mucho más liviano de entrenar',
          'Darle ejemplos a Llama 3 apenas bajó las falsas alarmas de 123 a 119',
          'Es investigación sobre lenguaje, no una herramienta de diagnóstico',
        ],
        en: [
          'Fine-tuned RoBERTa reached an F1 of 0.82, versus 0.74 for Llama 3 with a prompt',
          'A linear SVM on DistilRoBERTa embeddings tied with RoBERTa and is far lighter to train',
          'Giving Llama 3 examples only cut false alarms from 123 to 119',
          'This is research on language, not a diagnostic tool',
        ],
      },
    },
    area: 'data',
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
    image: '/images/project-tnc.webp',
    imageAlt: {
      es: 'Portada de The Network Community: Find your people. Anywhere.',
      en: 'The Network Community homepage: Find your people. Anywhere.',
    },
    video: '/media/tnc-demo.mp4',
    gallery: [
      {
        src: '/images/tnc-search.webp',
        caption: { es: 'Búsqueda en vivo por ciudad e intereses', en: 'Live search by city and interests' },
      },
      {
        src: '/images/tnc-ecosystem.webp',
        caption: { es: 'Ecosistema oficial de ciudades TNC', en: 'Official TNC city ecosystem' },
      },
      {
        src: '/images/tnc-story.webp',
        caption: { es: 'Nuestra historia: Elky y Francisco', en: 'Our story: Elky & Francisco' },
      },
    ],
    site: 'https://thenetwork.community/',
    story: {
      why: {
        es: 'Todo empezó con personas, y la primera conexión ocurrió entre nosotros. Antes de existir el sitio, Elky ya creaba y lideraba comunidades, y así fue como nos conocimos: a través de una de sus comunidades. Ella tenía la visión y el pulso de la gente; necesitaba a alguien capaz de convertir esa visión en producto real. Unimos su entendimiento de las comunidades con mi experiencia técnica para ayudar a más personas a encontrar su tribu en cualquier ciudad.',
        en: 'It started with people, and the first connection happened to us. Before the website existed, Elky was already bringing people together, and we met through one of the communities she built. She had the vision and human craft; she needed a technical partner to turn it into a real platform. We combined her community instincts with my engineering background so more people can find belonging wherever they live.',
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
    area: 'product',
  },
  {
    id: 'frank',
    slug: 'frank-studio',
    year: '2026',
    role: { es: 'Creador · Flujo @frankai.lab', en: 'Creator · @frankai.lab Workflow' },
    title: { es: 'Frank Studio', en: 'Frank Studio' },
    kind: { es: 'Editor de video con IA', en: 'AI-assisted video editor' },
    description: {
      es: 'Editor de video de escritorio con varias pistas que construí para editar mis videos de @frankai.lab con IA sin trabajar a ciegas en la terminal. Me permite ver visualmente qué hace cada skill de edición (cortar silencios, B-roll, subtítulos) en tiempo real.',
      en: 'A multitrack desktop video editor I built to edit my @frankai.lab videos with AI without flying blind in a terminal. It lets me visually inspect what my custom editing skills (silence trimming, B-roll, transcript cuts) actually do on the timeline.',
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
        es: 'Edito mis videos de @frankai.lab apoyándome en IA, pero empezar cada video desde cero era lento y repetitivo. Creé mis propios frameworks y skills, como una que recorta silencios automáticamente, pero ejecutar eso desde la terminal o en un chat de IA sin ver el resultado era incómodo. Construí Frank Studio para tener una interfaz local donde ver y controlar visualmente lo que hace la IA sobre mis clips.',
        en: 'I edit my @frankai.lab videos with AI, but starting from scratch every time was slow and tedious. I built reusable editing skills, like automatically trimming silences, but running them blindly in a terminal or chat app broke my creative flow. I built Frank Studio so I could visually inspect and control what my AI editing skills are doing locally.',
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
    area: 'ai',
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
    area: 'ai',
  },
  {
    id: 'teaching',
    slug: 'laboratorio-de-ia',
    year: '2025–2026',
    role: { es: 'Docente y creador · IA aplicada', en: 'Lecturer & Builder · Applied AI' },
    title: { es: 'Laboratorio de IA', en: 'AI Practice Lab' },
    kind: { es: 'Herramientas interactivas de clase', en: 'Interactive classroom tools' },
    description: {
      es: 'Tres aplicaciones web interactivas que construí para mis clases de IA: Prompt Lab (5 ejercicios), Prompt Studio (8 misiones) y Model Match (8 escenarios para elegir el modelo correcto). Aprender IA haciéndolo, sin miedo.',
      en: 'Three interactive web apps I built for my applied AI classes: Prompt Lab (5 exercises), Prompt Studio (8 missions), and Model Match (8 model-selection scenarios). Learning AI by doing, without the fear.',
    },
    stack: 'HTML · CSS · JavaScript · Firebase',
    image: '/images/project-ai-lab.webp',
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
        es: 'Enseñar IA solo con diapositivas no funciona: la gente se deslumbra 20 minutos y al día siguiente sigue sin saber cómo usarla en su trabajo. Construí el Laboratorio de IA para que mis estudiantes practiquen en vivo, cometan errores seguros y desarrollen criterio real.',
        en: 'Teaching AI with slides alone does not stick: people feel amazed for 20 minutes and still do not know how to apply it at work the next day. I built AI Practice Lab so my students practice live, make safe mistakes, and build real intuition.',
      },
      how: {
        es: 'Tres micro-aplicaciones web ligeras diseñadas para abrirse directo en clase sin instalaciones ni fricción: Prompt Lab entrena estructura y claridad en prompts; Prompt Studio propone misiones guiadas sobre cinco habilidades clave; Model Match enfrenta a los estudiantes a escenarios reales para elegir qué modelo usar y por qué.',
        en: 'Three lightweight web apps built to launch immediately in class with zero installs or friction: Prompt Lab trains prompt structure and clarity; Prompt Studio runs guided missions across five core skills; Model Match puts students in real scenarios to decide which model fits best and why.',
      },
      highlights: {
        es: [
          '21 actividades interactivas en total repartidas en 3 herramientas web en vivo',
          'Prompt Lab (5 ejercicios), Prompt Studio (8 misiones) y Model Match (8 escenarios)',
          'Usadas en vivo en cursos universitarios de IA aplicada',
          'Cero fricción para el estudiante: funcionan directo en el navegador',
        ],
        en: [
          '21 interactive activities across 3 live browser-based teaching tools',
          'Prompt Lab (5 exercises), Prompt Studio (8 missions), and Model Match (8 scenarios)',
          'Used live in university applied AI courses',
          'Zero student friction: runs straight in the browser with no setup',
        ],
      },
    },
    area: 'ai',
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
      en: 'A hackathon prototype that reads PDF utility bills and generates interactive UI views on the fly with agents via A2UI and CopilotKit, turning static documents into queryable insight.',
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
    area: 'ai',
  },
];

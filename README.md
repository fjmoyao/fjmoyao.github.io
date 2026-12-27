# Francisco Moya

Barequero de datos e IA · Quibdó, Chocó. Lead Analytics Consultant at Aimpoint Digital, Applied AI Lecturer at Universidad de los Andes (former lecturer at EAFIT nodo), Co-founder & CTO of The Network Community, PyCon Colombia 2026 workshop speaker, and creator of `@frankai.lab`.

[Portfolio](https://fjmoyao.github.io/) · [Instagram (@frankai.lab)](https://www.instagram.com/frankai.lab/) · [YouTube Shorts](https://www.youtube.com/@FrankAILab/shorts) · [LinkedIn](https://www.linkedin.com/in/francisco-javier-mortiz/) · [Medium](https://medium.com/@frankj.mortiz) · [GitHub](https://github.com/fjmoyao)

## Featured work

- **[Language & stress](https://fjmoyao.github.io/en/projects/lenguaje-y-estres/)**: MSc thesis comparing classic models, fine-tuned RoBERTa, and Llama 3 on the same 355 held-out posts ([notebooks](https://github.com/fjmoyao/depression_detection)).
- **[Air traffic in Colombia](https://fjmoyao.github.io/en/projects/trafico-aereo-colombia/)**: open Aerocivil data, 15 spreadsheet schemas unified into one table with Polars and PostgreSQL ([code](https://github.com/fjmoyao/air.traffic.trends-CO)).
- **[Museo Vivo del Pacífico](https://fjmoyao.github.io/build-day-museo-pacifico/)**: interactive 3D pocket museum of Afro-Colombian and Indigenous Pacific heritage in Three.js with synthesized Web Audio and phone sensors (mic, touch, accelerometer).
- **[The Network Community](https://thenetwork.community/)**: Co-founder & CTO — bilingual public directory for discovering real communities by city and interests (React Router, TypeScript, Supabase, Cloudflare Workers).
- **Frank Studio**: private multitrack desktop video editor built in Tauri, Rust, React, and FFmpeg to visually control AI editing skills for `@frankai.lab` videos (works in tandem with Escucha).
- **[Escucha](https://github.com/fjmoyao/escucha)**: local-first Whisper transcription and pyannote speaker diarization exporting TXT/SRT subtitles in tandem with Frank Studio.
- **Laboratorio de IA / AI Practice Lab**: open interactive classroom tools — [Prompt Lab](https://fjmoyao.github.io/prompt-lab/estudiante.html), [Prompt Studio](https://fjmoyao.github.io/prompt-studio/estudiante.html), and [Model Match](https://fjmoyao.github.io/model-match/estudiante.html).
- **[Kana](https://github.com/fjmoyao/Kana)**: hackathon prototype for PDF utility-bill parsing and agent-generated interactive UI (Next.js, CopilotKit, A2UI).

## Speaking, Teaching & Writing

- **PyCon Colombia 2026** — [Workshop](https://2026.pycon.co/talks/55/) · [Speaker profile](https://2026.pycon.co/speakers/francisco-javier-moya-ortiz/)
- **Universidad de los Andes** — Adjunct Lecturer, Continuing Education (*Mastering Artificial Intelligence: Beyond ChatGPT*, 2026)
- **Universidad EAFIT · nodo** — Adjunct Lecturer, Python & Data Analysis with AI (2025)
- **Medium** — [Soaring in Data](https://medium.com/@frankj.mortiz/soaring-in-data-exploring-the-airline-market-in-colombia-7068fd0f255f) · [YOLO-NAS](https://medium.com/@frankj.mortiz/yolo-nas-el-nuevo-estado-del-arte-en-detecci%C3%B3n-de-objetos-4f50f4a4e922) · [Más allá de la linealidad](https://medium.com/@frankj.mortiz/m%C3%A1s-all%C3%A1-de-la-linealidad-943f324bd787)

## Site Architecture

Built with [Astro](https://astro.build) and deployed to GitHub Pages via `.github/workflows/deploy.yml`. Spanish lives at the root (`/`) and English under `/en/`.

- `src/data/`: structured bilingual content (`projects.ts`, `speaking.ts`, `writing.ts`, `courses.ts`, `services.ts`, `profile.ts`).
- `src/views/`: shared views for both languages (`Home`, `Projects`, `ProjectDetail`, `Services` [Videos & Talks], `Writing`, `Classroom`, `Course`, `About`).
- `src/components/Outlier.astro` & `src/lib/stats.ts`: the interactive correlation piece on the home page (Pearson and Spearman computed live).
- `src/data/stress-eval.ts`: thesis evaluation counts behind the false-alarm chart and the model grid, with their source notebooks.
- `src/config.ts`: social profiles and contact configuration.
- `public/images/` & `public/media/`: web-optimized portraits, project screenshots, and H.264 walkthrough videos.

### Design measures

Defined as variables in `src/styles/global.css`; use them instead of new values.

- **Type scale**: 12, 14, 16, 20, 24, 32, 40, 56, 72, 96 px (`--t-xs` to `--t-6xl`). Fluid roles `--h1`, `--h2`, `--h3` and `--lead` start and end on a step. The footer "Hablemos" is the one deliberate exception.
- **Spacing**: multiples of 8, with 4 and 12 for small gaps and 44 px as the minimum touch target.
- **Hierarchy**: the 96 px title is only for the home page. Inner pages stop at 72 px so the work shows on the first screen, with one filled button per block.
- **Glass**: only the sticky nav bar (88% background, 20 px blur). Cards, tables and menus stay solid. The light sits behind the home portrait and nowhere else.

### Classroom (`Aula`) Roadmap

All three interactive learning apps (`Prompt Lab`, `Prompt Studio`, `Model Match`) are currently open for anyone to launch directly in the browser with local progress tracking. Future cohort-code gating for private university/corporate groups is planned on **Firebase**.

```bash
npm install
npm run dev
npm run build
```

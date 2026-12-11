# Francisco Moya

Lead Analytics Consultant at Aimpoint Digital. Applied AI, data products, analytics consulting, and teaching.

[View portfolio](https://fjmoyao.github.io/) · [LinkedIn](https://www.linkedin.com/in/francisco-javier-mortiz/) · [GitHub](https://github.com/fjmoyao)

## Selected work

- Frank Studio: private multitrack desktop video editor.
- [The Network Community](https://thenetwork.community/): a public, bilingual community directory with organizer submissions and staff review.
- NAEMA: private solar-platform work with customer and administration interfaces.
- [Kana](https://github.com/fjmoyao/Kana): a hackathon prototype for PDF utility-bill parsing and agent-generated views.
- [Escucha](https://github.com/fjmoyao/escucha): local-first transcription and speaker diarization, with optional cloud-based Claude.
- Teaching tools: [Prompt Lab](https://fjmoyao.github.io/prompt-lab/estudiante.html), [Prompt Studio](https://fjmoyao.github.io/prompt-studio/estudiante.html), and [Model Match](https://fjmoyao.github.io/model-match/estudiante.html).
- [Language and stress research demo](https://github.com/fjmoyao/stress-detection-streamlit): RoBERTa text classification, not a diagnostic tool.

## Background

- Aimpoint Digital since July 2024; current role: Lead Analytics Consultant.
- IFCO Systems, Data Analyst, June 2023 to July 2024.
- Koggi Technologies, Data Analyst, October 2021 to June 2023.
- Teaching: Universidad de los Andes Continuing Education (2026), EAFIT nodo (2025), and Correlation One (Teaching Assistant, March to June 2022).
- MSc in Data Science and Analytics, EAFIT, 2021 to 2024.
- Biomedical Engineering, Universidad de los Andes, 2016 to 2021.

## Site

Built with [Astro](https://astro.build) and deployed to GitHub Pages by `.github/workflows/deploy.yml` (Pages source must be set to "GitHub Actions"). Spanish lives at the root and English under `/en/`.

- `src/data/`: projects, services, courses, and profile, each in both languages.
- `src/views/`: one view per page, shared by both languages; `src/pages/` only maps URLs to views.
- `src/config.ts`: contact links and the Supabase connection used by the Classroom.

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

### Classroom (Aula)

**Pending: the access gate is not connected yet.** The pages and the code form are built, but `SUPABASE_URL` and `SUPABASE_KEY` in `src/config.ts` are empty, so each course page shows an "access is being set up" notice instead of the form. To finish it later:

1. Choose where the data lives. The Supabase organization is at its limit of two free projects, so either reuse an existing project, free a slot, or upgrade the plan.
2. Run `supabase/schema.sql` there.
3. Insert the course row with its code and content (see the comments at the end of that file).
4. Put the project URL and publishable key in `src/config.ts`.
5. Remove the direct tool links from the "Aprender IA, practicando" project card (`links` in `src/data/projects.ts`), so students enter through the Classroom.

How it is meant to work: the course catalogue is public. The material of each course is stored in Supabase, not in this repository, and is returned by the `get_course_content` function only when the course code matches. `supabase/schema.sql` has the table, the function, and how to add a course. Never commit a course code.

The hero star field is drawn on a canvas. Project illustrations are conceptual diagrams, not product screenshots. Manrope and Fraunces are self-hosted through Fontsource under the SIL Open Font License. Earlier project media is kept in `public/images/`.

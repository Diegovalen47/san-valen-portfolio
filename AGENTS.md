# AGENTS.md

Personal portfolio of Valentín Osorio. Static site built with Astro 5, Tailwind CSS 3, Flowbite and DaisyUI. Deployed automatically on every push to `master`.

## Commands

Package manager: **pnpm** (`pnpm-lock.yaml`). Node **22** (`.nvmrc`, also read by Netlify); Playwright needs Node 20+.

| Task | Command | Notes |
| --- | --- | --- |
| Install | `pnpm install` | |
| Dev server | `pnpm dev` | http://localhost:4321 (redirects by browser language). Live CV preview at `/cv/en/` and `/cv/es/` |
| Build | `pnpm build` | Runs `astro check`, `astro build` into `dist/`, then `pnpm cv` |
| CV PDFs | `pnpm cv` | Installs Chromium (headless shell) if missing and prints `dist/cv/Valentin_Osorio_CV_{EN,ES}.pdf`. Needs an existing `dist/` |
| Preview build | `pnpm preview` | Serves `dist/`, including the PDFs, so the CV viewer works |

The CV viewer shows an error state in `pnpm dev` because the PDFs only exist after a build; use `pnpm build && pnpm preview` to test it.

There is no test suite. Verify changes with `pnpm build` (must report `0 errors`) and by checking both `/en/` and `/es/` in the dev server.

## Structure

```text
src/
├── data/             # Single source of truth for content: profile, experiences, skills
├── pages/            # index.astro (redirect), en/index.astro, es/index.astro, cv/[lang].astro (printable CV)
├── layouts/          # Layout.astro: <head>, SEO meta, Navbar, Footer, global scripts
├── components/
│   ├── sections/     # One component per page section (Hero, Experiencie, Projects, Skills, About, Contact)
│   └── icons/        # Inline SVG icon components
├── i18n/
│   ├── ui.ts         # UI strings keyed by language (en, es)
│   ├── utils.ts      # getLangFromUrl, useTranslations
│   └── translations/ # Extra string groups spread into ui.ts
├── utils/            # Framework-agnostic helpers (e.g. duration.ts)
└── assets/           # Images, project screenshots, skills/*.svg logos
```

## Conventions

- **Content lives in `src/data/` and `src/i18n/ui.ts`.** The website and the CV both read from them, so edit content there and never in the CV page. The CV summary is `about.info_1`.
- **CV:** `src/pages/cv/[lang].astro` replicates the original Google Docs template (8.5in x 13in, Arimo, blue headings) and must stay on one page; `scripts/generate-cv.mjs` warns when it overflows. `CvViewer.astro` (rendered once in `Layout.astro`) shows the PDF with PDF.js, lazy-loaded on the first click of any `ViewCvButton`.
- **Bilingual content is mandatory.** Every user-facing string exists in both `en` and `es`. Short UI strings live in `src/i18n/ui.ts`; section data (experiences, skills) lives in `src/data/` as `{ en, es }` objects; projects still live inline in `Projects.astro`.
- **Language resolution:** components call `getLangFromUrl(Astro.url)` and `useTranslations(lang)`; never hardcode a language.
- **Default language and theme:** `/` redirects to the language saved by the picker (`localStorage.lang`), then the first supported `navigator.languages` entry, then English. The theme uses `localStorage.color-theme` if the toggle was used, otherwise `prefers-color-scheme`.
- **Link previews:** `public/og-{en,es}.png` (1200x630) are rendered by `node scripts/generate-og.mjs`; re-run it after changing the role or tagline.
- **Experience entries** (`src/data/experiences.ts`, rendered by `ExperienceItem.astro`) are company entries ordered newest first: `link`, `logo` (company icon in `src/assets/companies/`), `company`, `description` (what the company or product does, never the role) and `positions`. Each position has `role`, `time`, `description` (the role's responsibilities, one sentence), `startDate`, optional `endDate`, `bulletPoints` and `technologies`. Promotions are extra positions in the same company, newest first. The website always shows the company with its total tenure and its positions as a nested timeline, even when there is only one; the CV shows them under one company header with a single combined tools line. Every company after the first shows only its first bullet per position and folds the rest behind "Show more". Bullet points are one sentence: action verb + what was built + measurable impact.
- **Job durations:** set each position's `startDate` (and `endDate` for past roles) as `"YYYY-MM"` and leave the duration out of `time`. It is computed LinkedIn-style (both start and end months count) with `src/utils/duration.ts`; entries without `endDate` count up to today.
- **Dynamic dates:** the site is static, so values computed at build time go stale. Elements with `data-duration-start` / `data-years-since` are refreshed on the client by `refreshDynamicDates()` in `Layout.astro`. Reuse these attributes instead of adding new date logic.
- **Technology stack** (`src/data/skills.ts`, rendered by `SkillsList.astro`) is an ordered list of categories (Languages, Frontend, Backend, Database, DevOps & Cloud, Testing, CI/CD, Tools), each with a `titleKey`, optional `descriptionKey` and its `skills`. Each skill needs a colored SVG in `src/assets/skills/` (devicon originals work well). The "Daily drivers" row at the top is `coreSkillNames` in the same file; names must match a skill in a category. The same list closes the first About paragraph and the CV summary (`about.stack` + `coreSkillList()`).
- **Styling:** Tailwind utility classes with `dark:` variants for every color. Component-specific CSS goes in a scoped `<style>` block.
- Code, comments and commit messages in English.

## Git workflow

- Work on a feature branch created from `master`, then open a PR with `gh pr create` and merge it with a merge commit (`gh pr merge --merge`).
- Use Conventional Commits (`feat(scope):`, `fix(scope):`, `chore:`, `docs:`) and keep commits scoped to one concern.
- **Merging into `master` triggers a production deployment.** Build and check locally before merging.

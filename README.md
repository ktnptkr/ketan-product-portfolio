# Ketan Patkar — Product Leadership Portfolio

A minimal, responsive portfolio for showcasing product leadership, BFSI transformation experience, business problem-solving and prototype explorations.

## What is included

- Balanced homepage with profile positioning, career highlights and selected product work
- Work index and individual case-study pages
- Case-study structure: problem, envisaged solution, quantified benefits, video walkthrough and prototype link
- "Who is Ketan Patkar" profile page
- "How to reach me" contact page
- Responsive design for desktop and mobile
- Static export, so no server or database is required for the initial version

## Important before publishing

This repository is a starter portfolio populated with editable example content. Before making it public:

1. Check every career metric and description against your approved resume.
2. Replace `YOUR_EMAIL@example.com` and `YOUR-LINKEDIN` in `app/contact/page.tsx`.
3. Replace placeholder Loom/video and prototype URLs in `lib/projects.ts`.
4. Remove any project you do not want to publish, or replace it with your actual project.
5. Keep quantified benefits clearly labelled as historical results, externally researched figures, calculated estimates or hypotheses.
6. Do not publish confidential employer information, internal documents, customer data, credentials or proprietary source code.

## Run locally

Requirements: Node.js 18.17+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Create a production build:

```bash
npm run build
```

The static site is generated in the `out/` folder.

## Deploy to GitHub + Vercel

1. Create a new GitHub repository, for example `ketan-product-portfolio`.
2. Upload or push this project to the repository.
3. Sign in to Vercel and import the GitHub repository.
4. Select Next.js as the framework.
5. Use `npm run build` as the build command. The static export is configured in `next.config.mjs`.
6. Deploy. Vercel will provide a free `*.vercel.app` URL if your use complies with its current plan terms.

### Alternative: GitHub Pages

This project uses Next.js static export. You can publish the generated `out/` directory with GitHub Pages. For a straightforward setup, use a GitHub Actions workflow to build the project and publish `out/`. If deploying under a repository subpath rather than a custom domain, configure `basePath` and `assetPrefix` in `next.config.mjs`.

## Zero-cost architecture

The initial portal intentionally uses local TypeScript data in `lib/projects.ts`; Supabase is not required. This avoids database setup, secrets and operational overhead for a portfolio that changes occasionally.

Suggested free-tier options (check current terms and quotas before deployment):
- GitHub: repository and version control
- GitHub Pages: static hosting alternative
- Vercel Hobby: deployment for eligible personal, non-commercial use
- Supabase Free: optional future project database; not required for this version

A professional job-search portfolio may not qualify for every provider's free personal-use tier. Review provider terms before relying on a free plan. Do not enter payment details or upgrade if the goal is strictly zero out-of-pocket spend.

## Add or edit a project

Edit `lib/projects.ts`. Each project has fields for:
- `problemTitle`, `problem`, `gap`
- `solutionTitle`, `solution`, `features`
- `benefitIntro`, `benefits`, `impactDisclaimer`
- `videoUrl`, `videoDescription`
- `demoUrl`, `demoTitle`, `demoNote`
- `implementationNote`
- `repoUrl`

Create a new object with a unique `slug`. The project detail page is generated automatically from this data.

## Optional Supabase later

For the current portfolio, static project data is simpler and safer. Add Supabase only if you later need a protected admin workflow, dynamic publishing, analytics or a contact form. Never expose a Supabase service-role key in browser code. If you use Supabase in a public frontend, only expose the anon/publishable key and enable Row Level Security for all relevant tables.

## Project status language

Use clear labels:
- **Concept** — product idea and business case; no working application yet.
- **Prototype** — working demonstration, often using sample or simulated data.
- **Integrated** — specific external service integrations have been implemented and tested.
- **Production** — genuinely deployed and operated in a production environment.

A working front-end demo is not evidence of production readiness. Be precise about what is simulated, mocked, sample data or actually connected.

## Suggested next improvements

- Add a real Loom walkthrough and demo URL for each flagship project.
- Add a downloadable, current resume PDF.
- Add a custom domain only if you already own one; otherwise keep the free deployment URL.
- Add basic privacy-friendly analytics only if needed and within a free tier.


## Build Lab content

Build Lab entries are managed in `lib/lab-projects.ts`. To add a project:

1. Add one object to the `labProjects` array.
2. Give it a unique URL-safe `slug` (for example, `loan-readiness-checker`).
3. Add the title, category, status, one-line summary, problem, hypothesis, tools, build type, product decisions and next tests.
4. Set `demoUrl` to the public prototype URL. Leave it empty until the demo is actually deployed; the interface will show a clear not-yet-published state.
5. Optionally set `linkedinUrl` to the specific LinkedIn post. If left empty, the page shares its own URL through LinkedIn's share dialog.
6. Choose one of the existing `visual` classes (`lab-art-agenda`, `lab-art-cricket`, `lab-art-finance`) or add a new visual class in `app/globals.css`.

The `/lab` listing and `/lab/[slug]` detail page are generated from this data. Each detail route also gets a project-specific 1200×630 Open Graph image for social sharing. Selected Work detail routes use the same pattern from `lib/projects.ts`.

## Site details to configure before publishing

Edit `lib/site.ts` and replace `email` and `linkedin` with the exact public contact details you want to share. The canonical deployment URL is configured there as `url`; keep it aligned with your Vercel production domain.

## Local development and deployment

```bash
npm install
npm run dev
```

The project uses Vercel's native Next.js deployment (server-enabled output) to support generated, project-specific Open Graph image routes. Do not add `output: "export"` to `next.config.mjs`. Build locally with `npm run build`, then deploy the connected GitHub repository through Vercel.

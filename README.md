# Saleh Mohamed Abdelgaber — Personal Portfolio

Personal portfolio website for **Saleh Mohamed Abdelgaber** (`.NET Backend Developer | AI Applications & Automation`), built with **Angular 22**, **TypeScript**, **SCSS**, and **Angular SSR / Prerendering**.

**Live Site**: [salehmohamed99.github.io](https://salehmohamed99.github.io/)

## Features

- **Dark / Light Theme Toggle** — Defaults to an obsidian neon-green glassmorphism dark theme (`#050505` / `#00FF00`) with a smooth switch to a high-contrast emerald light theme (`#F8FAFC` / `#16A34A`), persisted in `localStorage`.
- **Bilingual Support (EN / AR)** — Full English (`LTR`) and Arabic (`RTL`) content with logical CSS properties, `IBM Plex Sans Arabic` typography, and dynamic document titles.
- **Interactive Particle Background** — Theme-aware, SSR-safe HTML5 `<canvas>` particle network that reacts to mouse movement and respects `prefers-reduced-motion`.
- **Fixed Glassmorphic Navbar** — Terminal-prompt brand logo (`saleh@dotnet:~/portfolio`), icon-labeled navigation links, language/theme toggles, and a responsive mobile drawer.
- **Featured Projects & Case Studies** — Six documented projects (`FurniMind AI`, `Al Eman Grocery`, `WhatsApp commerce`, `AI agents`, `Odoo ERP`, and `Smart Attendance System`) with a quick-preview modal drawer and dedicated prerendered `/projects/:id` case study pages.
- **Categorized Technical Skills** — Five skill categories with **Devicon** and **Font Awesome 6** icons, plus hover contrast adaptation for both themes.
- **Experience vs. Training Separation** — Clearly distinguishes professional freelance/employment roles from intensive ITI training.
- **Downloadable CV** — Direct download linked to `public/files/Saleh_Mohamed_Abdelgaber_Master_CV.pdf`.
- **SEO & Accessibility** — Open Graph / Twitter metadata, JSON-LD `Person` structured data, skip link, semantic landmarks, focus outlines, and custom `SM` SVG/ICO favicons.

## Routes

All routes are statically prerendered via `@angular/ssr`:

- `/` — Main single-page showcase (Hero, Impact Metrics, About, Core Capabilities, Featured Case Studies, Experience & Training, Tech Stack & Tools, More Projects, How I Work, Education & Languages, Contact)
- `/about` — Full narrative, values, experience timeline, skills, education, credentials, and languages
- `/projects` — Filterable catalog of all 6 projects (`.NET & Backend`, `AI & Automation`, `ERP & Systems`)
- `/projects/:id` — Individual case study pages:
  - `/projects/furnimind-ai`
  - `/projects/al-eman-grocery`
  - `/projects/whatsapp-commerce`
  - `/projects/ai-agents`
  - `/projects/odoo-erp`
  - `/projects/smart-attendance-system`
- `/services` — Core capabilities, deliverables, and engineering approach
- `/contact` — Direct contact channels, CV download, and `mailto:` inquiry form

## Project Structure

```text
public/
  favicon.svg / favicon.ico              # Custom SM monogram tab icons
  files/
    Saleh_Mohamed_Abdelgaber_Master_CV.pdf
src/
  index.html                             # SEO meta tags, JSON-LD, Google Fonts, Devicon & FA6
  styles.scss                            # Design tokens (light/dark), shared glass/card/badge styles
  app/
    app.routes.ts                        # Client routes
    app.routes.server.ts                 # SSR prerender configuration & PROJECT_IDS
    core/
      models/portfolio.models.ts         # TypeScript interfaces for centralized content
      data/
        portfolio.config.ts              # Social links, CV path, location metadata
        portfolio-data.en.ts             # English portfolio content
        portfolio-data.ar.ts             # Arabic portfolio content
      services/
        language.service.ts              # EN/AR signal state, dir/lang & title updates
        theme.service.ts                 # Dark/Light signal state & persistence
    layout/
      navbar/                            # Fixed terminal-style header, toggles, mobile menu
      footer/                            # Social icons, links, CV download, back-to-top
    shared/components/particle-canvas/   # Interactive theme-aware background canvas
    features/
      home/                              # Hero + complete landing showcase
      projects/                          # Filterable projects catalog
      project-detail/                    # Individual /projects/:id case study view
      case-study-modal/                  # Slide-over quick preview drawer
      about/                             # Background, experience, skills, credentials
      services/                          # Offerings & engineering principles
      contact/                           # Direct channels & inquiry form
```

## Updating Content

All copy and metadata live in centralized TypeScript files:

- **Links, email, location, CV path**: Edit `src/app/core/data/portfolio.config.ts` (and set `certificatesUrl` once verified).
- **CV PDF file**: Replace `public/files/Saleh_Mohamed_Abdelgaber_Master_CV.pdf`.
- **Bio, metrics, experience, skills, education**: Update `src/app/core/data/portfolio-data.en.ts` and `src/app/core/data/portfolio-data.ar.ts` (schema defined in `src/app/core/models/portfolio.models.ts`).
- **Adding a new project**: Add the entry to `projects` in both `portfolio-data.en.ts` and `portfolio-data.ar.ts`, then add its `id` to `PROJECT_IDS` in `src/app/app.routes.server.ts` so it is included in static prerendering.

## Tech Stack

- **Framework**: Angular 22 (standalone components, signals, `@angular/ssr`)
- **Language & Styling**: TypeScript 6, SCSS (CSS custom properties for theming & RTL support)
- **Icons & Fonts**: Devicon, Font Awesome 6 Free, Poppins, Inter, JetBrains Mono, IBM Plex Sans Arabic
- **Testing**: Vitest (`ng test`)

## Getting Started

```bash
npm install
npm start
```

Open `http://localhost:4200/` in your browser. The dev server reloads automatically on changes.

## Commands

| Command | Description |
| :--- | :--- |
| `npm start` | Start local Angular dev server (`http://localhost:4200/`) |
| `npm run build` | Build production bundle and prerender all 11 static routes into `dist/` |
| `npm run serve:ssr:saleh-portfolio` | Run the built SSR Node/Express server |
| `npm test` | Run unit tests with Vitest |

## Deployment (GitHub Pages)

Automated deployment is configured in `.github/workflows/deploy.yml` for the root domain **`https://salehmohamed99.github.io/`**:

1. Rename the GitHub repository to `salehmohamed99.github.io` (public) and update your local remote:
   ```bash
   git remote set-url origin https://github.com/salehmohamed99/salehmohamed99.github.io.git
   ```
2. Push to `main`:
   ```bash
   git add .
   git commit -m "Configure GitHub Pages deployment"
   git push -u origin main
   ```
3. In GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

Every push to `main` builds and prerenders all 11 static routes, adds `.nojekyll` and `404.html`, and deploys automatically.

## Contact

- **Email**: [salehmohamed.official01@gmail.com](mailto:salehmohamed.official01@gmail.com)
- **GitHub**: [github.com/salehmohamed99](https://github.com/salehmohamed99)
- **LinkedIn**: [linkedin.com/in/saleh-mohamed-567305220](https://linkedin.com/in/saleh-mohamed-567305220)

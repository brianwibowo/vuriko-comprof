# Vuriko Company Profile

Static company profile site built with [Astro](https://astro.build/).

## Tech Stack

- **Framework:** Astro 5 (static site generation)
- **Language:** TypeScript
- **Styling & UI:** Original Bootstrap theme, GSAP, Swiper and Font Awesome Pro
- **Deployment:** Docker (Node 22 Alpine build stage + Nginx Alpine serve stage)

## Development

```sh
npm install
npm run dev
npm run build
npm run preview
```

## Updating the Indonesian website

- Edit company information, contacts, team members, and navigation in `src/data/studio.ts`. The company registration details appear in `src/pages/contact-2.astro`.
- Edit service descriptions, technologies, and delivery stages in `src/data/services.ts`.
- Keep the original order of the 14 projects in `src/data/projects.ts`. Existing URLs and related service links use their one-based numbers in the company profile. For example, project 3 uses `/portfolio-details-3/`.
- The original theme, motion scripts, and imagery are under `public/assets/`. Shared assets load in `src/layouts/BaseLayout.astro`. The Vuriko palette and company profile images are under `public/profil/`. Update `public/sitemap.xml` when adding or renaming public routes.
- The contact form opens an editable WhatsApp draft. Visitors send their messages in WhatsApp.
- The additional guides, FAQs, project planner, and presentation variants remain in the source tree. `src/middleware.ts` redirects their old URLs to the relevant company profile pages. Keep redirects out of navigation, search results and the sitemap.

## Configuration

Set the `SITE_URL` environment variable to configure the canonical site URL used by Astro (defaults to `https://vuriko.id`):

```sh
SITE_URL=https://vuriko.id npm run build
```

## Deployment (cPanel Shared Hosting & Docker / Nginx)

- **cPanel / Shared Hosting:** Run `npm run build`, then upload the contents of `dist/` (including `.htaccess`) to the document root of `vuriko.id`. Preserve the hosting provider’s local directives in `.htaccess`.
- **Docker / Nginx:** The repository includes a `Dockerfile` and `nginx.conf`. Nginx serves the static build from `dist/`, redirects legacy `.html` URLs to clean URLs, and serves the custom `404.html` page.

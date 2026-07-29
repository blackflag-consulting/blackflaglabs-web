# Black Flag Labs — Website

One-page marketing and contact site for Black Flag Labs S.L., a cloud
infrastructure and DevOps consultancy.

Built with React 19, TypeScript, Vite and Tailwind CSS v4. Deployed to GitHub
Pages by GitHub Actions.

## Getting started

```bash
npm install
npm run dev
```

## Scripts

| Script                 | Purpose                                        |
| ---------------------- | ---------------------------------------------- |
| `npm run dev`          | Start the Vite dev server with hot reload      |
| `npm run build`        | Typecheck with `tsc -b`, then build to `dist/` |
| `npm run preview`      | Serve the production build locally             |
| `npm run lint`         | Run ESLint                                     |
| `npm run lint:fix`     | Run ESLint and apply fixes                     |
| `npm run format`       | Format everything with Prettier                |
| `npm run format:check` | Verify formatting without writing (used by CI) |

## Project structure

```
src/
  App.tsx                     page composition and skip link
  index.css                   Tailwind import, design tokens, base styles
  data/content.ts             all site copy and configuration
  hooks/
    useReveal.ts              IntersectionObserver-based scroll reveal
    useScrolled.ts            tracks scroll position for the sticky header
  components/
    Reveal.tsx  Section.tsx   shared layout and animation primitives
    Navbar.tsx  Hero.tsx  Services.tsx  Technologies.tsx
    About.tsx   Contact.tsx   Footer.tsx
    illustrations/            hand-authored SVG hero graphic and backdrop
    icons/                    service, cloud platform, brand and social icons
```

## Editing content

Nearly all copy lives in [src/data/content.ts](src/data/content.ts) — the
sections render from it, so there is no need to touch markup for a wording
change.

To change the **contact email**, edit `site.contactEmail`. It is used in two
places automatically: the contact form's `mailto:` link and the address shown
below the form.

To change the **social links**, edit `site.social`. Only GitHub is shown in the
footer; adding another key there plus an entry in `socialLinks` in
[src/components/Footer.tsx](src/components/Footer.tsx) is all a new profile
needs.

## How the contact form works

The form has no backend. It validates on the client, then opens the visitor's
email client with a prefilled `mailto:` message to `site.contactEmail`. The
address is also rendered as a plain link below the form, so it still works if
JavaScript fails or the visitor has no mail client configured.

If you later want messages delivered to an inbox without the visitor's mail
client involved, swap the `mailto:` redirect in
[src/components/Contact.tsx](src/components/Contact.tsx) for a POST to a form
service such as Formspree or a serverless function.

## Deployment

Pushes to `main` are built and published to GitHub Pages by
[.github/workflows/deploy.yml](.github/workflows/deploy.yml). Pull requests are
validated by [.github/workflows/ci.yml](.github/workflows/ci.yml), which runs
lint, format and build checks but does not deploy.

The repository must have **Settings → Pages → Source** set to
**GitHub Actions** (a one-time manual step).

You can also trigger a deploy by hand from the Actions tab, since the workflow
listens for `workflow_dispatch`.

### Site URL configuration

GitHub Pages serves project sites from a subpath, which would break absolute
asset URLs. The path is therefore configurable in [.env](.env), read by
[vite.config.ts](vite.config.ts) via `loadEnv` (Vite resolves `base` before it
loads env files, so it cannot be picked up automatically):

- `VITE_BASE_PATH` — path the site is served from, becomes Vite's `base`
- `VITE_SITE_URL` — absolute URL, substituted into the canonical and Open Graph
  tags in [index.html](index.html) as `%VITE_SITE_URL%`

Neither is a secret; both are inlined into the built output and committed.

### Switching to the blackflaglabs.com custom domain

1. In [.env](.env), set:

   ```
   VITE_BASE_PATH=/
   VITE_SITE_URL=https://blackflaglabs.com/
   ```

2. Add a `public/CNAME` file containing only `blackflaglabs.com`.
3. Point DNS at GitHub Pages: `ALL`/`ANAME`/`ALIAS` or four `A` records for the
   apex domain, plus a `CNAME` for `www` pointing at
   `blackflag-consulting.github.io`.
4. In **Settings → Pages**, enter the custom domain and enable
   **Enforce HTTPS** once the certificate has been issued.

Note that `public/robots.txt` is only honoured by crawlers when served from a
domain root, so it takes effect after this switch rather than on the default
project URL.

## Accessibility and performance notes

- Scroll reveals are skipped entirely for visitors with
  `prefers-reduced-motion: reduce`, who see content in its final state, and the
  same media query disables smooth scrolling and transitions.
- The form reports validation errors with `aria-invalid` and `aria-describedby`,
  and announces submission status through a `role="status"` live region.
- Inter is self-hosted through `@fontsource-variable/inter` and split by script,
  so no request goes to a third-party font CDN.
- There are no raster images: every graphic is an inline SVG.

## Possible follow-ups

- Add an Open Graph image. `og:image` is deliberately omitted rather than
  pointing at a file that does not exist; once a 1200x630 PNG is added to
  `public/`, reference it as `%VITE_SITE_URL%og-image.png` and switch
  `twitter:card` to `summary_large_image`.
- Add a branch protection rule on `main` requiring the CI check to pass, which
  turns the pull request gate from advisory into blocking.

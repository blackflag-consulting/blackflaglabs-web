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
    useScrolled.ts            tracks scroll position for the sticky header
  components/
    Section.tsx               shared section layout
    Navbar.tsx  Hero.tsx  Services.tsx  Technologies.tsx
    About.tsx   Contact.tsx   Footer.tsx
    illustrations/            hand-authored SVG hero graphic and backdrop
    icons/                    service, brand and social icons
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

### Custom domain (blackflaglabs.net)

The site is published at **blackflaglabs.net**. Domain configuration lives in
two places:

- [.env](.env) — `VITE_BASE_PATH=/` and `VITE_SITE_URL=https://blackflaglabs.net/`
- [public/CNAME](public/CNAME) — contains only `blackflaglabs.net` (no file
  extension; GitHub Pages requires this exact filename)

## Accessibility and performance notes

- Smooth scrolling and transitions are disabled for visitors with
  `prefers-reduced-motion: reduce`.
- The form reports validation errors with `aria-invalid` and `aria-describedby`,
  and announces submission status through a `role="status"` live region.
- Inter is self-hosted through `@fontsource-variable/inter` and split by script,
  so no request goes to a third-party font CDN.
- Page graphics are inline SVG; raster assets are limited to social previews and
  install/touch icons, so they are not part of the normal page payload.

## Production checklist

The repository ships the origin-controlled production files: `robots.txt`,
`sitemap.xml`, `.well-known/security.txt`, a custom `404.html`, favicon/app
icons, a web app manifest and Open Graph/Twitter metadata.

The remaining settings belong at the Cloudflare edge because GitHub Pages does
not expose response-header or protocol configuration:

1. Proxy the apex DNS record through Cloudflare and keep **Always Use HTTPS**
   enabled.
2. Under **Speed → Settings → Protocol Optimization**, enable **HTTP/3**.
3. Under **Speed → Settings → Content Optimization**, enable **Early Hints**.
4. Keep Cloudflare compression enabled. Its default chooses the best supported
   encoding for the plan and browser; a Compression Rule can explicitly prefer
   Zstandard, Brotli and then Gzip if needed.
5. Under **SSL/TLS → Edge Certificates**, enable HSTS only after confirming the
   apex and every included subdomain work permanently over HTTPS. Start with a
   short max age; do not enable `includeSubDomains` or preload until every
   subdomain is covered.
6. Add a response-header Transform Rule for all requests with:

   ```text
   Content-Security-Policy: default-src 'self'; base-uri 'self'; connect-src 'self'; font-src 'self'; form-action 'self'; frame-ancestors 'none'; img-src 'self' data:; object-src 'none'; script-src 'self' 'sha256-so+RvPWvywRBqpzG7JbKvMgcrlEicSm8vo0GDDGCSXs='; style-src 'self'; upgrade-insecure-requests
   Permissions-Policy: accelerometer=(), autoplay=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()
   Referrer-Policy: strict-origin-when-cross-origin
   X-Content-Type-Options: nosniff
   X-Frame-Options: DENY
   ```

   Test the CSP as `Content-Security-Policy-Report-Only` first. Its hash permits
   the inline Organization JSON-LD in `index.html`; regenerate the hash after
   editing that block. If analytics is added, its script and collection origins
   must also be added to the CSP.

For search indexing, verify `blackflaglabs.net` in Google Search Console using
a DNS TXT record and submit `https://blackflaglabs.net/sitemap.xml`. Analytics
is intentionally not included until a provider and site/property ID are chosen;
adding tracking also requires an explicit privacy/cookie decision.

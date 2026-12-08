# lisa-scheler.de

Astro website foundation for Lisa Scheler. It uses Astro server rendering, Tailwind CSS 4, Storyblok, and the official Netlify adapter. Storyblok tokens are read on the server and are never sent to the browser.

## Local development

Requirements: Node.js 22.12 or newer and npm.

```powershell
npm install
Copy-Item .env.example .env
npm run dev
```

Add a Storyblok preview token to `.env` to see draft content. Without a token, `/` shows the setup page; other routes return 404. Useful commands:

```sh
npm run check
npm run build
```

The Storyblok Visual Editor requires an HTTPS preview URL. Use the Netlify Deploy Preview URL or an approved HTTPS development tunnel, then set it as the space's Visual Editor location. Set the home story's real path to `/`.

## Architecture

- `src/pages/[...slug].astro` fetches the page and optional global settings from Storyblok.
- `src/storyblok.ts` maps Storyblok technical component names to Astro renderers.
- `src/components/blocks/` contains the root page, global components, and reusable content blocks.
- `src/layouts/BaseLayout.astro` provides shared navigation fallback and SEO metadata.
- `src/styles/global.css` owns the design tokens, Tailwind import, and shared layout styles.
- `src/lib/` contains Storyblok API, image, URL, and presentation helpers.
- `storyblok/components.json` is the versioned schema reference for all Storyblok content types and blocks.
- `netlify.toml` configures the Netlify build command and publish directory.

Rendering is server-side to support live draft preview. The public token, preview token, and content API requests stay on the server. No client framework is hydrated; Storyblok's preview bridge is included only when `STORYBLOK_VERSION=draft`. Run `npm run dev` for local server-side rendering; Astro's Netlify adapter does not support `astro preview`.

## Storyblok setup

1. Create a Storyblok space in the EU region (or set the region matching the space).
2. Create the components and fields described in [`storyblok/components.json`](./storyblok/components.json). See [`storyblok/README.md`](./storyblok/README.md) for field and editor setup.
3. Add a root `page` story with slug `home`; create a `site_settings` story with slug `settings` and set its Visual Editor real path to `/settings/`.
4. Add a preview access token to local `.env`, set `STORYBLOK_VERSION=draft`, and open the site using an HTTPS URL configured in Storyblok's Visual Editor settings.
5. In production, use a public access token and `STORYBLOK_VERSION=published`. Configure a separate Netlify Deploy Preview environment with the preview token and `STORYBLOK_VERSION=draft`.

The global settings story is optional. When it is absent, the site uses a minimal Lisa Scheler header/footer. The `site_settings` fields support a Storyblok header, footer, contact information, and social links. Do not expose the preview token or put it in `PUBLIC_` variables.

### Draft/published behavior

`STORYBLOK_VERSION` is deployment configuration rather than a query parameter: draft content is not made public by adding a URL flag. The preview environment's `STORYBLOK_DELIVERY_API_TOKEN` must be a preview token. Production must use a public token and `published`. Draft pages include `noindex,nofollow`, `robots.txt` disallows crawling, and the draft sitemap is empty. These are indexing directives, not access control; enable Netlify Deploy Preview protection if unpublished content is confidential.

### Assets and newsletter/video

Storyblok image assets are served through its image service with responsive-width variants and WebP conversion where supported. Content images use lazy loading except for the Hero image. Video and podcast blocks expect direct media URLs; external embeds and newsletter collection are intentionally not wired until the providers and privacy requirements are chosen. The newsletter block links to a signup page managed by the selected provider.

## Netlify

Connect the repository to Netlify and use:

- Build command: `npm run build`
- Publish directory: `dist`
- Node.js: 22.12 or newer

Set `STORYBLOK_DELIVERY_API_TOKEN`, `STORYBLOK_REGION`, `STORYBLOK_VERSION`, and `SITE_URL` in the Netlify environment settings for both Deploy Previews and Production. Use the preview token and draft version only for Deploy Previews; use the public token and published version for Production. Do not connect a domain or publish until the preview has been reviewed.

No Netlify account, site, deployment, or domain has been created or changed as part of this setup.

## SEO and routes

- Page title and description use the Storyblok SEO fields with sensible defaults.
- Canonical URL, Open Graph, and Twitter card metadata are emitted by the shared layout.
- `/robots.txt` points crawlers to `/sitemap.xml`.
- `/sitemap.xml` queries Storyblok stories and includes stories whose root component is `page`.
- Unknown Storyblok blocks render a non-crashing fallback.
- Storyblok URLs use trailing slashes except for the home page.

Set `SITE_URL` to the canonical HTTPS origin for each production/preview environment. Avoid indexing the draft deployment.

## Checks

```sh
npm run check
npm run build
```

## Migration next steps

1. Create the Storyblok space and configure schemas, tokens, and the preview URL.
2. Review the existing WordPress site and inventory its URLs, copy, images, legal pages, and SEO metadata before migration.
3. Map each existing page to Storyblok blocks, then migrate and proofread content.
4. Review the final design tokens and components against Lisa's current brand and accessibility needs.
5. Connect a GitHub repository to Netlify, verify Deploy Previews, redirects/SEO, and mobile layouts, then schedule production cutover only after explicit approval.

# lisa-scheler.de

Astro website for Lisa Scheler using TypeScript, Tailwind CSS 4, Keystatic, and the Netlify adapter. Site content lives in versioned files under `src/content/`; Keystatic edits those files locally or through GitHub mode. Storyblok is no longer part of the runtime.

## Local editing

Requirements: Node.js 22.12 or newer and npm.

```powershell
npm install
Copy-Item .env.example .env
npm run dev
```

Open `http://localhost:4321/keystatic` to edit the local content. In local mode, saving writes to the working tree; review and commit those changes with Git. Add page entries in Keystatic and use `home` as the home page URL slug.

`npm run check` type-checks the project; `npm run build` makes the Netlify production build.

## Content and schemas

- `keystatic.config.ts` defines the pages collection, page block choices, and global settings singleton.
- `src/content/pages/` contains page entries. Each page has a title, optional SEO metadata, an Open Graph image, and reorderable content blocks.
- `src/content/site-settings.yaml` stores the shared header navigation and footer/contact/social details.
- `src/components/blocks/` contains the Astro renderers; `src/components/ContentBlock.astro` maps editable blocks to renderers.
- Rich text fields use Keystatic Markdoc. `src/components/MarkdocNode.astro` renders an allowlisted set of semantic elements and safe links without injecting raw CMS HTML.
- Images are stored under `public/images/`.

When changing editor fields, update `keystatic.config.ts`, the matching renderer and content types together. Keep layout, background, spacing, and image position as constrained selections; do not add free-form CSS fields.

## Local and hosted modes

`PUBLIC_KEYSTATIC_MODE=local` is intended for local development and stores edits on disk. Do not deploy the site in local mode as a hosted editing workflow.

For hosted content editing, set `PUBLIC_KEYSTATIC_MODE=github` on Netlify. The GitHub-backed editor writes content changes to `timmi-on-rails/lisa-storyblok`; each commit can trigger the normal Netlify build/deploy. In the deployed Keystatic UI, follow the GitHub App setup flow and grant it access to this repository. Add the generated `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`, and `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` to Netlify. Keep secrets server-side; only the app slug and mode are public. GitHub users also need write permission to the repository.

The default mode is local during development and GitHub in production. Set `PUBLIC_KEYSTATIC_MODE` explicitly for each environment. Netlify must run with `PUBLIC_KEYSTATIC_MODE=github` and the generated app variables before using `/keystatic`.

## Netlify

- Build command: `npm run build`
- Publish directory: `dist`
- Node.js: 22.12 or newer
- Required public site variable: `SITE_URL`
- Hosted editor: `PUBLIC_KEYSTATIC_MODE=github` plus the GitHub App variables above

Site pages, `robots.txt`, and `sitemap.xml` are generated from the repository content during deployment. Keystatic's admin/API routes remain server-rendered through the Netlify adapter.

## Migration notes

Storyblok is no longer queried by the website, and Storyblok tokens are not needed for this project. Existing Storyblok stories and assets are not deleted; transfer any desired content and images into Keystatic entries before removing the old CMS space. Do not deploy, change DNS, or publish externally without explicit approval.

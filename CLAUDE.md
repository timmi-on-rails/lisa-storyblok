# Project instructions

## Project

This is the Astro/TypeScript frontend for lisa-scheler.de. It uses Tailwind CSS 4, Keystatic, and the Netlify adapter. Keep rendering server-first and avoid client JavaScript unless an interactive feature requires it.

## Source of truth

- Keystatic schemas are defined in `keystatic.config.ts`; content is versioned under `src/content/`.
- Renderers are in `src/components/blocks/` and are registered in `src/components/ContentBlock.astro`.
- Keep editor fields, renderers, and content types aligned in the same change.
- Use the constrained editor options already defined for layout, background, spacing, and image position. Never add free-form CSS fields to the CMS.

## Implementation rules

- Read existing files before editing and keep changes focused.
- Keep GitHub App secrets server-only. Never add secrets to `PUBLIC_*` variables, source files, commits, or logs.
- Use the safe content URL helpers. Do not render Markdoc content as raw HTML.
- Render nested content blocks through `ContentBlock`.
- Unknown content blocks must render a non-crashing fallback.
- Do not add made-up brand content, newsletter integrations, external embeds, or production configuration.
- Keep `SITE_URL`, `PUBLIC_KEYSTATIC_MODE`, and GitHub App credentials in environment configuration.

## Validation

Run `npm run check` and `npm run build` after code changes. Do not deploy, change DNS, access external production systems, or publish CMS content unless explicitly requested.

# Project instructions

## Project

This is the Astro/TypeScript frontend for lisa-scheler.de. It uses Tailwind CSS 4, Storyblok's Astro SDK v11/API client, and the Netlify adapter. Keep rendering server-first and avoid client JavaScript unless an interactive feature requires it.

## Source of truth

- Storyblok schemas and technical component names are versioned in `storyblok/components.json`.
- Renderers are in `src/components/blocks/` and are registered in `src/storyblok.ts`.
- Keep schemas, renderer field types, and registration aligned. Never change a CMS schema only in Storyblok; update and review the repository snapshot in the same change.
- Use the constrained editor options already defined for layout, background, spacing, and image position. Never add free-form CSS fields to the CMS.

## Implementation rules

- Read existing files before editing and keep changes focused.
- Keep Storyblok tokens server-only. Never add tokens to `PUBLIC_*` variables, source files, commits, or logs.
- Use the provided Storyblok image and URL helpers. Do not render CMS rich text as raw HTML.
- Preserve `editable` attributes on each visual-editor block root. Render nested `bloks` through the registered `StoryblokBlock` component.
- Unknown Storyblok blocks must continue to render the fallback instead of crashing.
- Do not add made-up brand content, newsletter integrations, external embeds, or production configuration.
- Keep `SITE_URL`, draft/published mode, and Storyblok tokens in environment configuration.

## Validation

Run `npm run check` and `npm run build` after code changes. Do not deploy, change DNS, access external production systems, or publish CMS content unless explicitly requested.

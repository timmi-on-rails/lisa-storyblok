# Storyblok schema reference

`components.json` is the repository's versioned reference for the component schemas required by the Astro renderers. It describes the `page` and `site_settings` content types, the global header/footer/navigation/contact/social components, the reusable page blocks, and the nested offer, testimonial, and FAQ entries.

## Create the schemas in a new space

The project has no Storyblok space ID or management token, so this repository does not call Storyblok's Management API or publish schemas automatically. Create the component definitions in **Settings → Components** using the names, field types, defaults, and allowed-component lists in `components.json`. Set `page` and `site_settings` as root-only content types; the rest are nestable blocks. Use the German display names from the JSON.

Then create:

- `home`: root component `page`, slug `home`. Set the Visual Editor real path to `/`.
- `settings`: root component `site_settings`, slug `settings`. Set its Visual Editor real path to `/settings/`. This story is optional until the global content is ready and is only rendered in draft mode.
- Additional website pages: root component `page`, with URL slugs matching the intended website paths.

The JSON is a project reference, not a Storyblok CLI import file. Review its shape against the Storyblok UI/API before automating schema synchronization.

## Preview and production tokens

Create separate Content Delivery API tokens for preview and production:

- Local and Netlify Deploy Preview: preview token, `STORYBLOK_VERSION=draft`.
- Netlify Production: public token, `STORYBLOK_VERSION=published`.

Use the correct `STORYBLOK_REGION` for the space (`eu`, `us`, `ap`, `ca`, or `cn`). The Storyblok Visual Editor needs an HTTPS frontend URL and loads `StoryblokPreview` in the draft deployment.

## Schema changes

Before changing fields or allowed components:

1. Update `components.json` and the matching Astro renderer/type/registry.
2. Review the schema diff and document any content migration or default-value impact in the pull request.
3. Apply the reviewed change to the Storyblok space as a separate, deliberate step.
4. Confirm the editor, published rendering, and preview rendering before publishing migrated content.

Never delete or rename a live Storyblok field/component without a migration plan. Renames can orphan existing content.

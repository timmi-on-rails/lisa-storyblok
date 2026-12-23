
import {
  collection,
  config,
  fields,
  singleton,
  type ComponentSchema,
} from "@keystatic/core";

const imageField = (label: string) =>
  fields.image({
    label,
    directory: "public/images",
    publicPath: "/images/",
  });

const selectField = (
  label: string,
  options: { label: string; value: string }[],
  defaultValue: string,
) => fields.select({ label, options, defaultValue });

const backgrounds = [
  { label: "Hell", value: "light" },
  { label: "Dunkel", value: "dark" },
  { label: "Akzentfarbe", value: "accent" },
];
const spacing = [
  { label: "Kompakt", value: "compact" },
  { label: "Großzügig", value: "spacious" },
];

const visualOptions = {
  background: selectField("Hintergrund", backgrounds, "light"),
  spacing: selectField("Abstand", spacing, "spacious"),
};

const block = (
  label: string,
  schema: Record<string, ComponentSchema>,
) => ({ label, schema: fields.object(schema) });

const mode =
  import.meta.env.PUBLIC_KEYSTATIC_MODE ??
  (import.meta.env.DEV ? "local" : "github");
if (mode !== "local" && mode !== "github") {
  throw new Error('KEYSTATIC_MODE must be "local" or "github".');
}

const storage =
  mode === "github"
    ? {
        kind: "github" as const,
        repo: { owner: "timmi-on-rails", name: "lisa-storyblok" },
      }
    : { kind: "local" as const };

export default config({
  storage,
  collections: {
    pages: collection({
      label: "Seiten",
      path: "src/content/pages/*",
      format: { data: "yaml" },
      slugField: "title",
      schema: {
        title: fields.slug({
          name: { label: "Seitentitel" },
          slug: { label: "URL-Pfad" },
        }),
        seoTitle: fields.text({ label: "SEO-Titel" }),
        seoDescription: fields.text({
          label: "SEO-Beschreibung",
          multiline: true,
        }),
        openGraphImage: imageField("Open-Graph-Bild"),
        body: fields.blocks(
          {
            hero: block("Hero", {
              headline: fields.text({ label: "Überschrift" }),
              intro: fields.text({ label: "Einleitung", multiline: true }),
              image: imageField("Bild"),
              imageAlt: fields.text({ label: "Bildbeschreibung (Alt-Text)" }),
              layout: selectField(
                "Layout",
                [
                  { label: "Bild rechts", value: "left" },
                  { label: "Bild links", value: "right" },
                  { label: "Zentriert", value: "center" },
                ],
                "left",
              ),
              ...visualOptions,
            }),
            text_section: block("Textbereich", {
              heading: fields.text({ label: "Überschrift" }),
              text: fields.markdoc.inline({ label: "Text" }),
              alignment: selectField(
                "Ausrichtung",
                [
                  { label: "Links", value: "left" },
                  { label: "Zentriert", value: "center" },
                  { label: "Rechts", value: "right" },
                ],
                "left",
              ),
              ...visualOptions,
            }),
            text_with_image: block("Text mit Bild", {
              heading: fields.text({ label: "Überschrift" }),
              text: fields.markdoc.inline({ label: "Text" }),
              image: imageField("Bild"),
              imageAlt: fields.text({ label: "Bildbeschreibung (Alt-Text)" }),
              imagePosition: selectField(
                "Bildposition",
                [
                  { label: "Links", value: "left" },
                  { label: "Rechts", value: "right" },
                ],
                "left",
              ),
              ...visualOptions,
            }),
            image_gallery: block("Bildgalerie", {
              heading: fields.text({ label: "Überschrift" }),
              images: fields.array(
                fields.object({
                  image: imageField("Bild"),
                  alt: fields.text({ label: "Bildbeschreibung (Alt-Text)" }),
                }),
                { label: "Bilder" },
              ),
              ...visualOptions,
            }),
            offer_cards: block("Angebotskarten", {
              heading: fields.text({ label: "Überschrift" }),
              offers: fields.array(
                fields.object({
                  title: fields.text({ label: "Titel" }),
                  description: fields.text({
                    label: "Beschreibung",
                    multiline: true,
                  }),
                  href: fields.text({ label: "Link (optional)" }),
                }),
                { label: "Angebote" },
              ),
              ...visualOptions,
            }),
            testimonials: block("Testimonials", {
              heading: fields.text({ label: "Überschrift" }),
              testimonials: fields.array(
                fields.object({
                  quote: fields.text({ label: "Zitat", multiline: true }),
                  name: fields.text({ label: "Name" }),
                  attribution: fields.text({ label: "Zusatz (optional)" }),
                }),
                { label: "Zitate" },
              ),
              ...visualOptions,
            }),
            call_to_action: block("Call-to-Action", {
              heading: fields.text({ label: "Überschrift" }),
              text: fields.text({ label: "Text", multiline: true }),
              buttonLabel: fields.text({ label: "Button-Beschriftung" }),
              href: fields.text({ label: "Link" }),
              alignment: selectField(
                "Ausrichtung",
                [
                  { label: "Links", value: "left" },
                  { label: "Zentriert", value: "center" },
                  { label: "Rechts", value: "right" },
                ],
                "center",
              ),
              ...visualOptions,
            }),
            faq: block("FAQ", {
              heading: fields.text({ label: "Überschrift" }),
              questions: fields.array(
                fields.object({
                  question: fields.text({ label: "Frage" }),
                  answer: fields.text({ label: "Antwort", multiline: true }),
                }),
                { label: "Fragen und Antworten" },
              ),
              ...visualOptions,
            }),
            newsletter: block("Newsletter", {
              heading: fields.text({ label: "Überschrift" }),
              description: fields.text({ label: "Beschreibung", multiline: true }),
              buttonLabel: fields.text({ label: "Button-Beschriftung" }),
              href: fields.text({ label: "Anmeldelink" }),
              ...visualOptions,
            }),
            podcast: block("Podcast", {
              heading: fields.text({ label: "Überschrift" }),
              description: fields.text({ label: "Beschreibung", multiline: true }),
              audioUrl: fields.text({ label: "Audio-URL" }),
              cover: imageField("Cover"),
              coverAlt: fields.text({ label: "Bildbeschreibung (Alt-Text)" }),
              ...visualOptions,
            }),
            video: block("Video", {
              heading: fields.text({ label: "Überschrift" }),
              videoUrl: fields.text({ label: "Video-URL" }),
              caption: fields.text({ label: "Bildunterschrift", multiline: true }),
              ...visualOptions,
            }),
            divider: block("Trennbereich", {
              background: selectField("Hintergrund", backgrounds, "light"),
              spacing: selectField("Abstand", spacing, "compact"),
            }),
          },
          { label: "Inhaltsblöcke" },
        ),
      },
    }),
  },
  singletons: {
    siteSettings: singleton({
      label: "Globale Website-Inhalte",
      path: "src/content/site-settings",
      schema: {
        brandName: fields.text({ label: "Name im Header" }),
        navigation: fields.array(
          fields.object({
            label: fields.text({ label: "Beschriftung" }),
            href: fields.text({ label: "Link" }),
          }),
          { label: "Navigation" },
        ),
        contactEmail: fields.text({ label: "Kontakt-E-Mail" }),
        contactPhone: fields.text({ label: "Telefon" }),
        footerText: fields.text({ label: "Footer-Text", multiline: true }),
        socialLinks: fields.array(
          fields.object({
            label: fields.text({ label: "Name" }),
            href: fields.text({ label: "Link" }),
          }),
          { label: "Social-Media-Links" },
        ),
      },
    }),
  },
});

import { createReader } from "@keystatic/core/reader";
import config from "../../keystatic.config";
import type {
  CmsBlock,
  ContentImage,
  ContentLink,
  PageContent,
  SiteSettingsContent,
} from "../types/content";

const reader = createReader(process.cwd(), config);

export async function getPages() {
  return reader.collections.pages.all();
}

export async function getSiteSettings() {
  return reader.singletons.siteSettings.read();
}

export async function normalizeBlock(input: unknown): Promise<CmsBlock | undefined> {
  if (!input || typeof input !== "object") return undefined;
  const raw = input as Record<string, unknown>;
  const component =
    typeof raw.discriminant === "string"
      ? raw.discriminant
      : typeof raw.component === "string"
        ? raw.component
        : undefined;
  if (!component) return undefined;

  const values =
    raw.value && typeof raw.value === "object"
      ? (raw.value as Record<string, unknown>)
      : raw;
  const block: Record<string, unknown> = { component };

  for (const [key, value] of Object.entries(values)) {
    if (typeof value === "function") {
      block[key] = await value();
    } else {
      block[key] = value;
    }
  }

  const aliases: Record<string, string> = {
    imageAlt: "image_alt",
    imagePosition: "image_position",
    buttonLabel: "button_label",
    audioUrl: "audio_url",
    videoUrl: "video_url",
    coverAlt: "cover_alt",
  };
  for (const [from, to] of Object.entries(aliases)) {
    if (from in block) {
      block[to] = block[from];
      delete block[from];
    }
  }

  for (const key of ["image", "cover"]) {
    const value = block[key];
    if (typeof value === "string") {
      const altKey = key === "cover" ? "cover_alt" : "image_alt";
      const alt = block[altKey];
      block[key] = {
        filename: value,
        alt: typeof alt === "string" ? alt : undefined,
      } satisfies ContentImage;
    }
  }
  if (typeof block.href === "string") {
    const link = { url: block.href } satisfies ContentLink;
    block.link = link;
    block.signup_link = link;
  }

  if (Array.isArray(block.images)) {
    block.images = block.images.map((image) => {
      if (!image || typeof image !== "object") return image;
      const item = image as Record<string, unknown>;
      return {
        filename: typeof item.image === "string" ? item.image : undefined,
        alt: typeof item.alt === "string" ? item.alt : undefined,
      } satisfies ContentImage;
    });
  }

  for (const key of ["body", "offers", "testimonials", "questions", "navigation", "links"]) {
    const nested = block[key];
    if (Array.isArray(nested)) {
      const nestedComponent: Record<string, string> = {
        offers: "offer_card",
        testimonials: "testimonial_item",
        questions: "faq_item",
        navigation: "navigation_item",
        links: "navigation_item",
      };
      const normalized = await Promise.all(
        nested.map((item) =>
          normalizeBlock(
            item && typeof item === "object" && !("discriminant" in item)
              ? {
                  component: nestedComponent[key],
                  ...(item as Record<string, unknown>),
                }
              : item,
          ),
        ),
      );
      block[key] = normalized.filter((item): item is CmsBlock => Boolean(item));
    }
  }

  return block as CmsBlock;
}

export async function normalizePage(
  input: PageContent,
): Promise<PageContent & { body: CmsBlock[] }> {
  const body = Array.isArray(input.body)
    ? await Promise.all(input.body.map(normalizeBlock))
    : [];
  return {
    ...input,
    body: body.filter((item): item is CmsBlock => Boolean(item)),
  };
}

export function getPageTitle(page?: PageContent | null) {
  return page?.seoTitle || page?.title || "Lisa Scheler";
}

export function normalizeSiteSettings(
  settings: SiteSettingsContent | null,
): SiteSettingsContent | undefined {
  return settings ?? undefined;
}

export function getCanonicalSiteUrl(siteUrl?: string) {
  const parsedUrl = new URL(siteUrl ?? "https://lisa-scheler-web.netlify.app");
  if (parsedUrl.protocol !== "https:" && parsedUrl.hostname !== "localhost") {
    throw new Error("SITE_URL must use HTTPS.");
  }
  return parsedUrl.origin;
}

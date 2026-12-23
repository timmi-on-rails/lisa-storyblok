import type { ContentLink } from "../types/content";

export function getImageUrl(image: string | undefined, _width = 1200) {
  if (!image) return undefined;
  return image;
}

export function getSafeHttpUrl(value?: string) {
  if (!value || !URL.canParse(value)) return undefined;

  const url = new URL(value);
  return ["http:", "https:"].includes(url.protocol) ? url.toString() : undefined;
}

export function getLinkHref(link?: ContentLink) {
  if (!link?.url) return undefined;
  return getSafeLinkHref(link.url);
}

export function getSafeLinkHref(value?: string) {
  if (!value) return undefined;
  if (/^(mailto|tel):/i.test(value)) return value;
  if (value.startsWith("/") && !value.startsWith("//")) return value;
  return getSafeHttpUrl(value);
}

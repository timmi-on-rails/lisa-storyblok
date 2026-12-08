import { createApiClient } from "@storyblok/api-client";
import type { StoryblokLink } from "../types/storyblok";

export interface StoryblokEnvironment {
  STORYBLOK_DELIVERY_API_TOKEN?: string;
  STORYBLOK_REGION?: string;
  STORYBLOK_VERSION?: string;
  SITE_URL?: string;
}

const storyblokRegions = ["eu", "us", "ap", "ca", "cn"] as const;

function isStoryblokRegion(
  value: string,
): value is (typeof storyblokRegions)[number] {
  return storyblokRegions.some((region) => region === value);
}

export function getStoryblokEnvironment(
  runtimeEnv?: Record<string, string | undefined>,
): StoryblokEnvironment {
  return {
    STORYBLOK_DELIVERY_API_TOKEN:
      runtimeEnv?.STORYBLOK_DELIVERY_API_TOKEN ??
      import.meta.env.STORYBLOK_DELIVERY_API_TOKEN,
    STORYBLOK_REGION:
      runtimeEnv?.STORYBLOK_REGION ?? import.meta.env.STORYBLOK_REGION,
    STORYBLOK_VERSION:
      runtimeEnv?.STORYBLOK_VERSION ?? import.meta.env.STORYBLOK_VERSION,
    SITE_URL: runtimeEnv?.SITE_URL ?? import.meta.env.SITE_URL,
  };
}

export function createStoryblokClient(environment: StoryblokEnvironment) {
  if (!environment.STORYBLOK_DELIVERY_API_TOKEN) {
    return undefined;
  }

  const region = environment.STORYBLOK_REGION ?? "eu";
  if (!isStoryblokRegion(region)) {
    throw new Error(`Unsupported STORYBLOK_REGION value: ${region}`);
  }

  return createApiClient({
    accessToken: environment.STORYBLOK_DELIVERY_API_TOKEN,
    region,
    throwOnError: true,
  });
}

export function getStoryblokVersion(environment: StoryblokEnvironment) {
  const version = environment.STORYBLOK_VERSION ?? "published";
  if (version !== "draft" && version !== "published") {
    throw new Error(`Unsupported STORYBLOK_VERSION value: ${version}`);
  }
  return version;
}

export function getCanonicalSiteUrl(environment: StoryblokEnvironment) {
  const siteUrl = environment.SITE_URL ?? "https://lisa-scheler-web.netlify.app";
  const parsedUrl = new URL(siteUrl);
  if (parsedUrl.protocol !== "https:" && parsedUrl.hostname !== "localhost") {
    throw new Error("SITE_URL must use HTTPS.");
  }
  return parsedUrl.origin;
}

export function getImageUrl(image: string | undefined, width = 1200) {
  if (!image) return undefined;

  const url = new URL(image);
  if (url.hostname !== "a.storyblok.com") {
    return image;
  }

  url.pathname = `${url.pathname.replace(/\/$/, "")}/m/${width}x0/filters:quality(80):format(webp)`;
  return url.toString();
}

export function getSafeHttpUrl(value?: string) {
  if (!value || !URL.canParse(value)) return undefined;

  const url = new URL(value);
  return ["http:", "https:"].includes(url.protocol) ? url.toString() : undefined;
}

export function getLinkHref(link?: StoryblokLink) {
  if (!link) return undefined;
  const url = link.url || link.cached_url;

  if (link.linktype === "url") {
    if (url && /^(mailto|tel):/i.test(url)) return url;
    return getSafeHttpUrl(url);
  }

  if (url?.startsWith("/") && !url.startsWith("//")) return url;
  if (link.cached_url) {
    const slug = link.cached_url.replace(/^\/+|\/+$/g, "");
    return slug === "home" ? "/" : `/${slug}/`;
  }

  return getSafeHttpUrl(url);
}

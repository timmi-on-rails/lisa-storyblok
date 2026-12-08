import { env as runtimeEnv } from "node:process";
import type { APIRoute } from "astro";
import {
  createStoryblokClient,
  getCanonicalSiteUrl,
  getStoryblokEnvironment,
  getStoryblokVersion,
} from "../lib/storyblok";

export const prerender = false;

export const GET: APIRoute = async () => {
  const environment = getStoryblokEnvironment(runtimeEnv);
  const siteUrl = getCanonicalSiteUrl(environment);
  const version = getStoryblokVersion(environment);
  if (version === "draft") {
    return new Response(emptySitemap(), {
      headers: { "Content-Type": "application/xml; charset=utf-8" },
    });
  }

  const apiClient = createStoryblokClient(environment);

  if (!apiClient) {
    return new Response("Storyblok is not configured.", { status: 503 });
  }

  const stories = [];
  let page = 1;
  while (true) {
    const { data, error } = await apiClient.stories.list({
      query: { version, per_page: 100, page },
    });

    if (error) throw error;

    const pageStories = data?.stories ?? [];
    stories.push(...pageStories);
    if (pageStories.length < 100) break;
    page += 1;
  }

  const urls = stories
    .filter((story) => story.content.component === "page")
    .map((story) => {
      const path = story.full_slug === "home" ? "" : `${story.full_slug.replace(/^\/+|\/+$/g, "")}/`;
      const lastModified = story.published_at ?? story.updated_at;
      return `<url><loc>${escapeXml(`${siteUrl}/${path}`)}</loc>${lastModified ? `<lastmod>${new Date(lastModified).toISOString()}</lastmod>` : ""}</url>`;
    });

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};

function emptySitemap() {
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>`;
}

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

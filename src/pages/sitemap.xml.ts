import type { APIRoute } from "astro";
import { getCanonicalSiteUrl, getPages } from "../lib/content";

export const prerender = true;

export const GET: APIRoute = async () => {
  const siteUrl = getCanonicalSiteUrl(import.meta.env.SITE_URL);
  const pages = await getPages();
  const urls = pages.map(({ slug }) => {
    const path = slug === "home" ? "" : `${slug.replace(/^\/+|\/+$/g, "")}/`;
    return `<url><loc>${escapeXml(`${siteUrl}/${path}`)}</loc></url>`;
  });

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

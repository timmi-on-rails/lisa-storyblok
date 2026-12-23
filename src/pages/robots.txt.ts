import type { APIRoute } from "astro";
import { getCanonicalSiteUrl } from "../lib/content";

export const prerender = true;

export const GET: APIRoute = () => {
  const sitemapUrl = `${getCanonicalSiteUrl(import.meta.env.SITE_URL)}/sitemap.xml`;
  return new Response(`User-agent: *\nAllow: /\nSitemap: ${sitemapUrl}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};

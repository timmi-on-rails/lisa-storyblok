import { env as runtimeEnv } from "node:process";
import type { APIRoute } from "astro";
import {
  getCanonicalSiteUrl,
  getStoryblokEnvironment,
  getStoryblokVersion,
} from "../lib/storyblok";

export const prerender = false;

export const GET: APIRoute = () => {
  const environment = getStoryblokEnvironment(runtimeEnv);
  if (getStoryblokVersion(environment) === "draft") {
    return new Response("User-agent: *\nDisallow: /\n", {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const sitemapUrl = `${getCanonicalSiteUrl(environment)}/sitemap.xml`;
  const body = `User-agent: *\nAllow: /\nSitemap: ${sitemapUrl}\n`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};

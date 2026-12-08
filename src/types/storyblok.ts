import type {
  StoryblokBlockComponentProps,
  StoryblokBlockData,
} from "@storyblok/astro";
import type { StoryblokRichTextInput } from "@storyblok/richtext";

export type BlockProps<T extends object> = StoryblokBlockComponentProps<T>;

export type CmsBlock = StoryblokBlockData<Record<string, unknown>>;

export interface StoryblokImage {
  filename?: string;
  alt?: string;
  title?: string;
}

export interface StoryblokLink {
  url?: string;
  cached_url?: string;
  linktype?: string;
  target?: string;
}

export type RichTextDocument = StoryblokRichTextInput;

export interface PageContent {
  component: "page";
  title?: string;
  seo_title?: string;
  seo_description?: string;
  og_image?: StoryblokImage;
  body?: CmsBlock[];
}

export interface SiteSettingsContent {
  component: "site_settings";
  header?: CmsBlock[];
  footer?: CmsBlock[];
  contact_information?: CmsBlock[];
  social_links?: CmsBlock[];
}

export interface StoryblokStory<TContent extends object> {
  full_slug: string;
  content: TContent;
  published_at?: string | null;
  updated_at?: string;
}

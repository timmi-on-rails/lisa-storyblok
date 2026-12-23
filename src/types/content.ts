export interface CmsBlock {
  component: string;
  [key: string]: unknown;
}

export interface BlockProps<T extends object> {
  block: T;
  editable?: Record<string, string>;
}

export interface ContentImage {
  filename?: string;
  alt?: string;
  title?: string;
}

export interface ContentLink {
  url?: string;
  target?: string;
}

export type RichTextDocument = string;

export interface PageContent {
  title?: string | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
  openGraphImage?: string | null;
  body?: readonly unknown[];
}

export interface SiteSettingsContent {
  brandName?: string;
  navigation?: readonly { label?: string; href?: string }[];
  contactEmail?: string;
  contactPhone?: string;
  footerText?: string;
  socialLinks?: readonly { label?: string; href?: string }[];
}

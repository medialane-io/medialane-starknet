import type { Metadata } from "next";
import { createSeo } from "@medialane/ui/utils/seo";

export const {
  APP_URL,
  absoluteUrl,
  defaultRobots,
  buildSocialMetadata,
  buildBreadcrumbJsonLd,
  buildProductJsonLd,
} = createSeo({ appUrl: process.env.NEXT_PUBLIC_APP_URL || "https://starknet.medialane.io" });

export function canonical(path = "/"): Metadata["alternates"] {
  return { canonical: absoluteUrl(path) };
}

/** Keeps a page for an item the backend says does not exist out of search results. A failed read (undefined) changes nothing. */
export const NOT_IN_SEARCH: Metadata = { robots: { index: false, follow: true } };

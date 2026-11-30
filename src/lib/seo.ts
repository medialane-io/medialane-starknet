import type { Metadata } from "next";
import { createSeo } from "@medialane/ui/utils/seo";

export type { BreadcrumbItem } from "@medialane/ui/utils/seo";

export const {
  APP_URL,
  absoluteUrl,
  defaultRobots,
  truncateDescription,
  buildSocialMetadata,
  buildBreadcrumbJsonLd,
  buildProductJsonLd,
} = createSeo({ appUrl: process.env.NEXT_PUBLIC_APP_URL || "https://starknet.medialane.io" });

export function canonical(path = "/"): Metadata["alternates"] {
  return { canonical: absoluteUrl(path) };
}

import type { Metadata } from "next";
import { DropsPage } from "@medialane/ui";
import { canonical, buildSocialMetadata } from "@/lib/seo";

const title = "NFT Drop";
const description = "Release a collection with claim windows and an allowlist, free or at a set price.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/launchpad/drop"),
  ...buildSocialMetadata({ title, description }),
};

export default function DropPage() {
  return <DropsPage />;
}

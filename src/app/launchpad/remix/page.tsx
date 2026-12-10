import type { Metadata } from "next";
import { RemixBrowsePage } from "@medialane/ui";
import { canonical, buildSocialMetadata } from "@/lib/seo";

const title = "NFT Remix | Launchpad";
const description = "Create a new work from an existing one. It gets its own license and credits the original creator.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/launchpad/remix"),
  ...buildSocialMetadata({ title, description }),
};

export default function RemixPage() {
  return <RemixBrowsePage />;
}

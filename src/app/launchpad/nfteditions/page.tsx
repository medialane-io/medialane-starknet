import type { Metadata } from "next";
import { EditionsPage } from "@medialane/ui";
import { canonical, buildSocialMetadata } from "@/lib/seo";

const title = "Limited Edition NFT | Launchpad";
const description = "Release a work in a set number of copies your audience can collect and resell, each carrying your license.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/launchpad/nfteditions"),
  ...buildSocialMetadata({ title, description }),
};

export default function NFTEditionsPage() {
  return <EditionsPage />;
}

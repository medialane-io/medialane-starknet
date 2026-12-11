import type { Metadata } from "next";
import { EditionsPage } from "@medialane/ui";
import { canonical, buildSocialMetadata } from "@/lib/seo";

const title = "Limited Edition NFT | Launchpad";
const description = "Release a work in a set number of copies the audience can collect and resell, each carrying the creator's license.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/launchpad/nfteditions"),
  ...buildSocialMetadata({ title, description }),
};

export default function NFTEditionsPage() {
  return <EditionsPage />;
}

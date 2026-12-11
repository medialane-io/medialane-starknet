import type { Metadata } from "next";
import { SingleEditionMint } from "@medialane/ui";
import { PageAside } from "@medialane/ui/page-aside";
import { canonical, buildSocialMetadata } from "@/lib/seo";

const title = "Single NFT | Launchpad";
const description = "Publish one work as an NFT with a chosen license. Copyright applies in the 181 Berne Convention countries.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/launchpad/single-editions"),
  ...buildSocialMetadata({ title, description }),
};

export default function SingleEditionsPage() {
  return <SingleEditionMint aside={<PageAside kind="asset" />} />;
}

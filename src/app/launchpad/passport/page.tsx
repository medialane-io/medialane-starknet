import type { Metadata } from "next";
import { PassportsPage } from "@medialane/ui";
import { canonical, buildSocialMetadata } from "@/lib/seo";

const title = "NFT Passport";
const description = "Bring any NFT collections together in a passport, with a goal to reach.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/launchpad/passport"),
  ...buildSocialMetadata({ title, description }),
};

export default function PassportsRoute() {
  return <PassportsPage />;
}

import type { Metadata } from "next";
import { LaunchpadContent } from "./launchpad-content";
import { canonical, buildSocialMetadata } from "@/lib/seo";

const title = "Launchpad";
const description = "Turn creative work into drops, editions, tickets and memberships, each with a license set by the creator.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/launchpad"),
  ...buildSocialMetadata({ title, description }),
};

export default function LaunchpadPage() {
  return <LaunchpadContent />;
}

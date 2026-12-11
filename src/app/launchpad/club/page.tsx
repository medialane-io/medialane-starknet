import type { Metadata } from "next";
import { ServiceCollectionsPage } from "@medialane/ui";
import { canonical, buildSocialMetadata } from "@/lib/seo";

const title = "IP Club";
const description = "Run a membership for a community. Members receive its benefits, and the member list stays private.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/launchpad/club"),
  ...buildSocialMetadata({ title, description }),
};

export default function ClubPage() {
  return <ServiceCollectionsPage kind="club" />;
}

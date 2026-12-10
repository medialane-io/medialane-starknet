import type { Metadata } from "next";
import { ActivitiesPage } from "@medialane/ui";
import { canonical, buildSocialMetadata } from "@/lib/seo";

const title = "Activities";
const description = "Follow every sale and listing across the marketplace as it happens.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/activities"),
  ...buildSocialMetadata({ title, description }),
};

export default function ActivitiesRoute() {
  return <ActivitiesPage />;
}

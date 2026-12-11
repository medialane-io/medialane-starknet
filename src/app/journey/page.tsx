import type { Metadata } from "next";
import { JourneyContent } from "@medialane/ui";
import { canonical, buildSocialMetadata } from "@/lib/seo";

const title = "Levels and badges";
const description = "Levels and badges on Medialane.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/journey"),
  ...buildSocialMetadata({ title, description }),
};

export default function JourneyPage() {
  return <JourneyContent startHint="Connect a wallet to start." />;
}

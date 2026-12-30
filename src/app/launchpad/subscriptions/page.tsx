import type { Metadata } from "next";
import { SubscriptionsContent } from "./subscriptions-content";
import { canonical, buildSocialMetadata } from "@/lib/seo";

const title = "Private Subscriptions";
const description = "Sell a subscription without the public seeing what you earn from it.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/launchpad/subscriptions"),
  ...buildSocialMetadata({ title, description }),
};

export default function SubscriptionsRoute() {
  return <SubscriptionsContent />;
}

import type { Metadata } from "next";
import { SubscriptionsContent } from "./subscriptions-content";
import { NOT_IN_SEARCH } from "@/lib/seo";

export const metadata: Metadata = { title: "Private Subscriptions", ...NOT_IN_SEARCH };

export default function SubscriptionsRoute() {
  return <SubscriptionsContent />;
}

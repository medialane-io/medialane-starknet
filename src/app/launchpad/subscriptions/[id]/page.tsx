import type { Metadata } from "next";
import { SubscriptionContent } from "./subscription-content";
import { NOT_IN_SEARCH } from "@/lib/seo";

export const metadata: Metadata = { title: "Private Subscription", ...NOT_IN_SEARCH };

export default async function SubscriptionRoute({ params }: { params: Promise<{ id: string }> }) {
  return <SubscriptionContent id={(await params).id} />;
}

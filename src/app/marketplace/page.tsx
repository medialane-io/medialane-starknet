import type { Metadata } from "next";
import MarketplacePageClient from "./marketplace-page-client";
import { fetchActiveOrders } from "@/lib/api-server";
import { canonical, buildSocialMetadata } from "@/lib/seo";

const title = "Marketplace";
const description = "Trade and license digital assets with full ownership. Sellers receive 99% of every sale, and each asset carries its license.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/marketplace"),
  ...buildSocialMetadata({ title, description, imageAlt: "Medialane Marketplace" }),
};

export const dynamic = "force-dynamic";

export default async function MarketplacePage() {
  const initialOrders = await fetchActiveOrders(50);
  return <MarketplacePageClient initialOrders={initialOrders ?? undefined} />;
}

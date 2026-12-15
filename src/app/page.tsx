import type { Metadata } from "next";
import { HomePage } from "@/components/home";
import { fetchFeaturedCollections } from "@/lib/api-server";
import { canonical, buildSocialMetadata } from "@/lib/seo";

const title = "Medialane Creator Launchpad & NFT Marketplace";
const description =
  "Create and trade digital assets with privacy by design. Creators and owners receive 99% of every sale.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/"),
  ...buildSocialMetadata({ title, description, imageAlt: "Medialane" }),
};

export const dynamic = "force-dynamic";

export default async function Page() {
  const featured = await fetchFeaturedCollections(3);
  return <HomePage initialFeatured={featured ?? undefined} />;
}

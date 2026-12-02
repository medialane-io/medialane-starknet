import type { Metadata } from "next";
import { canonical } from "@/lib/seo";
import { AddToMedialane, PageContainer } from "@medialane/ui";

export const metadata: Metadata = {
  title: "Add to Medialane",
  description: "Request any Starknet NFT collection on Medialane.",
  alternates: canonical("/claim/collection"),
  openGraph: {
    title: "Add to Medialane",
    description: "Request any Starknet NFT collection on Medialane.",
    type: "website",
    url: "/claim/collection",
  },
};

export default function AddToMedialanePage() {
  return (
    <PageContainer className="py-24">
      <AddToMedialane />
    </PageContainer>
  );
}

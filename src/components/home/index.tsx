"use client";

import { HomePage as SharedHomePage } from "@medialane/ui";
import type { ApiCollection } from "@medialane/sdk";

export function HomePage({ initialFeatured }: { initialFeatured?: ApiCollection[] }) {
  return (
    <>
      <h1 className="sr-only">Medialane Creator Launchpad &amp; NFT Marketplace</h1>
      <SharedHomePage initialFeatured={initialFeatured} />
    </>
  );
}

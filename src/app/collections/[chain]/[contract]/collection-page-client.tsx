"use client";

import { CoinPage, CollectionPage, useCoin, useCollection, type CollectionPageSlots } from "@medialane/ui";
import { useParams } from "next/navigation";
import { CollectionServiceAction } from "@/components/services/collection-service-action";
import { coinSettingsHref } from "@/lib/routes";

const SLOTS: CollectionPageSlots = {
  ServiceAction: CollectionServiceAction,
};

export default function CollectionPageClient() {
  const { contract } = useParams<{ contract: string }>();
  const { notFound } = useCollection(contract);
  const { coin } = useCoin(notFound ? contract : null);

  if (coin) return <CoinPage address={contract} settingsHref={coinSettingsHref} />;
  return <CollectionPage contract={contract} slots={SLOTS} />;
}

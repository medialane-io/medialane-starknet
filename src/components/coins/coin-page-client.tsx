"use client";

import { CoinPage } from "@medialane/ui";
import { coinSettingsHref } from "@/lib/routes";

export function CoinPageClient({ address }: { address: string }) {
  return <CoinPage address={address} settingsHref={coinSettingsHref} />;
}

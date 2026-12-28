"use client";

import { useWallet } from "@/hooks/use-wallet";
import { coinSettingsHref } from "@/lib/routes";
import { COIN_GRID, CoinRow, CoinRowSkeleton, SectionHeading, cn, useCoinsByCreator } from "@medialane/ui";
import { EmptyOrError } from "@medialane/ui/empty-or-error";
import { Coins } from "lucide-react";

export default function PortfolioCoinsPage() {
  const { address: walletAddress } = useWallet();
  const { coins, isLoading, error, mutate } = useCoinsByCreator(walletAddress ?? null);

  return (
    <div className="space-y-4">
      <SectionHeading title={coins.length > 0 ? `Coins (${coins.length})` : "Coins"} />

      <EmptyOrError
        isLoading={isLoading}
        error={error}
        isEmpty={coins.length === 0}
        onRetry={mutate}
        emptyTitle="No coins yet"
        emptyDescription="Launched coins appear here."
        emptyCta={{ label: "Launch a coin", href: "/launchpad" }}
        emptyIcon={<Coins className="h-7 w-7 text-muted-foreground" />}
      >
        <div>
          <div className={cn(COIN_GRID, "border-b border-border px-2 pb-2 text-2xs font-medium uppercase tracking-wide text-muted-foreground")}>
            <span>Token</span>
            <span className="text-right">Price</span>
          </div>
          {isLoading
            ? Array.from({ length: 4 }).map((_, i) => <CoinRowSkeleton key={i} />)
            : coins.map((coin) => (
                <CoinRow key={coin.contractAddress} collection={coin} href={coinSettingsHref(coin.contractAddress)} />
              ))}
        </div>
      </EmptyOrError>
    </div>
  );
}

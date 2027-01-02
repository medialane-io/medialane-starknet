"use client";

import { HeldPassports, useMedialaneApp } from "@medialane/ui";

export default function PortfolioPassportsPage() {
  const { walletAddress } = useMedialaneApp();
  return walletAddress ? <HeldPassports address={walletAddress} /> : null;
}

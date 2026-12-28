import type { Metadata } from "next";
import { AtSign } from "lucide-react";
import { canonical } from "@/lib/seo";
import { ClaimRouteShell } from "@/components/claim/claim-route-shell";
import { UsernameClaimSection } from "@medialane/ui";
import { VerifyWithWalletButton } from "@/components/shared/verify-with-wallet-button";
import { PageAside } from "@medialane/ui/page-aside";

export const metadata: Metadata = {
  title: "Username — Medialane",
  description:
    "Claim a creator username.",
  alternates: canonical("/claim/username"),
  openGraph: {
    title: "Username — Medialane",
    description: "Reserve a creator page URL at medialane.io/creator/name.",
    type: "website",
    url: "/claim/username",
  },
};

export default function ClaimUsernamePage() {
  return (
    <ClaimRouteShell
      icon={<AtSign className="h-4 w-4 text-white" />}
      title="Username"
      subtitle="Reserve a creator URL at medialane.io/creator/name."
      aside={<PageAside kind="claimUsername" />}
    >
      <UsernameClaimSection signIn={<VerifyWithWalletButton />} />
    </ClaimRouteShell>
  );
}

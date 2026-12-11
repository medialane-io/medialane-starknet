import type { Metadata } from "next";
import { Coins } from "lucide-react";
import { ClaimRouteShell } from "@/components/claim/claim-route-shell";
import { ClaimCoinPanel } from "@medialane/ui";
import { PageAside } from "@medialane/ui/page-aside";
import { canonical, buildSocialMetadata } from "@/lib/seo";

const title = "Existing Memecoin";
const description = "Link an already launched coin to a creator profile.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/launchpad/memecoin"),
  ...buildSocialMetadata({ title, description, imageAlt: "Existing Memecoin on Medialane" }),
};

export default function MemecoinClaimPage() {
  return (
    <ClaimRouteShell
      gated={false}
      icon={<Coins className="h-4 w-4 text-white" />}
      title="Existing Memecoin"
      subtitle="Connect an already launched memecoin to a creator profile."
      aside={<PageAside kind="claimMemecoin" />}
    >
      <ClaimCoinPanel />
    </ClaimRouteShell>
  );
}

import type { Metadata } from "next";
import { ConnectGate } from "@/components/connect-gate";
import { canonical, buildSocialMetadata } from "@/lib/seo";
import SettingsContent from "./settings-content";

const title = "Account Settings";
const description = "Profile and wallet settings.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/settings"),
  ...buildSocialMetadata({ title, description }),
};

export default function SettingsPage() {
  return (
    <ConnectGate
      title="Connect a wallet"
      subtitle="Connect a wallet to manage account settings."
    >
      <SettingsContent />
    </ConnectGate>
  );
}

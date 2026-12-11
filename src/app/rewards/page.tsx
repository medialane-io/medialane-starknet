import type { Metadata } from "next";
import { RewardsPage } from "@medialane/ui";
import { canonical, buildSocialMetadata } from "@/lib/seo";

const title = "Rewards";
const description =
  "Creating and trading earn XP. The 1% platform fee funds the Creator Fund Airdrop.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/rewards"),
  ...buildSocialMetadata({ title, description }),
};

export default RewardsPage;

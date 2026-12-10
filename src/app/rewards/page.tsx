import type { Metadata } from "next";
import { RewardsPage } from "@medialane/ui";
import { canonical, buildSocialMetadata } from "@/lib/seo";

const title = "Rewards";
const description =
  "Earn XP for what you create and trade. The 1% platform fee funds the Creator Fund Airdrop.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/rewards"),
  ...buildSocialMetadata({ title, description }),
};

export default RewardsPage;

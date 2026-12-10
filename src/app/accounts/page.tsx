import type { Metadata } from "next";
import { AccountsPage as AccountsPageClient } from "@medialane/ui";
import { canonical, buildSocialMetadata } from "@/lib/seo";

const title = "Accounts";
const description = "Find creators and collectors and see what they create and collect.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/accounts"),
  ...buildSocialMetadata({ title, description, imageAlt: "Medialane Accounts" }),
};

export default function AccountsPage() {
  return <AccountsPageClient />;
}

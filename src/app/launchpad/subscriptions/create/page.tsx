"use client";

import { SubscriptionCreate } from "@medialane/ui";
import { PageAside } from "@medialane/ui/page-aside";

export default function CreateSubscriptionPage() {
  return <SubscriptionCreate aside={<PageAside kind="subscription" />} />;
}

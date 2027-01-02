"use client";

import { use } from "react";
import { PassportManagePage } from "@medialane/ui";

export default function PassportManageRoute({ params }: { params: Promise<{ contract: string }> }) {
  const { contract } = use(params);
  return <PassportManagePage contract={contract} />;
}

"use client";

import { useRouter } from "next/navigation";
import Link from "@medialane/ui/link";
import { CoinsPage, ActionButton, Button } from "@medialane/ui";

export function CoinsExplorer() {
  const router = useRouter();

  return (
    <CoinsPage
      action={
        <div className="flex items-center gap-2">
          <Button asChild variant="soft">
            <Link href="/launchpad/memecoin">Claim a coin</Link>
          </Button>
          <ActionButton solid className="shrink-0" onClick={() => router.push("/launchpad/coin/create")}>
            Launch a coin
          </ActionButton>
        </div>
      }
    />
  );
}

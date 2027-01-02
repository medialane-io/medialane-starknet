"use client";

import { getService, passportHref } from "@medialane/sdk";
import { PopClaimButton } from "@medialane/ui";
import { Button } from "@medialane/ui/button";
import Link from "@medialane/ui/link";

interface CollectionServiceActionProps {
  service: string | null | undefined;
  contractAddress: string;
}

export function CollectionServiceAction({ service, contractAddress }: CollectionServiceActionProps) {
  const id = getService(service)?.id;
  if (id === "pop-protocol") {
    return <PopClaimButton collectionAddress={contractAddress} />;
  }
  if (id === "nft-passport") {
    return (
      <Button asChild className="w-full">
        <Link href={passportHref(contractAddress)}>Open the passport</Link>
      </Button>
    );
  }
  return null;
}

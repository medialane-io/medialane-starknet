import type { Metadata } from "next";
import { redirect, notFound } from "next/navigation";
import { getService } from "@medialane/sdk";
import { fetchCollectionMeta, ipfsToHttpServer } from "@/lib/api-server";
import { absoluteUrl, canonical, buildBreadcrumbJsonLd, buildSocialMetadata, NOT_IN_SEARCH } from "@/lib/seo";
import { chainFromSlug, collectionHref, coinHref } from "@/lib/routes";
import { JsonLd } from "@medialane/ui/json-ld";
import CollectionPageClient from "./collection-page-client";

export const revalidate = 300;

export function generateStaticParams() {
  return [];
}

interface Props {
  params: Promise<{ chain: string; contract: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { chain, contract } = await params;
  const parsedChain = chainFromSlug(chain);
  const col = await fetchCollectionMeta(contract);

  const name        = col?.name ?? "Collection";
  const description = col?.description
    ?? `Browse the works in ${name} and see the license for each one.`;
  const rawImage    = col?.image;
  const imageUrl    = rawImage ? ipfsToHttpServer(rawImage) : undefined;

  return {
    title: name,
    description,
    alternates: canonical(collectionHref(parsedChain ?? "STARKNET", contract)),
    ...buildSocialMetadata({ title: name, description, imageUrl }),
    ...(col === null && NOT_IN_SEARCH),
  };
}

export default async function CollectionPage({ params }: Props) {
  const { chain, contract } = await params;
  const parsedChain = chainFromSlug(chain);
  if (!parsedChain) notFound();

  const col = await fetchCollectionMeta(contract);
  if (col?.service && getService(col.service)?.uiVariant === "coin") {
    redirect(coinHref(parsedChain, contract));
  }

  const name = col?.name ?? "Collection";
  const rawImage = col?.image;
  const imageUrl = rawImage ? ipfsToHttpServer(rawImage) : undefined;
  const collectionPath = collectionHref(parsedChain, contract);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name,
      ...(col?.description && { description: col.description }),
      ...(imageUrl && { image: imageUrl }),
      url: absoluteUrl(collectionPath),
      ...(typeof col?.totalSupply === "number" && {
        mainEntity: { "@type": "ItemList", numberOfItems: col.totalSupply },
      }),
    },
    buildBreadcrumbJsonLd([
      { name: "Collections", path: "/collections" },
      { name, path: collectionPath },
    ]),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <CollectionPageClient />
    </>
  );
}

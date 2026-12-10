import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchTokenMeta, fetchCollectionMeta, ipfsToHttpServer } from "@/lib/api-server";
import { canonical, buildBreadcrumbJsonLd, buildProductJsonLd, buildSocialMetadata, NOT_IN_SEARCH } from "@/lib/seo";
import { chainFromSlug, assetHref, collectionHref } from "@/lib/routes";
import { JsonLd } from "@medialane/ui/json-ld";
import AssetPageClient from "./asset-page-client";

export const revalidate = 300;

export function generateStaticParams() {
  return [];
}

interface Props {
  params: Promise<{ chain: string; contract: string; tokenId: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { chain, contract, tokenId } = await params;
  const parsedChain = chainFromSlug(chain);
  const token = await fetchTokenMeta(contract, tokenId);

  const name        = token?.metadata?.name ?? `Token #${tokenId}`;
  const description = token?.metadata?.description ?? "See this work's license, owner and history, and buy or license it.";
  const rawImage    = token?.metadata?.image;
  const imageUrl    = rawImage ? ipfsToHttpServer(rawImage) : undefined;

  return {
    title: name,
    description,
    alternates: canonical(assetHref(parsedChain ?? "STARKNET", contract, tokenId)),
    ...buildSocialMetadata({ title: name, description, imageUrl }),
    ...(token === null && NOT_IN_SEARCH),
  };
}

export default async function AssetPage({ params }: Props) {
  const { chain, contract, tokenId } = await params;
  const parsedChain = chainFromSlug(chain);
  if (!parsedChain) notFound();
  const [token, collection] = await Promise.all([
    fetchTokenMeta(contract, tokenId),
    fetchCollectionMeta(contract),
  ]);

  const name        = token?.metadata?.name ?? `Token #${tokenId}`;
  const description = token?.metadata?.description ?? "See this work's license, owner and history, and buy or license it.";
  const rawImage    = token?.metadata?.image;
  const imageUrl    = rawImage ? ipfsToHttpServer(rawImage) : undefined;
  const collectionName = collection?.name ?? "Collection";
  const assetPath = assetHref(parsedChain, contract, tokenId);

  const jsonLd = [
    buildProductJsonLd({
      name,
      path: assetPath,
      description,
      image: imageUrl,
      sku: tokenId,
      brand: collectionName,
    }),
    buildBreadcrumbJsonLd([
      { name: "Marketplace", path: "/marketplace" },
      { name: collectionName, path: collectionHref(parsedChain, contract) },
      { name, path: assetPath },
    ]),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <AssetPageClient initialToken={token ?? null} initialCollection={collection ?? null} />
    </>
  );
}

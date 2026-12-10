import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchCollectionMeta, ipfsToHttpServer } from "@/lib/api-server";
import { canonical, buildBreadcrumbJsonLd, buildProductJsonLd, buildSocialMetadata, NOT_IN_SEARCH } from "@/lib/seo";
import { chainFromSlug, coinHref } from "@/lib/routes";
import { JsonLd } from "@medialane/ui/json-ld";
import CollectionPageClient from "@/app/collections/[chain]/[contract]/collection-page-client";

export const revalidate = 300;

export function generateStaticParams() {
  return [];
}

interface Props {
  params: Promise<{ chain: string; address: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { chain, address } = await params;
  const parsedChain = chainFromSlug(chain);
  const col = await fetchCollectionMeta(address);

  const name = col?.name ?? "Coin";
  const description = col?.description ?? `Buy and trade ${name} directly from this page.`;
  const rawImage = col?.image;
  const imageUrl = rawImage ? ipfsToHttpServer(rawImage) : undefined;

  return {
    title: name,
    description,

    alternates: canonical(coinHref(parsedChain ?? "STARKNET", address)),
    ...buildSocialMetadata({ title: name, description, imageUrl }),
    ...(col === null && NOT_IN_SEARCH),
  };
}

export default async function CoinDetailPage({ params }: Props) {
  const { chain, address } = await params;
  const parsedChain = chainFromSlug(chain);
  if (!parsedChain) notFound();
  const col = await fetchCollectionMeta(address);

  const name = col?.name ?? "Coin";
  const rawImage = col?.image;
  const imageUrl = rawImage ? ipfsToHttpServer(rawImage) : undefined;
  const coinPath = coinHref(parsedChain, address);

  const jsonLd = [
    buildProductJsonLd({
      name,
      path: coinPath,
      description: col?.description ?? undefined,
      image: imageUrl,
    }),
    buildBreadcrumbJsonLd([
      { name: "Coins", path: "/coins" },
      { name, path: coinPath },
    ]),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <CollectionPageClient />
    </>
  );
}

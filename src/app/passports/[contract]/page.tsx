import type { Metadata } from "next";
import { PassportPage } from "@medialane/ui";
import { fetchCollectionMeta, ipfsToHttpServer } from "@/lib/api-server";
import { canonical, buildSocialMetadata, NOT_IN_SEARCH } from "@/lib/seo";

interface Props {
  params: Promise<{ contract: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { contract } = await params;
  const passport = await fetchCollectionMeta(contract);
  const title = passport?.name ?? "Passport";
  const description = passport?.description ?? "Get this passport and collect its NFTs to complete it.";
  const imageUrl = passport?.image ? ipfsToHttpServer(passport.image) : undefined;

  return {
    title,
    description,
    alternates: canonical(`/passports/${contract}`),
    ...buildSocialMetadata({ title, description, imageUrl }),
    ...(passport === null && NOT_IN_SEARCH),
  };
}

export default async function PassportRoute({ params }: Props) {
  const { contract } = await params;
  return <PassportPage contract={contract} />;
}

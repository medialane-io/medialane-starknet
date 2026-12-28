"use client";

import { useWallet } from "@/hooks/use-wallet";
import { useCreatorProfile, useUserOrders, useCollectionsByOwner, useTokensByOwner, AssetPicker, ServiceFormShell, type OwnedAsset, PortfolioSnapshot, ProfilePreview, RewardsSnapshot, UsernameClaimSection, useMyUsernameClaim, type ProfileForm } from "@medialane/ui";
import { InlineNote } from "@/components/shared/inline-note";
import { useDraft } from "@/hooks/use-draft";
import { useSave } from "@/hooks/use-save";
import { VerifyWithWalletButton } from "@/components/shared/verify-with-wallet-button";
import { getMedialaneClient } from "@/lib/medialane-client";
import { Button } from "@medialane/ui/button";
import { Input } from "@medialane/ui/input";
import { Label } from "@medialane/ui/label";
import { Textarea } from "@medialane/ui/textarea";
import { Skeleton } from "@medialane/ui/skeleton";
import { AtSign, Loader2, Settings as SettingsIcon } from "lucide-react";
import { resolveImage } from "@/lib/utils";

const URL_FIELDS = ["websiteUrl", "twitterUrl", "discordUrl", "telegramUrl"] as const;

const isValidUrl = (v: string) =>
  !v || v.startsWith("http://") || v.startsWith("https://") || v.startsWith("ipfs://");

export default function SettingsContent() {
  const { address: walletAddress } = useWallet();
  const { profile, isLoading: profileLoading, mutate } = useCreatorProfile(walletAddress ?? undefined);
  const { username } = useMyUsernameClaim();

  const { tokens: ownedTokens, isLoading: assetsLoading } = useTokensByOwner(walletAddress ?? null, 1, 100);
  const { orders } = useUserOrders(walletAddress ?? null);
  const { collections } = useCollectionsByOwner(walletAddress ?? null);
  const ownedAssets: OwnedAsset[] = ownedTokens.map((t) => ({
    contractAddress: t.contractAddress,
    tokenId: t.tokenId,
    name: t.metadata?.name ?? `Token #${t.tokenId}`,
    image: resolveImage(t.metadata?.image),
  }));
  const activeListings = orders.filter((o) => o.status === "ACTIVE" && o.offer.itemType !== "ERC20");
  const { saving, message: saveMessage, setMessage: setSaveMessage, save } = useSave();
  const { draft: form, edit } = useDraft<ProfileForm>({
    name: profile?.name ?? "",
    bio: profile?.bio ?? "",
    avatarImage: profile?.avatarImage ?? "",
    websiteUrl: profile?.websiteUrl ?? "",
    twitterUrl: profile?.twitterUrl ?? "",
    discordUrl: profile?.discordUrl ?? "",
    telegramUrl: profile?.telegramUrl ?? "",
  });

  async function handleSave() {
    if (!walletAddress) return;
    if (URL_FIELDS.some((k) => !isValidUrl(form[k]))) {
      setSaveMessage({ tone: "error", text: "Every link must start with http://, https:// or ipfs://" });
      return;
    }
    await save("Profile updated.", async () => {
      await getMedialaneClient().api.creators.updateProfile(walletAddress, form);
      await mutate(undefined, { revalidate: true });
    });
  }

  const field = (
    key: keyof ProfileForm,
    label: string,
    placeholder = "",
    helper?: string
  ) => {
    const isUrl = (URL_FIELDS as readonly string[]).includes(key);
    const invalid = isUrl && !isValidUrl(form[key]);
    return (
      <div className="space-y-1.5">
        <Label htmlFor={key}>{label}</Label>
        <Input
          id={key}
          placeholder={placeholder}
          value={form[key]}
          onChange={(e) => edit({ [key]: e.target.value })}
          className={invalid ? "border-destructive focus-visible:ring-destructive" : ""}
        />
        {invalid && <p className="text-xs text-destructive">Use a web or ipfs link</p>}
        {!invalid && helper && <p className="text-xs text-muted-foreground">{helper}</p>}
      </div>
    );
  };

  const headerProps = {
    icon: <SettingsIcon className="h-4 w-4 text-white" />,
    title: "Profile Settings",
    subtitle: "Manage the public creator identity.",
  };

  if (profileLoading || (walletAddress && !profile && profileLoading !== false)) {
    return (
      <ServiceFormShell {...headerProps}>
        <div className="space-y-4">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
      </ServiceFormShell>
    );
  }

  return (
    <ServiceFormShell
      {...headerProps}
      aside={
        <div className="space-y-4">
          <ProfilePreview form={form} username={username} walletAddress={walletAddress} />
          <PortfolioSnapshot
            assets={ownedAssets.length}
            listings={activeListings.length}
            collections={collections.length}
          />
          <RewardsSnapshot address={walletAddress} />
        </div>
      }
    >
      <div className="space-y-8">

        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-1.5">
              <AtSign className="h-4 w-4" />
              Username
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Claim a unique handle for a shareable profile URL.
            </p>
          </div>

          <div className="border-t border-border pt-4">
            <UsernameClaimSection signIn={<VerifyWithWalletButton />} />
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-foreground">Identity</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Public profile</p>
          </div>
          <div className="border-t border-border pt-4 space-y-4">
            {field("name", "Name", "Name")}
            <div className="space-y-1.5">
              <Label htmlFor="bio">Bio</Label>
              <Textarea
                id="bio"
                value={form.bio}
                onChange={(e) => edit({ bio: e.target.value })}
                rows={3}
                placeholder="Tell the world about the creator and the work…"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-foreground">Media</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Profile images</p>
          </div>
          <div className="border-t border-border pt-4 space-y-4">
            <div className="space-y-1.5">
              <Label>Avatar &amp; app theme</Label>
              <p className="text-xs text-muted-foreground">
                Pick an NFT for the avatar and theme.
              </p>
              <AssetPicker
                assets={ownedAssets}
                isLoading={assetsLoading}
                selected={ownedAssets.find((a) => a.image === form.avatarImage) ?? null}
                onSelect={(asset) => edit({ avatarImage: asset.image ?? "" })}
              />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-foreground">Links</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Web presence</p>
          </div>
          <div className="border-t border-border pt-4 space-y-4">
            {field("websiteUrl", "Website", "https://…")}
            {field("twitterUrl", "Twitter / X", "https://twitter.com/…")}
            {field("discordUrl", "Discord", "https://discord.gg/…")}
            {field("telegramUrl", "Telegram", "https://t.me/…")}
          </div>
        </div>

        <div className="pt-4 border-t border-border">
          <Button onClick={handleSave} disabled={saving || !walletAddress || profileLoading} className="w-full sm:w-auto">
            {saving ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Saving…</> : "Save changes"}
          </Button>
          <div className="mt-2"><InlineNote message={saveMessage} /></div>
        </div>
      </div>
    </ServiceFormShell>
  );
}

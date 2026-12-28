"use client";

import { NavCommandMenu, NavBrandButton, NavAccountSheet, ThemeAmbientBackground, useCreatorProfile } from "@medialane/ui";
import { useMemo } from "react";
import { usePathname } from "next/navigation";
import { LogIn, LogOut } from "lucide-react";
import type { NavCommandGroup } from "@medialane/ui";
import { resolveImage } from "@/lib/utils";
import { NAV_COMMANDS } from "@/lib/nav-commands";
import { HeaderWalletTrigger } from "@/components/nav-wallet-trigger";
import { AccountPanel } from "@/components/account-panel";
import { ConnectDialog, useConnectDialog } from "@/components/connect-dialog";
import { NavThemeToggle } from "@medialane/ui/nav-theme-toggle";
import { NavConnectButton } from "@/components/nav-connect-button";
import { useDisconnectWallet, useWallet } from "@/hooks/use-wallet";
import { SiteFooter } from "@medialane/ui/site-footer";
import { LAUNCHPAD_MARKETPLACE_FOOTER_LINK_GROUPS } from "@medialane/ui/data/site-footer";

/**
 * The page can still be arriving when React starts. React resumes correctly from a component, but not from an
 * element such as `<main>`: there it discards the server's HTML and draws the page again (error #418).
 */
function PageContent({ children }: { children: React.ReactNode }) {
  return children;
}

export function AppShell({ children }: { children: React.ReactNode }) {

  const pathname = usePathname();
  const suppressAmbient =
    pathname.startsWith("/asset/") ||
    pathname.startsWith("/collections/") ||
    pathname.startsWith("/creator/");
  const { isConnected, address } = useWallet();
  const disconnect = useDisconnectWallet();
  const { profile } = useCreatorProfile(address ?? undefined);
  const themeImageUrl = suppressAmbient ? null : resolveImage(profile?.avatarImage);
  const { open: openConnectDialog } = useConnectDialog();
  const commands = useMemo<NavCommandGroup[]>(
    () => [
      ...NAV_COMMANDS,
      {
        heading: "Account",
        items: [
          isConnected
            ? { id: "logout", label: "Log out", icon: LogOut, action: disconnect, keywords: ["disconnect", "sign out", "logout"] }
            : { id: "login", label: "Log in", icon: LogIn, action: openConnectDialog, keywords: ["connect", "sign in", "wallet", "login"] },
        ],
      },
    ],
    [isConnected, disconnect, openConnectDialog]
  );

  return (
    <div className="relative min-h-screen flex flex-col bg-background">
      <ThemeAmbientBackground imageUrl={themeImageUrl} />
      <NavCommandMenu
        commands={commands}
        footerSlot={<NavThemeToggle />}
        showKeyboardHints={false}
        brandSlot={<NavConnectButton />}
        search
      />
      <NavAccountSheet>
        <AccountPanel />
      </NavAccountSheet>
      <ConnectDialog />
      <div className="fixed top-4 left-4 sm:left-6 lg:left-8 z-50">
        <NavBrandButton />
      </div>
      <div className="fixed top-4 right-4 sm:right-6 lg:right-8 z-50">
        <HeaderWalletTrigger />
      </div>
      <main className="min-w-0 flex-1 bg-background overflow-x-hidden">
        <PageContent>{children}</PageContent>
      </main>
      <SiteFooter width="app" linkGroups={LAUNCHPAD_MARKETPLACE_FOOTER_LINK_GROUPS} />
    </div>
  );
}

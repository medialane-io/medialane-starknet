"use client";

import { MedialaneAppProvider, IpfsGatewayFallback } from "@medialane/ui";
import { useAppAdapter } from "@/lib/use-app-adapter";
import { AppShell } from "@/components/app-shell";
import { isStandaloneRoute } from "@/lib/standalone-routes";
import { usePathname } from "next/navigation";
import { ThemeProvider } from "next-themes";
import { IPFS_GATEWAY } from "@/lib/constants";

import { StarknetProvider } from "@/components/starknet-provider";
import { WalletSessionSync } from "@/components/wallet-session-sync";

function AppAdapter({ children }: { children: React.ReactNode }) {
  return <MedialaneAppProvider value={useAppAdapter()}>{children}</MedialaneAppProvider>;
}

export function Providers({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      <IpfsGatewayFallback primary={IPFS_GATEWAY} />
      <StarknetProvider>
          <WalletSessionSync>
            <AppAdapter>
              {isStandaloneRoute(pathname) ? children : <AppShell>{children}</AppShell>}
            </AppAdapter>
          </WalletSessionSync>
      </StarknetProvider>
    </ThemeProvider>
  );
}

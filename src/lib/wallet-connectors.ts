import { ArgentX } from "starknetkit/argentX";
import { Braavos } from "starknetkit/braavos";
import { MetaMask } from "starknetkit/metamask";
import { Keplr } from "starknetkit/keplr";
import { Fordefi } from "starknetkit/fordefi";
import { Xverse } from "starknetkit/xverse";
import { InjectedConnector } from "starknetkit/injected";
import type { Connector } from "@starknet-react/core";

/** Argent X is now Ready X; starknetkit still hardcodes the old "Ready Wallet (formerly Argent)" name. */
class ReadyX extends ArgentX {
  override get name() {
    return "Ready X";
  }
}

const SUPPORTED_WALLETS: { connector: Connector; installUrl?: string }[] = [
  { connector: new ReadyX(), installUrl: "https://www.ready.co/ready-x" },
  { connector: new Braavos(), installUrl: "https://braavos.app/download-braavos-wallet/" },
  { connector: new MetaMask(), installUrl: "https://metamask.io/download/" },
  { connector: new Keplr(), installUrl: "https://www.keplr.app/download" },
  { connector: new Fordefi() },
  { connector: new Xverse(), installUrl: "https://www.xverse.app/download" },
  {
    connector: new InjectedConnector({ options: { id: "bramble", name: "Bramble", icon: { dark: "/bramble.svg", light: "/bramble.svg" } } }),
    installUrl: "https://chromewebstore.google.com/detail/bramble-starknet-wallet/jcfafpefcpcejehepoednnollpeenpop",
  },
];

export const walletConnectors: Connector[] = SUPPORTED_WALLETS.map((w) => w.connector);

export const WALLET_INSTALL_URLS: Record<string, string> = Object.fromEntries(
  SUPPORTED_WALLETS.filter((w) => w.installUrl).map((w) => [w.connector.id, w.installUrl!]),
);

/** The wallets worth showing: installed ones, plus ones we can link to an install page. */
export function offeredWallets(connectors: Connector[]): Connector[] {
  return connectors.filter((connector) => connector.available() || connector.id in WALLET_INSTALL_URLS);
}

type ConnectorIconObj = { dark?: string; light?: string };

export function getConnectorIconSrc(icon: ConnectorIconObj | string | undefined): string | undefined {
  if (!icon) return undefined;
  if (typeof icon === "string") return icon;
  return icon.dark ?? icon.light;
}

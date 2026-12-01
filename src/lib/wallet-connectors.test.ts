import { afterEach, expect, test } from "bun:test";
import { WALLET_INSTALL_URLS, offeredWallets, walletConnectors } from "./wallet-connectors";

const byId = (id: string) => walletConnectors.find((c) => c.id === id)!;

afterEach(() => {
  delete (globalThis as Record<string, unknown>).starknet_bramble;
});

test("the Argent connector shows the wallet's current name, Ready X", () => {
  expect(byId("argentX").name).toBe("Ready X");
  expect(WALLET_INSTALL_URLS.argentX).toBe("https://www.ready.co/ready-x");
});

const offeredIds = () => offeredWallets(walletConnectors).map((c) => c.id);

test("a wallet that is neither installed nor installable is left out of the list", () => {
  expect(offeredIds()).toContain("argentX");
  expect(offeredIds()).not.toContain("fordefi");
});

test("Bramble connects through its injected window.starknet_bramble and links to its Chrome Web Store listing until installed", () => {
  const bramble = byId("bramble");
  expect(bramble.name).toBe("Bramble");
  expect(bramble.icon).toEqual({ dark: "/bramble.svg", light: "/bramble.svg" });
  expect(bramble.available()).toBe(false);
  expect(WALLET_INSTALL_URLS.bramble).toBe("https://chromewebstore.google.com/detail/bramble-starknet-wallet/jcfafpefcpcejehepoednnollpeenpop");
  expect(offeredIds()).toContain("bramble");
  (globalThis as Record<string, unknown>).starknet_bramble = { id: "bramble", name: "Bramble", icon: "data:image/svg+xml,x" };
  expect(bramble.available()).toBe(true);
  expect(offeredIds()).toContain("bramble");
});

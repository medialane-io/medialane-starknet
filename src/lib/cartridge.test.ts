import { expect, mock, test } from "bun:test";

let constructed = 0;
mock.module("@cartridge/connector/controller", () => ({
  default: class FakeController {
    id = "controller";
    constructor(public options: unknown) {
      constructed++;
    }
  },
}));

const { CARTRIDGE_CONNECTOR_ID, loadCartridgeConnector, wantsCartridgeReconnect } = await import("./cartridge");

test("the Cartridge connector loads once and is shared", async () => {
  const a = await loadCartridgeConnector();
  const b = await loadCartridgeConnector();
  expect(a).toBe(b);
  expect(constructed).toBe(1);
  expect((a as unknown as { options: { policies: unknown } }).options.policies).toBeTruthy();
});

test("only a returning Cartridge user who is not connected reconnects through Cartridge", () => {
  expect(wantsCartridgeReconnect(CARTRIDGE_CONNECTOR_ID, false)).toBe(true);
  expect(wantsCartridgeReconnect(CARTRIDGE_CONNECTOR_ID, true)).toBe(false);
  expect(wantsCartridgeReconnect("argentX", false)).toBe(false);
  expect(wantsCartridgeReconnect(null, false)).toBe(false);
});

test("the eager wallet list never imports Cartridge", async () => {
  const src = await Bun.file(new URL("./wallet-connectors.ts", import.meta.url)).text();
  expect(src).not.toMatch(/from "@cartridge\//);
});

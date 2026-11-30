import { expect, test } from "bun:test";
import { isStandaloneRoute } from "./standalone-routes";

test("the mint and airdrop pages render without the app shell; everything else gets it", () => {
  expect(isStandaloneRoute("/mint")).toBe(true);
  expect(isStandaloneRoute("/airdrop")).toBe(true);
  expect(isStandaloneRoute("/")).toBe(false);
  expect(isStandaloneRoute("/mint/other")).toBe(false);
  expect(isStandaloneRoute("/marketplace")).toBe(false);
});

test("the app layout loads the ads tag through @next/third-parties, not inline scripts", async () => {
  const src = await Bun.file(new URL("../app/layout.tsx", import.meta.url)).text();
  expect(src).not.toMatch(/from "next\/script"/);
  expect(src).toMatch(/GoogleAnalytics gaId="AW-18112836088"/);
});

test("providers only compose; the shell and footer live in their own components", async () => {
  const src = await Bun.file(new URL("../app/providers.tsx", import.meta.url)).text();
  expect(src).not.toMatch(/<footer/);
  expect(src).not.toMatch(/function Shell/);
});

import { test, expect } from "bun:test";
import { resolveImage } from "./utils";

test("resolveImage routes known IPFS gateway URLs to Pinata's public gateway directly", () => {
  const result = resolveImage("https://gateway.pinata.cloud/ipfs/abc123");
  expect(result.startsWith("https://gateway.pinata.cloud/ipfs/abc123")).toBe(true);
});

test("resolveImage loads other https URLs from their own address", () => {
  expect(resolveImage("https://example.com/some-image.png")).toBe("https://example.com/some-image.png");
});

test("resolveImage passes data:image/* URIs through unchanged", () => {
  const dataUri = "data:image/svg+xml;base64,PHN2Zz48L3N2Zz4=";
  expect(resolveImage(dataUri)).toBe(dataUri);
});

test("resolveImage rejects javascript: URIs", () => {
  expect(resolveImage("javascript:alert(1)")).toBe("/placeholder.svg");
});

test("resolveImage rejects data:text/html URIs", () => {
  expect(resolveImage("data:text/html,<script>alert(1)</script>")).toBe("/placeholder.svg");
});

test("resolveImage rejects blob: URIs", () => {
  expect(resolveImage("blob:https://evil.example/abc")).toBe("/placeholder.svg");
});

test("resolveImage resolves ipfs:// URIs to Pinata's public gateway directly, no app-server hop", () => {
  expect(resolveImage("ipfs://QmXxx").startsWith("https://gateway.pinata.cloud/ipfs/QmXxx")).toBe(true);
});

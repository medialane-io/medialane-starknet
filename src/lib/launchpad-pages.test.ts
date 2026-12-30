import { expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { LAUNCHPAD_ROUTE_OVERRIDES } from "@medialane/ui";

test("every launchpad card opens a page this app has", () => {
  const missing = Object.values(LAUNCHPAD_ROUTE_OVERRIDES).map(({ href }) => href!)
    .filter((href) => !existsSync(join(import.meta.dir, "../app", href, "page.tsx")));
  expect(missing).toEqual([]);
});

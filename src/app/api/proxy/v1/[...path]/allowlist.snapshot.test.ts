import { expect, test } from "bun:test";
import { ALLOW, CACHEABLE_GETS } from "./allowlist";

const sources = (list: RegExp[]) => list.map((re) => re.source).sort();

test("the proxy allows exactly these routes", () => {
  expect(Object.fromEntries(Object.entries(ALLOW).map(([method, list]) => [method, sources(list)]))).toEqual({
    "GET": [
      "^accounts$",
      "^activities$",
      "^activities\\/[^/]+$",
      "^assets\\/[^/]+\\/[^/]+\\/origin$",
      "^assets\\/origins$",
      "^club\\/[^/]+\\/[^/]+$",
      "^club\\/[^/]+\\/[^/]+\\/member\\/[^/]+$",
      "^coins$",
      "^coins\\/[^/]+$",
      "^coins\\/[^/]+\\/guarantees$",
      "^coins\\/prices$",
      "^collection-slug-claims\\/check\\/[^/]+$",
      "^collection-slug-claims\\/me$",
      "^collections$",
      "^collections\\/[^/]+$",
      "^collections\\/[^/]+\\/gated-content$",
      "^collections\\/[^/]+\\/profile$",
      "^collections\\/[^/]+\\/tokens$",
      "^creators\\/[^/]+\\/hidden$",
      "^creators\\/[^/]+\\/profile$",
      "^creators\\/by-username\\/[^/]+$",
      "^drops$",
      "^drops\\/[^/]+$",
      "^drops\\/[^/]+\\/mints$",
      "^drops\\/[^/]+\\/state$",
      "^intents\\/[^/]+$",
      "^metadata\\/signed-url$",
      "^orders$",
      "^orders\\/[^/]+$",
      "^orders\\/counter-offers$",
      "^orders\\/received\\/[^/]+$",
      "^orders\\/token\\/[^/]+\\/[^/]+$",
      "^orders\\/user\\/[^/]+$",
      "^passports$",
      "^passports\\/[^/]+$",
      "^passports\\/[^/]+\\/holders$",
      "^pop\\/[^/]+\\/claim-info$",
      "^prices$",
      "^private-subscriptions\\/[^/]+(\\/payment)?$",
      "^remix-offers$",
      "^remix-offers\\/[^/]+$",
      "^rewards$",
      "^rewards\\/[^/]+$",
      "^rewards\\/batch$",
      "^rewards\\/config$",
      "^search$",
      "^sponsorship\\/licenses$",
      "^sponsorship\\/licenses\\/[^/]+$",
      "^sponsorship\\/offers$",
      "^sponsorship\\/offers\\/[^/]+$",
      "^sponsorship\\/offers\\/[^/]+\\/bids$",
      "^sponsorship\\/proposals$",
      "^sponsorship\\/proposals\\/[^/]+$",
      "^stats$",
      "^tickets\\/[^/]+\\/[^/]+$",
      "^tickets\\/[^/]+\\/count$",
      "^tokens$",
      "^tokens\\/[^/]+\\/[^/]+$",
      "^tokens\\/[^/]+\\/[^/]+\\/(history|comments|remixes)$",
      "^tokens\\/[^/]+\\/[^/]+\\/balances\\/[^/]+$",
      "^tokens\\/owned\\/[^/]+$",
      "^username-claims\\/check\\/[^/]+$",
      "^username-claims\\/me$"
    ],
    "POST": [
      "^auth\\/siws\\/nonce$",
      "^auth\\/siws\\/verify$",
      "^coins\\/sync$",
      "^collection-slug-claims$",
      "^collections\\/(register|sync-tx)$",
      "^intents\\/[a-z-]+$",
      "^metadata\\/(upload|upload-file|upload-directory)$",
      "^private-subscriptions(\\/[^/]+\\/(open|passes))?$",
      "^remix-offers(\\/(auto|self\\/confirm|[^/]+\\/(confirm|reject|extend)))?$",
      "^rpc$",
      "^swap\\/quote$",
      "^tx\\/sync$",
      "^username-claims$"
    ],
    "PATCH": [
      "^coins\\/[^/]+$",
      "^collections\\/[^/]+\\/profile$",
      "^creators\\/[^/]+\\/profile$",
      "^intents\\/[^/]+\\/(confirm|signature)$",
      "^private-subscriptions\\/[^/]+$"
    ]
  });
});

test("these public reads are cached at the edge", () => {
  expect(CACHEABLE_GETS.map((re) => re.source)).toEqual(["^collections(\\/|$)", "^tokens(\\/|$)", "^coins(\\/|$)", "^activities(\\/|$)", "^rewards\\/config$", "^search(\\/|$)"]);
});

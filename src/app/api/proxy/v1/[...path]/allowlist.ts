import { BASE_APP_ALLOW, PUBLIC_CACHEABLE_GETS, extendAllow } from "@medialane/sdk";

const STARKNET_ROUTES: Record<string, RegExp[]> = {
  POST: [
    /^auth\/siws\/verify$/,
  ],
  PATCH: [
    /^coins\/[^/]+$/,
  ],
};

export const ALLOW = extendAllow(BASE_APP_ALLOW, STARKNET_ROUTES);

export const CACHEABLE_GETS = PUBLIC_CACHEABLE_GETS;

export function isPathAllowed(method: string, path: string): boolean {
  return (ALLOW[method.toUpperCase()] ?? []).some((re) => re.test(path));
}

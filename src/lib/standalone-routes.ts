const STANDALONE_ROUTES = new Set(["/mint", "/airdrop"]);

export const isStandaloneRoute = (pathname: string): boolean => STANDALONE_ROUTES.has(pathname);

import { navGroups } from "@medialane/ui";
import { Repeat2 } from "lucide-react";

export const NAV_COMMANDS = navGroups([
  {
    items: [
      "home", "discover", "marketplace", "launchpad", "portfolio",
    ],
  },
  {
    heading: "Navigate",
    items: [
      "collections", "coins", "rewards", "airdrop",
      "settings",
    ],
  },
  {
    heading: "Launchpad",
    items: [
      "mint-ip-asset", "mint-editions", "remix", "create-collection", "create-1155", "nft-drop",
      "launch-coin",
      "pop-create", "tickets-create", "club-create", "sponsorship-create",
    ],
  },
  {
    heading: "Portfolio",
    items: [
      "portfolio-assets", "portfolio-listings", "portfolio-offers", "portfolio-received",
      { id: "portfolio-counter-offers", label: "Counter Offers", icon: Repeat2, href: "/portfolio/counter-offers", keywords: ["counter", "negotiation", "offers"] },
      { id: "portfolio-licensing", label: "Licensing", icon: Repeat2, href: "/portfolio/licensing", keywords: ["license", "licensing", "remix", "requests"] },
      "portfolio-collections", "portfolio-activity",
    ],
  },
  {
    heading: "Explore by type",
    items: [
      "audio", "art", "video", "photography", "publications", "nft",
    ],
  },
  {
    heading: "Documentation",
    items: [
      "docs", "docs-terms", "docs-privacy",
    ],
  },
]);

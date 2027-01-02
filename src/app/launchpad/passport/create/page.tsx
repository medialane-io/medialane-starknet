"use client";

import { PassportCreate } from "@medialane/ui";
import { PageAside } from "@medialane/ui/page-aside";

export default function CreatePassportRoute() {
  return <PassportCreate aside={<PageAside kind="passport" />} />;
}

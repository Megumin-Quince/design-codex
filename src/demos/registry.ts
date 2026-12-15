import type { ComponentType } from "react";
import type { Locale } from "@/lib/types";
import HardwareMinimalDemo from "./hardware-minimal/Page";
import CorporateTrustDemo from "./corporate-trust/Page";
import DarkPrecisionSaasDemo from "./dark-precision-saas/Page";

export type DemoComponent = ComponentType<{ lang?: Locale }>;

export const DEMO_REGISTRY: Record<string, DemoComponent> = {
  "hardware-minimal": HardwareMinimalDemo,
  "corporate-trust": CorporateTrustDemo,
  "dark-precision-saas": DarkPrecisionSaasDemo,
};

export const REGISTERED_DEMO_SLUGS = Object.keys(DEMO_REGISTRY);

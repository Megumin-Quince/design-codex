import type { ComponentType } from "react";
import type { Locale } from "@/lib/types";
import HardwareMinimalDemo from "./hardware-minimal/Page";
import CorporateTrustDemo from "./corporate-trust/Page";
import DarkPrecisionSaasDemo from "./dark-precision-saas/Page";
import LiquidGlassDemo from "./liquid-glass/Page";
import PrismKineticDemo from "./prism-kinetic/Page";
import EditorialAtelierDemo from "./editorial-atelier/Page";
import AiCanvasProductDemo from "./ai-canvas-product/Page";
import ObsidianFlagshipDemo from "./obsidian-flagship/Page";
import NeoBrutalistDemo from "./neo-brutalist/Page";

export type DemoComponent = ComponentType<{ lang?: Locale }>;

export const DEMO_REGISTRY: Record<string, DemoComponent> = {
  "liquid-glass": LiquidGlassDemo,
  "prism-kinetic": PrismKineticDemo,
  "hardware-minimal": HardwareMinimalDemo,
  "editorial-atelier": EditorialAtelierDemo,
  "ai-canvas-product": AiCanvasProductDemo,
  "obsidian-flagship": ObsidianFlagshipDemo,
  "neo-brutalist": NeoBrutalistDemo,
  "corporate-trust": CorporateTrustDemo,
  "dark-precision-saas": DarkPrecisionSaasDemo,
};

export const REGISTERED_DEMO_SLUGS = Object.keys(DEMO_REGISTRY);

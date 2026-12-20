import type { ComponentType } from "react";
import type { Locale } from "@/lib/types";
import HardwareMinimalDemo from "./hardware-minimal/Page";
import CorporateTrustDemo from "./corporate-trust/Page";
import DarkPrecisionSaasDemo from "./dark-precision-saas/Page";
import LiquidGlassDemo from "./liquid-glass/Page";
import BentoSpotlightDemo from "./bento-spotlight/Page";
import RetroDesktopOsDemo from "./retro-desktop-os/Page";
import SpatialCanvasDemo from "./spatial-canvas/Page";
import PrismKineticDemo from "./prism-kinetic/Page";
import EditorialAtelierDemo from "./editorial-atelier/Page";
import AiCanvasProductDemo from "./ai-canvas-product/Page";
import ObsidianFlagshipDemo from "./obsidian-flagship/Page";
import NeoBrutalistDemo from "./neo-brutalist/Page";
import SpotlightCardsDemo from "./spotlight-cards/Page";
import MagneticDockDemo from "./magnetic-dock/Page";
import KineticTypographyDemo from "./kinetic-typography/Page";
import CommandBeamDemo from "./command-beam/Page";
import ProgressBarsDemo from "./progress-bars/Page";
import LoadingOrbitalsDemo from "./loading-orbitals/Page";
import StepIndicatorsDemo from "./step-indicators/Page";
import SkeletonShimmerDemo from "./skeleton-shimmer/Page";
import ToastNotificationsDemo from "./toast-notifications/Page";
import TactileControlsDemo from "./tactile-controls/Page";

export type DemoComponent = ComponentType<{ lang?: Locale }>;

export const DEMO_REGISTRY: Record<string, DemoComponent> = {
  "liquid-glass": LiquidGlassDemo,
  "bento-spotlight": BentoSpotlightDemo,
  "retro-desktop-os": RetroDesktopOsDemo,
  "spatial-canvas": SpatialCanvasDemo,
  "prism-kinetic": PrismKineticDemo,
  "hardware-minimal": HardwareMinimalDemo,
  "editorial-atelier": EditorialAtelierDemo,
  "ai-canvas-product": AiCanvasProductDemo,
  "obsidian-flagship": ObsidianFlagshipDemo,
  "neo-brutalist": NeoBrutalistDemo,
  "corporate-trust": CorporateTrustDemo,
  "dark-precision-saas": DarkPrecisionSaasDemo,
  "spotlight-cards": SpotlightCardsDemo,
  "magnetic-dock": MagneticDockDemo,
  "kinetic-typography": KineticTypographyDemo,
  "command-beam": CommandBeamDemo,
  "progress-bars": ProgressBarsDemo,
  "loading-orbitals": LoadingOrbitalsDemo,
  "step-indicators": StepIndicatorsDemo,
  "skeleton-shimmer": SkeletonShimmerDemo,
  "toast-notifications": ToastNotificationsDemo,
  "tactile-controls": TactileControlsDemo,
};

export const REGISTERED_DEMO_SLUGS = Object.keys(DEMO_REGISTRY);

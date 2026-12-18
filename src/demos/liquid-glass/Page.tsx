"use client";

import { useState, type PointerEvent } from "react";
import {
  Check,
  Clock,
  CloudSun,
  Code2,
  Copy,
  FolderSearch,
  Headphones,
  Laptop,
  Layers,
  Music,
  Play,
  Pause,
  Radio,
  Sparkles,
  Sun,
} from "lucide-react";
import { pickLocalized, type Locale } from "@/i18n/config";
import { Reveal, useHeroIntro } from "../_shared/motion";
import {
  LIQUID_GLASS_COPY,
  type BackdropSceneId,
  type DockAppId,
  type PaddingPreset,
  type RefractionPreset,
  type SdkTabId,
  type WorkspaceTabId,
} from "./copy";

const SCENE_THEMES: Record<
  BackdropSceneId,
  {
    bg: string;
    orbA: string;
    orbB: string;
    orbC: string;
    swatch: string;
  }
> = {
  alpine: {
    bg: "#EAF2FF",
    orbA: "rgba(56, 189, 248, 0.56)",
    orbB: "rgba(99, 102, 241, 0.42)",
    orbC: "rgba(45, 212, 191, 0.46)",
    swatch: "linear-gradient(135deg, #38BDF8, #6366F1)",
  },
  coral: {
    bg: "#FFF3EE",
    orbA: "rgba(251, 113, 133, 0.52)",
    orbB: "rgba(251, 146, 60, 0.46)",
    orbC: "rgba(250, 204, 21, 0.38)",
    swatch: "linear-gradient(135deg, #FB7185, #FB923C)",
  },
  fjord: {
    bg: "#ECFEFF",
    orbA: "rgba(20, 184, 166, 0.54)",
    orbB: "rgba(59, 130, 246, 0.42)",
    orbC: "rgba(167, 243, 208, 0.58)",
    swatch: "linear-gradient(135deg, #14B8A6, #3B82F6)",
  },
};

const REFRACTION_MAP: Record<
  RefractionPreset,
  { blurPx: number; satPct: number; surfaceAlpha: number; elevatedAlpha: number }
> = {
  "35": { blurPx: 16, satPct: 150, surfaceAlpha: 0.72, elevatedAlpha: 0.86 },
  "65": { blurPx: 28, satPct: 185, surfaceAlpha: 0.58, elevatedAlpha: 0.78 },
  "100": { blurPx: 40, satPct: 210, surfaceAlpha: 0.48, elevatedAlpha: 0.68 },
};

const SDK_SNIPPETS: Record<SdkTabId, string> = {
  css: `.lumen-glass-panel {
  background: rgba(255, 255, 255, 0.58);
  backdrop-filter: blur(28px) saturate(185%);
  -webkit-backdrop-filter: blur(28px) saturate(185%);
  border: 1px solid rgba(255, 255, 255, 0.78);
  border-radius: 32px;
  box-shadow:
    0 20px 50px -24px rgba(15, 23, 42, 0.22),
    inset 0 1.5px 0 rgba(255, 255, 255, 0.92),
    inset 0 -1px 0 rgba(255, 255, 255, 0.36);
}`,
  swiftui: `struct SpatialControlDeck: View {
  @State private var refraction: Double = 0.65

  var body: some View {
    VStack(spacing: 16) {
      WorkspaceLensView()
    }
    .padding(20)
    .glassEffect(.regular.interactive(), in: .rect(cornerRadius: 32))
    .overlay {
      RoundedRectangle(cornerRadius: 32)
        .strokeBorder(.white.opacity(0.78), lineWidth: 1)
    }
  }
}`,
  tokens: `{
  "color-surface": "rgba(255, 255, 255, 0.58)",
  "color-border": "rgba(255, 255, 255, 0.78)",
  "color-text": "#0b1324",
  "radius-shell": "32px",
  "radius-card": "24px",
  "radius-inner": "16px",
  "glass-blur": "blur(28px) saturate(185%)",
  "ease-liquid": "cubic-bezier(0.22, 1, 0.36, 1)"
}`,
};

const EQUALIZER_BARS = [42, 78, 56, 94, 68, 86, 48, 72];

export default function LiquidGlassDemo({ lang = "en" }: { lang?: Locale }) {
  const introReady = useHeroIntro();

  const [scene, setScene] = useState<BackdropSceneId>("alpine");
  const [workspaceTab, setWorkspaceTab] = useState<WorkspaceTabId>("focus");
  const [refraction, setRefraction] = useState<RefractionPreset>("65");
  const [specularRim, setSpecularRim] = useState(true);
  const [ambientDimming, setAmbientDimming] = useState(false);
  const [luminosity, setLuminosity] = useState(82);
  const [orbSpread, setOrbSpread] = useState(74);
  const [causticTick, setCausticTick] = useState(0);
  const [deckPointer, setDeckPointer] = useState({ x: 50, y: 30, active: false });

  const [activeDockApp, setActiveDockApp] = useState<DockAppId>("music");
  const [dockActionPlaying, setDockActionPlaying] = useState(true);

  const [stackExpanded, setStackExpanded] = useState(false);
  const [selectedNotif, setSelectedNotif] = useState(0);

  const [paddingPreset, setPaddingPreset] = useState<PaddingPreset>(20);
  const [sdkTab, setSdkTab] = useState<SdkTabId>("css");
  const [copiedSdk, setCopiedSdk] = useState(false);

  const t = pickLocalized(LIQUID_GLASS_COPY, lang);
  const activeScene = SCENE_THEMES[scene];
  const optical = REFRACTION_MAP[refraction];
  const activeContent = t.workspaceContent[workspaceTab];

  const luminosityFactor = luminosity / 82;
  const computedSurfaceAlpha = Math.min(
    0.88,
    Math.max(
      0.42,
      (ambientDimming ? optical.surfaceAlpha + 0.1 : optical.surfaceAlpha) *
        luminosityFactor
    )
  );
  const computedElevatedAlpha = Math.min(
    0.94,
    Math.max(0.56, optical.elevatedAlpha * luminosityFactor)
  );

  const blurFilter = `blur(${optical.blurPx}px) saturate(${optical.satPct}%)`;
  const glassSurfaceBg = `rgba(255, 255, 255, ${computedSurfaceAlpha.toFixed(2)})`;
  const glassElevatedBg = `rgba(255, 255, 255, ${computedElevatedAlpha.toFixed(2)})`;
  const rimShadow = specularRim
    ? "0 22px 52px -24px rgba(15, 23, 42, 0.24), inset 0 1.5px 0 rgba(255, 255, 255, 0.95), inset 0 -1px 0 rgba(255, 255, 255, 0.42)"
    : "0 14px 36px -20px rgba(15, 23, 42, 0.14)";

  const sceneKeys: BackdropSceneId[] = ["alpine", "coral", "fjord"];
  const workspaceKeys: WorkspaceTabId[] = ["focus", "audio", "continuity"];
  const refractionKeys: RefractionPreset[] = ["35", "65", "100"];
  const paddingKeys: PaddingPreset[] = [12, 20, 28];
  const sdkKeys: SdkTabId[] = ["css", "swiftui", "tokens"];

  const sceneIdx = sceneKeys.indexOf(scene);
  const workspaceIdx = workspaceKeys.indexOf(workspaceTab);
  const refractionIdx = refractionKeys.indexOf(refraction);
  const paddingIdx = paddingKeys.indexOf(paddingPreset);
  const sdkIdx = sdkKeys.indexOf(sdkTab);

  const activeDockObj =
    t.dockApps.find((app) => app.id === activeDockApp) ?? t.dockApps[0];

  const rInner = 16;
  const rCard = rInner + paddingPreset;
  const rOuter = rCard + paddingPreset;

  const handleSceneChange = (next: BackdropSceneId) => {
    setScene(next);
    setCausticTick((k) => k + 1);
  };

  const handleWorkspaceChange = (next: WorkspaceTabId) => {
    setWorkspaceTab(next);
    setCausticTick((k) => k + 1);
  };

  const handleDeckPointerMove = (e: PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    setDeckPointer({ x, y, active: true });
  };

  const handleCopySdk = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(SDK_SNIPPETS[sdkTab]).catch(() => {});
    }
    setCopiedSdk(true);
  };

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        backgroundColor: activeScene.bg,
        color: "var(--color-text)",
        fontFamily: "var(--font-body)",
        overflowX: "clip",
        transition: "background-color 360ms var(--ease-liquid)",
      }}
    >
      <style>{`
        @keyframes lg-orb-float {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(18px, -16px, 0) scale(1.05); }
        }
        @keyframes lg-viscous-squish {
          0% { transform: scaleX(1) scaleY(1); }
          32% { transform: scaleX(1.14) scaleY(0.89); }
          68% { transform: scaleX(0.95) scaleY(1.04); }
          100% { transform: scaleX(1) scaleY(1); }
        }
        @keyframes lg-caustic-sweep {
          0% { transform: translateX(-125%) skewX(-20deg); opacity: 0; }
          25% { opacity: 0.72; }
          100% { transform: translateX(175%) skewX(-20deg); opacity: 0; }
        }
        @keyframes lg-blur-morph {
          0% { filter: blur(8px); transform: scale(0.97); opacity: 0.55; }
          100% { filter: blur(0px); transform: scale(1); opacity: 1; }
        }
        @keyframes lg-eq-pulse {
          0%, 100% { transform: scaleY(0.38); }
          50% { transform: scaleY(1); }
        }
        .lg-orb-drift {
          animation: lg-orb-float 11s ease-in-out infinite;
        }
        .lg-viscous-thumb {
          animation: lg-viscous-squish 420ms cubic-bezier(0.34, 1.48, 0.64, 1) forwards;
        }
        .lg-caustic-sheen {
          animation: lg-caustic-sweep 760ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .lg-morph-pane {
          animation: lg-blur-morph 360ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .lg-eq-bar {
          transform-origin: bottom center;
          animation: lg-eq-pulse 1.05s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .lg-orb-drift,
          .lg-viscous-thumb,
          .lg-caustic-sheen,
          .lg-morph-pane,
          .lg-eq-bar {
            animation: none !important;
          }
          .lg-sliding-thumb,
          .lg-hero-item,
          .lg-notif-card,
          .lg-dock-btn {
            transition: none !important;
          }
          .lg-hero-item {
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>

      {/* Dynamic Ambient Daylight Orbs */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
          opacity: (ambientDimming ? 0.55 : 1) * (0.45 + (orbSpread / 100) * 0.55),
          transition: "opacity 320ms var(--ease-liquid)",
        }}
      >
        <div
          className="lg-orb-drift"
          style={{
            position: "absolute",
            top: "-10%",
            left: "-6%",
            width: "52vw",
            height: "52vw",
            maxWidth: "560px",
            maxHeight: "560px",
            borderRadius: "9999px",
            background: `radial-gradient(circle, ${activeScene.orbA} 0%, transparent 70%)`,
            filter: `blur(${Math.round(24 + orbSpread * 0.22)}px)`,
            transition: "background 360ms ease",
          }}
        />
        <div
          className="lg-orb-drift"
          style={{
            position: "absolute",
            top: "12%",
            right: "-8%",
            width: "48vw",
            height: "48vw",
            maxWidth: "520px",
            maxHeight: "520px",
            borderRadius: "9999px",
            background: `radial-gradient(circle, ${activeScene.orbB} 0%, transparent 70%)`,
            filter: `blur(${Math.round(28 + orbSpread * 0.22)}px)`,
            animationDelay: "-4s",
          }}
        />
        <div
          className="lg-orb-drift"
          style={{
            position: "absolute",
            bottom: "4%",
            left: "28%",
            width: "44vw",
            height: "44vw",
            maxWidth: "460px",
            maxHeight: "460px",
            borderRadius: "9999px",
            background: `radial-gradient(circle, ${activeScene.orbC} 0%, transparent 72%)`,
            filter: `blur(${Math.round(26 + orbSpread * 0.22)}px)`,
            animationDelay: "-7s",
          }}
        />
      </div>

      {/* SECTION 1 — Floating Translucent Capsule Header + Cinematic Hero */}
      <div className="sticky top-3 z-40 px-4 sm:px-6">
        <header
          style={{
            maxWidth: "980px",
            margin: "0 auto",
            padding: "8px 10px 8px 18px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
            backgroundColor: glassElevatedBg,
            backdropFilter: blurFilter,
            WebkitBackdropFilter: blurFilter,
            border: "1px solid var(--color-border)",
            borderRadius: "var(--radius-pill)",
            boxShadow: rimShadow,
          }}
        >
          <a
            href="#top"
            className="inline-flex items-center gap-2 font-semibold text-sm tracking-tight"
            style={{ fontFamily: "var(--font-display)", color: "var(--color-text)" }}
          >
            <span
              style={{
                width: "18px",
                height: "18px",
                borderRadius: "9999px",
                background: activeScene.swatch,
                boxShadow: "inset 0 1px 1px rgba(255,255,255,0.8)",
              }}
              aria-hidden="true"
            />
            LUMEN OS
          </a>

          <nav
            aria-label={t.navAria}
            className="hidden md:flex items-center gap-6 text-xs font-medium"
            style={{ color: "var(--color-text-muted)" }}
          >
            <a href="#control-deck" className="hover:opacity-75 transition-opacity">
              {t.navLinks[0]}
            </a>
            <a href="#dock" className="hover:opacity-75 transition-opacity">
              {t.navLinks[1]}
            </a>
            <a href="#geometry" className="hover:opacity-75 transition-opacity">
              {t.navLinks[2]}
            </a>
            <a href="#sdk" className="hover:opacity-75 transition-opacity">
              {t.navLinks[3]}
            </a>
          </nav>

          <a
            href="#release"
            style={{
              backgroundColor: "var(--color-accent)",
              color: "var(--color-on-accent)",
              borderRadius: "var(--radius-pill)",
              padding: "7px 16px",
              fontSize: "0.75rem",
              fontWeight: 600,
              boxShadow: "var(--shadow-pill)",
            }}
          >
            {t.downloadCta}
          </a>
        </header>
      </div>

      <main
        id="top"
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "clamp(2.75rem, 6vw, 4.75rem) 1.25rem 4rem",
        }}
      >
        {/* Hero */}
        <section className="text-center max-w-3xl mx-auto">
          <p
            className="lg-hero-item"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.08em",
              color: "var(--color-accent)",
              marginBottom: "0.85rem",
              opacity: introReady ? 1 : 0,
              transform: introReady ? "translate3d(0, 0, 0)" : "translate3d(0, 14px, 0)",
              transition: "opacity 560ms var(--ease-liquid), transform 560ms var(--ease-liquid)",
            }}
          >
            {t.eyebrow}
          </p>
          <h1
            className="lg-hero-item text-balance"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-hero)",
              fontWeight: 600,
              letterSpacing: "var(--tracking-display)",
              lineHeight: "var(--leading-display)",
              marginBottom: "1.1rem",
              opacity: introReady ? 1 : 0,
              transform: introReady ? "translate3d(0, 0, 0)" : "translate3d(0, 18px, 0)",
              transition:
                "opacity 620ms var(--ease-liquid) 80ms, transform 620ms var(--ease-liquid) 80ms",
            }}
          >
            {t.headline}
          </h1>
          <p
            className="lg-hero-item"
            style={{
              fontSize: "var(--text-body-lg)",
              color: "var(--color-text-muted)",
              lineHeight: "var(--leading-body)",
              maxWidth: "56ch",
              margin: "0 auto 1.75rem",
              opacity: introReady ? 1 : 0,
              transform: introReady ? "translate3d(0, 0, 0)" : "translate3d(0, 18px, 0)",
              transition:
                "opacity 620ms var(--ease-liquid) 150ms, transform 620ms var(--ease-liquid) 150ms",
            }}
          >
            {t.subtitle}
          </p>

          {/* Ambient Scene Switcher with Viscous Sliding Glass Pill Thumb */}
          <div
            className="lg-hero-item inline-flex flex-col sm:flex-row items-center gap-2.5 p-2"
            role="group"
            aria-label={t.sceneLabel}
            style={{
              backgroundColor: glassSurfaceBg,
              backdropFilter: blurFilter,
              WebkitBackdropFilter: blurFilter,
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-pill)",
              boxShadow: rimShadow,
              opacity: introReady ? 1 : 0,
              transform: introReady ? "translate3d(0, 0, 0)" : "translate3d(0, 14px, 0)",
              transition:
                "opacity 640ms var(--ease-liquid) 220ms, transform 640ms var(--ease-liquid) 220ms",
            }}
          >
            <span
              className="px-3 text-xs font-medium inline-flex items-center gap-1.5"
              style={{ color: "var(--color-text-muted)" }}
            >
              <Sun className="w-3.5 h-3.5" aria-hidden="true" />
              {t.sceneLabel}
            </span>

            <div
              style={{
                position: "relative",
                display: "grid",
                gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                padding: "4px",
                borderRadius: "var(--radius-pill)",
                backgroundColor: "var(--color-surface-recessed)",
                minWidth: "min(340px, 82vw)",
              }}
            >
              {/* Viscous Sliding Thumb */}
              <div
                aria-hidden="true"
                className="lg-sliding-thumb"
                style={{
                  position: "absolute",
                  top: "4px",
                  bottom: "4px",
                  left: "4px",
                  width: "calc((100% - 8px) / 3)",
                  transform: `translateX(${sceneIdx * 100}%)`,
                  transition: "transform 420ms cubic-bezier(0.34, 1.48, 0.64, 1)",
                  pointerEvents: "none",
                }}
              >
                <div
                  key={sceneIdx}
                  className="lg-viscous-thumb w-full h-full"
                  style={{
                    borderRadius: "var(--radius-pill)",
                    backgroundColor: "rgba(255, 255, 255, 0.94)",
                    boxShadow:
                      "0 4px 12px -4px rgba(15, 23, 42, 0.16), inset 0 1px 0 #ffffff",
                  }}
                />
              </div>

              {sceneKeys.map((id) => {
                const active = scene === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleSceneChange(id)}
                    aria-pressed={active}
                    className="relative z-10 cursor-pointer inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap"
                    style={{
                      color: active ? "var(--color-text)" : "var(--color-text-muted)",
                    }}
                  >
                    <span
                      style={{
                        width: "8px",
                        height: "8px",
                        borderRadius: "9999px",
                        background: SCENE_THEMES[id].swatch,
                        flexShrink: 0,
                      }}
                      aria-hidden="true"
                    />
                    <span className="truncate">{t.scenes[id]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 2 — Spatial Glass Control Deck */}
        <section
          id="control-deck"
          onPointerMove={handleDeckPointerMove}
          onPointerLeave={() => setDeckPointer((p) => ({ ...p, active: false }))}
          className="mt-10 relative overflow-hidden"
          style={{
            backgroundColor: glassSurfaceBg,
            backdropFilter: blurFilter,
            WebkitBackdropFilter: blurFilter,
            border: "1px solid var(--color-border)",
            borderRadius: "var(--radius-shell)",
            padding: "16px",
            boxShadow: rimShadow,
            transition: "background-color 280ms var(--ease-liquid)",
          }}
        >
          {/* Pointer-Reactive Specular Caustic Rim Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none"
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "inherit",
              opacity: deckPointer.active ? 0.65 : 0,
              background: `radial-gradient(380px circle at ${deckPointer.x}% ${deckPointer.y}%, rgba(255, 255, 255, 0.72), transparent 65%)`,
              transition: "opacity 240ms ease",
            }}
          />

          {/* Diagonal Specular Caustic Sweep on Lens / Scene Switch */}
          {causticTick > 0 && (
            <div
              key={causticTick}
              aria-hidden="true"
              className="lg-caustic-sheen pointer-events-none"
              style={{
                position: "absolute",
                inset: 0,
                width: "42%",
                background:
                  "linear-gradient(110deg, transparent 0%, rgba(255,255,255,0.72) 50%, transparent 100%)",
                zIndex: 25,
              }}
            />
          )}

          {/* Top Bar + Viscous Sliding Workspace Tabs */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-2 pb-4 pt-1">
            <div className="flex items-center gap-2.5">
              <Sparkles
                className="w-4 h-4"
                style={{ color: "var(--color-accent)" }}
                aria-hidden="true"
              />
              <span className="text-sm font-semibold">{t.shellTitle}</span>
              <span
                className="px-2 py-0.5 text-[10px] font-semibold"
                style={{
                  fontFamily: "var(--font-mono)",
                  backgroundColor: "var(--color-accent-soft)",
                  color: "var(--color-accent)",
                  borderRadius: "var(--radius-pill)",
                }}
              >
                {t.shellStatus}
              </span>
            </div>

            {/* Viscous Segmented Workspace Control */}
            <div
              role="tablist"
              aria-label={t.shellTitle}
              style={{
                position: "relative",
                display: "grid",
                gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                padding: "4px",
                backgroundColor: "var(--color-surface-recessed)",
                borderRadius: "var(--radius-pill)",
                width: "min(360px, 100%)",
              }}
            >
              <div
                aria-hidden="true"
                className="lg-sliding-thumb"
                style={{
                  position: "absolute",
                  top: "4px",
                  bottom: "4px",
                  left: "4px",
                  width: "calc((100% - 8px) / 3)",
                  transform: `translateX(${workspaceIdx * 100}%)`,
                  transition: "transform 420ms cubic-bezier(0.34, 1.48, 0.64, 1)",
                  pointerEvents: "none",
                }}
              >
                <div
                  key={workspaceIdx}
                  className="lg-viscous-thumb w-full h-full"
                  style={{
                    borderRadius: "var(--radius-pill)",
                    backgroundColor: "rgba(255, 255, 255, 0.94)",
                    boxShadow:
                      "0 4px 12px -4px rgba(15, 23, 42, 0.14), inset 0 1px 0 #ffffff",
                  }}
                />
              </div>

              {workspaceKeys.map((tabId) => {
                const active = workspaceTab === tabId;
                return (
                  <button
                    key={tabId}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleWorkspaceChange(tabId)}
                    className="relative z-10 cursor-pointer px-2 py-1.5 text-xs font-semibold truncate"
                    style={{
                      color: active ? "var(--color-text)" : "var(--color-text-muted)",
                    }}
                  >
                    {t.workspaceTabs[tabId]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Nested 24px Concentric Panes */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Left Optical Lens Pane with Blur-Morph Transition */}
            <div
              className="lg:col-span-7 flex flex-col justify-between gap-6 p-6"
              style={{
                backgroundColor: glassElevatedBg,
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-card)",
                boxShadow: rimShadow,
              }}
            >
              <div key={`${workspaceTab}-${scene}`} className="lg-morph-pane space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span
                      className="inline-block text-[11px] font-semibold mb-2"
                      style={{
                        fontFamily: "var(--font-mono)",
                        color: "var(--color-accent)",
                      }}
                    >
                      {activeContent.badge}
                    </span>
                    <h2
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "clamp(1.35rem, 2.4vw, 1.75rem)",
                        fontWeight: 600,
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {activeContent.title}
                    </h2>
                  </div>
                  <div
                    className="text-right shrink-0 px-3 py-1.5"
                    style={{
                      backgroundColor: "var(--color-surface-recessed)",
                      borderRadius: "var(--radius-inner)",
                    }}
                  >
                    <div
                      className="text-[10px] font-medium"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      {activeContent.metricLabel}
                    </div>
                    <div
                      className="text-xs font-semibold"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {activeContent.metricValue}
                    </div>
                  </div>
                </div>

                <p
                  style={{
                    fontSize: "var(--text-body)",
                    color: "var(--color-text-muted)",
                    lineHeight: "var(--leading-body)",
                  }}
                >
                  {activeContent.desc}
                </p>

                <div
                  className="flex flex-col sm:flex-row items-center justify-between gap-5 p-4"
                  style={{
                    backgroundColor: "var(--color-surface-recessed)",
                    borderRadius: "var(--radius-inner)",
                  }}
                >
                  <svg
                    viewBox="0 0 180 110"
                    className="w-40 h-auto shrink-0"
                    role="img"
                    aria-label={activeContent.title}
                  >
                    <defs>
                      <linearGradient id="lgSphere" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.92" />
                        <stop offset="100%" stopColor="#0066FF" stopOpacity="0.88" />
                      </linearGradient>
                    </defs>
                    <circle
                      cx="90"
                      cy="55"
                      r="44"
                      fill="none"
                      stroke="rgba(0,102,255,0.22)"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />
                    <circle
                      cx="90"
                      cy="55"
                      r="30"
                      fill="rgba(255,255,255,0.78)"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                    <circle cx="90" cy="55" r="16" fill="url(#lgSphere)" />
                    <circle cx="85" cy="49" r="4" fill="rgba(255,255,255,0.8)" />
                    {workspaceTab === "audio" && (
                      <>
                        <circle cx="34" cy="55" r="6" fill="#0066FF" opacity="0.55" />
                        <circle cx="146" cy="55" r="6" fill="#0066FF" opacity="0.55" />
                      </>
                    )}
                    {workspaceTab === "continuity" && (
                      <>
                        <rect
                          x="20"
                          y="42"
                          width="22"
                          height="26"
                          rx="5"
                          fill="#FFFFFF"
                          stroke="#0066FF"
                          strokeWidth="1.5"
                        />
                        <rect
                          x="138"
                          y="42"
                          width="22"
                          height="26"
                          rx="5"
                          fill="#FFFFFF"
                          stroke="#0066FF"
                          strokeWidth="1.5"
                        />
                      </>
                    )}
                  </svg>

                  <div className="w-full space-y-2">
                    {activeContent.subItems.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 px-3 py-2 text-xs font-medium"
                        style={{
                          backgroundColor: "rgba(255, 255, 255, 0.78)",
                          borderRadius: "10px",
                          border: "1px solid rgba(255, 255, 255, 0.9)",
                        }}
                      >
                        <Check
                          className="w-3.5 h-3.5 shrink-0"
                          style={{ color: "var(--color-accent)" }}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Optical Calibration Controls */}
            <div
              className="lg:col-span-5 flex flex-col justify-between gap-4 p-6"
              style={{
                backgroundColor: glassElevatedBg,
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-card)",
                boxShadow: rimShadow,
              }}
            >
              <div>
                <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
                  <Layers
                    className="w-4 h-4"
                    style={{ color: "var(--color-accent)" }}
                    aria-hidden="true"
                  />
                  {t.controlsTitle}
                </h3>

                {/* Viscous Sliding Refraction Presets */}
                <div className="mb-4">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span style={{ color: "var(--color-text-muted)" }}>
                      {t.refractionLabel}
                    </span>
                    <span
                      className="font-semibold"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {refraction}%
                    </span>
                  </div>
                  <div
                    role="group"
                    aria-label={t.refractionLabel}
                    style={{
                      position: "relative",
                      display: "grid",
                      gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                      padding: "4px",
                      backgroundColor: "var(--color-surface-recessed)",
                      borderRadius: "var(--radius-inner)",
                    }}
                  >
                    <div
                      aria-hidden="true"
                      className="lg-sliding-thumb"
                      style={{
                        position: "absolute",
                        top: "4px",
                        bottom: "4px",
                        left: "4px",
                        width: "calc((100% - 8px) / 3)",
                        transform: `translateX(${refractionIdx * 100}%)`,
                        transition: "transform 420ms cubic-bezier(0.34, 1.48, 0.64, 1)",
                        pointerEvents: "none",
                      }}
                    >
                      <div
                        key={refractionIdx}
                        className="lg-viscous-thumb w-full h-full"
                        style={{
                          borderRadius: "12px",
                          backgroundColor: "rgba(255, 255, 255, 0.94)",
                          boxShadow:
                            "0 4px 12px -4px rgba(15, 23, 42, 0.16), inset 0 1px 0 #ffffff",
                        }}
                      />
                    </div>

                    {refractionKeys.map((val) => {
                      const active = refraction === val;
                      return (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setRefraction(val)}
                          aria-pressed={active}
                          className="relative z-10 cursor-pointer py-2 text-xs font-semibold"
                          style={{
                            fontFamily: "var(--font-mono)",
                            color: active
                              ? "var(--color-accent)"
                              : "var(--color-text-muted)",
                          }}
                        >
                          {val}%
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Glossy Toggle Switches */}
                <div className="space-y-2.5 mb-4">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={specularRim}
                    onClick={() => setSpecularRim((prev) => !prev)}
                    className="w-full cursor-pointer flex items-center justify-between gap-3 p-3 text-left"
                    style={{
                      backgroundColor: "var(--color-surface-recessed)",
                      borderRadius: "var(--radius-inner)",
                    }}
                  >
                    <span className="text-xs font-semibold">{t.specularToggle}</span>
                    <span
                      aria-hidden="true"
                      style={{
                        width: "44px",
                        height: "26px",
                        padding: "3px",
                        borderRadius: "9999px",
                        backgroundColor: specularRim
                          ? "var(--color-accent)"
                          : "rgba(15, 23, 42, 0.18)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: specularRim ? "flex-end" : "flex-start",
                        transition: "background-color 200ms ease",
                      }}
                    >
                      <span
                        style={{
                          width: "20px",
                          height: "20px",
                          borderRadius: "9999px",
                          backgroundColor: "#FFFFFF",
                          boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                        }}
                      />
                    </span>
                  </button>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={ambientDimming}
                    onClick={() => setAmbientDimming((prev) => !prev)}
                    className="w-full cursor-pointer flex items-center justify-between gap-3 p-3 text-left"
                    style={{
                      backgroundColor: "var(--color-surface-recessed)",
                      borderRadius: "var(--radius-inner)",
                    }}
                  >
                    <span className="text-xs font-semibold">{t.dimmingToggle}</span>
                    <span
                      aria-hidden="true"
                      style={{
                        width: "44px",
                        height: "26px",
                        padding: "3px",
                        borderRadius: "9999px",
                        backgroundColor: ambientDimming
                          ? "var(--color-accent)"
                          : "rgba(15, 23, 42, 0.18)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: ambientDimming ? "flex-end" : "flex-start",
                        transition: "background-color 200ms ease",
                      }}
                    >
                      <span
                        style={{
                          width: "20px",
                          height: "20px",
                          borderRadius: "9999px",
                          backgroundColor: "#FFFFFF",
                          boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                        }}
                      />
                    </span>
                  </button>
                </div>

                {/* Interactive Luminosity & Spatial Mix Slider Pills */}
                <div className="space-y-2.5">
                  <div
                    className="px-3.5 py-2.5"
                    style={{
                      backgroundColor: "var(--color-surface-recessed)",
                      borderRadius: "var(--radius-inner)",
                    }}
                  >
                    <div className="flex items-center justify-between text-[11px] font-medium mb-1.5">
                      <label htmlFor="lg-lum-slider" style={{ color: "var(--color-text-muted)" }}>
                        {t.brightnessLabel}
                      </label>
                      <span style={{ fontFamily: "var(--font-mono)" }}>{luminosity}%</span>
                    </div>
                    <input
                      id="lg-lum-slider"
                      type="range"
                      min={60}
                      max={100}
                      value={luminosity}
                      onChange={(e) => setLuminosity(Number(e.target.value))}
                      className="w-full accent-[#0066FF] cursor-pointer"
                    />
                  </div>

                  <div
                    className="px-3.5 py-2.5"
                    style={{
                      backgroundColor: "var(--color-surface-recessed)",
                      borderRadius: "var(--radius-inner)",
                    }}
                  >
                    <div className="flex items-center justify-between text-[11px] font-medium mb-1.5">
                      <label htmlFor="lg-mix-slider" style={{ color: "var(--color-text-muted)" }}>
                        {t.spatialMixLabel}
                      </label>
                      <span style={{ fontFamily: "var(--font-mono)" }}>{orbSpread}%</span>
                    </div>
                    <input
                      id="lg-mix-slider"
                      type="range"
                      min={20}
                      max={100}
                      value={orbSpread}
                      onChange={(e) => setOrbSpread(Number(e.target.value))}
                      className="w-full accent-[#0066FF] cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div
                className="flex items-center justify-between px-3.5 py-2.5 text-xs"
                style={{
                  fontFamily: "var(--font-mono)",
                  backgroundColor: "rgba(255,255,255,0.68)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-inner)",
                  color: "var(--color-text-muted)",
                }}
              >
                <span className="inline-flex items-center gap-1.5">
                  <Laptop className="w-3.5 h-3.5" aria-hidden="true" />
                  radius-shell
                </span>
                <span>32px / 24px / 16px</span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3 — Interactive Floating Liquid Glass Dock & App Switcher */}
        <section id="dock" style={{ paddingTop: "var(--space-section)" }}>
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-8">
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  color: "var(--color-accent)",
                  marginBottom: "0.45rem",
                }}
              >
                {t.dockEyebrow}
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "var(--text-section)",
                  fontWeight: 600,
                  letterSpacing: "-0.025em",
                  lineHeight: 1.12,
                  marginBottom: "0.6rem",
                }}
              >
                {t.dockTitle}
              </h2>
              <p style={{ color: "var(--color-text-muted)", lineHeight: "var(--leading-body)" }}>
                {t.dockSubtitle}
              </p>
            </div>
          </Reveal>

          <Reveal delay={70}>
            <div className="max-w-3xl mx-auto flex flex-col items-center gap-6">
              {/* Floating Morphed Glass Window */}
              <div
                className="w-full p-6 sm:p-7"
                style={{
                  backgroundColor: glassElevatedBg,
                  backdropFilter: blurFilter,
                  WebkitBackdropFilter: blurFilter,
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-shell)",
                  boxShadow: rimShadow,
                }}
              >
                <div key={activeDockApp} className="lg-morph-pane">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                    <div>
                      <span
                        className="inline-block text-[11px] font-semibold mb-1.5"
                        style={{
                          fontFamily: "var(--font-mono)",
                          color: "var(--color-accent)",
                        }}
                      >
                        {activeDockObj.badge}
                      </span>
                      <h3
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "clamp(1.3rem, 2.2vw, 1.65rem)",
                          fontWeight: 600,
                        }}
                      >
                        {activeDockObj.headline}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => setDockActionPlaying((p) => !p)}
                      className="cursor-pointer inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold"
                      style={{
                        borderRadius: "var(--radius-pill)",
                        backgroundColor: dockActionPlaying
                          ? "var(--color-accent)"
                          : "var(--color-surface-recessed)",
                        color: dockActionPlaying
                          ? "var(--color-on-accent)"
                          : "var(--color-text)",
                      }}
                    >
                      {dockActionPlaying ? (
                        <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      {dockActionPlaying
                        ? activeDockObj.actionActive
                        : activeDockObj.actionIdle}
                    </button>
                  </div>

                  <p
                    className="text-sm mb-5"
                    style={{
                      color: "var(--color-text-muted)",
                      lineHeight: "var(--leading-body)",
                    }}
                  >
                    {activeDockObj.detail}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                    {/* App-Specific Visual Telemetry */}
                    <div
                      className="sm:col-span-5 p-4 flex flex-col justify-between min-h-[120px]"
                      style={{
                        backgroundColor: "var(--color-surface-recessed)",
                        borderRadius: "var(--radius-inner)",
                      }}
                    >
                      <div className="flex items-center justify-between text-[11px]">
                        <span style={{ color: "var(--color-text-muted)" }}>
                          {activeDockObj.metricLabel}
                        </span>
                        <span
                          className="font-semibold"
                          style={{ fontFamily: "var(--font-mono)" }}
                        >
                          {activeDockObj.metricValue}
                        </span>
                      </div>

                      {activeDockApp === "music" ? (
                        <div
                          className="flex items-end justify-between gap-1.5 h-12 pt-3"
                          aria-hidden="true"
                        >
                          {EQUALIZER_BARS.map((heightPct, idx) => (
                            <span
                              key={idx}
                              className={dockActionPlaying ? "lg-eq-bar flex-1 rounded-full" : "flex-1 rounded-full"}
                              style={{
                                height: `${heightPct}%`,
                                backgroundColor: "var(--color-accent)",
                                animationDelay: `${idx * 110}ms`,
                                opacity: dockActionPlaying ? 0.9 : 0.35,
                              }}
                            />
                          ))}
                        </div>
                      ) : (
                        <div className="pt-3 flex items-center gap-2 text-xs font-semibold">
                          <span
                            className="w-2.5 h-2.5 rounded-full"
                            style={{
                              backgroundColor: dockActionPlaying
                                ? "var(--color-accent)"
                                : "#94A3B8",
                            }}
                            aria-hidden="true"
                          />
                          <span>{activeDockObj.name}</span>
                        </div>
                      )}
                    </div>

                    <div className="sm:col-span-7 space-y-2">
                      {activeDockObj.items.map((item) => (
                        <div
                          key={item}
                          className="flex items-center justify-between px-3.5 py-2 text-xs font-medium"
                          style={{
                            backgroundColor: "rgba(255,255,255,0.75)",
                            borderRadius: "10px",
                            border: "1px solid rgba(255,255,255,0.92)",
                          }}
                        >
                          <span>{item}</span>
                          <Check
                            className="w-3.5 h-3.5 shrink-0"
                            style={{ color: "var(--color-accent)" }}
                            aria-hidden="true"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Translucent Capsule Dock */}
              <div
                role="tablist"
                aria-label={t.dockAria}
                className="inline-flex flex-wrap justify-center items-center gap-2.5 sm:gap-3.5 px-4 py-3"
                style={{
                  backgroundColor: glassSurfaceBg,
                  backdropFilter: blurFilter,
                  WebkitBackdropFilter: blurFilter,
                  border: "1px solid var(--color-border)",
                  borderRadius: "28px",
                  boxShadow: rimShadow,
                }}
              >
                {t.dockApps.map((app) => {
                  const active = app.id === activeDockApp;
                  const IconMap: Record<DockAppId, typeof FolderSearch> = {
                    finder: FolderSearch,
                    music: Music,
                    weather: CloudSun,
                    timer: Clock,
                    drop: Radio,
                  };
                  const AppIcon = IconMap[app.id];
                  return (
                    <button
                      key={app.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={app.name}
                      onClick={() => setActiveDockApp(app.id)}
                      className="lg-dock-btn cursor-pointer flex flex-col items-center gap-1.5 px-2.5 py-1.5"
                      style={{
                        transform: active
                          ? "translateY(-6px) scale(1.14)"
                          : "translateY(0) scale(1)",
                        transition: "transform 360ms cubic-bezier(0.34, 1.48, 0.64, 1)",
                      }}
                    >
                      <span
                        className="w-11 h-11 flex items-center justify-center"
                        style={{
                          borderRadius: "14px",
                          backgroundColor: active
                            ? "var(--color-accent)"
                            : "rgba(255, 255, 255, 0.85)",
                          color: active ? "#FFFFFF" : "var(--color-text)",
                          border: "1px solid rgba(255,255,255,0.92)",
                          boxShadow: active
                            ? "var(--shadow-pill)"
                            : "0 4px 10px -4px rgba(15, 23, 42, 0.16)",
                        }}
                      >
                        <AppIcon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <span
                        className="text-[11px] font-semibold whitespace-nowrap"
                        style={{
                          color: active ? "var(--color-text)" : "var(--color-text-muted)",
                        }}
                      >
                        {app.name}
                      </span>
                      <span
                        aria-hidden="true"
                        style={{
                          width: "4px",
                          height: "4px",
                          borderRadius: "9999px",
                          backgroundColor: active ? "var(--color-accent)" : "transparent",
                        }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </section>

        {/* SECTION 4 — Interactive 3-Layer Notification Fan-Out Stack */}
        <section style={{ paddingTop: "var(--space-section)" }}>
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <p
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    color: "var(--color-accent)",
                  }}
                >
                  {t.notifEyebrow}
                </p>
                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "var(--text-section)",
                    fontWeight: 600,
                    letterSpacing: "-0.025em",
                    lineHeight: 1.12,
                  }}
                >
                  {t.notifTitle}
                </h2>
                <p style={{ color: "var(--color-text-muted)", lineHeight: "var(--leading-body)" }}>
                  {t.notifSubtitle}
                </p>
                <button
                  type="button"
                  onClick={() => setStackExpanded((s) => !s)}
                  className="cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold"
                  style={{
                    backgroundColor: glassElevatedBg,
                    backdropFilter: blurFilter,
                    WebkitBackdropFilter: blurFilter,
                    border: "1px solid var(--color-border)",
                    borderRadius: "var(--radius-pill)",
                    boxShadow: rimShadow,
                  }}
                >
                  <Layers className="w-3.5 h-3.5" style={{ color: "var(--color-accent)" }} aria-hidden="true" />
                  {stackExpanded ? t.notifCollapseBtn : t.notifExpandBtn}
                </button>
              </div>

              <div className="lg:col-span-7">
                <div
                  className="relative w-full"
                  style={{
                    minHeight: stackExpanded ? "410px" : "190px",
                    transition: "min-height 420ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  {t.notifications.map((notif, idx) => {
                    const yOffset = stackExpanded ? idx * 132 : idx * 14;
                    const scale = stackExpanded ? 1 : 1 - idx * 0.045;
                    const opacity = stackExpanded ? 1 : 1 - idx * 0.16;
                    const isPicked = selectedNotif === idx;

                    return (
                      <button
                        key={notif.id}
                        type="button"
                        onClick={() => {
                          if (!stackExpanded) {
                            setStackExpanded(true);
                          } else {
                            setSelectedNotif(idx);
                          }
                        }}
                        aria-expanded={stackExpanded}
                        className="lg-notif-card w-full text-left cursor-pointer p-5"
                        style={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          right: 0,
                          zIndex: stackExpanded ? (isPicked ? 20 : 10 - idx) : 10 - idx,
                          backgroundColor: glassElevatedBg,
                          backdropFilter: blurFilter,
                          WebkitBackdropFilter: blurFilter,
                          border:
                            stackExpanded && isPicked
                              ? "1.5px solid var(--color-accent)"
                              : "1px solid var(--color-border)",
                          borderRadius: "var(--radius-card)",
                          boxShadow: rimShadow,
                          opacity,
                          transform: `translate3d(0, ${yOffset}px, 0) scale(${scale})`,
                          transformOrigin: "top center",
                          transition:
                            "transform 460ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms ease",
                        }}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span
                            className="text-[11px] font-semibold"
                            style={{ color: "var(--color-accent)" }}
                          >
                            {notif.app}
                          </span>
                          <div className="flex items-center gap-2">
                            <span
                              className="px-2 py-0.5 text-[10px] font-semibold"
                              style={{
                                fontFamily: "var(--font-mono)",
                                backgroundColor: "var(--color-surface-recessed)",
                                borderRadius: "var(--radius-pill)",
                                color: "var(--color-text-muted)",
                              }}
                            >
                              {notif.tag}
                            </span>
                            <span
                              className="text-[11px]"
                              style={{ color: "var(--color-text-subtle)" }}
                            >
                              {notif.time}
                            </span>
                          </div>
                        </div>
                        <div className="text-sm font-semibold mb-1">{notif.title}</div>
                        <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>
                          {notif.body}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* SECTION 5 — Interactive Concentric Squircle Radius Inspector */}
        <section id="geometry" style={{ paddingTop: "var(--space-section)" }}>
          <Reveal>
            <div
              className="p-6 sm:p-8"
              style={{
                backgroundColor: glassSurfaceBg,
                backdropFilter: blurFilter,
                WebkitBackdropFilter: blurFilter,
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-shell)",
                boxShadow: rimShadow,
              }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 space-y-5">
                  <div>
                    <p
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        letterSpacing: "0.08em",
                        color: "var(--color-accent)",
                        marginBottom: "0.45rem",
                      }}
                    >
                      {t.geomEyebrow}
                    </p>
                    <h2
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "clamp(1.5rem, 2.8vw, 2.15rem)",
                        fontWeight: 600,
                        letterSpacing: "-0.025em",
                        lineHeight: 1.12,
                        marginBottom: "0.6rem",
                      }}
                    >
                      {t.geomTitle}
                    </h2>
                    <p
                      className="text-sm"
                      style={{
                        color: "var(--color-text-muted)",
                        lineHeight: "var(--leading-body)",
                      }}
                    >
                      {t.geomSubtitle}
                    </p>
                  </div>

                  {/* Viscous Padding Preset Selector */}
                  <div>
                    <div
                      className="text-xs font-semibold mb-2"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      {t.geomPaddingLabel}: <span style={{ fontFamily: "var(--font-mono)" }}>{paddingPreset}px</span>
                    </div>
                    <div
                      role="group"
                      aria-label={t.geomPaddingLabel}
                      style={{
                        position: "relative",
                        display: "grid",
                        gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                        padding: "4px",
                        backgroundColor: "var(--color-surface-recessed)",
                        borderRadius: "var(--radius-pill)",
                      }}
                    >
                      <div
                        aria-hidden="true"
                        className="lg-sliding-thumb"
                        style={{
                          position: "absolute",
                          top: "4px",
                          bottom: "4px",
                          left: "4px",
                          width: "calc((100% - 8px) / 3)",
                          transform: `translateX(${paddingIdx * 100}%)`,
                          transition: "transform 420ms cubic-bezier(0.34, 1.48, 0.64, 1)",
                          pointerEvents: "none",
                        }}
                      >
                        <div
                          key={paddingIdx}
                          className="lg-viscous-thumb w-full h-full"
                          style={{
                            borderRadius: "var(--radius-pill)",
                            backgroundColor: "rgba(255, 255, 255, 0.94)",
                            boxShadow:
                              "0 4px 12px -4px rgba(15, 23, 42, 0.16), inset 0 1px 0 #ffffff",
                          }}
                        />
                      </div>

                      {paddingKeys.map((pVal) => {
                        const active = paddingPreset === pVal;
                        return (
                          <button
                            key={pVal}
                            type="button"
                            onClick={() => setPaddingPreset(pVal)}
                            aria-pressed={active}
                            className="relative z-10 cursor-pointer py-2 text-xs font-semibold"
                            style={{
                              fontFamily: "var(--font-mono)",
                              color: active
                                ? "var(--color-accent)"
                                : "var(--color-text-muted)",
                            }}
                          >
                            {pVal}px
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Live Telemetry Readout */}
                  <div
                    className="grid grid-cols-3 gap-2 text-center p-3"
                    style={{
                      backgroundColor: "var(--color-surface-recessed)",
                      borderRadius: "var(--radius-inner)",
                    }}
                  >
                    <div>
                      <div className="text-[10px]" style={{ color: "var(--color-text-muted)" }}>
                        {t.geomOuterLabel}
                      </div>
                      <div className="text-sm font-semibold" style={{ fontFamily: "var(--font-mono)" }}>
                        {rOuter}px
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px]" style={{ color: "var(--color-text-muted)" }}>
                        {t.geomCardLabel}
                      </div>
                      <div className="text-sm font-semibold" style={{ fontFamily: "var(--font-mono)" }}>
                        {rCard}px
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px]" style={{ color: "var(--color-text-muted)" }}>
                        {t.geomInnerLabel}
                      </div>
                      <div className="text-sm font-semibold" style={{ fontFamily: "var(--font-mono)" }}>
                        {rInner}px
                      </div>
                    </div>
                  </div>
                </div>

                {/* Live Nested Glass Rings Preview */}
                <div className="lg:col-span-7 flex flex-col items-center justify-center">
                  <div
                    className="w-full"
                    style={{
                      backgroundColor: "rgba(255, 255, 255, 0.56)",
                      border: "1.5px solid rgba(255, 255, 255, 0.9)",
                      borderRadius: `${rOuter}px`,
                      padding: `${paddingPreset}px`,
                      boxShadow: rimShadow,
                      transition:
                        "border-radius 380ms var(--ease-liquid), padding 380ms var(--ease-liquid)",
                    }}
                  >
                    <div
                      style={{
                        backgroundColor: "rgba(255, 255, 255, 0.72)",
                        border: "1px solid rgba(255, 255, 255, 0.95)",
                        borderRadius: `${rCard}px`,
                        padding: `${paddingPreset}px`,
                        transition:
                          "border-radius 380ms var(--ease-liquid), padding 380ms var(--ease-liquid)",
                      }}
                    >
                      <div
                        className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        style={{
                          backgroundColor: "rgba(255, 255, 255, 0.9)",
                          border: "1px solid rgba(0, 102, 255, 0.22)",
                          borderRadius: `${rInner}px`,
                        }}
                      >
                        <div>
                          <div
                            className="text-xs font-semibold mb-1"
                            style={{
                              fontFamily: "var(--font-mono)",
                              color: "var(--color-accent)",
                            }}
                          >
                            {`${rOuter}px -> ${rCard}px -> ${rInner}px`}
                          </div>
                          <div className="text-sm font-semibold">{t.geomFormulaNote}</div>
                        </div>
                        <span
                          className="shrink-0 px-3 py-1 text-xs font-semibold"
                          style={{
                            fontFamily: "var(--font-mono)",
                            backgroundColor: "var(--color-accent-soft)",
                            color: "var(--color-accent)",
                            borderRadius: "var(--radius-pill)",
                          }}
                        >
                          P = {paddingPreset}px
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* SECTION 6 — 6-Card Optical Architecture Bento Grid */}
        <section id="architecture" style={{ paddingTop: "var(--space-section)" }}>
          <Reveal>
            <div className="mb-8 max-w-2xl">
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  color: "var(--color-accent)",
                  marginBottom: "0.4rem",
                }}
              >
                {t.bentoEyebrow}
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "var(--text-section)",
                  fontWeight: 600,
                  letterSpacing: "-0.025em",
                  lineHeight: 1.12,
                }}
              >
                {t.bentoTitle}
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {t.cards.map((card, idx) => {
              const Icons = [Layers, Sparkles, Headphones, Sun, Laptop, Check];
              const Icon = Icons[idx] ?? Layers;
              return (
                <Reveal key={card.stat} delay={idx * 65}>
                  <article
                    className="h-full flex flex-col justify-between"
                    style={{
                      backgroundColor: glassSurfaceBg,
                      backdropFilter: blurFilter,
                      WebkitBackdropFilter: blurFilter,
                      border: "1px solid var(--color-border)",
                      borderRadius: "var(--radius-card)",
                      padding: "1.75rem",
                      boxShadow: rimShadow,
                    }}
                  >
                    <div className="flex items-center justify-between mb-5">
                      <span
                        className="text-xs font-semibold"
                        style={{ color: "var(--color-text-muted)" }}
                      >
                        {card.unit}
                      </span>
                      <Icon
                        className="w-4 h-4"
                        style={{ color: "var(--color-accent)" }}
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <p
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "2.15rem",
                          fontWeight: 600,
                          letterSpacing: "-0.03em",
                          lineHeight: 1,
                          marginBottom: "0.8rem",
                        }}
                      >
                        {card.stat}
                      </p>
                      <h3 className="text-base font-semibold mb-2">{card.title}</h3>
                      <p
                        className="text-sm"
                        style={{
                          color: "var(--color-text-muted)",
                          lineHeight: "var(--leading-body)",
                        }}
                      >
                        {card.desc}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* SECTION 7 — Interactive SDK & Shader Code Switcher */}
        <section id="sdk" style={{ paddingTop: "var(--space-section)" }}>
          <Reveal>
            <div
              className="p-6 sm:p-8"
              style={{
                backgroundColor: glassSurfaceBg,
                backdropFilter: blurFilter,
                WebkitBackdropFilter: blurFilter,
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-shell)",
                boxShadow: rimShadow,
              }}
            >
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-6">
                <div className="max-w-xl">
                  <p
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      letterSpacing: "0.08em",
                      color: "var(--color-accent)",
                      marginBottom: "0.4rem",
                    }}
                  >
                    {t.sdkEyebrow}
                  </p>
                  <h2
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(1.5rem, 2.8vw, 2.15rem)",
                      fontWeight: 600,
                      letterSpacing: "-0.025em",
                      lineHeight: 1.12,
                      marginBottom: "0.5rem",
                    }}
                  >
                    {t.sdkTitle}
                  </h2>
                  <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
                    {t.sdkSubtitle}
                  </p>
                </div>

                {/* Viscous Sliding SDK Tabs */}
                <div
                  role="tablist"
                  aria-label={t.sdkEyebrow}
                  style={{
                    position: "relative",
                    display: "grid",
                    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                    padding: "4px",
                    backgroundColor: "var(--color-surface-recessed)",
                    borderRadius: "var(--radius-pill)",
                    width: "min(440px, 100%)",
                  }}
                >
                  <div
                    aria-hidden="true"
                    className="lg-sliding-thumb"
                    style={{
                      position: "absolute",
                      top: "4px",
                      bottom: "4px",
                      left: "4px",
                      width: "calc((100% - 8px) / 3)",
                      transform: `translateX(${sdkIdx * 100}%)`,
                      transition: "transform 420ms cubic-bezier(0.34, 1.48, 0.64, 1)",
                      pointerEvents: "none",
                    }}
                  >
                    <div
                      key={sdkIdx}
                      className="lg-viscous-thumb w-full h-full"
                      style={{
                        borderRadius: "var(--radius-pill)",
                        backgroundColor: "rgba(255, 255, 255, 0.94)",
                        boxShadow:
                          "0 4px 12px -4px rgba(15, 23, 42, 0.16), inset 0 1px 0 #ffffff",
                      }}
                    />
                  </div>

                  {sdkKeys.map((tabId) => {
                    const active = sdkTab === tabId;
                    return (
                      <button
                        key={tabId}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => {
                          setSdkTab(tabId);
                          setCopiedSdk(false);
                        }}
                        className="relative z-10 cursor-pointer px-2 py-2 text-xs font-semibold truncate"
                        style={{
                          color: active ? "var(--color-text)" : "var(--color-text-muted)",
                        }}
                      >
                        {t.sdkTabs[tabId]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                className="overflow-hidden"
                style={{
                  backgroundColor: "rgba(11, 19, 36, 0.92)",
                  color: "#F8FAFC",
                  borderRadius: "var(--radius-card)",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                }}
              >
                <div
                  className="flex items-center justify-between px-4 py-3 text-xs"
                  style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.12)" }}
                >
                  <span
                    className="inline-flex items-center gap-2 font-semibold"
                    style={{ fontFamily: "var(--font-mono)", color: "#7DD3FC" }}
                  >
                    <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                    {t.sdkTabs[sdkTab]}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopySdk}
                    className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1 font-semibold"
                    style={{
                      borderRadius: "var(--radius-pill)",
                      backgroundColor: "rgba(255, 255, 255, 0.12)",
                      color: "#FFFFFF",
                    }}
                  >
                    {copiedSdk ? (
                      <Check className="w-3 h-3" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3 h-3" aria-hidden="true" />
                    )}
                    {copiedSdk ? t.copiedBtn : t.copyBtn}
                  </button>
                </div>
                <pre
                  key={sdkTab}
                  className="lg-morph-pane p-5 text-xs sm:text-sm overflow-x-auto leading-relaxed"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  <code>{SDK_SNIPPETS[sdkTab]}</code>
                </pre>
              </div>
              <p className="mt-3 text-xs" style={{ color: "var(--color-text-muted)" }}>
                {t.sdkNotes[sdkTab]}
              </p>
            </div>
          </Reveal>
        </section>

        {/* SECTION 8 — Floating Glass Release Platter */}
        <section id="release" style={{ paddingTop: "var(--space-section)" }}>
          <Reveal>
            <div
              className="text-center p-8 sm:p-12"
              style={{
                backgroundColor: glassElevatedBg,
                backdropFilter: blurFilter,
                WebkitBackdropFilter: blurFilter,
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-shell)",
                boxShadow: rimShadow,
              }}
            >
              <p
                className="text-xs font-semibold mb-3"
                style={{ fontFamily: "var(--font-mono)", color: "var(--color-accent)" }}
              >
                {t.releaseMeta}
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "var(--text-section)",
                  fontWeight: 600,
                  letterSpacing: "-0.025em",
                  marginBottom: "0.75rem",
                }}
              >
                {t.closingTitle}
              </h2>
              <p
                className="mx-auto mb-6 max-w-xl"
                style={{
                  color: "var(--color-text-muted)",
                  lineHeight: "var(--leading-body)",
                }}
              >
                {t.closingDesc}
              </p>
              <a
                href="#control-deck"
                className="inline-flex items-center gap-2 font-semibold text-sm"
                style={{
                  backgroundColor: "var(--color-accent)",
                  color: "var(--color-on-accent)",
                  borderRadius: "var(--radius-pill)",
                  padding: "12px 26px",
                  boxShadow: "var(--shadow-pill)",
                }}
              >
                {t.closingCta}
              </a>
            </div>
          </Reveal>
        </section>
      </main>

      {/* Multi-Column Translucent Footer */}
      <footer
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "0 1.25rem 3rem",
        }}
      >
        <div
          className="p-7 sm:p-9"
          style={{
            backgroundColor: glassSurfaceBg,
            backdropFilter: blurFilter,
            WebkitBackdropFilter: blurFilter,
            border: "1px solid var(--color-border)",
            borderRadius: "var(--radius-shell)",
            boxShadow: rimShadow,
          }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-8">
            {t.footerColumns.map((col) => (
              <div key={col.heading}>
                <h4 className="text-xs font-semibold mb-3">{col.heading}</h4>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#top"
                        className="text-xs hover:underline"
                        style={{ color: "var(--color-text-muted)" }}
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div
            className="pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs"
            style={{
              borderTop: "1px solid var(--color-border-subtle)",
              color: "var(--color-text-muted)",
            }}
          >
            <span style={{ fontWeight: 600, color: "var(--color-text)" }}>
              LUMEN OS 2.6
            </span>
            <span>{t.footer}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

"use client";

import { useState } from "react";
import {
  Check,
  Headphones,
  Layers,
  Laptop,
  Sparkles,
  Sun,
} from "lucide-react";
import { pickLocalized, type Locale } from "@/i18n/config";
import {
  LIQUID_GLASS_COPY,
  type BackdropSceneId,
  type RefractionPreset,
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
    orbA: "rgba(56, 189, 248, 0.55)",
    orbB: "rgba(99, 102, 241, 0.42)",
    orbC: "rgba(45, 212, 191, 0.45)",
    swatch: "linear-gradient(135deg, #38BDF8, #6366F1)",
  },
  coral: {
    bg: "#FFF3EE",
    orbA: "rgba(251, 113, 133, 0.5)",
    orbB: "rgba(251, 146, 60, 0.46)",
    orbC: "rgba(250, 204, 21, 0.36)",
    swatch: "linear-gradient(135deg, #FB7185, #FB923C)",
  },
  fjord: {
    bg: "#ECFEFF",
    orbA: "rgba(20, 184, 166, 0.52)",
    orbB: "rgba(59, 130, 246, 0.42)",
    orbC: "rgba(167, 243, 208, 0.58)",
    swatch: "linear-gradient(135deg, #14B8A6, #3B82F6)",
  },
};

const REFRACTION_MAP: Record<
  RefractionPreset,
  { blur: string; surfaceAlpha: number; elevatedAlpha: number }
> = {
  "35": { blur: "blur(16px) saturate(150%)", surfaceAlpha: 0.72, elevatedAlpha: 0.86 },
  "65": { blur: "blur(28px) saturate(185%)", surfaceAlpha: 0.58, elevatedAlpha: 0.78 },
  "100": { blur: "blur(40px) saturate(210%)", surfaceAlpha: 0.48, elevatedAlpha: 0.68 },
};

export default function LiquidGlassDemo({ lang = "en" }: { lang?: Locale }) {
  const [scene, setScene] = useState<BackdropSceneId>("alpine");
  const [workspaceTab, setWorkspaceTab] = useState<WorkspaceTabId>("focus");
  const [refraction, setRefraction] = useState<RefractionPreset>("65");
  const [specularRim, setSpecularRim] = useState(true);
  const [ambientDimming, setAmbientDimming] = useState(false);

  const t = pickLocalized(LIQUID_GLASS_COPY, lang);
  const activeScene = SCENE_THEMES[scene];
  const optical = REFRACTION_MAP[refraction];
  const activeContent = t.workspaceContent[workspaceTab];

  const glassSurfaceBg = `rgba(255, 255, 255, ${
    ambientDimming ? Math.min(0.84, optical.surfaceAlpha + 0.1) : optical.surfaceAlpha
  })`;
  const glassElevatedBg = `rgba(255, 255, 255, ${optical.elevatedAlpha})`;
  const rimShadow = specularRim
    ? "0 22px 52px -24px rgba(15, 23, 42, 0.24), inset 0 1.5px 0 rgba(255, 255, 255, 0.95), inset 0 -1px 0 rgba(255, 255, 255, 0.42)"
    : "0 14px 36px -20px rgba(15, 23, 42, 0.14)";

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        backgroundColor: activeScene.bg,
        color: "var(--color-text)",
        fontFamily: "var(--font-body)",
        overflowX: "clip",
        transition: "background-color 320ms var(--ease-liquid)",
      }}
    >
      {/* Dynamic Ambient Daylight Orbs */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
          opacity: ambientDimming ? 0.55 : 1,
          transition: "opacity 320ms var(--ease-liquid)",
        }}
      >
        <div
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
            filter: "blur(36px)",
            transition: "background 360ms ease",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "8%",
            right: "-8%",
            width: "48vw",
            height: "48vw",
            maxWidth: "520px",
            maxHeight: "520px",
            borderRadius: "9999px",
            background: `radial-gradient(circle, ${activeScene.orbB} 0%, transparent 70%)`,
            filter: "blur(42px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "5%",
            left: "28%",
            width: "44vw",
            height: "44vw",
            maxWidth: "460px",
            maxHeight: "460px",
            borderRadius: "9999px",
            background: `radial-gradient(circle, ${activeScene.orbC} 0%, transparent 72%)`,
            filter: "blur(40px)",
          }}
        />
      </div>

      {/* Floating Capsule Glass Dock Header */}
      <div className="sticky top-3 z-30 px-4 sm:px-6">
        <header
          style={{
            maxWidth: "960px",
            margin: "0 auto",
            padding: "8px 10px 8px 18px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
            backgroundColor: glassElevatedBg,
            backdropFilter: optical.blur,
            WebkitBackdropFilter: optical.blur,
            border: "1px solid var(--color-border)",
            borderRadius: "var(--radius-pill)",
            boxShadow: rimShadow,
          }}
        >
          <span
            className="inline-flex items-center gap-2 font-semibold text-sm tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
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
          </span>

          <nav
            aria-label="Optical navigation"
            className="hidden md:flex items-center gap-6 text-xs font-medium"
            style={{ color: "var(--color-text-muted)" }}
          >
            <a href="#control-deck" className="hover:opacity-80">
              {t.navLinks[0]}
            </a>
            <a href="#control-deck" className="hover:opacity-80">
              {t.navLinks[1]}
            </a>
            <a href="#architecture" className="hover:opacity-80">
              {t.navLinks[2]}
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

      {/* Main Content Stage */}
      <main
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "clamp(2.5rem, 6vw, 4.5rem) 1.25rem 4rem",
        }}
      >
        {/* Hero */}
        <section className="text-center max-w-3xl mx-auto">
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.08em",
              color: "var(--color-accent)",
              marginBottom: "0.85rem",
            }}
          >
            {t.eyebrow}
          </p>
          <h1
            className="text-balance"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-hero)",
              fontWeight: 600,
              letterSpacing: "var(--tracking-display)",
              lineHeight: "var(--leading-display)",
              marginBottom: "1.1rem",
            }}
          >
            {t.headline}
          </h1>
          <p
            style={{
              fontSize: "var(--text-body-lg)",
              color: "var(--color-text-muted)",
              lineHeight: "var(--leading-body)",
              maxWidth: "56ch",
              margin: "0 auto 1.75rem",
            }}
          >
            {t.subtitle}
          </p>

          {/* Ambient Scene Pill Switcher */}
          <div
            className="inline-flex flex-wrap items-center justify-center gap-2 p-1.5"
            role="group"
            aria-label={t.sceneLabel}
            style={{
              backgroundColor: glassSurfaceBg,
              backdropFilter: optical.blur,
              WebkitBackdropFilter: optical.blur,
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-pill)",
              boxShadow: rimShadow,
            }}
          >
            <span
              className="px-2.5 text-xs font-medium inline-flex items-center gap-1.5"
              style={{ color: "var(--color-text-muted)" }}
            >
              <Sun className="w-3.5 h-3.5" aria-hidden="true" />
              {t.sceneLabel}
            </span>
            {(["alpine", "coral", "fjord"] as BackdropSceneId[]).map((id) => {
              const active = scene === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setScene(id)}
                  aria-pressed={active}
                  className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold transition-all"
                  style={{
                    borderRadius: "var(--radius-pill)",
                    backgroundColor: active
                      ? "rgba(255, 255, 255, 0.92)"
                      : "transparent",
                    color: active ? "var(--color-text)" : "var(--color-text-muted)",
                    boxShadow: active
                      ? "0 4px 12px -4px rgba(15, 23, 42, 0.16)"
                      : "none",
                  }}
                >
                  <span
                    style={{
                      width: "10px",
                      height: "10px",
                      borderRadius: "9999px",
                      background: SCENE_THEMES[id].swatch,
                    }}
                    aria-hidden="true"
                  />
                  {t.scenes[id]}
                </button>
              );
            })}
          </div>
        </section>

        {/* Concentric Liquid Glass Control Center Shell */}
        <section
          id="control-deck"
          className="mt-10"
          style={{
            backgroundColor: glassSurfaceBg,
            backdropFilter: optical.blur,
            WebkitBackdropFilter: optical.blur,
            border: "1px solid var(--color-border)",
            borderRadius: "var(--radius-shell)",
            padding: "16px",
            boxShadow: rimShadow,
            transition: "all 280ms var(--ease-liquid)",
          }}
        >
          {/* Window Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-3 pb-4 pt-1">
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

            {/* Segmented Liquid Control */}
            <div
              className="inline-flex flex-wrap items-center gap-1 p-1"
              role="tablist"
              aria-label={t.shellTitle}
              style={{
                backgroundColor: "var(--color-surface-recessed)",
                borderRadius: "var(--radius-pill)",
              }}
            >
              {(["focus", "audio", "continuity"] as WorkspaceTabId[]).map(
                (tabId) => {
                  const active = workspaceTab === tabId;
                  return (
                    <button
                      key={tabId}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setWorkspaceTab(tabId)}
                      className="cursor-pointer px-3 py-1.5 text-xs font-semibold transition-all"
                      style={{
                        borderRadius: "var(--radius-pill)",
                        backgroundColor: active
                          ? "rgba(255, 255, 255, 0.92)"
                          : "transparent",
                        color: active
                          ? "var(--color-text)"
                          : "var(--color-text-muted)",
                        boxShadow: active
                          ? "0 4px 12px -4px rgba(15, 23, 42, 0.14)"
                          : "none",
                      }}
                    >
                      {t.workspaceTabs[tabId]}
                    </button>
                  );
                }
              )}
            </div>
          </div>

          {/* Nested 24px Concentric Panes */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Left Workspace Visual Pane */}
            <div
              className="lg:col-span-7 flex flex-col justify-between gap-6 p-6"
              style={{
                backgroundColor: glassElevatedBg,
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-card)",
                boxShadow: rimShadow,
              }}
            >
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

              {/* Concentric Spatial SVG Visual */}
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
                      <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.9" />
                      <stop offset="100%" stopColor="#0066FF" stopOpacity="0.85" />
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
                    fill="rgba(255,255,255,0.75)"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                  <circle cx="90" cy="55" r="16" fill="url(#lgSphere)" />
                  <circle cx="85" cy="49" r="4" fill="rgba(255,255,255,0.75)" />
                  {workspaceTab === "audio" && (
                    <>
                      <circle cx="34" cy="55" r="6" fill="#0066FF" opacity="0.5" />
                      <circle cx="146" cy="55" r="6" fill="#0066FF" opacity="0.5" />
                    </>
                  )}
                  {workspaceTab === "continuity" && (
                    <>
                      <rect x="20" y="42" width="22" height="26" rx="5" fill="#FFFFFF" stroke="#0066FF" strokeWidth="1.5" />
                      <rect x="138" y="42" width="22" height="26" rx="5" fill="#FFFFFF" stroke="#0066FF" strokeWidth="1.5" />
                    </>
                  )}
                </svg>

                <div className="w-full space-y-2">
                  {activeContent.subItems.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 px-3 py-2 text-xs font-medium"
                      style={{
                        backgroundColor: "rgba(255, 255, 255, 0.72)",
                        borderRadius: "10px",
                        border: "1px solid rgba(255, 255, 255, 0.85)",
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

            {/* Right Live Optical Calibration Controls */}
            <div
              className="lg:col-span-5 flex flex-col justify-between gap-5 p-6"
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

                {/* Refraction Depth Presets */}
                <div className="mb-5">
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
                    className="grid grid-cols-3 gap-1.5 p-1"
                    role="group"
                    aria-label={t.refractionLabel}
                    style={{
                      backgroundColor: "var(--color-surface-recessed)",
                      borderRadius: "var(--radius-inner)",
                    }}
                  >
                    {(["35", "65", "100"] as RefractionPreset[]).map((val) => {
                      const active = refraction === val;
                      return (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setRefraction(val)}
                          aria-pressed={active}
                          className="cursor-pointer py-2 text-xs font-semibold transition-all"
                          style={{
                            fontFamily: "var(--font-mono)",
                            borderRadius: "12px",
                            backgroundColor: active
                              ? "rgba(255, 255, 255, 0.94)"
                              : "transparent",
                            color: active
                              ? "var(--color-accent)"
                              : "var(--color-text-muted)",
                            boxShadow: active
                              ? "0 4px 12px -4px rgba(15, 23, 42, 0.16)"
                              : "none",
                          }}
                        >
                          {val}%
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Glossy Toggle Switches */}
                <div className="space-y-3">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={specularRim}
                    onClick={() => setSpecularRim((prev) => !prev)}
                    className="w-full cursor-pointer flex items-center justify-between gap-3 p-3.5 text-left transition-all"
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
                    className="w-full cursor-pointer flex items-center justify-between gap-3 p-3.5 text-left transition-all"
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

        {/* Optical Architecture Bento */}
        <section id="architecture" style={{ paddingTop: "var(--space-section)" }}>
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {t.cards.map((card, idx) => {
              const Icon = idx === 0 ? Layers : idx === 1 ? Sparkles : Headphones;
              return (
                <article
                  key={card.stat}
                  style={{
                    backgroundColor: glassSurfaceBg,
                    backdropFilter: optical.blur,
                    WebkitBackdropFilter: optical.blur,
                    border: "1px solid var(--color-border)",
                    borderRadius: "var(--radius-card)",
                    padding: "1.75rem",
                    boxShadow: rimShadow,
                  }}
                >
                  <div className="flex items-center justify-between mb-6">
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
                  <p
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "2.25rem",
                      fontWeight: 600,
                      letterSpacing: "-0.03em",
                      lineHeight: 1,
                      marginBottom: "0.85rem",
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
                </article>
              );
            })}
          </div>
        </section>

        {/* Floating Release Platter */}
        <section id="release" style={{ paddingTop: "var(--space-section)" }}>
          <div
            className="text-center p-8 sm:p-12"
            style={{
              backgroundColor: glassElevatedBg,
              backdropFilter: optical.blur,
              WebkitBackdropFilter: optical.blur,
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-shell)",
              boxShadow: rimShadow,
            }}
          >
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
        </section>
      </main>

      <footer
        style={{
          position: "relative",
          zIndex: 10,
          textAlign: "center",
          padding: "2rem 1.25rem 3rem",
          fontSize: "0.8125rem",
          color: "var(--color-text-muted)",
        }}
      >
        {t.footer}
      </footer>
    </div>
  );
}

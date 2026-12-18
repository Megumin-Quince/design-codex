"use client";

import { useState } from "react";
import { Check, FileText, Sparkles } from "lucide-react";
import { pickLocalized, type Locale } from "@/i18n/config";
import {
  AI_CANVAS_COPY,
  type BillingCycle,
  type WorkspaceDocId,
} from "./copy";

export default function AiCanvasProductDemo({ lang = "en" }: { lang?: Locale }) {
  const [activeDoc, setActiveDoc] = useState<WorkspaceDocId>("spec");
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({
    "spec-0": true,
    "synthesis-0": true,
    "release-0": true,
  });
  const [aiVisible, setAiVisible] = useState<boolean>(true);
  const [billing, setBilling] = useState<BillingCycle>("annual");

  const t = pickLocalized(AI_CANVAS_COPY, lang);
  const doc = t.docs[activeDoc];

  const toggleTask = (index: number) => {
    const key = `${activeDoc}-${index}`;
    setCompletedTasks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div
      style={{
        backgroundColor: "var(--color-bg)",
        color: "var(--color-text)",
        fontFamily: "var(--font-body)",
        minHeight: "100vh",
        overflowX: "clip",
      }}
    >
      {/* Clean Sticky Product Header */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 30,
          backgroundColor: "rgba(252, 252, 250, 0.9)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <div
          style={{
            maxWidth: "var(--container-max)",
            margin: "0 auto",
            padding: "0 1.25rem",
            height: "60px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div className="flex items-center gap-8">
            <span className="inline-flex items-center gap-2 font-semibold text-sm tracking-tight">
              <span
                style={{
                  width: "18px",
                  height: "18px",
                  borderRadius: "4px",
                  backgroundColor: "var(--color-accent)",
                  display: "inline-block",
                }}
                aria-hidden="true"
              />
              Noteweave
            </span>
            <nav
              aria-label="Product navigation"
              className="hidden sm:flex items-center gap-6 text-xs font-medium"
              style={{ color: "var(--color-text-muted)" }}
            >
              <a href="#sandbox" className="hover:opacity-75">
                {t.navLinks[0]}
              </a>
              <a href="#workflow" className="hover:opacity-75">
                {t.navLinks[1]}
              </a>
              <a href="#pricing" className="hover:opacity-75">
                {t.navLinks[2]}
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#pricing"
              className="hidden sm:inline-block text-xs font-medium"
              style={{ color: "var(--color-text-muted)" }}
            >
              {t.signIn}
            </a>
            <a
              href="#pricing"
              className="text-xs font-semibold"
              style={{
                backgroundColor: "var(--color-primary)",
                color: "var(--color-on-primary)",
                borderRadius: "var(--radius-button)",
                padding: "8px 14px",
              }}
            >
              {t.getStarted}
            </a>
          </div>
        </div>
      </header>

      {/* Hero + Interactive Live Workspace Sandbox */}
      <section
        id="sandbox"
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "clamp(2.75rem, 6vw, 4.75rem) 1.25rem 3.5rem",
        }}
      >
        <div className="text-center max-w-3xl mx-auto">
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.08em",
              color: "var(--color-accent-dark)",
              marginBottom: "0.75rem",
            }}
          >
            {t.eyebrow}
          </p>
          <h1
            className="text-balance"
            style={{
              fontSize: "var(--text-hero)",
              fontWeight: 600,
              letterSpacing: "var(--tracking-display)",
              lineHeight: "var(--leading-display)",
              marginBottom: "1rem",
            }}
          >
            {t.headline}
          </h1>
          <p
            style={{
              fontSize: "var(--text-body-lg)",
              color: "var(--color-text-muted)",
              lineHeight: "var(--leading-body)",
              maxWidth: "54ch",
              margin: "0 auto 1.75rem",
            }}
          >
            {t.subtitle}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
            <a
              href="#pricing"
              className="text-sm font-medium"
              style={{
                backgroundColor: "var(--color-primary)",
                color: "var(--color-on-primary)",
                borderRadius: "var(--radius-button)",
                padding: "11px 20px",
              }}
            >
              {t.primaryCta}
            </a>
            <a
              href="#live-editor"
              className="text-sm font-medium"
              style={{
                backgroundColor: "var(--color-surface-elevated)",
                color: "var(--color-text)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-button)",
                padding: "11px 20px",
              }}
            >
              {t.secondaryCta}
            </a>
          </div>
        </div>

        {/* Live Application Sandbox */}
        <div
          id="live-editor"
          style={{
            backgroundColor: "var(--color-surface-elevated)",
            border: "1px solid var(--color-border)",
            borderRadius: "var(--radius-window)",
            boxShadow: "var(--shadow-paper)",
            overflow: "hidden",
          }}
        >
          {/* App Chrome Header */}
          <div
            className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5"
            style={{
              backgroundColor: "var(--color-surface)",
              borderBottom: "1px solid var(--color-border)",
            }}
          >
            <div className="flex items-center gap-2 text-xs font-semibold">
              <FileText
                className="w-4 h-4"
                style={{ color: "var(--color-accent)" }}
                aria-hidden="true"
              />
              <span>{t.sandboxTitle}</span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5" role="tablist">
              {(["spec", "synthesis", "release"] as WorkspaceDocId[]).map((id) => {
                const active = activeDoc === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveDoc(id)}
                    className="cursor-pointer px-3 py-1.5 text-xs font-medium transition-all"
                    style={{
                      borderRadius: "6px",
                      backgroundColor: active
                        ? "var(--color-surface-elevated)"
                        : "transparent",
                      color: active ? "var(--color-text)" : "var(--color-text-muted)",
                      border: active
                        ? "1px solid var(--color-border)"
                        : "1px solid transparent",
                    }}
                  >
                    {t.docs[id].tab}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Document Canvas */}
          <div className="p-5 sm:p-8 max-w-4xl mx-auto">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
                  {doc.docTitle}
                </h2>
                <p
                  className="text-xs mt-1"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "var(--color-text-subtle)",
                  }}
                >
                  {doc.updated}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAiVisible((prev) => !prev)}
                aria-pressed={aiVisible}
                className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold transition-all"
                style={{
                  borderRadius: "var(--radius-button)",
                  backgroundColor: aiVisible
                    ? "var(--color-surface-tint)"
                    : "var(--color-primary)",
                  color: aiVisible
                    ? "var(--color-accent-dark)"
                    : "var(--color-on-primary)",
                  border: aiVisible
                    ? "1px solid rgba(223, 75, 47, 0.35)"
                    : "1px solid transparent",
                }}
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                {aiVisible ? t.hideAiBtn : t.runAiBtn}
              </button>
            </div>

            {/* Interactive Checklist Rows */}
            <div className="space-y-2.5 mb-6">
              {doc.tasks.map((taskText, idx) => {
                const checked = Boolean(completedTasks[`${activeDoc}-${idx}`]);
                return (
                  <button
                    key={taskText}
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    onClick={() => toggleTask(idx)}
                    className="w-full text-left cursor-pointer flex items-center gap-3 p-3.5 transition-colors"
                    style={{
                      backgroundColor: checked
                        ? "var(--color-surface)"
                        : "var(--color-bg)",
                      border: "1px solid var(--color-border)",
                      borderRadius: "10px",
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="flex items-center justify-center shrink-0"
                      style={{
                        width: "18px",
                        height: "18px",
                        borderRadius: "5px",
                        backgroundColor: checked
                          ? "var(--color-ok)"
                          : "transparent",
                        border: checked
                          ? "1px solid var(--color-ok)"
                          : "1.5px solid var(--color-border-strong)",
                        color: "#FFFFFF",
                      }}
                    >
                      {checked && <Check className="w-3 h-3" />}
                    </span>
                    <span
                      className={`text-sm ${
                        checked ? "line-through opacity-65" : ""
                      }`}
                    >
                      {taskText}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Cited AI Synthesis Box */}
            {aiVisible && (
              <div
                className="p-4 sm:p-5"
                style={{
                  backgroundColor: "var(--color-surface-tint)",
                  border: "1px solid rgba(223, 75, 47, 0.25)",
                  borderRadius: "12px",
                }}
              >
                <div
                  className="text-[11px] font-semibold mb-1.5 flex items-center gap-1.5"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "var(--color-accent-dark)",
                  }}
                >
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  {t.aiSummaryLabel}
                </div>
                <p
                  className="text-sm"
                  style={{
                    color: "var(--color-text)",
                    lineHeight: "var(--leading-body)",
                  }}
                >
                  {doc.aiSummary}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Workflow Capabilities Strip */}
      <section
        id="workflow"
        style={{
          backgroundColor: "var(--color-surface)",
          borderTop: "1px solid var(--color-border)",
          borderBottom: "1px solid var(--color-border)",
          padding: "var(--space-section) 1.25rem",
        }}
      >
        <div style={{ maxWidth: "var(--container-max)", margin: "0 auto" }}>
          <div className="mb-8 max-w-xl">
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                fontWeight: 600,
                color: "var(--color-accent-dark)",
                marginBottom: "0.4rem",
              }}
            >
              {t.featuresEyebrow}
            </p>
            <h2
              style={{
                fontSize: "var(--text-section)",
                fontWeight: 600,
                letterSpacing: "-0.025em",
                lineHeight: 1.15,
              }}
            >
              {t.featuresTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {t.features.map((feat) => (
              <article
                key={feat.tag}
                style={{
                  backgroundColor: "var(--color-surface-elevated)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-card)",
                  padding: "1.75rem",
                }}
              >
                <span
                  className="inline-block text-xs font-semibold mb-3"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "var(--color-accent-dark)",
                  }}
                >
                  {feat.tag}
                </span>
                <h3 className="text-base font-semibold mb-2">{feat.title}</h3>
                <p
                  className="text-sm"
                  style={{
                    color: "var(--color-text-muted)",
                    lineHeight: "var(--leading-body)",
                  }}
                >
                  {feat.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Billing Toggle + Pricing Tiers */}
      <section
        id="pricing"
        style={{
          maxWidth: "var(--container-max)",
          margin: "0 auto",
          padding: "var(--space-section) 1.25rem",
        }}
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                fontWeight: 600,
                color: "var(--color-accent-dark)",
                marginBottom: "0.4rem",
              }}
            >
              {t.pricingEyebrow}
            </p>
            <h2
              style={{
                fontSize: "var(--text-section)",
                fontWeight: 600,
                letterSpacing: "-0.025em",
              }}
            >
              {t.pricingTitle}
            </h2>
          </div>

          {/* Billing Toggle */}
          <div
            className="inline-flex items-center gap-1 p-1 self-start"
            role="group"
            aria-label="Billing cycle"
            style={{
              backgroundColor: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-pill)",
            }}
          >
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              aria-pressed={billing === "monthly"}
              className="cursor-pointer px-3.5 py-1.5 text-xs font-semibold"
              style={{
                borderRadius: "var(--radius-pill)",
                backgroundColor:
                  billing === "monthly"
                    ? "var(--color-surface-elevated)"
                    : "transparent",
                color:
                  billing === "monthly"
                    ? "var(--color-text)"
                    : "var(--color-text-muted)",
              }}
            >
              {t.monthlyLabel}
            </button>
            <button
              type="button"
              onClick={() => setBilling("annual")}
              aria-pressed={billing === "annual"}
              className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold"
              style={{
                borderRadius: "var(--radius-pill)",
                backgroundColor:
                  billing === "annual"
                    ? "var(--color-surface-elevated)"
                    : "transparent",
                color:
                  billing === "annual"
                    ? "var(--color-text)"
                    : "var(--color-text-muted)",
              }}
            >
              <span>{t.annualLabel}</span>
              <span
                className="px-1.5 py-0.5 text-[10px]"
                style={{
                  backgroundColor: "var(--color-surface-tint)",
                  color: "var(--color-accent-dark)",
                  borderRadius: "var(--radius-pill)",
                }}
              >
                {t.saveBadge}
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {t.tiers.map((tier) => {
            const price =
              billing === "annual" ? tier.annualPrice : tier.monthlyPrice;
            return (
              <article
                key={tier.name}
                className="flex flex-col justify-between p-6"
                style={{
                  backgroundColor: "var(--color-surface-elevated)",
                  border: tier.highlighted
                    ? "2px solid var(--color-primary)"
                    : "1px solid var(--color-border)",
                  borderRadius: "var(--radius-window)",
                  boxShadow: tier.highlighted ? "var(--shadow-paper)" : "none",
                }}
              >
                <div>
                  <h3 className="text-base font-semibold mb-2">{tier.name}</h3>
                  <div className="flex items-baseline gap-1.5 mb-3">
                    <span
                      className="text-3xl font-semibold"
                      style={{ fontVariantNumeric: "tabular-nums" }}
                    >
                      {price}
                    </span>
                    <span
                      className="text-xs"
                      style={{ color: "var(--color-text-muted)" }}
                    >
                      {t.perMonth}
                    </span>
                  </div>
                  <p
                    className="text-xs mb-6"
                    style={{
                      color: "var(--color-text-muted)",
                      lineHeight: "var(--leading-body)",
                    }}
                  >
                    {tier.desc}
                  </p>
                  <ul className="space-y-2.5 mb-7">
                    {tier.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-center gap-2 text-xs"
                        style={{ color: "var(--color-text)" }}
                      >
                        <Check
                          className="w-3.5 h-3.5 shrink-0"
                          style={{ color: "var(--color-accent)" }}
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  className="w-full cursor-pointer py-2.5 text-xs font-semibold"
                  style={{
                    borderRadius: "var(--radius-button)",
                    backgroundColor: tier.highlighted
                      ? "var(--color-primary)"
                      : "var(--color-surface)",
                    color: tier.highlighted
                      ? "var(--color-on-primary)"
                      : "var(--color-text)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  {tier.cta}
                </button>
              </article>
            );
          })}
        </div>
      </section>

      <footer
        style={{
          borderTop: "1px solid var(--color-border)",
          padding: "2rem 1.25rem",
          textAlign: "center",
          fontSize: "0.8125rem",
          color: "var(--color-text-muted)",
        }}
      >
        {t.footer}
      </footer>
    </div>
  );
}

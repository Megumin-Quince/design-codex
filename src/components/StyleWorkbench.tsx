"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import {
  ArrowLeft,
  Check,
  Code2,
  Copy,
  ExternalLink,
  Eye,
  FileText,
  Monitor,
  Palette,
  RefreshCw,
  Smartphone,
  Tablet,
} from "lucide-react";
import {
  DEFAULT_LOCALE,
  formatMessage,
  pickLocalized,
} from "@/i18n/config";
import { SITE_CONFIG } from "@/lib/site-config";
import type { StyleRecord } from "@/lib/types";
import { useLocale } from "./LocaleProvider";
import { LocalizedLink } from "./LocalizedLink";
import { MarkdownSpecViewer } from "./MarkdownSpecViewer";

type WorkbenchTab = "preview" | "spec" | "tokens" | "snippet";
type ViewportSize = "desktop" | "tablet" | "mobile";
type PromptMode = "en" | "localized";

const VIEWPORT_WIDTHS: Record<ViewportSize, string> = {
  desktop: "100%",
  tablet: "768px",
  mobile: "390px",
};

interface StyleWorkbenchProps {
  style: StyleRecord;
  promptEn: string;
  promptLocalized: string;
}

export function StyleWorkbench({
  style,
  promptEn,
  promptLocalized,
}: StyleWorkbenchProps) {
  const { locale, t } = useLocale();
  const hasLocalizedWrapper = locale !== DEFAULT_LOCALE;
  const [activeTab, setActiveTab] = useState<WorkbenchTab>("preview");
  const [viewport, setViewport] = useState<ViewportSize>("desktop");
  const [promptMode, setPromptMode] = useState<PromptMode>(
    hasLocalizedWrapper ? "localized" : "en"
  );
  const [iframeKey, setIframeKey] = useState(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const { meta, designMd, tokensCss, snippetHtml, tokenGroups } = style;
  const styleName = pickLocalized(meta.name, locale);
  const styleDescription = pickLocalized(meta.description, locale);
  const bestForItems = pickLocalized(meta.bestFor, locale);
  const specPath = `/specs/${meta.slug}`;
  const previewSrc = `/preview/${meta.slug}?lang=${encodeURIComponent(locale)}`;

  const tabs: { id: WorkbenchTab; label: string; icon: typeof Eye }[] = [
    { id: "preview", label: t.workbench.tabs.preview, icon: Eye },
    { id: "spec", label: t.workbench.tabs.spec, icon: FileText },
    { id: "tokens", label: t.workbench.tabs.tokens, icon: Palette },
    { id: "snippet", label: t.workbench.tabs.snippet, icon: Code2 },
  ];

  const copyText = (key: string, value: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1800);
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft")
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = tabs.length - 1;
    else return;

    event.preventDefault();
    setActiveTab(tabs[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  const activePrompt =
    hasLocalizedWrapper && promptMode === "localized"
      ? promptLocalized
      : promptEn;
  const fullSpecUrl = `${SITE_CONFIG.siteUrl}${specPath}`;

  return (
    <div className="mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6">
      {/* Breadcrumb */}
      <LocalizedLink
        href={meta.kind === "component" ? "/#components" : "/"}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-600 transition-colors hover:text-neutral-950"
      >
        <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
        {meta.kind === "component"
          ? t.workbench.backToComponents
          : t.workbench.backToGallery}
      </LocalizedLink>

      {/* Header + Action Strip */}
      <div className="mt-5 flex flex-col gap-6 border-b border-neutral-200 pb-7 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-neutral-950 px-2 py-0.5 text-[11px] font-medium text-white">
              {t.workbench.kinds[meta.kind]}
            </span>
            <span className="rounded-md bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-800">
              {t.categories[meta.category]}
            </span>
            <span className="rounded-md border border-neutral-200 bg-white px-2 py-0.5 font-mono text-[11px] text-neutral-600">
              {meta.slug} · v{meta.version}
            </span>
            <span className="rounded-md border border-neutral-200 bg-white px-2 py-0.5 text-[11px] font-medium text-neutral-600">
              {t.workbench.colorSchemes[meta.colorScheme]}
            </span>
          </div>

          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl">
            {styleName}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
            {styleDescription}
          </p>
        </div>

        {/* Prompt Copy Controls */}
        <div className="flex flex-col gap-2.5 sm:items-end">
          {hasLocalizedWrapper && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-medium text-neutral-500">
                {t.workbench.promptModeLabel}:
              </span>
              <div className="inline-flex rounded-lg border border-neutral-200 bg-neutral-100 p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setPromptMode("en")}
                  className={`cursor-pointer rounded-md px-2.5 py-1 font-medium transition-colors ${
                    promptMode === "en"
                      ? "bg-white text-neutral-950 shadow-xs"
                      : "text-neutral-600"
                  }`}
                >
                  {t.workbench.promptModeEn}
                </button>
                <button
                  type="button"
                  onClick={() => setPromptMode("localized")}
                  className={`cursor-pointer rounded-md px-2.5 py-1 font-medium transition-colors ${
                    promptMode === "localized"
                      ? "bg-white text-neutral-950 shadow-xs"
                      : "text-neutral-600"
                  }`}
                >
                  {t.workbench.promptModeLocalized}
                </button>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => copyText("prompt", activePrompt)}
              className="cursor-pointer inline-flex items-center gap-2 rounded-lg bg-neutral-950 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-neutral-800"
            >
              {copiedKey === "prompt" ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span>{t.workbench.copiedPrompt}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.workbench.copyAiPrompt}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => copyText("spec-url", fullSpecUrl)}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs font-medium text-neutral-800 transition-colors hover:bg-neutral-50"
            >
              {copiedKey === "spec-url" ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  <span>{t.workbench.copiedUrl}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-neutral-500" aria-hidden="true" />
                  <span>{t.workbench.copySpecUrl}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Metadata Pills */}
      <div className="mt-5 grid grid-cols-1 gap-4 rounded-xl border border-neutral-200 bg-white p-4 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
            {t.workbench.bestForTitle}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {bestForItems.map((item) => (
              <span
                key={item}
                className="rounded-md bg-neutral-100 px-2.5 py-1 text-xs text-neutral-800"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
            {t.workbench.verifiedTitle} · {t.workbench.authorLabel}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            {meta.verifiedWith.map((model) => (
              <span
                key={model}
                className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[11px] text-emerald-800"
              >
                {model}
              </span>
            ))}
            <span className="ms-1 text-xs text-neutral-500">
              {formatMessage(t.workbench.byAuthor, { author: meta.author.name })}
            </span>
          </div>
        </div>
      </div>

      {/* Accessible Workbench Tabs */}
      <div className="mt-8">
        <div
          role="tablist"
          aria-label={t.workbench.inspectorAria}
          className="flex items-center gap-1 overflow-x-auto border-b border-neutral-200"
        >
          {tabs.map((tab, idx) => {
            const Icon = tab.icon;
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`codex-tab cursor-pointer inline-flex shrink-0 items-center gap-2 px-4 py-3 text-sm font-medium transition-colors ${
                  selected
                    ? "text-neutral-950"
                    : "text-neutral-500 hover:text-neutral-800"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Panel 1: Live Preview */}
        <div
          role="tabpanel"
          id="panel-preview"
          aria-labelledby="tab-preview"
          hidden={activeTab !== "preview"}
          className="pt-5"
        >
          {activeTab === "preview" && (
            <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 bg-white px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setViewport("desktop")}
                    aria-pressed={viewport === "desktop"}
                    className={`cursor-pointer inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium ${
                      viewport === "desktop"
                        ? "bg-neutral-950 text-white"
                        : "text-neutral-600 hover:bg-neutral-100"
                    }`}
                  >
                    <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">
                      {t.workbench.previewControls.desktop}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewport("tablet")}
                    aria-pressed={viewport === "tablet"}
                    className={`cursor-pointer inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium ${
                      viewport === "tablet"
                        ? "bg-neutral-950 text-white"
                        : "text-neutral-600 hover:bg-neutral-100"
                    }`}
                  >
                    <Tablet className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">
                      {t.workbench.previewControls.tablet}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewport("mobile")}
                    aria-pressed={viewport === "mobile"}
                    className={`cursor-pointer inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium ${
                      viewport === "mobile"
                        ? "bg-neutral-950 text-white"
                        : "text-neutral-600 hover:bg-neutral-100"
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">
                      {t.workbench.previewControls.mobile}
                    </span>
                  </button>
                </div>

                <span className="hidden lg:inline font-mono text-[11px] text-neutral-500">
                  {formatMessage(t.workbench.previewControls.isolatedNote, {
                    slug: meta.slug,
                  })}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIframeKey((k) => k + 1)}
                    className="cursor-pointer inline-flex items-center gap-1.5 rounded-md border border-neutral-200 bg-white px-2.5 py-1 text-xs font-medium text-neutral-700 hover:bg-neutral-50"
                  >
                    <RefreshCw className="h-3 w-3" aria-hidden="true" />
                    <span>{t.workbench.previewControls.reload}</span>
                  </button>

                  <a
                    href={previewSrc}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md bg-neutral-950 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-neutral-800"
                  >
                    <span>{t.workbench.openFullscreen}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex justify-center p-2 sm:p-5">
                <div
                  className="overflow-hidden rounded-xl border border-neutral-300 bg-white shadow-sm transition-[width] duration-200"
                  style={{
                    width: VIEWPORT_WIDTHS[viewport],
                    maxWidth: "100%",
                  }}
                >
                  <iframe
                    key={`${meta.slug}-${locale}-${iframeKey}`}
                    src={previewSrc}
                    title={formatMessage(t.workbench.iframeTitle, {
                      name: styleName,
                    })}
                    className="block h-[760px] w-full border-0"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Panel 2: DESIGN.md */}
        <div
          role="tabpanel"
          id="panel-spec"
          aria-labelledby="tab-spec"
          hidden={activeTab !== "spec"}
          className="pt-5"
        >
          {activeTab === "spec" && (
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 pb-4">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-medium text-neutral-500">
                    {t.workbench.specTab.rawEndpointLabel}:
                  </span>
                  <a
                    href={specPath}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded bg-neutral-100 px-2 py-0.5 font-mono text-neutral-900 hover:underline"
                  >
                    {specPath}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => copyText("md", designMd)}
                  className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-800 hover:bg-neutral-50"
                >
                  {copiedKey === "md" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      <span>{t.workbench.specTab.copiedMarkdown}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-neutral-500" aria-hidden="true" />
                      <span>{t.workbench.specTab.copyMarkdown}</span>
                    </>
                  )}
                </button>
              </div>
              <MarkdownSpecViewer markdown={designMd} />
            </div>
          )}
        </div>

        {/* Panel 3: CSS Tokens */}
        <div
          role="tabpanel"
          id="panel-tokens"
          aria-labelledby="tab-tokens"
          hidden={activeTab !== "tokens"}
          className="pt-5"
        >
          {activeTab === "tokens" && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-neutral-200 bg-white p-6">
                <h2 className="text-sm font-semibold text-neutral-950">
                  {t.workbench.tokensTab.paletteTitle}
                </h2>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {meta.palette.map((swatch) => (
                    <button
                      key={swatch.name}
                      type="button"
                      onClick={() => copyText(`hex-${swatch.name}`, swatch.hex)}
                      className="cursor-pointer rounded-xl border border-neutral-200 p-3 text-start transition-colors hover:border-neutral-400"
                    >
                      <div
                        className="h-12 w-full rounded-lg border border-black/10"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <p className="mt-2.5 text-xs font-semibold text-neutral-900">
                        {swatch.name}
                      </p>
                      <p className="font-mono text-[11px] text-neutral-500">
                        {copiedKey === `hex-${swatch.name}`
                          ? t.gallery.copied
                          : swatch.hex}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-neutral-200 bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-semibold text-neutral-950">
                    {t.workbench.tokensTab.tableTitle}
                  </h2>
                  <span className="text-xs text-neutral-500">
                    {t.workbench.tokensTab.clickToCopy}
                  </span>
                </div>

                <div className="mt-5 space-y-6">
                  {tokenGroups.map((group) => (
                    <div key={group.category}>
                      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                        {t.workbench.tokensTab.categories[group.category]}
                      </h3>
                      <div className="overflow-hidden rounded-xl border border-neutral-200">
                        <table className="w-full border-collapse text-start text-xs">
                          <thead className="bg-neutral-50 text-neutral-600">
                            <tr>
                              <th className="border-b border-neutral-200 px-3.5 py-2 text-start font-medium">
                                {t.workbench.tokensTab.tokenNameCol}
                              </th>
                              <th className="border-b border-neutral-200 px-3.5 py-2 text-start font-medium">
                                {t.workbench.tokensTab.tokenValueCol}
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-neutral-200">
                            {group.tokens.map((tok) => (
                              <tr key={tok.name} className="hover:bg-neutral-50">
                                <td className="px-3.5 py-2 font-mono text-neutral-900">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      copyText(`var-${tok.name}`, `var(${tok.name})`)
                                    }
                                    className="cursor-pointer hover:underline"
                                  >
                                    {copiedKey === `var-${tok.name}`
                                      ? `${tok.name} (${t.gallery.copied})`
                                      : tok.name}
                                  </button>
                                </td>
                                <td className="px-3.5 py-2 font-mono text-neutral-600">
                                  <div className="flex items-center gap-2">
                                    {tok.isColor && (
                                      <span
                                        className="inline-block h-3.5 w-3.5 shrink-0 rounded border border-black/15"
                                        style={{ backgroundColor: tok.value }}
                                      />
                                    )}
                                    <span className="break-all">{tok.value}</span>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-neutral-800 bg-[#0d0e12]">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-xs text-zinc-300">
                  <span className="font-mono">{t.workbench.tokensTab.rawCssTitle}</span>
                  <button
                    type="button"
                    onClick={() => copyText("raw-css", tokensCss)}
                    className="cursor-pointer inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-zinc-200 hover:bg-white/10"
                  >
                    {copiedKey === "raw-css" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        <span>{t.workbench.tokensTab.copiedCss}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.workbench.tokensTab.copyCss}</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="codex-code overflow-x-auto p-4 text-xs leading-relaxed">
                  <code>{tokensCss}</code>
                </pre>
              </div>
            </div>
          )}
        </div>

        {/* Panel 4: Snippet & AI Usage */}
        <div
          role="tabpanel"
          id="panel-snippet"
          aria-labelledby="tab-snippet"
          hidden={activeTab !== "snippet"}
          className="pt-5"
        >
          {activeTab === "snippet" && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-neutral-200 bg-white p-6">
                <h2 className="text-sm font-semibold text-neutral-950">
                  {t.workbench.snippetTab.agentUsageTitle}
                </h2>
                <p className="mt-1 text-xs text-neutral-600">
                  {t.workbench.snippetTab.agentUsageDesc}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4">
                    <h3 className="text-xs font-semibold text-neutral-950">
                      {t.workbench.snippetTab.cursorTipTitle}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
                      {t.workbench.snippetTab.cursorTipBody}
                    </p>
                    <code className="mt-3 block overflow-x-auto rounded-lg border border-neutral-200 bg-white px-3 py-2 font-mono text-[11px] text-neutral-900">
                      {fullSpecUrl}
                    </code>
                  </div>
                  <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4">
                    <h3 className="text-xs font-semibold text-neutral-950">
                      {t.workbench.snippetTab.urlTipTitle}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
                      {t.workbench.snippetTab.urlTipBody}
                    </p>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-neutral-800 bg-[#0d0e12]">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-xs text-zinc-300">
                  <span>{t.workbench.snippetTab.baselineTitle}</span>
                  <button
                    type="button"
                    onClick={() => copyText("snippet", snippetHtml)}
                    className="cursor-pointer inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-zinc-200 hover:bg-white/10"
                  >
                    {copiedKey === "snippet" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        <span>{t.workbench.snippetTab.copiedSnippet}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.workbench.snippetTab.copySnippet}</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="codex-code overflow-x-auto p-4 text-xs leading-relaxed">
                  <code>{snippetHtml}</code>
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

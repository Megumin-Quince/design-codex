"use client";

import { useState } from "react";
import { ArrowRight, Check, Headphones, ShieldCheck, Waves } from "lucide-react";
import type { Locale } from "@/lib/types";

interface FinishOption {
  id: string;
  label: { en: string; zh: string };
  swatch: string;
  shellPrimary: string;
  shellSecondary: string;
  cushion: string;
}

const FINISHES: FinishOption[] = [
  {
    id: "titanium",
    label: { en: "Natural Titanium", zh: "原色钛金属" },
    swatch: "#D4D4D8",
    shellPrimary: "#E4E4E7",
    shellSecondary: "#A1A1AA",
    cushion: "#27272A",
  },
  {
    id: "obsidian",
    label: { en: "Obsidian Matte", zh: "曜石哑光黑" },
    swatch: "#27272A",
    shellPrimary: "#3F3F46",
    shellSecondary: "#18181B",
    cushion: "#09090B",
  },
  {
    id: "sand",
    label: { en: "Warm Anodized Sand", zh: "星光暖砂" },
    swatch: "#D6C7B2",
    shellPrimary: "#E7DFD3",
    shellSecondary: "#B8A68E",
    cushion: "#3F372E",
  },
];

const COPY = {
  en: {
    navLinks: ["Overview", "Acoustics", "Specs"],
    buy: "Order",
    eyebrow: "AURA S1 STUDIO",
    headline: "Pure acoustic precision.",
    subtitle:
      "Machined aerospace aluminum and custom 40mm beryllium transducers tuned for zero-coloration reference listening.",
    orderCta: "Order from $549",
    exploreLink: "Explore acoustics",
    finishLabel: "Finish",
    bentoEyebrow: "ENGINEERED TO THE MICRON",
    bentoTitle: "Every component serves silence.",
    cards: [
      {
        stat: "40 mm",
        unit: "Beryllium Dynamic Driver",
        title: "Reference clarity at any volume.",
        desc: "Ultra-stiff diaphragm geometry suppresses breakup modes past 44 kHz.",
      },
      {
        stat: "48 hr",
        unit: "Lossless USB-C & Spatial",
        title: "Built for uninterrupted sessions.",
        desc: "Dual-cell power architecture delivers a full studio week on a single charge.",
      },
      {
        stat: "-42 dB",
        unit: "Hybrid Adaptive Isolation",
        title: "Quiet without cabin pressure.",
        desc: "Six-microphone array samples ambient noise 48,000 times per second to preserve natural stage depth.",
      },
    ],
    specsTitle: "Technical Specifications",
    specs: [
      ["Transducer", "40 mm pure beryllium dynamic, neodymium N52 magnet"],
      ["Frequency Response", "5 Hz – 44,000 Hz (wired lossless)"],
      ["Total Harmonic Distortion", "< 0.04% @ 1 kHz / 100 dB SPL"],
      ["Materials", "CNC-milled 6061 aluminum, memory-foam acoustic cushions"],
      ["Connectivity", "USB-C 24-bit/192 kHz, Bluetooth 5.4 lossless codec"],
      ["Weight", "312 g without cable"],
    ],
    closingTitle: "Hear the mix as it left the room.",
    closingDesc: "Ships with balanced 4.4 mm studio cable and machined travel case.",
    closingCta: "Reserve Aura S1",
    footer: "Fictional reference hardware showcase for Design Codex (hardware-minimal).",
  },
  zh: {
    navLinks: ["概览", "声学架构", "技术规格"],
    buy: "选购",
    eyebrow: "AURA S1 监听系列",
    headline: "纯粹的声学精度。",
    subtitle:
      "航空级 CNC 精加工铝合金腔体，搭载定制 40mm 铍振膜动圈单元，只为呈现零音染的参考级听感。",
    orderCta: "立即预订 ¥3,999 起",
    exploreLink: "了解声学工程",
    finishLabel: "机身外观",
    bentoEyebrow: "微米级精密工程",
    bentoTitle: "每一处结构，只为服务纯粹声音。",
    cards: [
      {
        stat: "40 mm",
        unit: "纯铍振膜动圈单元",
        title: "全频段通透解析力。",
        desc: "高刚性轻量化振膜结构，将分割震动抑制至 44 kHz 以上。",
      },
      {
        stat: "48 hr",
        unit: "USB-C 无损与空间音频",
        title: "支撑全天候连续创作。",
        desc: "双电芯低功耗架构，单次充电即可满足整周混音工作。",
      },
      {
        stat: "-42 dB",
        unit: "混合自适应声学降噪",
        title: "深邃安静，毫无耳压感。",
        desc: "六麦克风阵列每秒采样环境声 48,000 次，完整保留自然声场深度。",
      },
    ],
    specsTitle: "技术规格",
    specs: [
      ["换能器单元", "40 mm 纯铍振膜动圈，N52 钕磁体驱动"],
      ["频响范围", "5 Hz – 44,000 Hz（有线无损模式）"],
      ["总谐波失真", "< 0.04% @ 1 kHz / 100 dB SPL"],
      ["机身材质", "CNC 6061 航空铝材，声学记忆棉耳罩"],
      ["连接接口", "USB-C 24-bit/192 kHz 直连，蓝牙 5.4 无损传输"],
      ["机身重量", "312 g（不含线缆）"],
    ],
    closingTitle: "听见作品离开录音室时的真实原貌。",
    closingDesc: "随附 4.4 mm 平衡监听线材与一体成型收纳盒。",
    closingCta: "预订 Aura S1",
    footer: "Design Codex 原创虚构硬件展示页（hardware-minimal 规范实现）。",
  },
};

export default function HardwareMinimalDemo({ lang = "en" }: { lang?: Locale }) {
  const [selectedFinish, setSelectedFinish] = useState<string>("titanium");
  const t = COPY[lang];
  const activeFinish =
    FINISHES.find((item) => item.id === selectedFinish) ?? FINISHES[0];

  return (
    <div
      style={{
        backgroundColor: "var(--color-bg)",
        color: "var(--color-text)",
        fontFamily: "var(--font-body)",
        minHeight: "100vh",
      }}
    >
      {/* Sticky Minimalist Header */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 30,
          backgroundColor: "rgba(251, 251, 253, 0.85)",
          backdropFilter: "blur(18px)",
          borderBottom: "1px solid var(--color-border-subtle)",
        }}
      >
        <div
          style={{
            maxWidth: "var(--container-max)",
            margin: "0 auto",
            padding: "0 1.5rem",
            height: "54px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              letterSpacing: "-0.02em",
              fontSize: "0.95rem",
            }}
          >
            AURA S1
          </span>
          <nav
            aria-label="Product sections"
            className="hidden sm:flex items-center gap-7"
            style={{ fontSize: "0.8125rem", color: "var(--color-text-muted)" }}
          >
            <a href="#overview" className="hover:opacity-80">
              {t.navLinks[0]}
            </a>
            <a href="#acoustics" className="hover:opacity-80">
              {t.navLinks[1]}
            </a>
            <a href="#specs" className="hover:opacity-80">
              {t.navLinks[2]}
            </a>
          </nav>
          <a
            href="#order"
            style={{
              backgroundColor: "var(--color-accent)",
              color: "var(--color-on-accent)",
              borderRadius: "var(--radius-pill)",
              padding: "6px 14px",
              fontSize: "0.75rem",
              fontWeight: 500,
            }}
          >
            {t.buy}
          </a>
        </div>
      </header>

      {/* Hero Stage */}
      <section
        id="overview"
        style={{
          padding: "clamp(3.75rem, 8vw, 6.5rem) 1.5rem clamp(3rem, 6vw, 5rem)",
          textAlign: "center",
          maxWidth: "var(--container-max)",
          margin: "0 auto",
        }}
      >
        <p
          style={{
            fontSize: "0.8125rem",
            fontWeight: 600,
            letterSpacing: "0.08em",
            color: "var(--color-text-muted)",
            marginBottom: "0.85rem",
          }}
        >
          {t.eyebrow}
        </p>
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--text-hero)",
            fontWeight: 600,
            letterSpacing: "var(--tracking-display)",
            lineHeight: "var(--leading-display)",
            maxWidth: "14ch",
            margin: "0 auto 1.25rem",
          }}
        >
          {t.headline}
        </h1>
        <p
          style={{
            fontSize: "var(--text-body-lg)",
            lineHeight: "var(--leading-body)",
            color: "var(--color-text-muted)",
            maxWidth: "52ch",
            margin: "0 auto 2rem",
          }}
        >
          {t.subtitle}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-5 mb-10">
          <a
            href="#order"
            style={{
              backgroundColor: "var(--color-accent)",
              color: "var(--color-on-accent)",
              borderRadius: "var(--radius-pill)",
              padding: "12px 24px",
              fontSize: "0.9375rem",
              fontWeight: 500,
            }}
          >
            {t.orderCta}
          </a>
          <a
            href="#acoustics"
            className="inline-flex items-center gap-1 font-medium"
            style={{ color: "var(--color-accent)", fontSize: "0.9375rem" }}
          >
            {t.exploreLink}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Interactive Finish Switcher */}
        <div
          className="inline-flex flex-col items-center gap-3 mb-10"
          role="group"
          aria-label={t.finishLabel}
        >
          <div className="flex items-center gap-3">
            {FINISHES.map((finish) => {
              const active = finish.id === activeFinish.id;
              return (
                <button
                  key={finish.id}
                  type="button"
                  onClick={() => setSelectedFinish(finish.id)}
                  aria-label={finish.label[lang]}
                  aria-pressed={active}
                  className="cursor-pointer rounded-full transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    width: "28px",
                    height: "28px",
                    backgroundColor: finish.swatch,
                    boxShadow: active
                      ? "0 0 0 2px #ffffff, 0 0 0 4px var(--color-accent)"
                      : "inset 0 1px 2px rgba(0,0,0,0.18)",
                  }}
                />
              );
            })}
          </div>
          <span
            style={{
              fontSize: "0.8125rem",
              color: "var(--color-text-muted)",
              fontWeight: 500,
            }}
          >
            {t.finishLabel}: {activeFinish.label[lang]}
          </span>
        </div>

        {/* Architectural Product Stage */}
        <div
          style={{
            backgroundColor: "var(--color-surface)",
            borderRadius: "var(--radius-card)",
            padding: "clamp(2rem, 5vw, 4rem) 1.5rem",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <svg
            viewBox="0 0 360 240"
            className="w-full max-w-[340px] h-auto"
            role="img"
            aria-label={`Aura S1 Studio Headphones in ${activeFinish.label[lang]}`}
          >
            <ellipse cx="180" cy="214" rx="108" ry="12" fill="rgba(0,0,0,0.08)" />
            {/* Headband */}
            <path
              d="M92 132 C92 52, 268 52, 268 132"
              fill="none"
              stroke={activeFinish.shellSecondary}
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path
              d="M112 78 C142 54, 218 54, 248 78"
              fill="none"
              stroke={activeFinish.cushion}
              strokeWidth="8"
              strokeLinecap="round"
            />
            {/* Left Cup */}
            <rect
              x="66"
              y="112"
              width="48"
              height="80"
              rx="22"
              fill={activeFinish.shellPrimary}
              stroke={activeFinish.shellSecondary}
              strokeWidth="2"
            />
            <rect
              x="104"
              y="118"
              width="14"
              height="68"
              rx="7"
              fill={activeFinish.cushion}
            />
            <circle cx="90" cy="152" r="10" fill={activeFinish.shellSecondary} opacity="0.35" />
            {/* Right Cup */}
            <rect
              x="246"
              y="112"
              width="48"
              height="80"
              rx="22"
              fill={activeFinish.shellPrimary}
              stroke={activeFinish.shellSecondary}
              strokeWidth="2"
            />
            <rect
              x="242"
              y="118"
              width="14"
              height="68"
              rx="7"
              fill={activeFinish.cushion}
            />
            <circle cx="270" cy="152" r="10" fill={activeFinish.shellSecondary} opacity="0.35" />
          </svg>
        </div>
      </section>

      {/* Bento Highlights */}
      <section
        id="acoustics"
        style={{
          padding: "var(--space-section) 1.5rem",
          maxWidth: "var(--container-max)",
          margin: "0 auto",
        }}
      >
        <div className="mb-10 max-w-2xl">
          <p
            style={{
              fontSize: "0.8125rem",
              fontWeight: 600,
              letterSpacing: "0.06em",
              color: "var(--color-accent)",
              marginBottom: "0.5rem",
            }}
          >
            {t.bentoEyebrow}
          </p>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-section)",
              fontWeight: 600,
              letterSpacing: "var(--tracking-headline)",
              lineHeight: 1.1,
            }}
          >
            {t.bentoTitle}
          </h2>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-2"
          style={{ gap: "var(--space-bento-gap)" }}
        >
          {t.cards.map((card, index) => {
            const isWide = index === 2;
            const Icon = index === 0 ? Headphones : index === 1 ? ShieldCheck : Waves;
            return (
              <article
                key={card.stat}
                className={isWide ? "md:col-span-2" : ""}
                style={{
                  backgroundColor: "var(--color-surface)",
                  borderRadius: "var(--radius-card)",
                  padding: "var(--space-card-pad)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "2rem",
                }}
              >
                <div className="flex items-center justify-between">
                  <span
                    style={{
                      fontSize: "0.8125rem",
                      fontWeight: 600,
                      color: "var(--color-text-muted)",
                    }}
                  >
                    {card.unit}
                  </span>
                  <Icon
                    className="w-5 h-5"
                    style={{ color: "var(--color-text-muted)" }}
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <p
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "clamp(2.25rem, 4vw, 3.25rem)",
                      fontWeight: 600,
                      letterSpacing: "-0.03em",
                      lineHeight: 1,
                      marginBottom: "1rem",
                    }}
                  >
                    {card.stat}
                  </p>
                  <h3
                    style={{
                      fontSize: "var(--text-card-title)",
                      fontWeight: 600,
                      marginBottom: "0.5rem",
                    }}
                  >
                    {card.title}
                  </h3>
                  <p
                    style={{
                      color: "var(--color-text-muted)",
                      lineHeight: "var(--leading-body)",
                      maxWidth: "54ch",
                    }}
                  >
                    {card.desc}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Hairline Technical Specifications */}
      <section
        id="specs"
        style={{
          padding: "var(--space-section) 1.5rem",
          maxWidth: "var(--container-max)",
          margin: "0 auto",
        }}
      >
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--text-section)",
            fontWeight: 600,
            letterSpacing: "var(--tracking-headline)",
            marginBottom: "2.5rem",
          }}
        >
          {t.specsTitle}
        </h2>
        <dl className="divide-y" style={{ borderColor: "var(--color-border-subtle)" }}>
          {t.specs.map(([label, value]) => (
            <div
              key={label}
              className="grid grid-cols-1 sm:grid-cols-3 py-5 gap-2"
              style={{ borderColor: "var(--color-border-subtle)" }}
            >
              <dt style={{ fontWeight: 600, fontSize: "0.9375rem" }}>{label}</dt>
              <dd
                className="sm:col-span-2"
                style={{ color: "var(--color-text-muted)", fontSize: "0.9375rem" }}
              >
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Restrained Closing Band */}
      <section
        id="order"
        style={{
          backgroundColor: "var(--color-surface)",
          padding: "clamp(4rem, 7vw, 6rem) 1.5rem",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "42rem", margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-section)",
              fontWeight: 600,
              letterSpacing: "var(--tracking-headline)",
              marginBottom: "0.75rem",
            }}
          >
            {t.closingTitle}
          </h2>
          <p
            style={{
              color: "var(--color-text-muted)",
              marginBottom: "1.75rem",
              lineHeight: "var(--leading-body)",
            }}
          >
            {t.closingDesc}
          </p>
          <button
            type="button"
            className="inline-flex items-center gap-2 cursor-pointer"
            style={{
              backgroundColor: "var(--color-accent)",
              color: "var(--color-on-accent)",
              borderRadius: "var(--radius-pill)",
              padding: "12px 28px",
              fontWeight: 500,
            }}
          >
            <Check className="w-4 h-4" aria-hidden="true" />
            {t.closingCta}
          </button>
        </div>
      </section>

      <footer
        style={{
          borderTop: "1px solid var(--color-border-subtle)",
          padding: "2rem 1.5rem",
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

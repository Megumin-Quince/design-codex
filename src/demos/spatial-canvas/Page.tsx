"use client";

import { useState, type MouseEvent } from "react";
import {
  Check,
  Copy,
  GitBranch,
  Grid3x3,
  Link2,
  MousePointer2,
  Plus,
  RotateCcw,
  SlidersHorizontal,
  StickyNote,
  Users,
  X,
} from "lucide-react";
import { pickLocalized, type Locale } from "@/i18n/config";
import {
  SPATIAL_CANVAS_COPY,
  type NodeId,
  type ToolId,
  type ZoomLevel,
} from "./copy";

interface NodeLayout {
  x: number;
  y: number;
  w: number;
  h: number;
}

const CANVAS_W = 840;
const CANVAS_H = 540;

const NODE_LAYOUTS: Record<NodeId, NodeLayout> = {
  brief: { x: 44, y: 48, w: 224, h: 158 },
  system: { x: 420, y: 38, w: 242, h: 170 },
  proto: { x: 96, y: 300, w: 238, h: 162 },
  ship: { x: 488, y: 308, w: 228, h: 158 },
};

const INITIAL_WIRES: [NodeId, NodeId][] = [
  ["brief", "system"],
  ["brief", "proto"],
  ["system", "proto"],
  ["proto", "ship"],
  ["system", "ship"],
];

const STICKY_COLORS = ["#FEF08A", "#BBF7D0", "#FECACA"] as const;

const STICKY_SLOTS = [
  { x: 642, y: 204, rot: -2.2 },
  { x: 344, y: 232, rot: 1.8 },
  { x: 24, y: 218, rot: -1.4 },
  { x: 368, y: 392, rot: 2.1 },
  { x: 662, y: 48, rot: 1.5 },
  { x: 266, y: 20, rot: -2.0 },
] as const;

interface StickyItem {
  id: number;
  text: string;
  color: string;
  x: number;
  y: number;
  rot: number;
}

function wireKey(a: NodeId, b: NodeId): string {
  return [a, b].sort().join("::");
}

function getBezierPath(from: NodeId, to: NodeId): string {
  const a = NODE_LAYOUTS[from];
  const b = NODE_LAYOUTS[to];
  const ax = a.x + a.w / 2;
  const ay = a.y + a.h / 2;
  const bx = b.x + b.w / 2;
  const by = b.y + b.h / 2;

  const horizontal = Math.abs(bx - ax) >= Math.abs(by - ay);
  if (horizontal) {
    const startX = ax < bx ? a.x + a.w : a.x;
    const endX = ax < bx ? b.x : b.x + b.w;
    const midX = (startX + endX) / 2;
    return `M ${startX} ${ay} C ${midX} ${ay}, ${midX} ${by}, ${endX} ${by}`;
  }
  const startY = ay < by ? a.y + a.h : a.y;
  const endY = ay < by ? b.y : b.y + b.h;
  const midY = (startY + endY) / 2;
  return `M ${ax} ${startY} C ${ax} ${midY}, ${bx} ${midY}, ${bx} ${endY}`;
}

export default function SpatialCanvasDemo({ lang = "en" }: { lang?: Locale }) {
  const t = pickLocalized(SPATIAL_CANVAS_COPY, lang);

  const [activeTool, setActiveTool] = useState<ToolId>("select");
  const [zoom, setZoom] = useState<ZoomLevel>(1);
  const [selectedNodeId, setSelectedNodeId] = useState<NodeId>("system");
  const [connectSource, setConnectSource] = useState<NodeId | null>(null);
  const [wires, setWires] = useState<[NodeId, NodeId][]>(INITIAL_WIRES);
  const [copiedToken, setCopiedToken] = useState<string | null>(null);
  const [stickySeq, setStickySeq] = useState(3);
  const [stickies, setStickies] = useState<StickyItem[]>(() => [
    {
      id: 1,
      text: t.defaultStickies[0],
      color: STICKY_COLORS[0],
      x: STICKY_SLOTS[0].x,
      y: STICKY_SLOTS[0].y,
      rot: STICKY_SLOTS[0].rot,
    },
    {
      id: 2,
      text: t.defaultStickies[1],
      color: STICKY_COLORS[1],
      x: STICKY_SLOTS[1].x,
      y: STICKY_SLOTS[1].y,
      rot: STICKY_SLOTS[1].rot,
    },
  ]);

  const selectedNode =
    t.nodes.find((n) => n.id === selectedNodeId) ?? t.nodes[0];
  const selectedLayout = NODE_LAYOUTS[selectedNodeId];
  const connectedCount = wires.filter(
    ([a, b]) => a === selectedNodeId || b === selectedNodeId
  ).length;

  const addStickyAt = (x?: number, y?: number) => {
    const slot = STICKY_SLOTS[(stickySeq - 1) % STICKY_SLOTS.length];
    const color = STICKY_COLORS[(stickySeq - 1) % STICKY_COLORS.length];
    const text = t.newStickySeed[(stickySeq - 1) % t.newStickySeed.length];
    setStickies((prev) => [
      ...prev,
      {
        id: stickySeq,
        text,
        color,
        x: x ?? slot.x,
        y: y ?? slot.y,
        rot: slot.rot,
      },
    ]);
    setStickySeq((s) => s + 1);
  };

  const handleCanvasClick = (e: MouseEvent<HTMLDivElement>) => {
    if (activeTool !== "sticky") return;
    if (e.target !== e.currentTarget) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = Math.max(
      12,
      Math.min(CANVAS_W - 170, Math.round((e.clientX - rect.left) / zoom - 78))
    );
    const cy = Math.max(
      12,
      Math.min(CANVAS_H - 110, Math.round((e.clientY - rect.top) / zoom - 44))
    );
    addStickyAt(cx, cy);
  };

  const handleNodeClick = (id: NodeId) => {
    if (activeTool === "connect") {
      if (!connectSource) {
        setConnectSource(id);
        setSelectedNodeId(id);
        return;
      }
      if (connectSource === id) {
        setConnectSource(null);
        return;
      }
      const key = wireKey(connectSource, id);
      setWires((prev) => {
        const exists = prev.some(([a, b]) => wireKey(a, b) === key);
        if (exists) {
          return prev.filter(([a, b]) => wireKey(a, b) !== key);
        }
        return [...prev, [connectSource, id]];
      });
      setConnectSource(null);
      setSelectedNodeId(id);
      return;
    }
    setSelectedNodeId(id);
  };

  const copyToken = async (tokenName: string) => {
    const val = `var(${tokenName})`;
    try {
      await navigator.clipboard.writeText(val);
    } catch {
      // Clipboard fallback ignored inside sandboxed preview
    }
    setCopiedToken(tokenName);
    window.setTimeout(() => {
      setCopiedToken((curr) => (curr === tokenName ? null : curr));
    }, 1500);
  };

  const resetCanvas = () => {
    setWires(INITIAL_WIRES);
    setActiveTool("select");
    setConnectSource(null);
    setZoom(1);
    setSelectedNodeId("system");
    setStickies([
      {
        id: 1,
        text: t.defaultStickies[0],
        color: STICKY_COLORS[0],
        x: STICKY_SLOTS[0].x,
        y: STICKY_SLOTS[0].y,
        rot: STICKY_SLOTS[0].rot,
      },
      {
        id: 2,
        text: t.defaultStickies[1],
        color: STICKY_COLORS[1],
        x: STICKY_SLOTS[1].x,
        y: STICKY_SLOTS[1].y,
        rot: STICKY_SLOTS[1].rot,
      },
    ]);
    setStickySeq(3);
  };

  const toolItems: { id: ToolId; icon: typeof MousePointer2 }[] = [
    { id: "select", icon: MousePointer2 },
    { id: "connect", icon: Link2 },
    { id: "sticky", icon: StickyNote },
    { id: "inspect", icon: SlidersHorizontal },
  ];

  const renderNodePreview = (id: NodeId) => {
    if (id === "brief") {
      return (
        <div className="space-y-1.5">
          <div className="h-2.5 w-3/4 rounded bg-[#E2E8F0]" />
          <div className="h-2 w-full rounded bg-[#F1F5F9]" />
          <div className="grid grid-cols-2 gap-1.5 pt-1">
            <div className="h-8 rounded border border-[#E2E8F0] bg-[#F8FAFC]" />
            <div className="h-8 rounded border border-[#E2E8F0] bg-[#DBEAFE]/50" />
          </div>
        </div>
      );
    }
    if (id === "system") {
      return (
        <div className="space-y-2">
          <div className="flex gap-1.5">
            {["#2563EB", "#111827", "#FEF08A", "#BBF7D0", "#FECACA"].map(
              (hex) => (
                <span
                  key={hex}
                  className="h-6 flex-1 rounded-md border border-black/10"
                  style={{ backgroundColor: hex }}
                />
              )
            )}
          </div>
          <div className="flex items-center justify-between rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-1 font-mono text-[10px] text-[#4B5563]">
            <span>Aa Space Grotesk</span>
            <span className="font-bold text-[#2563EB]">20px</span>
          </div>
        </div>
      );
    }
    if (id === "proto") {
      return (
        <div className="space-y-2">
          <div className="flex items-center gap-2 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-2">
            <span className="h-4 w-4 rounded-full bg-[#2563EB]" />
            <span className="h-2 flex-1 rounded bg-[#CBD5E1]" />
            <span className="rounded bg-[#111827] px-1.5 py-0.5 font-mono text-[9px] text-white">
              OK
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
            <div className="h-full w-2/3 rounded-full bg-[#2563EB]" />
          </div>
        </div>
      );
    }
    return (
      <div className="space-y-1.5 font-mono text-[10px]">
        <div className="flex items-center justify-between rounded bg-[#F0FDF4] px-2 py-1 text-[#047857]">
          <span>tokens.css</span>
          <Check className="h-3 w-3" />
        </div>
        <div className="flex items-center justify-between rounded bg-[#EFF6FF] px-2 py-1 text-[#1D4ED8]">
          <span>120 FPS</span>
          <span>✓</span>
        </div>
      </div>
    );
  };

  const capIcons = [Grid3x3, GitBranch, Users, SlidersHorizontal];

  return (
    <div
      className="min-h-screen w-full overflow-x-clip bg-[#F6F7F9] text-[#111827]"
      style={{
        fontFamily: 'var(--font-inter), "Inter", system-ui, sans-serif',
      }}
    >
      <style>{`
        .sc-dot-grid {
          background-color: #F6F7F9;
          background-image: radial-gradient(#CBD5E1 1.25px, transparent 1.25px);
          background-size: 20px 20px;
        }
        @keyframes sc-wire-dash {
          from { stroke-dashoffset: 32; }
          to { stroke-dashoffset: 0; }
        }
        .sc-wire-active {
          stroke-dasharray: 6 6;
          animation: sc-wire-dash 1.6s linear infinite;
        }
        @keyframes sc-cursor-maya {
          0% { transform: translate(290px, 145px); }
          33% { transform: translate(450px, 128px); }
          66% { transform: translate(360px, 265px); }
          100% { transform: translate(290px, 145px); }
        }
        @keyframes sc-cursor-kenji {
          0% { transform: translate(560px, 340px); }
          40% { transform: translate(420px, 385px); }
          75% { transform: translate(590px, 250px); }
          100% { transform: translate(560px, 340px); }
        }
        .sc-maya {
          animation: sc-cursor-maya 11s ease-in-out infinite;
        }
        .sc-kenji {
          animation: sc-cursor-kenji 13s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .sc-wire-active,
          .sc-maya,
          .sc-kenji {
            animation: none !important;
          }
          .sc-maya { transform: translate(320px, 150px); }
          .sc-kenji { transform: translate(560px, 330px); }
        }
      `}</style>

      {/* Sticky Studio Toolbar */}
      <header
        aria-label={t.toolbarAria}
        className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/92 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2.5 px-3 py-2.5 sm:px-6">
          <div className="flex items-center gap-2">
            <span
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#111827] text-white"
              aria-hidden="true"
            >
              <Grid3x3 className="h-3.5 w-3.5" />
            </span>
            <span
              className="text-xs font-bold tracking-[0.04em] sm:text-sm"
              style={{
                fontFamily: 'var(--font-space-grotesk), "Space Grotesk", sans-serif',
              }}
            >
              {t.brand}
            </span>
          </div>

          <div className="flex items-center gap-1 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-1">
            {toolItems.map(({ id, icon: Icon }) => {
              const active = activeTool === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setActiveTool(id);
                    if (id !== "connect") setConnectSource(null);
                  }}
                  className={[
                    "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors",
                    active
                      ? "bg-[#111827] text-white"
                      : "text-[#4B5563] hover:bg-white hover:text-[#111827]",
                  ].join(" ")}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{t.tools[id]}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <div
              className="flex items-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-0.5 font-mono text-[11px] font-bold"
              role="group"
              aria-label={t.zoomAria}
            >
              {([0.8, 1, 1.15] as ZoomLevel[]).map((z) => {
                const active = zoom === z;
                return (
                  <button
                    key={z}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setZoom(z)}
                    className={[
                      "rounded-md px-2 py-1 tabular-nums transition-colors",
                      active
                        ? "bg-white text-[#2563EB] shadow-sm"
                        : "text-[#6B7280] hover:text-[#111827]",
                    ].join(" ")}
                  >
                    {Math.round(z * 100)}%
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => addStickyAt()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#1D4ED8]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t.addStickyBtn}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="mx-auto max-w-[1280px] px-3 pb-16 pt-6 sm:px-6">
        {/* Clean Self-Standing Heading + Live Status Chip */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h1
            className="text-[clamp(1.85rem,3.6vw,2.6rem)] font-bold leading-none tracking-[-0.035em]"
            style={{
              fontFamily: 'var(--font-space-grotesk), "Space Grotesk", sans-serif',
            }}
          >
            {t.heroHeading}
          </h1>

          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold">
            {(activeTool === "connect" || activeTool === "sticky") && (
              <span className="rounded-full bg-[#DBEAFE] px-3 py-1 text-[#1D4ED8]">
                {activeTool === "connect" ? t.connectHint : t.stickyHint}
              </span>
            )}
            <span className="rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-[#4B5563] tabular-nums">
              {t.nodes.length} {t.nodesBadge} · {wires.length} {t.wiresBadge} ·{" "}
              {stickies.length} {t.stickiesBadge} · {Math.round(zoom * 100)}%
            </span>
          </div>
        </div>

        {/* Dot-Grid Canvas + Docked Inspector */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_300px]">
          {/* Interactive Blueprint Viewport */}
          <div className="sc-dot-grid relative overflow-x-auto overflow-y-auto rounded-[16px] border border-[#CBD5E1] shadow-[0_12px_32px_-20px_rgba(15,23,42,0.18)]">
            <div
              className="relative"
              style={{
                width: `${Math.round(CANVAS_W * zoom)}px`,
                height: `${Math.round(CANVAS_H * zoom)}px`,
                minWidth: "100%",
              }}
            >
              <div
                onClick={handleCanvasClick}
                className={[
                  "relative origin-top-left transition-transform duration-200",
                  activeTool === "sticky" ? "cursor-crosshair" : "",
                ].join(" ")}
                style={{
                  width: `${CANVAS_W}px`,
                  height: `${CANVAS_H}px`,
                  transform: `scale(${zoom})`,
                }}
              >
                {/* SVG Bézier Connector Wires */}
                <svg
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <marker
                      id="scArrowIdle"
                      viewBox="0 0 10 10"
                      refX="8"
                      refY="5"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 1 L 8 5 L 0 9 z" fill="#94A3B8" />
                    </marker>
                    <marker
                      id="scArrowActive"
                      viewBox="0 0 10 10"
                      refX="8"
                      refY="5"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563EB" />
                    </marker>
                  </defs>
                  {wires.map(([from, to]) => {
                    const isActive =
                      from === selectedNodeId ||
                      to === selectedNodeId ||
                      from === connectSource ||
                      to === connectSource;
                    const pathD = getBezierPath(from, to);
                    return (
                      <g key={wireKey(from, to)}>
                        <path
                          d={pathD}
                          stroke={isActive ? "#2563EB" : "#CBD5E1"}
                          strokeWidth={isActive ? 2.5 : 1.75}
                          markerEnd={
                            isActive
                              ? "url(#scArrowActive)"
                              : "url(#scArrowIdle)"
                          }
                        />
                        {isActive && (
                          <path
                            d={pathD}
                            stroke="#60A5FA"
                            strokeWidth="2"
                            strokeLinecap="round"
                            className="sc-wire-active"
                          />
                        )}
                      </g>
                    );
                  })}
                </svg>

                {/* Selectable Artboard Nodes */}
                {t.nodes.map((node) => {
                  const pos = NODE_LAYOUTS[node.id];
                  const selected = selectedNodeId === node.id;
                  const isSource = connectSource === node.id;
                  return (
                    <div
                      key={node.id}
                      role="button"
                      tabIndex={0}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleNodeClick(node.id);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleNodeClick(node.id);
                        }
                      }}
                      style={{
                        left: `${pos.x}px`,
                        top: `${pos.y}px`,
                        width: `${pos.w}px`,
                        boxShadow:
                          selected || isSource
                            ? "0 0 0 2px #2563EB, 0 18px 34px -18px rgba(37,99,235,0.3)"
                            : "0 2px 6px rgba(15,23,42,0.04), 0 12px 24px -16px rgba(15,23,42,0.12)",
                      }}
                      className="absolute cursor-pointer rounded-[12px] border border-[#E2E8F0] bg-white p-3.5 text-left transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                    >
                      {/* Corner Blueprint Handles */}
                      {selected && (
                        <>
                          <span className="pointer-events-none absolute -left-1.5 -top-1.5 h-2.5 w-2.5 rounded-[2px] border border-[#2563EB] bg-white" />
                          <span className="pointer-events-none absolute -right-1.5 -top-1.5 h-2.5 w-2.5 rounded-[2px] border border-[#2563EB] bg-white" />
                          <span className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-2.5 w-2.5 rounded-[2px] border border-[#2563EB] bg-white" />
                          <span className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-2.5 w-2.5 rounded-[2px] border border-[#2563EB] bg-white" />
                        </>
                      )}

                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-bold text-[#6B7280] tabular-nums">
                          {node.code} · x:{pos.x} y:{pos.y}
                        </span>
                        <span
                          className="rounded-full px-2 py-0.5 font-mono text-[9px] font-bold"
                          style={{
                            backgroundColor: isSource
                              ? "#2563EB"
                              : selected
                                ? "#DBEAFE"
                                : "#F1F5F9",
                            color: isSource
                              ? "#FFFFFF"
                              : selected
                                ? "#1D4ED8"
                                : "#4B5563",
                          }}
                        >
                          {node.status}
                        </span>
                      </div>

                      <h2
                        className="mb-2.5 text-[15px] font-bold tracking-tight text-[#111827]"
                        style={{
                          fontFamily:
                            'var(--font-space-grotesk), "Space Grotesk", sans-serif',
                        }}
                      >
                        {node.title}
                      </h2>

                      {renderNodePreview(node.id)}
                    </div>
                  );
                })}

                {/* User-Creatable / Editable / Deletable Sticky Notes */}
                {stickies.map((note) => (
                  <div
                    key={note.id}
                    onClick={(e) => e.stopPropagation()}
                    style={{
                      left: `${note.x}px`,
                      top: `${note.y}px`,
                      backgroundColor: note.color,
                      transform: `rotate(${note.rot}deg)`,
                      boxShadow: "0 8px 18px -10px rgba(15,23,42,0.28)",
                    }}
                    className="group absolute w-[160px] rounded-[6px] border border-black/10 p-2.5 text-[#1F2937]"
                  >
                    <button
                      type="button"
                      aria-label={t.deleteStickyAria}
                      onClick={() =>
                        setStickies((prev) =>
                          prev.filter((s) => s.id !== note.id)
                        )
                      }
                      className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-black/10 text-[#1F2937] opacity-75 transition-opacity hover:bg-black/20 hover:opacity-100"
                    >
                      <X className="h-3 w-3" />
                    </button>
                    <textarea
                      aria-label={t.stickyAria}
                      value={note.text}
                      rows={3}
                      onChange={(e) => {
                        const val = e.target.value;
                        setStickies((prev) =>
                          prev.map((s) =>
                            s.id === note.id ? { ...s, text: val } : s
                          )
                        );
                      }}
                      className="mt-2 w-full resize-none bg-transparent pr-3 text-[12px] font-semibold leading-snug text-[#1F2937] focus:outline-none"
                    />
                  </div>
                ))}

                {/* Multiplayer Collaborator Cursors */}
                <div
                  className="sc-maya pointer-events-none absolute left-0 top-0 z-30 flex items-start gap-0.5"
                  aria-hidden="true"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M1.5 1.5L13 6L7.5 7.8L5.6 13.5L1.5 1.5Z"
                      fill="#2563EB"
                      stroke="#FFFFFF"
                      strokeWidth="1.2"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="mt-3 rounded-full bg-[#2563EB] px-2 py-0.5 font-mono text-[10px] font-bold text-white shadow-sm">
                    Maya
                  </span>
                </div>

                <div
                  className="sc-kenji pointer-events-none absolute left-0 top-0 z-30 flex items-start gap-0.5"
                  aria-hidden="true"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M1.5 1.5L13 6L7.5 7.8L5.6 13.5L1.5 1.5Z"
                      fill="#059669"
                      stroke="#FFFFFF"
                      strokeWidth="1.2"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="mt-3 rounded-full bg-[#059669] px-2 py-0.5 font-mono text-[10px] font-bold text-white shadow-sm">
                    Kenji
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Docked Inspector Panel */}
          <aside
            className="flex flex-col justify-between rounded-[16px] border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_-18px_rgba(15,23,42,0.14)]"
            aria-label={t.inspector.heading}
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                <span className="flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#111827]">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-[#2563EB]" />
                  {t.inspector.heading}
                </span>
                <span className="rounded-md bg-[#DBEAFE] px-2 py-0.5 font-mono text-[10px] font-bold text-[#1D4ED8]">
                  {selectedNode.code}
                </span>
              </div>

              <h3
                className="mt-4 text-xl font-bold tracking-tight"
                style={{
                  fontFamily:
                    'var(--font-space-grotesk), "Space Grotesk", sans-serif',
                }}
              >
                {selectedNode.title}
              </h3>

              <dl className="mt-3 space-y-2 border-b border-[#E2E8F0] pb-4 text-xs">
                <div className="flex justify-between">
                  <dt className="text-[#6B7280]">{t.inspector.typeLabel}</dt>
                  <dd className="font-mono font-bold">{selectedNode.kind}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#6B7280]">{t.inspector.statusLabel}</dt>
                  <dd className="font-mono font-bold text-[#2563EB]">
                    {selectedNode.status}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#6B7280]">{t.inspector.coordsLabel}</dt>
                  <dd className="font-mono font-bold tabular-nums">
                    {selectedLayout.x}, {selectedLayout.y}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#6B7280]">{t.inspector.sizeLabel}</dt>
                  <dd className="font-mono font-bold tabular-nums">
                    {selectedLayout.w}×{selectedLayout.h}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#6B7280]">{t.inspector.wiresLabel}</dt>
                  <dd className="font-mono font-bold tabular-nums">
                    {connectedCount}
                  </dd>
                </div>
              </dl>

              {/* Copyable CSS Tokens */}
              <div className="mt-4">
                <div className="mb-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
                  {t.inspector.tokensLabel}
                </div>
                <div className="space-y-1.5">
                  {selectedNode.tokens.map((tok) => {
                    const isCopied = copiedToken === tok;
                    return (
                      <button
                        key={tok}
                        type="button"
                        onClick={() => copyToken(tok)}
                        aria-label={`${t.inspector.copyAria} ${tok}`}
                        className="flex w-full items-center justify-between gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-2 font-mono text-[11px] font-semibold text-[#111827] transition-colors hover:border-[#2563EB] hover:bg-[#EFF6FF]"
                      >
                        <span className="truncate">var({tok})</span>
                        {isCopied ? (
                          <span className="inline-flex shrink-0 items-center gap-1 text-[10px] text-[#059669]">
                            <Check className="h-3 w-3" />
                            {t.inspector.copiedLabel}
                          </span>
                        ) : (
                          <Copy className="h-3 w-3 shrink-0 text-[#6B7280]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Quick Artboard Jump */}
            <div className="mt-5 border-t border-[#E2E8F0] pt-3">
              <div className="mb-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
                {t.inspector.jumpLabel}
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {t.nodes.map((node) => {
                  const active = selectedNodeId === node.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedNodeId(node.id)}
                      className={[
                        "rounded-lg border px-2 py-1.5 text-left font-mono text-[11px] font-bold transition-colors",
                        active
                          ? "border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8]"
                          : "border-[#E2E8F0] bg-white text-[#4B5563] hover:border-[#CBD5E1]",
                      ].join(" ")}
                    >
                      {node.code} {node.title}
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>

        {/* Blueprint Capabilities Row */}
        <section className="mt-10 grid grid-cols-2 overflow-hidden rounded-[16px] border border-[#E2E8F0] bg-white md:grid-cols-4">
          {t.capabilities.map((cap, idx) => {
            const Icon = capIcons[idx] ?? Grid3x3;
            return (
              <div
                key={cap.code}
                className="flex flex-col justify-between gap-4 border-b border-r border-[#E2E8F0] p-5 last:border-r-0 md:border-b-0"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold text-[#6B7280]">
                    {cap.code}
                  </span>
                  <Icon className="h-4 w-4 text-[#2563EB]" />
                </div>
                <div>
                  <h2
                    className="text-sm font-bold text-[#111827]"
                    style={{
                      fontFamily:
                        'var(--font-space-grotesk), "Space Grotesk", sans-serif',
                    }}
                  >
                    {cap.title}
                  </h2>
                  <div className="mt-1 font-mono text-xs font-semibold text-[#2563EB]">
                    {cap.metric}
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        {/* Clean Blueprint Closing CTA */}
        <section className="sc-dot-grid mt-10 flex flex-col items-center rounded-[18px] border border-[#CBD5E1] px-6 py-12 text-center sm:py-14">
          <h2
            className="text-[clamp(1.8rem,4vw,3rem)] font-bold leading-none tracking-[-0.04em] text-[#111827]"
            style={{
              fontFamily: 'var(--font-space-grotesk), "Space Grotesk", sans-serif',
            }}
          >
            {t.closingHeading}
          </h2>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => addStickyAt()}
              className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1D4ED8]"
            >
              <Plus className="h-4 w-4" />
              {t.closingCtaPrimary}
            </button>
            <button
              type="button"
              onClick={resetCanvas}
              className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-semibold text-[#111827] transition-colors hover:border-[#94A3B8]"
            >
              <RotateCcw className="h-4 w-4 text-[#4B5563]" />
              {t.closingCtaSecondary}
            </button>
          </div>
        </section>

        <footer className="mt-8 text-center font-mono text-[11px] font-medium text-[#6B7280]">
          {t.footer}
        </footer>
      </main>
    </div>
  );
}

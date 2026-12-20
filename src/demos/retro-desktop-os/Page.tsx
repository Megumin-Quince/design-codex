"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  Disc3,
  Eraser,
  Folder,
  FolderOpen,
  Heart,
  Minus,
  Paintbrush,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Smile,
  Terminal as TerminalIcon,
  Trash2,
  Waves,
} from "lucide-react";
import { pickLocalized, type Locale } from "@/i18n/config";
import {
  RETRO_DESKTOP_COPY,
  type FolderId,
  type PresetId,
  type WallpaperId,
  type WindowId,
} from "./copy";

const GRID_COLS = 12;
const GRID_ROWS = 8;
const PAPER_COLOR = "#FAF7F0";

const SWATCHES = [
  { id: "ink", hex: "#1A1715", label: "Ink" },
  { id: "coral", hex: "#FF5A36", label: "Coral" },
  { id: "teal", hex: "#00A896", label: "Teal" },
  { id: "cobalt", hex: "#2563EB", label: "Cobalt" },
  { id: "paper", hex: PAPER_COLOR, label: "Eraser" },
] as const;

const WALLPAPER_STYLES: Record<WallpaperId, { bg: string; dot: string }> = {
  sand: { bg: "#EFE9DC", dot: "rgba(26, 23, 21, 0.14)" },
  mint: { bg: "#DCEDE7", dot: "rgba(0, 82, 73, 0.16)" },
  dusk: { bg: "#E4E0EF", dot: "rgba(37, 32, 74, 0.15)" },
};

const WINDOW_ACCENTS: Record<WindowId, string> = {
  pixel: "#FF5A36",
  cassette: "#00A896",
  work: "#2563EB",
  terminal: "#1A1715",
};

function buildPresetGrid(preset: PresetId): string[] {
  const rows: string[][] = Array.from({ length: GRID_ROWS }, () =>
    Array.from({ length: GRID_COLS }, () => PAPER_COLOR)
  );
  const paint = (coords: [number, number][], hex: string) => {
    for (const [r, c] of coords) {
      if (r >= 0 && r < GRID_ROWS && c >= 0 && c < GRID_COLS) {
        rows[r][c] = hex;
      }
    }
  };

  if (preset === "heart") {
    paint(
      [
        [1, 3], [1, 4], [1, 7], [1, 8],
        [2, 2], [2, 3], [2, 4], [2, 5], [2, 6], [2, 7], [2, 8], [2, 9],
        [3, 2], [3, 3], [3, 4], [3, 5], [3, 6], [3, 7], [3, 8], [3, 9],
        [4, 3], [4, 4], [4, 5], [4, 6], [4, 7], [4, 8],
        [5, 4], [5, 5], [5, 6], [5, 7],
        [6, 5], [6, 6],
      ],
      "#FF5A36"
    );
    paint([[2, 3], [2, 4], [3, 3]], "#FAF7F0");
    paint([[1, 2], [1, 9], [6, 2], [6, 9]], "#00A896");
  } else if (preset === "wave") {
    for (let c = 0; c < GRID_COLS; c++) {
      const r1 = 3 + Math.round(Math.sin(c * 0.85) * 1.4);
      const r2 = r1 + 1;
      rows[r1][c] = "#00A896";
      if (r2 < GRID_ROWS) rows[r2][c] = "#2563EB";
      if (r2 + 1 < GRID_ROWS) rows[r2 + 1][c] = "#1A1715";
    }
    paint([[1, 8], [1, 9], [2, 8], [2, 9]], "#FF5A36");
  } else {
    paint(
      [
        [1, 4], [1, 5], [1, 6], [1, 7],
        [2, 3], [2, 8],
        [3, 2], [3, 9],
        [4, 2], [4, 9],
        [5, 2], [5, 9],
        [6, 3], [6, 8],
        [7, 4], [7, 5], [7, 6], [7, 7],
      ],
      "#1A1715"
    );
    paint([[3, 4], [3, 7]], "#2563EB");
    paint([[5, 4], [5, 5], [5, 6], [5, 7], [4, 3], [4, 8]], "#FF5A36");
  }

  return rows.flat();
}

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

interface TermEntry {
  id: number;
  kind: "cmd" | "text" | "palette";
  text: string;
}

const QUICK_COMMANDS = ["ls", "help", "palette", "clear"] as const;

export default function RetroDesktopOsDemo({ lang = "en" }: { lang?: Locale }) {
  const t = pickLocalized(RETRO_DESKTOP_COPY, lang);

  const [wallpaper, setWallpaper] = useState<WallpaperId>("sand");
  const [clock, setClock] = useState("09:42");

  const [windowOrder, setWindowOrder] = useState<WindowId[]>([
    "terminal",
    "work",
    "cassette",
    "pixel",
  ]);
  const [minimized, setMinimized] = useState<Record<WindowId, boolean>>({
    pixel: false,
    cassette: false,
    work: false,
    terminal: false,
  });

  // Pixel Studio state
  const [pixels, setPixels] = useState<string[]>(() => buildPresetGrid("heart"));
  const [activeSwatch, setActiveSwatch] = useState<string>("#FF5A36");
  const [isPainting, setIsPainting] = useState(false);

  // Cassette Synth state
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsed, setElapsed] = useState(84);

  // Work Folder state
  const [selectedFolder, setSelectedFolder] = useState<FolderId>("solis");

  // Terminal state
  const [termInput, setTermInput] = useState("");
  const [termSeq, setTermSeq] = useState(2);
  const [termLog, setTermLog] = useState<TermEntry[]>([
    { id: 1, kind: "text", text: "sunset-os 9.4 — tty0" },
  ]);

  useEffect(() => {
    const syncClock = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      setClock(`${hh}:${mm}`);
    };
    const rafId = requestAnimationFrame(syncClock);
    const id = window.setInterval(syncClock, 15000);
    return () => {
      cancelAnimationFrame(rafId);
      window.clearInterval(id);
    };
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setElapsed((prev) => {
        const dur = t.cassette.tracks[trackIndex]?.durationSec ?? 194;
        return prev + 1 >= dur ? 0 : prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [isPlaying, trackIndex, t.cassette.tracks]);

  useEffect(() => {
    const stopPaint = () => setIsPainting(false);
    window.addEventListener("pointerup", stopPaint);
    return () => window.removeEventListener("pointerup", stopPaint);
  }, []);

  const activeWindow = [...windowOrder]
    .reverse()
    .find((id) => !minimized[id]);

  const bringToFront = (id: WindowId) => {
    setMinimized((prev) => (prev[id] ? { ...prev, [id]: false } : prev));
    setWindowOrder((prev) => {
      if (prev[prev.length - 1] === id) return prev;
      return [...prev.filter((w) => w !== id), id];
    });
  };

  const minimizeWindow = (id: WindowId) => {
    setMinimized((prev) => ({ ...prev, [id]: true }));
  };

  const paintCell = (idx: number) => {
    setPixels((prev) => {
      if (prev[idx] === activeSwatch) return prev;
      const next = prev.slice();
      next[idx] = activeSwatch;
      return next;
    });
  };

  const filledCount = pixels.filter((c) => c !== PAPER_COLOR).length;
  const activeTrack = t.cassette.tracks[trackIndex] ?? t.cassette.tracks[0];
  const currentFolder =
    t.work.folders.find((f) => f.id === selectedFolder) ?? t.work.folders[0];

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") {
      setTermLog([]);
      setTermInput("");
      return;
    }
    let nextId = termSeq;
    const push = (kind: TermEntry["kind"], text: string): TermEntry => ({
      id: nextId++,
      kind,
      text,
    });
    const added: TermEntry[] = [push("cmd", `$ ${cmd}`)];
    if (cmd === "ls") {
      for (const item of t.terminal.lsOut) added.push(push("text", item));
    } else if (cmd === "help") {
      for (const line of t.terminal.helpOut) added.push(push("text", line));
    } else if (cmd === "palette") {
      added.push(push("text", t.terminal.paletteHeader));
      added.push(push("palette", "palette"));
    } else if (cmd === "whoami") {
      added.push(push("text", t.terminal.whoamiOut));
    } else {
      added.push(push("text", `${t.terminal.unknownPrefix} ${cmd}`));
    }
    setTermSeq(nextId);
    setTermLog((prev) => [...prev.slice(-10), ...added]);
    setTermInput("");
  };

  const handleTerminalSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(termInput);
  };

  const wall = WALLPAPER_STYLES[wallpaper];

  const getWindowZ = (id: WindowId) => 10 + windowOrder.indexOf(id);

  const windowClass = (id: WindowId, extraPos: string) => {
    const isActive = activeWindow === id;
    return [
      "ros-win overflow-hidden rounded-[8px] border-2 border-[#1A1715] bg-[#FAF7F0] transition-[box-shadow,transform] duration-150",
      isActive
        ? "shadow-[6px_6px_0_#1A1715] -translate-x-px -translate-y-px"
        : "shadow-[4px_4px_0_#1A1715]",
      extraPos,
    ].join(" ");
  };

  const renderTitlebar = (id: WindowId) => {
    const isActive = activeWindow === id;
    return (
      <div
        className="flex cursor-pointer items-center gap-2.5 border-b-2 border-[#1A1715] px-3 py-2 select-none"
        style={{ backgroundColor: isActive ? "#F2ECE0" : "#FAF7F0" }}
      >
        <span
          className="h-3 w-3 shrink-0 rounded-[3px] border-2 border-[#1A1715]"
          style={{ backgroundColor: WINDOW_ACCENTS[id] }}
          aria-hidden="true"
        />
        <span
          className="ros-grip hidden h-2.5 flex-1 sm:block"
          aria-hidden="true"
        />
        <span className="truncate font-mono text-[12px] font-bold tracking-tight text-[#1A1715]">
          {t.windowTitles[id]}
        </span>
        <span
          className="ros-grip hidden h-2.5 flex-1 sm:block"
          aria-hidden="true"
        />
        <button
          type="button"
          aria-label={t.minimizeAria}
          onClick={(e) => {
            e.stopPropagation();
            minimizeWindow(id);
          }}
          className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] border-2 border-[#1A1715] bg-white text-[#1A1715] transition-colors hover:bg-[#FF5A36] hover:text-[#FAF7F0]"
        >
          <Minus className="h-3 w-3" strokeWidth={2.75} />
        </button>
      </div>
    );
  };

  const dockItems: { id: WindowId; icon: typeof Paintbrush }[] = [
    { id: "pixel", icon: Paintbrush },
    { id: "cassette", icon: Disc3 },
    { id: "work", icon: Folder },
    { id: "terminal", icon: TerminalIcon },
  ];

  return (
    <div
      className="ros-root min-h-screen w-full overflow-x-clip text-[#1A1715] transition-colors duration-300"
      style={{
        backgroundColor: wall.bg,
        backgroundImage: `radial-gradient(${wall.dot} 1.2px, transparent 1.2px)`,
        backgroundSize: "18px 18px",
        fontFamily: 'var(--font-inter), "Inter", system-ui, sans-serif',
      }}
    >
      <style>{`
        .ros-grip {
          background: repeating-linear-gradient(
            to bottom,
            #1A1715 0 2px,
            transparent 2px 4px
          );
          opacity: 0.72;
        }
        @keyframes ros-reel-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes ros-eq-bounce {
          0%, 100% { transform: scaleY(0.28); }
          50% { transform: scaleY(1); }
        }
        .ros-reel-spinning {
          animation: ros-reel-spin 3.2s linear infinite;
          transform-origin: center;
        }
        .ros-eq-bar {
          transform-origin: bottom;
          animation: ros-eq-bounce 0.8s ease-in-out infinite;
        }
        .ros-btn-press:active {
          transform: translate(2px, 2px);
          box-shadow: 0 0 0 #1A1715;
        }
        @media (prefers-reduced-motion: reduce) {
          .ros-reel-spinning,
          .ros-eq-bar {
            animation: none !important;
          }
        }
      `}</style>

      {/* Top Classic Menu Bar */}
      <header
        aria-label={t.menuAria}
        className="sticky top-0 z-50 border-b-2 border-[#1A1715] bg-[#FAF7F0]"
      >
        <div className="mx-auto flex h-11 max-w-[1240px] items-center justify-between gap-2 px-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[4px] border-2 border-[#1A1715] bg-[#FF5A36]"
              aria-hidden="true"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#FAF7F0]" />
            </span>
            <span
              className="truncate font-mono text-xs font-extrabold tracking-tight sm:text-[13px]"
              style={{
                fontFamily: 'var(--font-space-grotesk), "Space Grotesk", sans-serif',
              }}
            >
              {t.brand}
            </span>
            {activeWindow && (
              <span className="hidden items-center gap-1.5 rounded-full border-2 border-[#1A1715] bg-[#F2ECE0] px-2.5 py-0.5 font-mono text-[11px] font-semibold md:inline-flex">
                <span
                  className="h-2 w-2 rounded-full border border-[#1A1715]"
                  style={{ backgroundColor: WINDOW_ACCENTS[activeWindow] }}
                  aria-hidden="true"
                />
                {t.activeLabel}: {t.shortWindowNames[activeWindow]}
              </span>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <div
              className="flex items-center gap-1 rounded-[6px] border-2 border-[#1A1715] bg-[#F2ECE0] p-0.5"
              role="group"
              aria-label={t.wallpaperLabel}
            >
              {(["sand", "mint", "dusk"] as WallpaperId[]).map((wp) => {
                const selected = wallpaper === wp;
                return (
                  <button
                    key={wp}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setWallpaper(wp)}
                    className={[
                      "rounded-[4px] px-2 py-0.5 font-mono text-[10px] font-bold transition-colors sm:text-[11px]",
                      selected
                        ? "border border-[#1A1715] bg-[#1A1715] text-[#FAF7F0]"
                        : "text-[#1A1715] hover:bg-white/70",
                    ].join(" ")}
                  >
                    {t.wallpapers[wp]}
                  </button>
                );
              })}
            </div>
            <span className="rounded-[5px] border-2 border-[#1A1715] bg-white px-2 py-0.5 font-mono text-[11px] font-bold tabular-nums">
              {clock}
            </span>
          </div>
        </div>
      </header>

      {/* Main Desktop */}
      <main className="mx-auto max-w-[1240px] px-3 pb-28 pt-5 sm:px-5 sm:pt-7">
        {/* Clean Self-Standing Heading + Shortcut Icons */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h1
            className="text-[clamp(2.1rem,4.5vw,3.4rem)] font-bold leading-none tracking-[-0.04em] text-[#1A1715]"
            style={{
              fontFamily: 'var(--font-space-grotesk), "Space Grotesk", sans-serif',
            }}
          >
            {t.heroHeading}
          </h1>

          <div
            aria-label={t.shortcutsAria}
            className="grid grid-cols-4 gap-2 sm:flex sm:gap-3"
          >
            {dockItems.map(({ id, icon: Icon }) => {
              const isOpen = !minimized[id];
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => bringToFront(id)}
                  className="ros-btn-press flex flex-col items-center gap-1 rounded-[6px] border-2 border-[#1A1715] bg-[#FAF7F0] px-2.5 py-2 shadow-[3px_3px_0_#1A1715] transition-colors hover:bg-white sm:w-[76px]"
                >
                  <span
                    className="flex h-7 w-7 items-center justify-center rounded-[4px] border-2 border-[#1A1715] text-[#FAF7F0]"
                    style={{
                      backgroundColor: isOpen ? WINDOW_ACCENTS[id] : "#544C44",
                    }}
                  >
                    <Icon className="h-3.5 w-3.5" strokeWidth={2.25} />
                  </span>
                  <span className="truncate font-mono text-[10px] font-bold">
                    {t.shortWindowNames[id]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop Window Stage: overlapping on xl, clean grid/stack on smaller viewports */}
        <div className="relative grid grid-cols-1 gap-5 md:grid-cols-2 xl:block xl:min-h-[790px]">
          {/* Window 1: Pixel Studio */}
          {!minimized.pixel && (
            <section
              onPointerDown={() => bringToFront("pixel")}
              style={{ zIndex: getWindowZ("pixel") }}
              className={windowClass(
                "pixel",
                "xl:absolute xl:left-0 xl:top-0 xl:w-[590px]"
              )}
              aria-label={t.windowTitles.pixel}
            >
              {renderTitlebar("pixel")}
              <div className="p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-1.5"
                    role="group"
                    aria-label={t.pixel.paletteAria}
                  >
                    {SWATCHES.map((swatch) => {
                      const active = activeSwatch === swatch.hex;
                      return (
                        <button
                          key={swatch.id}
                          type="button"
                          aria-label={swatch.label}
                          aria-pressed={active}
                          onClick={() => setActiveSwatch(swatch.hex)}
                          className={[
                            "flex h-7 w-7 items-center justify-center rounded-[5px] border-2 border-[#1A1715] transition-transform",
                            active
                              ? "scale-105 shadow-[2px_2px_0_#1A1715] ring-2 ring-[#FF5A36] ring-offset-1"
                              : "hover:scale-105",
                          ].join(" ")}
                          style={{ backgroundColor: swatch.hex }}
                        >
                          {swatch.id === "paper" && (
                            <Eraser className="h-3.5 w-3.5 text-[#1A1715]" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="rounded-[4px] border-2 border-[#1A1715] bg-[#F2ECE0] px-2 py-0.5 font-mono text-[11px] font-bold tabular-nums">
                      {filledCount}/{GRID_COLS * GRID_ROWS} {t.pixel.filledLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setPixels(
                          Array.from(
                            { length: GRID_COLS * GRID_ROWS },
                            () => PAPER_COLOR
                          )
                        )
                      }
                      className="ros-btn-press inline-flex items-center gap-1 rounded-[5px] border-2 border-[#1A1715] bg-white px-2.5 py-1 font-mono text-[11px] font-bold shadow-[2px_2px_0_#1A1715] hover:bg-[#FF5A36] hover:text-[#FAF7F0]"
                    >
                      <Trash2 className="h-3 w-3" />
                      {t.pixel.clearBtn}
                    </button>
                  </div>
                </div>

                {/* 12x8 Clickable Pixel Grid */}
                <div
                  role="grid"
                  aria-label={t.pixel.gridAria}
                  className="grid touch-none grid-cols-12 gap-[2px] rounded-[6px] border-2 border-[#1A1715] bg-[#1A1715] p-[2px]"
                  onPointerLeave={() => setIsPainting(false)}
                >
                  {pixels.map((color, idx) => (
                    <button
                      key={idx}
                      type="button"
                      aria-label={`Pixel ${idx + 1}`}
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        bringToFront("pixel");
                        setIsPainting(true);
                        paintCell(idx);
                      }}
                      onPointerEnter={() => {
                        if (isPainting) paintCell(idx);
                      }}
                      className="aspect-square w-full cursor-crosshair transition-colors duration-75"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>

                {/* Presets */}
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] font-bold uppercase text-[#544C44]">
                    {t.pixel.presetsLabel}:
                  </span>
                  {(
                    [
                      { id: "heart", icon: Heart, accent: "#FF5A36" },
                      { id: "wave", icon: Waves, accent: "#00A896" },
                      { id: "smiley", icon: Smile, accent: "#2563EB" },
                    ] as const
                  ).map(({ id, icon: Icon, accent }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPixels(buildPresetGrid(id))}
                      className="ros-btn-press inline-flex items-center gap-1.5 rounded-[5px] border-2 border-[#1A1715] bg-white px-2.5 py-1 font-mono text-[11px] font-bold shadow-[2px_2px_0_#1A1715] hover:bg-[#F2ECE0]"
                    >
                      <Icon className="h-3.5 w-3.5" style={{ color: accent }} />
                      {t.pixel.presets[id]}
                    </button>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Window 2: Cassette Synth */}
          {!minimized.cassette && (
            <section
              onPointerDown={() => bringToFront("cassette")}
              style={{ zIndex: getWindowZ("cassette") }}
              className={windowClass(
                "cassette",
                "xl:absolute xl:right-0 xl:top-2 xl:w-[550px]"
              )}
              aria-label={t.windowTitles.cassette}
            >
              {renderTitlebar("cassette")}
              <div className="p-4">
                {/* Cassette Tape Graphic */}
                <div className="rounded-[8px] border-2 border-[#1A1715] bg-[#1A1715] p-3 text-[#FAF7F0]">
                  <div
                    className="rounded-[5px] border-2 border-[#1A1715] px-3 py-2 text-[#1A1715]"
                    style={{ backgroundColor: activeTrack.accent }}
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-bold">
                      <span>{t.cassette.deckBadge}</span>
                      <span>
                        {activeTrack.num} · {activeTrack.bpm}
                      </span>
                    </div>
                    <div className="mt-1 truncate text-lg font-extrabold tracking-tight text-[#FAF7F0]">
                      {activeTrack.title}
                    </div>
                  </div>

                  {/* Dual Spinning Tape Reels */}
                  <div className="mt-3 flex items-center justify-center gap-6 rounded-[5px] border-2 border-[#544C44] bg-[#262220] px-4 py-3">
                    {[0, 1].map((reel) => (
                      <svg
                        key={reel}
                        width="58"
                        height="58"
                        viewBox="0 0 64 64"
                        aria-hidden="true"
                        className={isPlaying ? "ros-reel-spinning" : ""}
                      >
                        <circle
                          cx="32"
                          cy="32"
                          r="28"
                          fill="#1A1715"
                          stroke="#FAF7F0"
                          strokeWidth="3"
                        />
                        <circle
                          cx="32"
                          cy="32"
                          r="18"
                          fill="none"
                          stroke={activeTrack.accent}
                          strokeWidth="4"
                          strokeDasharray="10 6"
                        />
                        <circle cx="32" cy="32" r="9" fill="#FAF7F0" />
                        <rect x="30" y="18" width="4" height="8" rx="1" fill="#1A1715" />
                        <rect x="30" y="38" width="4" height="8" rx="1" fill="#1A1715" />
                        <rect x="18" y="30" width="8" height="4" rx="1" fill="#1A1715" />
                        <rect x="38" y="30" width="8" height="4" rx="1" fill="#1A1715" />
                      </svg>
                    ))}
                  </div>

                  {/* EQ Bars + Timer */}
                  <div className="mt-3 flex items-end justify-between gap-3">
                    <div className="flex h-8 items-end gap-1.5" aria-hidden="true">
                      {[0.1, 0.35, 0.2, 0.55, 0.15, 0.42, 0.28, 0.48].map(
                        (delay, idx) => (
                          <span
                            key={idx}
                            className={`w-2.5 rounded-[2px] ${isPlaying ? "ros-eq-bar" : ""}`}
                            style={{
                              height: "100%",
                              backgroundColor:
                                idx % 3 === 0
                                  ? "#FF5A36"
                                  : idx % 3 === 1
                                    ? "#00A896"
                                    : "#FAF7F0",
                              animationDelay: `${delay}s`,
                              animationDuration: `${0.62 + (idx % 3) * 0.18}s`,
                              transform: isPlaying ? undefined : "scaleY(0.22)",
                            }}
                          />
                        )
                      )}
                    </div>
                    <div className="text-right font-mono text-xs font-bold tabular-nums">
                      <span
                        className="mr-2 rounded-[3px] px-1.5 py-0.5 text-[10px]"
                        style={{
                          backgroundColor: isPlaying
                            ? activeTrack.accent
                            : "#544C44",
                          color: "#FAF7F0",
                        }}
                      >
                        {isPlaying
                          ? t.cassette.playingLabel
                          : t.cassette.pausedLabel}
                      </span>
                      {formatTime(elapsed)} / {formatTime(activeTrack.durationSec)}
                    </div>
                  </div>
                </div>

                {/* Transport & Tracks */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label={t.cassette.prevAria}
                      onClick={() => {
                        setTrackIndex(
                          (prev) =>
                            (prev - 1 + t.cassette.tracks.length) %
                            t.cassette.tracks.length
                        );
                        setElapsed(0);
                      }}
                      className="ros-btn-press flex h-8 w-8 items-center justify-center rounded-[5px] border-2 border-[#1A1715] bg-white shadow-[2px_2px_0_#1A1715] hover:bg-[#F2ECE0]"
                    >
                      <SkipBack className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsPlaying((p) => !p)}
                      className="ros-btn-press inline-flex h-8 items-center gap-1.5 rounded-[5px] border-2 border-[#1A1715] px-3 font-mono text-[11px] font-bold text-[#FAF7F0] shadow-[2px_2px_0_#1A1715]"
                      style={{ backgroundColor: activeTrack.accent }}
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="h-3.5 w-3.5" />
                          {t.cassette.pauseBtn}
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5" />
                          {t.cassette.playBtn}
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      aria-label={t.cassette.nextAria}
                      onClick={() => {
                        setTrackIndex(
                          (prev) => (prev + 1) % t.cassette.tracks.length
                        );
                        setElapsed(0);
                      }}
                      className="ros-btn-press flex h-8 w-8 items-center justify-center rounded-[5px] border-2 border-[#1A1715] bg-white shadow-[2px_2px_0_#1A1715] hover:bg-[#F2ECE0]"
                    >
                      <SkipForward className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {t.cassette.tracks.map((tr, idx) => {
                      const active = idx === trackIndex;
                      return (
                        <button
                          key={tr.id}
                          type="button"
                          onClick={() => {
                            setTrackIndex(idx);
                            setElapsed(0);
                            setIsPlaying(true);
                          }}
                          className={[
                            "rounded-[5px] border-2 border-[#1A1715] px-2 py-1 font-mono text-[11px] font-bold transition-colors",
                            active
                              ? "bg-[#1A1715] text-[#FAF7F0]"
                              : "bg-white text-[#1A1715] hover:bg-[#F2ECE0]",
                          ].join(" ")}
                        >
                          {tr.num}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Window 3: Work Folder */}
          {!minimized.work && (
            <section
              onPointerDown={() => bringToFront("work")}
              style={{ zIndex: getWindowZ("work") }}
              className={windowClass(
                "work",
                "xl:absolute xl:left-8 xl:top-[425px] xl:w-[590px]"
              )}
              aria-label={t.windowTitles.work}
            >
              {renderTitlebar("work")}
              <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-[1fr_230px]">
                <div className="grid grid-cols-2 gap-2.5">
                  {t.work.folders.map((folder) => {
                    const selected = folder.id === selectedFolder;
                    return (
                      <button
                        key={folder.id}
                        type="button"
                        onClick={() => setSelectedFolder(folder.id)}
                        className={[
                          "flex flex-col items-start gap-2 rounded-[6px] border-2 border-[#1A1715] p-3 text-left transition-all",
                          selected
                            ? "bg-white shadow-[3px_3px_0_#1A1715] -translate-x-px -translate-y-px"
                            : "bg-[#F2ECE0] hover:bg-white",
                        ].join(" ")}
                      >
                        <div className="flex w-full items-center justify-between">
                          <span
                            className="flex h-8 w-8 items-center justify-center rounded-[5px] border-2 border-[#1A1715] text-[#FAF7F0]"
                            style={{ backgroundColor: folder.accent }}
                          >
                            {selected ? (
                              <FolderOpen className="h-4 w-4" />
                            ) : (
                              <Folder className="h-4 w-4" />
                            )}
                          </span>
                          <span className="font-mono text-[10px] font-bold text-[#544C44]">
                            {folder.code}
                          </span>
                        </div>
                        <span className="text-sm font-bold leading-tight text-[#1A1715]">
                          {folder.name}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Spec Card */}
                <div className="flex flex-col justify-between rounded-[6px] border-2 border-[#1A1715] bg-white p-3.5 shadow-[3px_3px_0_#1A1715]">
                  <div>
                    <div className="flex items-center justify-between border-b-2 border-[#1A1715] pb-2">
                      <span className="font-mono text-[10px] font-bold uppercase text-[#544C44]">
                        {t.work.specHeader}
                      </span>
                      <span
                        className="rounded-[4px] border border-[#1A1715] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#FAF7F0]"
                        style={{ backgroundColor: currentFolder.accent }}
                      >
                        {currentFolder.status}
                      </span>
                    </div>
                    <h2
                      className="mt-2.5 text-lg font-bold tracking-tight"
                      style={{
                        fontFamily:
                          'var(--font-space-grotesk), "Space Grotesk", sans-serif',
                      }}
                    >
                      {currentFolder.name}
                    </h2>
                    <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-[#544C44]">
                      <span>{currentFolder.discipline}</span>
                      <span className="font-bold text-[#1A1715] tabular-nums">
                        {currentFolder.year}
                      </span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {currentFolder.deliverables.map((item) => (
                        <span
                          key={item}
                          className="rounded-[4px] border-2 border-[#1A1715] bg-[#FAF7F0] px-2 py-0.5 font-mono text-[10px] font-bold"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-dashed border-[#1A1715]/40 pt-2.5">
                    <span className="font-mono text-[10px] font-bold uppercase text-[#544C44]">
                      {t.work.paletteLabel}
                    </span>
                    <div className="flex gap-1">
                      {currentFolder.swatches.map((hex) => (
                        <span
                          key={hex}
                          className="h-4 w-4 rounded-[3px] border border-[#1A1715]"
                          style={{ backgroundColor: hex }}
                          title={hex}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Window 4: Terminal */}
          {!minimized.terminal && (
            <section
              onPointerDown={() => bringToFront("terminal")}
              style={{ zIndex: getWindowZ("terminal") }}
              className={windowClass(
                "terminal",
                "xl:absolute xl:right-3 xl:top-[380px] xl:w-[520px]"
              )}
              aria-label={t.windowTitles.terminal}
            >
              {renderTitlebar("terminal")}
              <div className="bg-[#1A1715] p-3.5 font-mono text-[12px] text-[#FAF7F0]">
                <div className="mb-2.5 flex flex-wrap items-center gap-1.5 border-b border-[#544C44]/60 pb-2.5">
                  <span className="mr-1 text-[10px] font-bold uppercase text-[#A89F94]">
                    {t.terminal.quickLabel}
                  </span>
                  {QUICK_COMMANDS.map((cmd) => (
                    <button
                      key={cmd}
                      type="button"
                      onClick={() => runCommand(cmd)}
                      className="rounded-[4px] border border-[#2EE5C8]/60 bg-[#262220] px-2 py-0.5 text-[11px] font-bold text-[#2EE5C8] transition-colors hover:bg-[#2EE5C8] hover:text-[#1A1715]"
                    >
                      {cmd}
                    </button>
                  ))}
                </div>

                <div className="h-[190px] space-y-1 overflow-y-auto pr-1 text-[11.5px] leading-relaxed">
                  {termLog.map((entry) => {
                    if (entry.kind === "cmd") {
                      return (
                        <div key={entry.id} className="font-bold text-[#FF7E5F]">
                          {entry.text}
                        </div>
                      );
                    }
                    if (entry.kind === "palette") {
                      return (
                        <div
                          key={entry.id}
                          className="flex flex-wrap gap-2 py-1"
                        >
                          {["#EFE9DC", "#FF5A36", "#00A896", "#2563EB"].map(
                            (hex) => (
                              <span
                                key={hex}
                                className="inline-flex items-center gap-1.5 rounded border border-[#FAF7F0]/30 px-1.5 py-0.5 text-[10px]"
                              >
                                <span
                                  className="h-2.5 w-2.5 rounded-sm border border-[#FAF7F0]/40"
                                  style={{ backgroundColor: hex }}
                                />
                                {hex}
                              </span>
                            )
                          )}
                        </div>
                      );
                    }
                    return (
                      <div key={entry.id} className="text-[#FAF7F0]/90">
                        {entry.text}
                      </div>
                    );
                  })}
                </div>

                <form
                  onSubmit={handleTerminalSubmit}
                  className="mt-2.5 flex items-center gap-2 border-t border-[#544C44]/60 pt-2.5"
                >
                  <span className="font-bold text-[#2EE5C8]">&gt;</span>
                  <input
                    type="text"
                    value={termInput}
                    onChange={(e) => setTermInput(e.target.value)}
                    placeholder={t.terminal.promptPlaceholder}
                    className="w-full bg-transparent text-[12px] text-[#FAF7F0] placeholder:text-[#8E857B] focus:outline-none"
                    aria-label={t.terminal.runAria}
                  />
                  <button
                    type="submit"
                    className="rounded-[4px] border border-[#FAF7F0]/40 bg-[#2EE5C8] px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#1A1715]"
                  >
                    ↵
                  </button>
                </form>
              </div>
            </section>
          )}
        </div>

        {/* All minimized notice */}
        {!activeWindow && (
          <div className="my-16 flex flex-col items-center justify-center gap-3 rounded-[8px] border-2 border-dashed border-[#1A1715] bg-[#FAF7F0]/70 px-6 py-14 text-center">
            <p className="font-mono text-sm font-bold text-[#1A1715]">
              {t.restoreHint}
            </p>
          </div>
        )}

        {/* System Specs Row */}
        <section className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {t.specs.map((spec, idx) => (
            <div
              key={spec.label}
              className="rounded-[6px] border-2 border-[#1A1715] bg-[#FAF7F0] px-4 py-3 shadow-[3px_3px_0_#1A1715]"
            >
              <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-[#544C44]">
                <span
                  className="h-2 w-2 rounded-full border border-[#1A1715]"
                  style={{
                    backgroundColor:
                      idx === 0
                        ? "#FF5A36"
                        : idx === 1
                          ? "#00A896"
                          : idx === 2
                            ? "#2563EB"
                            : "#F5B700",
                  }}
                />
                {spec.label}
              </div>
              <div
                className="mt-1 text-lg font-bold tracking-tight tabular-nums"
                style={{
                  fontFamily:
                    'var(--font-space-grotesk), "Space Grotesk", sans-serif',
                }}
              >
                {spec.value}
              </div>
            </div>
          ))}
        </section>

        <footer className="mt-6 text-center font-mono text-[11px] font-semibold text-[#544C44]">
          {t.footer}
        </footer>
      </main>

      {/* Floating Bottom Taskbar Dock */}
      <nav
        aria-label={t.dockAria}
        className="fixed bottom-4 left-1/2 z-50 flex max-w-[calc(100%-1.5rem)] -translate-x-1/2 items-center gap-1.5 rounded-[10px] border-2 border-[#1A1715] bg-[#FAF7F0] p-1.5 shadow-[5px_5px_0_#1A1715] sm:gap-2"
      >
        {dockItems.map(({ id, icon: Icon }) => {
          const isOpen = !minimized[id];
          const isFront = activeWindow === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => bringToFront(id)}
              aria-pressed={isFront}
              className={[
                "ros-btn-press flex items-center gap-1.5 rounded-[6px] border-2 border-[#1A1715] px-2.5 py-1.5 font-mono text-[11px] font-bold transition-colors sm:px-3",
                isFront
                  ? "bg-[#1A1715] text-[#FAF7F0]"
                  : isOpen
                    ? "bg-white text-[#1A1715] hover:bg-[#F2ECE0]"
                    : "bg-[#EFE9DC] text-[#544C44] hover:bg-white",
              ].join(" ")}
            >
              <span
                className={[
                  "h-2 w-2 shrink-0 rounded-full border",
                  isOpen
                    ? "border-[#1A1715]"
                    : "border-[#544C44] bg-transparent",
                ].join(" ")}
                style={{
                  backgroundColor: isOpen ? WINDOW_ACCENTS[id] : undefined,
                  borderColor: isFront ? "#FAF7F0" : undefined,
                }}
                aria-hidden="true"
              />
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">{t.shortWindowNames[id]}</span>
              <span className="sr-only">
                {isOpen ? t.openState : t.minimizedState}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

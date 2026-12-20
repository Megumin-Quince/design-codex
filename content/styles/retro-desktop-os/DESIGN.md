# Retro Studio Desktop OS (`retro-desktop-os`)

> A warm, System 9-inspired interactive studio desktop defined by paper-cream windows, crisp 2px ink borders, hard 4px zero-blur shadows, switchable tactile wallpapers, and real playful micro-apps.

---

## 1. Visual Philosophy

- **Analog Warmth Meets Crisp OS Utility**: Warm sand paper (`#EFE9DC`) and creamy window sheets (`#FAF7F0`) soften classic brutalist ink framing (`#1A1715`) so the workspace feels like a sunlit physical desk rather than a sterile browser window.
- **Tactile Object Metaphor**: Every window, icon tile, keycap button, and dock tab has an explicit `2px solid #1A1715` boundary and zero-blur offset shadow (`4px 4px 0 #1A1715`, elevating to `6px 6px 0 #1A1715` when focused).
- **Direct Play Over Passive Prose**: Skip multi-line marketing paragraphs; place visitors immediately inside working tools—a clickable pixel matrix, spinning cassette reel deck, project spec folders, and command prompt.

---

## 2. Color System

| Role | Token | Value | Usage Rule |
| :--- | :--- | :--- | :--- |
| Warm Sand Wallpaper | `--color-bg-sand` | `#EFE9DC` | Default desktop canvas with subtle dot-grid texture |
| Mint Wallpaper | `--color-bg-mint` | `#DCEDE7` | Alternative calm studio wallpaper theme |
| Dusk Wallpaper | `--color-bg-dusk` | `#E4E0EF` | Alternative twilight lavender-slate wallpaper theme |
| Window Paper | `--color-surface` | `#FAF7F0` | Primary window body and menu bar surface |
| Studio Ink | `--color-text` | `#1A1715` | Window borders, striped title grips, copy, hard shadows |
| Sunset Coral | `--color-coral` | `#FF5A36` | Primary action accent, Pixel Studio badge, active tape deck |
| Lagoon Teal | `--color-teal` | `#00A896` | Cassette Synth accent, active terminal highlights |
| Cobalt Ink | `--color-cobalt` | `#2563EB` | Work Folder accent, secondary swatch and links |
| Terminal Dark | `--color-terminal-bg` | `#1A1715` | Recessed CRT-ink interior of the command prompt window |

**Contrast Rule**: Pair `#1A1715` ink strictly across all light wallpapers (`#EFE9DC`, `#DCEDE7`, `#E4E0EF`) and window paper (`#FAF7F0`) for `>= 10:1` readability. On the recessed terminal window, use `#FAF7F0` and `#2EE5C8` over `#1A1715`.

---

## 3. Typography Hierarchy

- **Display / Brand (`--font-display`)**: `Space Grotesk` `700` for the **SUNSET OS 9.4** wordmark, hero title, and folder spec headers.
- **UI Body (`--font-body`)**: `Inter` `500–600` for compact labels, folder items, and dock triggers.
- **System Mono (`--font-mono`)**: `JetBrains Mono` for titlebar badges, live clock readouts, pixel counts, cassette timers, and terminal output. Always apply `font-variant-numeric: tabular-nums` to clocks and counters.

---

## 4. Layout & Spacing Rhythm

- **Top System Menu Bar**: Full-width sticky `44px` strip bounded by `2px solid #1A1715` below, housing the brand mark, active window pill, wallpaper switcher (`Sand / Mint / Dusk`), and live ticking clock.
- **Desktop Window Stage**: Max `1240px` container. At `xl:` (`>= 1280px`), four windows compose a lively overlapping desk with click-to-bring-front `zIndex`. Below `xl:` (including `390px` mobile), windows reflow cleanly into a responsive grid/vertical stack with zero horizontal clipping.
- **Floating Bottom Dock**: Centered sticky pill/tray at bottom with `shadow-dock` (`5px 5px 0 #1A1715`) listing every app window with open/active/minimized state dots.

---

## 5. Component Anatomy

- **Classic OS Window**: Titlebar with System 9 horizontal grip lines, app dot indicator, monospace title, and square minimize trigger; `2px solid #1A1715` outer border and `4px`/`6px` hard offset shadow.
- **Pixel Studio (`12×8`)**: Interactive grid of clickable/draggable pixel cells, 5 color swatches, clear action, and 3 instant preset buttons (`Heart`, `Wave`, `Smiley`).
- **Cassette Synth**: Dual-reel cassette graphic with rotating CSS spokes, 3 selectable track colors, play/pause transport, and 8 animated EQ bars.
- **Work Folder**: Selectable folder icon tabs revealing crisp project spec sheets with discipline pills and swatch bars.
- **Terminal**: Recessed dark monospace shell with clickable quick-command buttons (`ls`, `help`, `palette`, `clear`) and live text input.

---

## 6. Motion & Micro-Interactions

- **Window Focus Elevation**: `120ms cubic-bezier(0.2, 0, 0, 1)` transitions shadow depth and subtle `-1px/-1px` lift on focus; buttons snap `(+1px, +1px)` when pressed.
- **Cassette & EQ Loop**: Continuous reel rotation and EQ bar oscillation run purely while playback is active and pause immediately under `@media (prefers-reduced-motion: reduce)`.
- **Clock Tick Discipline**: Initial clock string renders deterministically on SSR and ticks via `setInterval` inside `useEffect`.

---

## 7. Page Section Blueprint

1. **Sticky Classic Menu Bar**: Brand mark, active window indicator, wallpaper switcher, and ticking clock.
2. **Compact Desktop Header + Shortcut Icons**: Self-standing `SUNSET OS 9.4` heading paired directly with 4 clickable app launch icons.
3. **Interactive Window Stage**: `Pixel Studio`, `Cassette Synth`, `Work Folder`, and `Terminal` layered with live focus z-index and minimize/restore state.
4. **System Spec Strip & Footer**: Compact 4-tile token bar (`2px Border`, `4px Shadow`, `12×8 Grid`, `3 Tracks`) and minimal brand footer.
5. **Floating Bottom Taskbar Dock**: Persistent restore/focus bar for all desktop apps.

---

## 8. Strict Anti-Patterns (Do Not Do)

- **NO** translucent `backdrop-filter` glass windows or blurry SaaS drop shadows mixed with `2px` ink borders.
- **NO** unreadable tiny 9px pixel fonts that fail legibility or accessibility across CJK locales.
- **NO** overlapping windows locked permanently on mobile (`390px`) that clip buttons or cause horizontal scroll.
- **NO** filler subtitle paragraphs explaining what a visible pixel grid or cassette deck already communicates.
- **NO** `Math.random()` or `Date.now()` evaluated directly during render causing hydration mismatches.

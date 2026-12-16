"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { LOCALE_LIST, type Locale } from "@/i18n/config";
import { useLocale } from "./LocaleProvider";

export function LanguageSwitcher() {
  const { locale, config, setLocale, t } = useLocale();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const listboxId = useId();

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  const openAndFocus = (index: number) => {
    setOpen(true);
    requestAnimationFrame(() => {
      optionRefs.current[index]?.focus();
    });
  };

  const activeIndex = Math.max(
    0,
    LOCALE_LIST.findIndex((item) => item.code === locale)
  );

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openAndFocus(activeIndex);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      openAndFocus(LOCALE_LIST.length - 1);
    }
  };

  const handleOptionKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      optionRefs.current[(index + 1) % LOCALE_LIST.length]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      optionRefs.current[
        (index - 1 + LOCALE_LIST.length) % LOCALE_LIST.length
      ]?.focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      optionRefs.current[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      optionRefs.current[LOCALE_LIST.length - 1]?.focus();
    } else if (event.key === "Tab") {
      setOpen(false);
    }
  };

  const handleSelect = (next: Locale) => {
    setOpen(false);
    setLocale(next);
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => {
          if (open) setOpen(false);
          else openAndFocus(activeIndex);
        }}
        onKeyDown={handleTriggerKeyDown}
        aria-label={t.nav.switchLangAria}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-2.5 py-1.5 text-xs font-medium text-neutral-800 transition-colors hover:border-neutral-300 hover:bg-neutral-50"
      >
        <Globe className="h-3.5 w-3.5 text-neutral-500" aria-hidden="true" />
        <span className="sm:hidden">{config.shortLabel}</span>
        <span className="hidden sm:inline">{config.nativeName}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-neutral-400 transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          id={listboxId}
          role="listbox"
          aria-label={t.nav.switchLangAria}
          className="absolute end-0 z-50 mt-2 w-56 origin-top-right overflow-hidden rounded-xl border border-neutral-200 bg-white p-1 shadow-lg shadow-neutral-950/8"
        >
          {LOCALE_LIST.map((item, index) => {
            const selected = item.code === locale;
            return (
              <button
                key={item.code}
                ref={(el) => {
                  optionRefs.current[index] = el;
                }}
                type="button"
                role="option"
                lang={item.htmlLang}
                aria-selected={selected}
                onClick={() => handleSelect(item.code)}
                onKeyDown={(e) => handleOptionKeyDown(e, index)}
                className={`cursor-pointer flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-start text-xs transition-colors ${
                  selected
                    ? "bg-neutral-100 font-medium text-neutral-950"
                    : "text-neutral-700 hover:bg-neutral-50 hover:text-neutral-950"
                }`}
              >
                <span className="flex flex-col">
                  <span className="leading-tight">{item.nativeName}</span>
                  {item.englishName !== item.nativeName && (
                    <span className="mt-0.5 text-[10px] font-normal leading-tight text-neutral-500">
                      {item.englishName}
                    </span>
                  )}
                </span>
                {selected ? (
                  <Check
                    className="h-3.5 w-3.5 shrink-0 text-neutral-950"
                    aria-hidden="true"
                  />
                ) : (
                  <span className="font-mono text-[10px] text-neutral-400">
                    {item.code}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

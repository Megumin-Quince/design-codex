"use client";

import { ArrowLeft, CheckCircle2, FolderTree, Terminal } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { LocalizedLink } from "./LocalizedLink";

const DIRECTORY_TREE = `content/styles/<your-slug>/
├── meta.json       # Localized metadata (en required, other locales optional)
├── DESIGN.md       # 8-section AI spec + strict anti-patterns
├── tokens.css      # :root CSS custom properties (Single Source of Truth)
└── snippet.html    # ~60-line clean framework-agnostic baseline

src/demos/<your-slug>/
└── Page.tsx        # Interactive responsive demo consuming tokens.css`;

export function ContributingClient() {
  const { t } = useLocale();

  return (
    <div className="mx-auto max-w-4xl px-4 pb-20 pt-10 sm:px-6">
      <LocalizedLink
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-600 transition-colors hover:text-neutral-950"
      >
        <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
        {t.contributing.backHome}
      </LocalizedLink>

      <div className="mt-6 border-b border-neutral-200 pb-8">
        <p className="text-xs font-semibold tracking-wider text-neutral-500">
          {t.contributing.eyebrow}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">
          {t.contributing.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
          {t.contributing.subtitle}
        </p>
      </div>

      <div className="mt-8 space-y-8">
        <section className="rounded-2xl border border-neutral-200 bg-white p-6">
          <h2 className="text-base font-semibold text-neutral-950">
            {t.contributing.philosophyTitle}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
            {t.contributing.philosophyBody}
          </p>
        </section>

        <section className="rounded-2xl border border-neutral-200 bg-white p-6">
          <div className="flex items-center gap-2">
            <FolderTree className="h-4 w-4 text-neutral-700" aria-hidden="true" />
            <h2 className="text-base font-semibold text-neutral-950">
              {t.contributing.anatomyTitle}
            </h2>
          </div>
          <p className="mt-1.5 text-sm text-neutral-600">
            {t.contributing.anatomyDesc}
          </p>
          <pre className="codex-code mt-4 overflow-x-auto rounded-xl p-4 text-xs leading-relaxed">
            <code>{DIRECTORY_TREE}</code>
          </pre>
        </section>

        <section className="rounded-2xl border border-neutral-200 bg-white p-6">
          <h2 className="text-base font-semibold text-neutral-950">
            {t.contributing.checklistTitle}
          </h2>
          <ul className="mt-4 space-y-3">
            {t.contributing.checklistItems.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-neutral-700"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-neutral-200 bg-white p-6">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-neutral-700" aria-hidden="true" />
            <h2 className="text-base font-semibold text-neutral-950">
              {t.contributing.commandsTitle}
            </h2>
          </div>
          <pre className="codex-code mt-4 overflow-x-auto rounded-xl p-4 text-xs leading-relaxed">
            <code>{`npm run validate   # Check styles, i18n dictionaries & README sync
npm run lint       # Run ESLint across app and demos
npm run build      # Verify static pre-rendering & TypeScript`}</code>
          </pre>
        </section>

        <section className="rounded-2xl border border-neutral-200 bg-white p-6">
          <h2 className="text-base font-semibold text-neutral-950">
            {t.contributing.aiProtocolTitle}
          </h2>
          <p className="mt-1.5 text-sm text-neutral-600">
            {t.contributing.aiProtocolDesc}
          </p>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <a
              href="/llms.txt"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-neutral-200 bg-neutral-50 p-3.5 font-mono text-xs text-neutral-900 hover:border-neutral-400"
            >
              GET /llms.txt
            </a>
            <a
              href="/specs/hardware-minimal"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-neutral-200 bg-neutral-50 p-3.5 font-mono text-xs text-neutral-900 hover:border-neutral-400"
            >
              GET /specs/[slug]
            </a>
            <a
              href="/specs/hardware-minimal/tokens.css"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-neutral-200 bg-neutral-50 p-3.5 font-mono text-xs text-neutral-900 hover:border-neutral-400"
            >
              GET /specs/[slug]/tokens.css
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}

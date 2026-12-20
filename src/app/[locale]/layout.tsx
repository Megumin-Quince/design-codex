import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocaleProvider } from "@/components/LocaleProvider";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  LOCALES,
  buildLocaleAlternates,
  getLocaleConfig,
  isValidLocale,
} from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { SITE_CONFIG } from "@/lib/site-config";
import { getAllStyles } from "@/lib/styles";
import {
  inter,
  jetbrainsMono,
  playfairDisplay,
  spaceGrotesk,
} from "../fonts";
import "../globals.css";

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    return {};
  }

  const [messages, config] = await Promise.all([
    getDictionary(locale),
    Promise.resolve(getLocaleConfig(locale)),
  ]);

  return {
    metadataBase: new URL(SITE_CONFIG.siteUrl),
    title: {
      default: messages.meta.siteTitle,
      template: messages.meta.siteTitleTemplate,
    },
    description: messages.meta.siteDescription,
    alternates: buildLocaleAlternates("/", locale, SITE_CONFIG.siteUrl),
    openGraph: {
      title: messages.meta.siteTitle,
      description: messages.meta.siteDescription,
      locale: config.ogLocale,
      type: "website",
      siteName: SITE_CONFIG.name,
    },
  };
}

export default async function LocaleRootLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const messages = await getDictionary(locale);
  const config = getLocaleConfig(locale);
  const allStyles = getAllStyles();
  const styleSlugs = allStyles.map((s) => s.meta.slug);
  const navItems = allStyles.map((s) => ({
    slug: s.meta.slug,
    kind: s.meta.kind,
    category: s.meta.category,
    colorScheme: s.meta.colorScheme,
    name: s.meta.name,
  }));

  return (
    <html
      lang={config.htmlLang}
      dir={config.dir}
      className={`${inter.variable} ${jetbrainsMono.variable} ${playfairDisplay.variable} ${spaceGrotesk.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
        <LocaleProvider locale={locale} messages={messages}>
          <div className="flex min-h-screen flex-col">
            <SiteHeader navItems={navItems} />
            <main className="flex-1">{children}</main>
            <SiteFooter styleSlugs={styleSlugs} />
          </div>
        </LocaleProvider>
      </body>
    </html>
  );
}

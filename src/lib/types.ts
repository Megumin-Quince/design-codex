export type {
  Locale,
  LocaleConfig,
  LocalizedList,
  LocalizedRecord,
  LocalizedText,
  TextDirection,
} from "@/i18n/config";
import type { LocalizedList, LocalizedText } from "@/i18n/config";

export type StandardKind = "page" | "component";

export type PageCategory =
  | "hardware"
  | "product-app"
  | "brand-editorial"
  | "creative-showcase"
  | "enterprise"
  | "developer-saas";

export type ComponentCategory =
  | "interactive"
  | "progress"
  | "loading"
  | "feedback";

export type StyleCategory = PageCategory | ComponentCategory;

export type ColorSchemeMode = "light" | "dark";

export interface PaletteSwatch {
  name: string;
  hex: string;
}

export interface StyleMeta {
  slug: string;
  version: string;
  kind: StandardKind;
  name: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  category: StyleCategory;
  colorScheme: ColorSchemeMode;
  palette: PaletteSwatch[];
  typography: {
    display: string;
    body: string;
    mono: string;
  };
  tags: string[];
  bestFor: LocalizedList;
  verifiedWith: string[];
  author: {
    name: string;
    github: string;
  };
}

export type TokenCategory =
  | "colors"
  | "typography"
  | "spacing"
  | "motion"
  | "other";

export interface ParsedToken {
  name: string;
  value: string;
  category: TokenCategory;
  isColor: boolean;
}

export interface ParsedTokenGroup {
  category: TokenCategory;
  tokens: ParsedToken[];
}

export interface StyleRecord {
  meta: StyleMeta;
  designMd: string;
  tokensCss: string;
  snippetHtml: string;
  tokenGroups: ParsedTokenGroup[];
}

export type Locale = "en" | "zh";

export type StyleCategory = "hardware" | "enterprise" | "developer-saas";

export type ColorSchemeMode = "light" | "dark";

export interface BilingualText {
  en: string;
  zh: string;
}

export interface BilingualList {
  en: string[];
  zh: string[];
}

export interface PaletteSwatch {
  name: string;
  hex: string;
}

export interface StyleMeta {
  slug: string;
  version: string;
  name: BilingualText;
  tagline: BilingualText;
  description: BilingualText;
  category: StyleCategory;
  colorScheme: ColorSchemeMode;
  palette: PaletteSwatch[];
  typography: {
    display: string;
    body: string;
    mono: string;
  };
  tags: string[];
  bestFor: BilingualList;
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

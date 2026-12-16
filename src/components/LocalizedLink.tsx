"use client";

import type { ComponentProps } from "react";
import Link from "next/link";
import { useLocale } from "./LocaleProvider";

type LocalizedLinkProps = ComponentProps<typeof Link>;

export function LocalizedLink({ href, ...rest }: LocalizedLinkProps) {
  const { localizePath } = useLocale();
  const resolvedHref = typeof href === "string" ? localizePath(href) : href;
  return <Link href={resolvedHref} {...rest} />;
}

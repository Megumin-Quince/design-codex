import type { ReactNode } from "react";
import { inter, jetbrainsMono } from "../fonts";
import "../globals.css";

export default function PreviewRootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}

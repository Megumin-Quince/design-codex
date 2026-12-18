import type { ReactNode } from "react";
import {
  inter,
  jetbrainsMono,
  playfairDisplay,
  spaceGrotesk,
} from "../fonts";
import "../globals.css";

export default function PreviewRootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${playfairDisplay.variable} ${spaceGrotesk.variable} h-full`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}

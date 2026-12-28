import type { Metadata } from "next";
import type { ReactNode } from "react";

// Fonts are bundled from npm, so nothing is fetched from Google at build time.
import "@fontsource/outfit/400.css";
import "@fontsource/outfit/500.css";
import "@fontsource/outfit/600.css";
import "@fontsource/outfit/700.css";
import "@fontsource/outfit/800.css";
import "@fontsource/geist-mono/400.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mohamed Hatem — Full Stack Developer",
  description:
    "Full stack developer in Cairo, Egypt — Next.js front ends on APIs I build myself. Open to remote roles worldwide and relocation.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

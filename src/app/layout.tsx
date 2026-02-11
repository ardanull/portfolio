import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Providers from "@/components/providers";
import "@/styles/globals.css";

const bodyFont = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const displayFont = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ardayasdiken.com"),
  title: {
    default: "Arda Yaşdiken — Creative- Full Stack Developer",
    template: "%s — Arda Yaşdiken",
  },
  description:
    "Arda Yaşdiken is a creative full stack developer blending design, engineering, and motion for standout digital experiences.",
  keywords: [
    "creative developer",
    "lead designer",
    "premium portfolio",
    "next.js",
    "3d web",
    "motion design",
  ],
  openGraph: {
    title: "Arda Yaşdiken — Creative- Full Stack Developer",
    description:
      "Premium digital experiences with cinematic motion, modern typography, and performance-first engineering.",
    type: "website",
    url: "https://ardayasdiken.com",
    siteName: "Arda Yaşdiken",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arda Yaşdiken — Creative- Full Stack Developer",
    description:
      "Premium digital experiences with cinematic motion, modern typography, and performance-first engineering.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body
        className={`${bodyFont.variable} ${displayFont.variable} bg-background text-foreground antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

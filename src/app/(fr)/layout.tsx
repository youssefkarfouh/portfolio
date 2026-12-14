import type { Metadata, Viewport } from "next";
import { content } from "@/data";
import { latinFonts } from "../fonts";
import "../globals.css";
import { siteUrl } from "../site";

const { profile } = content.fr;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${profile.name} | ${profile.role}`,
  description: profile.headline,
  alternates: { canonical: "/fr", languages: { en: "/", fr: "/fr" } },
  openGraph: { title: `${profile.name} | ${profile.role}`, description: profile.headline, type: "website", locale: "fr_FR" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0f0f0e" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${latinFonts} antialiased`}>
      <body className="min-h-screen bg-paper font-sans text-ink">{children}</body>
    </html>
  );
}

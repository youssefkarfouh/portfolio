import type { Metadata, Viewport } from "next";
import { content } from "@/data";
import { latinFonts } from "../fonts";
import "../globals.css";

const { profile } = content.en;
const description = `${profile.role}, ${profile.focus.toLowerCase()}. ${profile.headline}`;

export const metadata: Metadata = {
  // TODO(youssef): set your real domain once deployed.
  metadataBase: new URL("https://youssefkarfouh.dev"),
  title: `${profile.name} | ${profile.role}`,
  description,
  alternates: { canonical: "/", languages: { en: "/", fr: "/fr" } },
  openGraph: { title: `${profile.name} | ${profile.role}`, description, type: "website", locale: "en" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0f0f0e" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${latinFonts} antialiased`}>
      <body className="min-h-screen bg-paper font-sans text-ink">{children}</body>
    </html>
  );
}

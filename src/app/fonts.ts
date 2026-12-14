import { Geist, Geist_Mono, Libre_Baskerville } from "next/font/google";

export const sans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
export const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
export const serif = Libre_Baskerville({ variable: "--font-serif-latin", subsets: ["latin"], weight: ["400"] });
export const latinFonts = `${sans.variable} ${mono.variable} ${serif.variable}`;

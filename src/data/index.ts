import * as en from "./en";
import * as fr from "./fr";

export type Lang = "en" | "fr";
export type Content = typeof en;
export type { Project, Job } from "./en";

export const content: Record<Lang, Content> = { en, fr };

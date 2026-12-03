import type { BilingualText, Locale } from "@/types/museum";

export function t(text: BilingualText, locale: Locale): string {
  return text[locale];
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

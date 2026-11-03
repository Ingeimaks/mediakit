import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { basePath } from "@/lib/config"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getAssetPath(path: string) {
  const prefix = process.env.NODE_ENV === "production" ? basePath : "";
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${prefix}${cleanPath}`;
}

const localeOf = (lang: string) => (lang === "it" ? "it-IT" : "en-US");

// Formato compatto (es. 34.5k, 20.9M; in italiano 34,5k, 20,9M).
export function formatNumber(num: number, lang = "en"): string {
  const compact = (value: number, suffix: string) =>
    new Intl.NumberFormat(localeOf(lang), { maximumFractionDigits: 1 }).format(value) + suffix;
  if (num >= 1_000_000) return compact(num / 1_000_000, "M");
  if (num >= 1000) return compact(num / 1000, "k");
  return new Intl.NumberFormat(localeOf(lang)).format(num);
}

export function formatDate(iso: string, lang = "en"): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString(localeOf(lang), {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// Sostituisce i segnaposto {chiave} nelle stringhe tradotte.
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? `{${key}}`));
}

// Reach multipiattaforma: unisce YouTube (stats.ts) e gli altri social (socials.ts).
import { stats } from "@/data/stats";
import { socials } from "@/data/socials";

export type Platform = {
  key: string;
  label: string;
  url: string;
  count: number;
  unit: "followers" | "subscribers" | "members";
  color: string;
};

const colors: Record<string, string> = {
  youtube: "#ff0033",
  instagram: "#e1306c",
  facebook: "#1877f2",
  tiktok: "var(--foreground)",
  telegram: "#229ed9",
};

export const platforms: Platform[] = [
  {
    key: "youtube",
    label: "YouTube",
    url: "https://youtube.com/@ingeimaks",
    count: stats.subscribers,
    unit: "subscribers" as const,
    color: colors.youtube,
  },
  ...Object.entries(socials).map(([key, s]) => ({
    key,
    label: s.label,
    url: s.url,
    count: s.followers || s.subscribers || 0,
    unit: (key === "telegram" ? "members" : s.subscribers ? "subscribers" : "followers") as Platform["unit"],
    color: colors[key] ?? "#94a3b8",
  })),
]
  // Le piattaforme senza un numero pubblico (es. Patreon) non entrano nei totali.
  .filter((p) => p.count > 0)
  .sort((a, b) => b.count - a.count);

export const totalReach = platforms.reduce((acc, p) => acc + p.count, 0);

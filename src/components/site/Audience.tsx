"use client";

import { motion } from "framer-motion";
import { stats } from "@/data/stats";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { Reveal, SectionHeading } from "./primitives";

function Ring({ value, label, color }: { value: number; label: string; color: string }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <figure className="flex flex-col items-center gap-3">
      <div className="relative h-24 w-24 sm:h-28 sm:w-28">
        <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden>
          <circle cx="60" cy="60" r={r} fill="none" stroke="var(--muted)" strokeWidth="9" />
          <motion.circle
            cx="60"
            cy="60"
            r={r}
            fill="none"
            stroke={color}
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray={c}
            initial={{ strokeDashoffset: c }}
            whileInView={{ strokeDashoffset: c * (1 - value / 100) }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center text-2xl font-semibold tabular-nums">{value}%</div>
      </div>
      <figcaption className="text-sm text-muted-foreground">{label}</figcaption>
    </figure>
  );
}

export function Audience() {
  const { t } = useLanguage();
  const a = stats.audience;
  const geo = [
    { label: t.audience.italy, value: a.italyPct },
    { label: t.audience.switzerland, value: a.switzerlandPct },
    { label: t.audience.other, value: a.otherPct },
  ];

  return (
    <section id="audience" className="section">
      <SectionHeading eyebrow={t.audience.eyebrow} title={t.audience.title} subtitle={t.audience.subtitle} />

      <Reveal className="surface mt-12 grid divide-y md:grid-cols-3 md:divide-x md:divide-y-0">
        <div className="flex min-w-0 justify-center gap-4 p-6 sm:gap-6 sm:p-8">
          <Ring value={a.malePct} label={t.audience.male} color="var(--primary)" />
          <Ring value={a.age1834Pct} label={t.audience.age} color="var(--coral)" />
        </div>

        <div className="p-8">
          <h3 className="text-sm font-medium text-muted-foreground">{t.audience.geo}</h3>
          <ul className="mt-5 space-y-4">
            {geo.map((g, i) => (
              <li key={g.label} className="space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span>{g.label}</span>
                  <span className="font-semibold tabular-nums">{g.value}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${g.value}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className="h-full rounded-full bg-primary"
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-8">
          <h3 className="text-sm font-medium text-muted-foreground">{t.audience.interestsTitle}</h3>
          <ul className="mt-5 flex flex-wrap gap-2">
            {t.audience.interests.map((item) => (
              <li key={item} className="rounded-full bg-muted px-3 py-1 text-sm">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
      <p className="mt-3 text-xs text-muted-foreground">{t.audience.source}</p>
    </section>
  );
}

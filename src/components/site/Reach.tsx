"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { platforms, totalReach } from "@/data/reach";
import { stats } from "@/data/stats";
import { featuredVideo, videoId } from "@/data/videos";
import { fill, formatNumber } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { Reveal, SectionHeading } from "./primitives";
import { YouTubeThumb } from "./YouTubeThumb";

// Reach multipiattaforma + numeri chiave YouTube in un'unica sezione.
export function Reach() {
  const { t, language } = useLanguage();
  const n = (v: number) => formatNumber(v, language);
  const decimal = (v: number) =>
    new Intl.NumberFormat(language === "it" ? "it-IT" : "en-US", { maximumFractionDigits: 1 }).format(v);

  const ytStats = [
    { label: t.performance.avgLifetime, value: n(stats.avgViewsPerVideo), desc: fill(t.performance.avgLifetimeDesc, { count: stats.videoCount }) },
    { label: t.performance.avg12m, value: n(stats.longFormAvgViews12m), desc: t.performance.avg12mDesc },
    {
      label: t.performance.avgLength,
      value: `${Math.floor(stats.avgDurationVideos / 60)}:${String(stats.avgDurationVideos % 60).padStart(2, "0")}`,
      desc: t.performance.avgLengthDesc,
    },
    { label: t.performance.uploads, value: decimal(stats.uploadsPerMonth), desc: t.performance.uploadsDesc },
  ];

  return (
    <section id="reach" className="section">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <SectionHeading eyebrow={t.reach.eyebrow} title={fill(t.reach.title, { count: platforms.length })} />
        <Reveal className="md:text-right">
          <div className="text-6xl font-semibold tracking-tighter tabular-nums md:text-7xl">
            <span className="text-gradient">{n(totalReach)}</span>
          </div>
          <div className="mt-1 text-sm text-muted-foreground">{t.reach.total}</div>
        </Reveal>
      </div>

      <Reveal className="mt-10">
        <div className="flex h-3 w-full overflow-hidden rounded-full bg-muted" aria-hidden>
          {platforms.map((p, i) => (
            <motion.div
              key={p.key}
              initial={{ width: 0 }}
              whileInView={{ width: `${(p.count / totalReach) * 100}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              style={{ backgroundColor: p.color }}
              className="h-full border-r-2 border-background last:border-r-0"
            />
          ))}
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 md:grid-cols-5">
          {platforms.map((p) => (
            <li key={p.key}>
              <Link href={p.url} target="_blank" rel="noopener" className="group block">
                <div className="flex items-center gap-2 text-sm text-muted-foreground group-hover:text-foreground">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: p.color }} />
                  {p.label}
                  <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
                <div className="mt-1 text-2xl font-semibold tabular-nums">{n(p.count)}</div>
                <div className="text-sm text-muted-foreground">{t.common[p.unit]}</div>
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>

      <div id="performance" className="mt-24 grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-center">
        <div>
          <SectionHeading title={t.performance.title} subtitle={t.performance.subtitle} />
          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-8">
            {ytStats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.05} className="border-l-2 border-primary/40 pl-4">
                <dt className="text-sm text-muted-foreground">{s.label}</dt>
                <dd className="mt-1 text-3xl font-semibold tracking-tight tabular-nums md:text-4xl">{s.value}</dd>
                <dd className="mt-1 text-xs text-muted-foreground">{s.desc}</dd>
              </Reveal>
            ))}
          </dl>
        </div>

        {featuredVideo && (
          <Reveal delay={0.1}>
            <Link
              href={featuredVideo.url}
              target="_blank"
              rel="noopener"
              className="surface group block overflow-hidden transition-transform duration-300 hover:-translate-y-0.5"
            >
              <div className="relative aspect-video bg-muted">
                <YouTubeThumb id={videoId(featuredVideo)} alt={featuredVideo.title} hd priority />
                <span className="absolute bottom-3 left-3 rounded-full bg-black/75 px-3 py-1 font-mono text-xs text-white">
                  {n(featuredVideo.views)} {t.common.views}
                </span>
              </div>
              <div className="p-6">
                <div className="eyebrow">{t.performance.evergreenEyebrow}</div>
                <h3 className="mt-2 text-lg font-semibold">{t.performance.evergreenTitle}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {fill(t.performance.evergreenDesc, { views: n(featuredVideo.views) })}
                </p>
              </div>
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}

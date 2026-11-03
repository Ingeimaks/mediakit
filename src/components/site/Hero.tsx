"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { stats } from "@/data/stats";
import { platforms, totalReach } from "@/data/reach";
import { fill, formatNumber } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n/LanguageContext";

// three.js viene caricato solo nel browser, dopo il resto della pagina.
const PcbScene = dynamic(() => import("./PcbScene"), { ssr: false });

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { t, language } = useLanguage();

  const kpis = [
    { value: formatNumber(totalReach, language), label: fill(t.hero.kpiReach, { count: platforms.length }) },
    { value: formatNumber(stats.totalViews, language), label: t.hero.kpiViews },
    { value: formatNumber(stats.subscribers, language), label: t.hero.kpiSubs },
  ];

  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden
        className="bg-grid absolute inset-0 -z-10 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"
      />
      <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl content-center items-center gap-6 px-4 pt-24 pb-12 sm:px-6 lg:grid-cols-2 lg:gap-0 lg:px-8 lg:pt-24">
        <div className="max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="eyebrow"
          >
            {fill(t.hero.eyebrow, { year: stats.updatedAt.slice(0, 4) })}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.06, ease }}
            className="mt-5 text-5xl font-semibold tracking-[-0.04em] sm:text-6xl xl:text-7xl"
          >
            <span className="text-gradient">Giovanni Mannara</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease }}
            className="mt-6 max-w-lg text-xl text-muted-foreground text-pretty md:text-2xl"
          >
            <span className="block font-medium text-foreground">{t.hero.role}</span>
            {t.hero.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease }}
            className="no-print mt-9 flex flex-wrap gap-3"
          >
            <Button asChild size="lg" className="h-11 rounded-full px-6 text-base">
              <Link href="#contact">
                {t.common.workWithMe}
                <ArrowRight />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="h-11 rounded-full px-6 text-base" onClick={() => window.print()}>
              <Download />
              {t.common.downloadPdf}
            </Button>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease }}
            className="mt-12 grid grid-cols-2 gap-6 border-t pt-8 sm:grid-cols-3"
          >
            {kpis.map((kpi) => (
              <div key={kpi.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-sm text-muted-foreground">{kpi.label}</dt>
                <dd className="text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">{kpi.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.15, ease }}
          className="relative mx-auto aspect-square w-full max-w-[560px] lg:max-w-none"
        >
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--primary)_18%,transparent),transparent)]"
          />
          <PcbScene label={t.hero.sceneLabel} year={stats.updatedAt.slice(0, 4)} />
        </motion.div>
      </div>
    </section>
  );
}

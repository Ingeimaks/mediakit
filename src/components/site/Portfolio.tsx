"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { type TopVideo } from "@/data/stats";
import { topVideos, videoId } from "@/data/videos";
import { formatNumber } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { Reveal, SectionHeading } from "./primitives";
import { YouTubeThumb } from "./YouTubeThumb";

function VideoCard({ video }: { video: TopVideo }) {
  const { t, language } = useLanguage();

  return (
    <Link href={video.url} target="_blank" rel="noopener" className="group block" aria-label={`${t.work.watch}: ${video.title}`}>
      <div className="relative aspect-video overflow-hidden rounded-xl border bg-muted transition-transform duration-300 group-hover:-translate-y-0.5">
        <YouTubeThumb
          id={videoId(video)}
          alt=""
          className="transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute bottom-3 left-3 rounded-full bg-black/75 px-3 py-1 font-mono text-xs text-white">
          {formatNumber(video.views, language)} {t.common.views}
        </span>
      </div>
      <h3 className="mt-4 line-clamp-2 font-medium leading-snug group-hover:text-primary">{video.title}</h3>
    </Link>
  );
}

export function Portfolio() {
  const { t } = useLanguage();

  return (
    <section id="work" className="section">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading eyebrow={t.work.eyebrow} title={t.work.title} subtitle={t.work.subtitle} />
        <Link
          href="https://youtube.com/@ingeimaks"
          target="_blank"
          rel="noopener"
          className="no-print inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          {t.work.viewAll}
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {topVideos.map((video, i) => (
          <Reveal key={video.url} delay={i * 0.07}>
            <VideoCard video={video} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

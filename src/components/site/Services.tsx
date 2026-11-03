"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { Reveal, SectionHeading } from "./primitives";

export function Services() {
  const { t } = useLanguage();

  return (
    <section id="formats" className="section">
      <SectionHeading eyebrow={t.formats.eyebrow} title={t.formats.title} subtitle={t.formats.subtitle} />

      <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border bg-border md:grid-cols-3">
        {t.formats.items.map((item, i) => (
          <li key={item.key} className="bg-card">
            <Reveal delay={i * 0.06} className="flex h-full flex-col p-7">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                {i === 0 && (
                  <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                    {t.formats.flagship}
                  </span>
                )}
              </div>
              <h3 className="mt-6 text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal className="no-print mt-8">
        <Button asChild size="lg" className="h-11 rounded-full px-6">
          <Link href={`mailto:info@ingeimaks.it?subject=${encodeURIComponent(t.formats.subject)}`}>
            {t.formats.cta}
            <ArrowRight />
          </Link>
        </Button>
      </Reveal>
    </section>
  );
}

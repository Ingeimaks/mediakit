"use client";

import { Cpu, Search, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { Reveal, SectionHeading } from "./primitives";

const pillarIcons = [ShieldCheck, Cpu, Search];

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="section">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-end">
        <div className="space-y-5">
          <SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} />
          <Reveal>
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">{t.about.p1}</p>
          </Reveal>
        </div>

        <ul className="grid gap-8 sm:grid-cols-3">
          {t.about.pillars.map((pillar, i) => {
            const Icon = pillarIcons[i];
            return (
              <li key={pillar.title}>
                <Reveal delay={i * 0.06}>
                  <Icon className="h-5 w-5 text-primary" />
                  <h3 className="mt-4 font-semibold">{pillar.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{pillar.desc}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

"use client";

import { Megaphone, Scale, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { Reveal, SectionHeading } from "./primitives";

const icons = [ShieldCheck, Scale, Megaphone];

// Policy editoriale per recensioni e contenuti sponsorizzati.
export function Policy() {
  const { t } = useLanguage();

  return (
    <section id="policy" className="section !pt-0">
      <div className="border-t pt-16">
        <SectionHeading eyebrow={t.policy.eyebrow} title={t.policy.title} subtitle={t.policy.subtitle} />

        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {t.policy.items.map((item, i) => {
            const Icon = icons[i] ?? ShieldCheck;
            return (
              <li key={item.title}>
                <Reveal delay={i * 0.06}>
                  <Icon className="h-5 w-5 text-primary" />
                  <h3 className="mt-4 font-semibold">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                </Reveal>
              </li>
            );
          })}
        </ol>

        <p className="mt-10 text-sm text-muted-foreground">{t.policy.note}</p>
      </div>
    </section>
  );
}

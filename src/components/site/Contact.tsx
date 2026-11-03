"use client";

import * as React from "react";
import Link from "next/link";
import { Check, Copy, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { Reveal } from "./primitives";

const EMAIL = "info@ingeimaks.it";

export function Contact() {
  const { t } = useLanguage();
  const [copied, setCopied] = React.useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard non disponibile: l'indirizzo resta visibile e selezionabile.
    }
  };

  return (
    <section id="contact" className="section !pt-0">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-primary/15 via-card to-card px-6 py-16 text-center sm:px-12 md:py-20">
          <span className="eyebrow">{t.contact.eyebrow}</span>
          <h2 className="mx-auto mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-balance md:text-5xl">
            {t.contact.title}
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-muted-foreground text-pretty md:text-lg">{t.contact.subtitle}</p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-11 rounded-full px-6 text-base">
              <Link href={`mailto:${EMAIL}`}>
                <Mail />
                {t.contact.emailButton}
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="no-print h-11 rounded-full px-6 text-base" onClick={copy}>
              {copied ? <Check /> : <Copy />}
              {copied ? t.contact.copied : t.contact.copy}
            </Button>
          </div>
          <p className="mt-6 font-mono tracking-wide select-all text-muted-foreground">{EMAIL}</p>
        </div>
      </Reveal>
    </section>
  );
}

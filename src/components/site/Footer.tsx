"use client";

import Link from "next/link";
import { stats } from "@/data/stats";
import { fill, formatDate } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export function Footer() {
  const { t, language } = useLanguage();

  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-10 text-sm text-muted-foreground sm:px-6 md:flex-row lg:px-8">
        <p className="text-center md:text-left">
          © {stats.updatedAt.slice(0, 4)} Giovanni Mannara (INGEIMAKS). {t.footer.rights}
        </p>
        <p className="font-mono text-xs">{fill(t.common.updated, { date: formatDate(stats.updatedAt, language) })}</p>
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 whitespace-nowrap">
          <Link href="#policy" className="hover:text-foreground">
            {t.policy.eyebrow}
          </Link>
          <Link href="/privacy" className="hover:text-foreground">
            {t.footer.privacy}
          </Link>
          <Link href="/termini" className="hover:text-foreground">
            {t.footer.terms}
          </Link>
        </nav>
      </div>
    </footer>
  );
}

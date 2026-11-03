"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Download, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/mode-toggle";
import { useLanguage, type Language } from "@/lib/i18n/LanguageContext";
import { cn, getAssetPath } from "@/lib/utils";

const SECTIONS = ["about", "reach", "audience", "work", "formats", "contact"] as const;

function LanguageSwitch() {
  const { language, setLanguage, t } = useLanguage();
  const options: Language[] = ["en", "it"];
  return (
    <div role="group" aria-label={t.common.language} className="flex rounded-full border bg-background/60 p-0.5 font-mono text-xs">
      {options.map((lang) => (
        <button
          key={lang}
          type="button"
          onClick={() => setLanguage(lang)}
          aria-pressed={language === lang}
          className={cn(
            "min-h-9 min-w-9 rounded-full px-3 font-semibold uppercase transition-colors",
            language === lang ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
          )}
        >
          {lang}
        </button>
      ))}
    </div>
  );
}

export function Header() {
  const { t } = useLanguage();
  const [active, setActive] = React.useState<string>("");
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (entry.isIntersecting) setActive(id);
          else setActive((current) => (current === id ? "" : current));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  // Menu mobile: chiusura con Esc o passando a desktop, focus sul primo link.
  const menuRef = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    if (!open) return;
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = () => desktop.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "no-print fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled ? "border-b bg-background/75 backdrop-blur-xl" : "bg-transparent"
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="#top" className="flex items-center gap-2.5" aria-label="INGEIMAKS">
            <Image src={getAssetPath("logoFinito2.png")} alt="" width={36} height={36} unoptimized priority />
            <span className="hidden font-semibold tracking-tight min-[380px]:inline">INGEIMAKS</span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {SECTIONS.map((id) => (
              <Link
                key={id}
                href={`#${id}`}
                className={cn(
                  "relative rounded-full px-3 py-1.5 text-sm transition-colors",
                  active === id ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {active === id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-accent"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {t.nav[id]}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <LanguageSwitch />
            <ModeToggle />
            <Button size="sm" className="hidden rounded-full sm:inline-flex" onClick={() => window.print()}>
              <Download />
              {t.common.downloadPdf}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="size-11 lg:hidden"
              aria-label={t.common.menu}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t bg-background shadow-xl lg:hidden"
            >
              <div ref={menuRef} className="mx-auto grid max-w-6xl gap-1 px-4 py-4 sm:px-6">
                {SECTIONS.map((id) => (
                  <Link
                    key={id}
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-3 text-base hover:bg-accent"
                  >
                    {t.nav[id]}
                  </Link>
                ))}
                <Button className="mt-2 rounded-full sm:hidden" onClick={() => window.print()}>
                  <Download />
                  {t.common.downloadPdf}
                </Button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {scrolled && (
          <motion.button
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label={t.common.backToTop}
            className="no-print fixed right-6 bottom-6 z-40 rounded-full border bg-card/90 p-3 shadow-lg backdrop-blur hover:bg-accent max-sm:hidden"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

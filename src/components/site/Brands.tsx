"use client";

import Link from "next/link";
import Image from "next/image";
import { getAssetPath } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { Reveal, SectionHeading } from "./primitives";

type Brand = {
  name: string;
  domain: string;
  logo: string;
};

// Ordine: prima i brand più importanti/riconoscibili, poi il resto.
const brands: Brand[] = [
  { name: "Samsung", domain: "samsung.com", logo: "samsung.png" },
  { name: "Qualcomm", domain: "qualcomm.com", logo: "qualcomm.png" },
  { name: "Arduino", domain: "arduino.cc", logo: "arduino.png" },
  { name: "Raspberry Pi", domain: "raspberrypi.com", logo: "raspberry.svg" },
  { name: "FNIRSI", domain: "fnirsi.com", logo: "fnirsi.png" },
  { name: "Flashforge", domain: "flashforge.com", logo: "flashforge.png" },
  { name: "Anycubic", domain: "anycubic.com", logo: "anycubic.png" },
  { name: "Elegoo", domain: "elegoo.com", logo: "elegoo.png" },
  { name: "Snapmaker", domain: "snapmaker.com", logo: "snapmaker.svg" },
  { name: "LaserPecker", domain: "laserpecker.com", logo: "laserpecker.png" },
  { name: "Imou", domain: "imoulife.com", logo: "imou.png" },
  { name: "Engwe", domain: "engwe-bikes.com", logo: "engwe.png" },
  { name: "BIGTREETECH", domain: "bigtree-tech.com", logo: "bigtreetech.png" },
  { name: "Monport", domain: "monportlaser.com", logo: "monport.png" },
  { name: "PCBWay", domain: "pcbway.com", logo: "pcbway.png" },
  { name: "Banggood", domain: "banggood.com", logo: "banggood.png" },
  { name: "Geekbuying", domain: "geekbuying.com", logo: "geekbuying.png" },
  { name: "Geekmall", domain: "geekmall.eu", logo: "geekmall.png" },
  { name: "Orange Pi", domain: "orangepi.com", logo: "orange.png" },
  { name: "Zima", domain: "zimaspace.com", logo: "zima.webp" },
  { name: "Antigravity", domain: "antigravity.tech", logo: "antigravity.png" },
  { name: "Flexispot", domain: "flexispot.com", logo: "flexispot.png" },
  { name: "DUOTTS", domain: "duotts.com", logo: "duotts.jpg" },
  { name: "Linogy", domain: "linogy.com", logo: "linogy.png" },
  { name: "Toocaa", domain: "toocaa.com", logo: "toocaa.png" },
  { name: "Acmer", domain: "acmerlaser.com", logo: "acmer.png" },
  { name: "Tripo AI", domain: "tripo3d.ai", logo: "tripo-ai.png" },
  { name: "Hitem 3D", domain: "hi3d.ai", logo: "hitem-3d.svg" },
];

export function Brands() {
  const { t } = useLanguage();

  return (
    <section id="partners" className="section !pt-0">
      <SectionHeading eyebrow={t.partners.eyebrow} title={t.partners.title} align="center" />

      {/* Un riquadro bianco per brand, in entrambi i temi: i loghi originali sono pensati per fondo chiaro. */}
      <Reveal className="mt-10">
        <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7">
          {brands.map((brand) => (
            <li key={brand.name}>
              <Link
                href={`https://${brand.domain}`}
                target="_blank"
                rel="noopener"
                className="flex aspect-square flex-col items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white p-2.5 transition duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md dark:border-white/10"
              >
                <span className="relative h-[55%] w-full">
                  <Image
                    src={getAssetPath(`brands/${brand.logo}`)}
                    alt=""
                    fill
                    unoptimized
                    sizes="140px"
                    className="object-contain"
                  />
                </span>
                <span className="truncate text-center text-[11px] font-medium text-slate-500 sm:text-xs">{brand.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

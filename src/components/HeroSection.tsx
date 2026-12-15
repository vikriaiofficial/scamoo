"use client";

import Image from "next/image";
import { ScannerBox } from "@/components/ScannerBox";
import { FraudTicker } from "@/components/FraudTicker";
import { useLanguage } from "@/context/LanguageContext";

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative bg-[#FFFBF7] pt-5 sm:pt-7 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-3.5 relative z-20">
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#111318] leading-[1.06]">
          {t.heroTitleStart}
          <br />
          <span className="text-[#002B70]">{t.heroTitleHighlight}</span>
        </h1>

        <p className="text-slate-600 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
          {t.heroSubtitle}
        </p>

        <div className="pt-1">
          <ScannerBox />
        </div>
      </div>

      {/* Full-Width Scamoo Fraud-Detection Hero Illustration */}
      <div className="relative w-full -mt-4 sm:-mt-10 z-10">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#FFFBF7] via-[#FFFBF7]/70 to-transparent z-10" />
        <Image
          src="/scamoo-hero.jpg"
          alt="Hands holding smartphone scanning a link for fraud with Scamoo shield"
          width={1408}
          height={768}
          className="w-full h-[300px] sm:h-[420px] lg:h-[480px] object-cover object-center"
          unoptimized
          priority
        />
      </div>

      {/* Live Scrolling Fraud Detection News Line */}
      <FraudTicker />
    </section>
  );
}

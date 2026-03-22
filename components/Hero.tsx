"use client";

import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/bg.png')" }}
      />

      {/* Gradient overlays for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 60% 50%, rgba(75,58,58,0.3) 0%, transparent 70%)",
        }}
      />

      {/* Grain texture overlay */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise)" />
      </svg>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
        {/* Logo mark */}
        <div className="mb-8 flex justify-center">
          <img
            src="/images/logo_standart_.png"
            alt="Hastandart"
            className="h-16 w-auto object-contain drop-shadow-2xl"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
        </div>

        {/* Sub-headline */}
        <p className="text-white/80 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10 font-light">
          כלים שנבנו לאנשים שלא מתפשרים על איכות.
          <br />
          סביבת עבודה שמוציאה את הפוטנציאל שלך.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#products"
            className="px-8 py-4 bg-[#4B3A3A] hover:bg-[#3A2B2B] active:bg-[#2E2020] text-white font-semibold rounded-full text-base transition-all duration-300 shadow-[0_4px_24px_rgba(75,58,58,0.5)] hover:shadow-[0_6px_32px_rgba(75,58,58,0.6)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
          >
            גלה את המוצרים
          </a>
          <a
            href="#about"
            className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/30 hover:bg-white/20 active:bg-white/25 text-white font-semibold rounded-full text-base transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            הסיפור שלנו
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 animate-bounce">
        <ChevronDown size={28} />
      </div>
    </section>
  );
}

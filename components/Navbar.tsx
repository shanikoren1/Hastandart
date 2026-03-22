"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E8E2DC] py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10">
            <Image
              src="/images/logo_standart_.png"
              alt="Hastandart Logo"
              fill
              className="object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          </div>
          <span
            className={`font-heading font-bold text-xl tracking-tight transition-colors duration-300 ${
              scrolled ? "text-[#4B3A3A]" : "text-white"
            }`}
          >
            הסטנדרט
          </span>
        </a>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-8">
          {[
            { label: "אודות", href: "#about" },
            { label: "מוצרים", href: "#products" },
            { label: "צור קשר", href: "#contact" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium tracking-wide transition-colors duration-200 hover:text-[#C9A882] focus-visible:outline-none focus-visible:text-[#C9A882] ${
                scrolled ? "text-[#4B3A3A]" : "text-white/90"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA button */}
        <a
          href="https://wa.me/972545212666"
          target="_blank"
          rel="noopener noreferrer"
          className={`hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A882] focus-visible:ring-offset-2 active:scale-95 ${
            scrolled
              ? "bg-[#4B3A3A] text-white hover:bg-[#3A2B2B]"
              : "bg-white/15 backdrop-blur-sm text-white border border-white/30 hover:bg-white/25"
          }`}
        >
          הזמן עכשיו
        </a>
      </div>
    </header>
  );
}

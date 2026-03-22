import { MessageCircle, Mail, ArrowLeft } from "lucide-react";

export default function ContactCTA() {
  return (
    <section id="contact" className="py-28 bg-[#4B3A3A] relative overflow-hidden">
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(201,168,130,0.18) 0%, transparent 65%)",
        }}
      />
      {/* Grain */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="noise2">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise2)" />
      </svg>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <p className="text-[#C9A882] text-sm font-medium tracking-[0.2em] uppercase mb-5">
          בואו נדבר
        </p>
        <h2 className="font-heading font-bold text-4xl md:text-6xl text-white mb-6 tracking-tight">
          מוכנים לשדרג?
        </h2>
        <p className="text-white/70 text-lg md:text-xl leading-relaxed mb-12 max-w-xl mx-auto">
          ניתן לבצע הזמנה ישירות דרך WhatsApp או מייל. אנחנו כאן לכל שאלה.
        </p>

        {/* Big CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <a
            href="https://wa.me/972545212666"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 px-9 py-5 bg-[#C9A882] hover:bg-[#DFC4A3] active:bg-[#BF9A74] text-[#4B3A3A] font-bold text-lg rounded-2xl transition-all duration-300 hover:-translate-y-1 shadow-[0_4px_24px_rgba(201,168,130,0.4)] hover:shadow-[0_8px_32px_rgba(201,168,130,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A882] focus-visible:ring-offset-2 focus-visible:ring-offset-[#4B3A3A]"
          >
            <MessageCircle size={22} />
            הזמן דרך WhatsApp
            <ArrowLeft
              size={18}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
          </a>

          <a
            href="mailto:hastandart1@gmail.com"
            className="group flex items-center gap-3 px-9 py-5 bg-transparent border-2 border-white/30 hover:border-white/60 hover:bg-white/5 active:bg-white/10 text-white font-bold text-lg rounded-2xl transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#4B3A3A]"
          >
            <Mail size={22} />
            צור קשר במייל
            <ArrowLeft
              size={18}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
          </a>
        </div>

        {/* Contact detail */}
        <p className="text-white/40 text-sm mt-10 tracking-wide">
          hastandart1@gmail.com &nbsp;·&nbsp; +972-54-521-2666
        </p>
      </div>
    </section>
  );
}

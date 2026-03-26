"use client";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image — full, clean, no overlays */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero.jpg')" }}
      />

      {/* Subtle dark vignette only at edges */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/30" />

      {/* Logo — positioned to the right of the notebook */}
      <div className="absolute z-10" style={{ right: "26%", top: "48%" }}>
        <img
          src="/images/logo_standart_.png"
          alt="Hastandart"
          className="h-40 w-auto object-contain drop-shadow-2xl"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = "none";
          }}
        />
      </div>
    </section>
  );
}

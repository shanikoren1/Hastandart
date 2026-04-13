export default function Home() {
  return (
    <main>
      {/* ── SECTION 1: HERO ── */}
      <section
        className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center overflow-hidden"
        style={{ backgroundColor: "#041A2A" }}
      >
        {/* Radial glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(33,132,249,0.18) 0%, rgba(70,202,192,0.06) 50%, transparent 75%)",
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto">
          {/* Eyebrow chip */}
          <span
            className="inline-block mb-8 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] uppercase rounded-full"
            style={{
              border: "1px solid rgba(70,202,192,0.4)",
              color: "#46CAC0",
              backgroundColor: "rgba(70,202,192,0.06)",
              fontFamily: "var(--font-inter)",
            }}
          >
            Shani Koren · Hastandart
          </span>

          {/* H1 */}
          <h1
            className="font-black text-white mb-6"
            style={{
              fontFamily: "var(--font-outfit)",
              fontSize: "clamp(64px, 10vw, 108px)",
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
            }}
          >
            Hai there.
          </h1>

          {/* Subline */}
          <p
            className="mx-auto max-w-2xl text-lg md:text-xl leading-relaxed"
            style={{ color: "#CBD5E1", fontFamily: "var(--font-inter)" }}
          >
            In a world running on models, human skills are the only thing that
            compounds.
          </p>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span
            className="text-xs tracking-widest uppercase"
            style={{ color: "#46CAC0", fontFamily: "var(--font-inter)" }}
          >
            Scroll
          </span>
          <svg
            width="16"
            height="24"
            viewBox="0 0 16 24"
            fill="none"
            style={{ color: "#46CAC0" }}
          >
            <path
              d="M8 0v20M2 14l6 6 6-6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </section>

      {/* ── SECTION 2: MANIFESTO (light) ── */}
      <section
        className="py-28 px-6"
        style={{ backgroundColor: "#F8F9FC" }}
      >
        <div className="max-w-3xl mx-auto">
          {/* Label */}
          <p
            className="mb-6 text-xs font-semibold tracking-[0.2em] uppercase"
            style={{ color: "#2184F9", fontFamily: "var(--font-inter)" }}
          >
            The Problem
          </p>

          {/* Pull quote with left border */}
          <div
            className="pl-6 mb-10"
            style={{
              borderLeft: "3px solid",
              borderImage: "linear-gradient(to bottom, #5925DC, #46CAC0) 1",
            }}
          >
            <h2
              className="font-bold"
              style={{
                fontFamily: "var(--font-outfit)",
                fontSize: "clamp(28px, 4vw, 48px)",
                lineHeight: 1.2,
                color: "#0F172A",
              }}
            >
              We built AI to make life easier.
              <br />
              Instead, it made people easier to replace.
            </h2>
          </div>

          {/* Body */}
          <p
            className="text-lg leading-relaxed"
            style={{ color: "#475569", fontFamily: "var(--font-inter)" }}
          >
            Most people are racing to master every tool, every prompt, every
            platform. I&apos;m building something different.{" "}
            <strong style={{ color: "#0F172A" }}>Hastandart</strong> is a
            platform for the humans who understand that in an age of automation,
            your sharpest competitive edge isn&apos;t which AI you use — it&apos;s who
            you are when you use it. Judgment. Creativity. Presence. Influence.
            These are not soft skills. They are the only skills that compound in
            an automated world.
          </p>
        </div>
      </section>

      {/* ── SECTION 3: TEASER (dark) ── */}
      <section
        className="py-28 px-6"
        style={{ backgroundColor: "#041A2A" }}
      >
        {/* Top hairline */}
        <div
          className="max-w-3xl mx-auto mb-16"
          style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
        />

        <div className="max-w-3xl mx-auto text-center">
          {/* Chip */}
          <span
            className="inline-block mb-8 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] uppercase rounded-full"
            style={{
              border: "1px solid rgba(70,202,192,0.4)",
              color: "#46CAC0",
              backgroundColor: "rgba(70,202,192,0.06)",
              fontFamily: "var(--font-inter)",
            }}
          >
            Coming July 2026
          </span>

          <h2
            className="font-bold text-white mb-6"
            style={{
              fontFamily: "var(--font-outfit)",
              fontSize: "clamp(32px, 5vw, 60px)",
              letterSpacing: "-0.03em",
            }}
          >
            The Hastandart Platform
          </h2>

          <p
            className="mx-auto max-w-xl text-lg leading-relaxed"
            style={{ color: "#CBD5E1", fontFamily: "var(--font-inter)" }}
          >
            A curated space for builders, thinkers, and operators who want to
            lead in the HAI era — not just survive it. Original frameworks.
            Real conversations. Early access for those who are ready.
          </p>
        </div>

        {/* Bottom hairline */}
        <div
          className="max-w-3xl mx-auto mt-16"
          style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
        />
      </section>

      {/* ── SECTION 4: CTA (light) ── */}
      <section
        className="py-28 px-6 text-center"
        style={{ backgroundColor: "#EEF2FF" }}
      >
        <div className="max-w-xl mx-auto">
          <h2
            className="font-black mb-4"
            style={{
              fontFamily: "var(--font-outfit)",
              fontSize: "clamp(36px, 5vw, 64px)",
              color: "#0F172A",
              letterSpacing: "-0.03em",
            }}
          >
            Get early access.
          </h2>

          <p
            className="mb-10 text-lg"
            style={{ color: "#475569", fontFamily: "var(--font-inter)" }}
          >
            Follow along on LinkedIn as I build this in public.
          </p>

          <a
            href="https://www.linkedin.com/in/shani-koren-hastandart"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 font-bold text-white rounded-full transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
            style={{
              background: "linear-gradient(135deg, #5925DC 0%, #2184F9 100%)",
              fontSize: "1.05rem",
              fontFamily: "var(--font-inter)",
              boxShadow: "0 4px 24px rgba(89,37,220,0.35)",
            }}
          >
            Follow on LinkedIn
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          <p
            className="mt-8 text-sm"
            style={{ color: "#94A3B8", fontFamily: "var(--font-inter)" }}
          >
            hello@hastandart.com
          </p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        className="py-8 px-6 text-center"
        style={{ backgroundColor: "#041A2A" }}
      >
        <p
          className="text-sm"
          style={{ color: "#475569", fontFamily: "var(--font-inter)" }}
        >
          © {new Date().getFullYear()} Hastandart · hello@hastandart.com
        </p>
      </footer>
    </main>
  );
}

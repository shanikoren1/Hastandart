export default function Home() {
  return (
    <main>
      {/* HERO */}
      <section
        className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center overflow-hidden"
        style={{ backgroundColor: "#041A2A" }}
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(33,132,249,0.15) 0%, rgba(70,202,192,0.05) 50%, transparent 75%)",
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto">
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

          <p
            className="mx-auto max-w-xl text-lg md:text-xl leading-relaxed"
            style={{ color: "#CBD5E1", fontFamily: "var(--font-inter)" }}
          >
            I study people. I work with AI. I&apos;m building the bridge between them.
          </p>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            style={{ color: "#46CAC0" }}
          >
            <path
              d="M10 4v12M4 10l6 6 6-6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </section>

      {/* ABOUT */}
      <section
        className="py-24 px-6"
        style={{ backgroundColor: "#F8F9FC" }}
      >
        <div className="max-w-2xl mx-auto">
          <p
            className="mb-5 text-xs font-semibold tracking-[0.18em] uppercase"
            style={{ color: "#2184F9", fontFamily: "var(--font-inter)" }}
          >
            Who I am
          </p>

          <h2
            className="font-bold mb-8"
            style={{
              fontFamily: "var(--font-outfit)",
              fontSize: "clamp(26px, 4vw, 44px)",
              lineHeight: 1.2,
              color: "#0F172A",
            }}
          >
            Psychology student. AI specialist.
            <br />
            Founder of Hastandart.
          </h2>

          <p
            className="text-lg leading-relaxed mb-5"
            style={{ color: "#475569", fontFamily: "var(--font-inter)" }}
          >
            I&apos;ve spent the last few years watching smart people become afraid of
            their own tools. At Taboola I work on AI optimization. At Reichman
            University I study how people actually think and make decisions.
            Somewhere between the two, I realized the most important question
            isn&apos;t what AI can do. It&apos;s what you bring to it.
          </p>

          <p
            className="text-lg leading-relaxed"
            style={{ color: "#475569", fontFamily: "var(--font-inter)" }}
          >
            Hastandart is what I&apos;m building in response to that. Not another AI
            tool. A space for people who want to stay sharp, stay human, and
            actually lead in this era.
          </p>
        </div>
      </section>

      {/* COMING SOON */}
      <section
        className="py-24 px-6"
        style={{ backgroundColor: "#041A2A" }}
      >
        <div
          className="max-w-2xl mx-auto mb-14"
          style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
        />

        <div className="max-w-2xl mx-auto">
          <span
            className="inline-block mb-7 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] uppercase rounded-full"
            style={{
              border: "1px solid rgba(70,202,192,0.35)",
              color: "#46CAC0",
              backgroundColor: "rgba(70,202,192,0.06)",
              fontFamily: "var(--font-inter)",
            }}
          >
            Coming July 2026
          </span>

          <h2
            className="font-bold text-white mb-5"
            style={{
              fontFamily: "var(--font-outfit)",
              fontSize: "clamp(30px, 5vw, 56px)",
              letterSpacing: "-0.03em",
            }}
          >
            Hastandart is launching.
          </h2>

          <p
            className="text-lg leading-relaxed"
            style={{ color: "#94A3B8", fontFamily: "var(--font-inter)", maxWidth: "480px" }}
          >
            A platform about staying human in a world that keeps automating.
            Built for people who want to lead this era, not just keep up with it.
          </p>
        </div>

        <div
          className="max-w-2xl mx-auto mt-14"
          style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
        />
      </section>

      {/* CTA */}
      <section
        className="py-24 px-6 text-center"
        style={{ backgroundColor: "#EEF2FF" }}
      >
        <div className="max-w-md mx-auto">
          <h2
            className="font-black mb-4"
            style={{
              fontFamily: "var(--font-outfit)",
              fontSize: "clamp(32px, 5vw, 56px)",
              color: "#0F172A",
              letterSpacing: "-0.03em",
            }}
          >
            Follow along.
          </h2>

          <p
            className="mb-8 text-base"
            style={{ color: "#64748B", fontFamily: "var(--font-inter)" }}
          >
            I build this in public. Updates on LinkedIn.
          </p>

          <a
            href="https://www.linkedin.com/in/shani-koren-hastandart"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 font-semibold text-white rounded-full transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
            style={{
              background: "linear-gradient(135deg, #5925DC 0%, #2184F9 100%)",
              fontSize: "1rem",
              fontFamily: "var(--font-inter)",
              boxShadow: "0 4px 20px rgba(89,37,220,0.3)",
            }}
          >
            Connect on LinkedIn
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
              <path
                d="M2 7.5h11M9 3l4.5 4.5L9 12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          <p
            className="mt-7 text-sm"
            style={{ color: "#94A3B8", fontFamily: "var(--font-inter)" }}
          >
            hello@hastandart.com
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        className="py-7 px-6 text-center"
        style={{ backgroundColor: "#041A2A" }}
      >
        <p
          className="text-sm"
          style={{ color: "#334155", fontFamily: "var(--font-inter)" }}
        >
          2026 Hastandart
        </p>
      </footer>
    </main>
  );
}

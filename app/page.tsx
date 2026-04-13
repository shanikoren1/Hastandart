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
            className="font-black text-white mb-5"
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
            className="mx-auto max-w-xl text-lg md:text-xl leading-relaxed mb-8"
            style={{ color: "#CBD5E1", fontFamily: "var(--font-inter)" }}
          >
            I study people. I work with AI.
            <br />
            I&apos;m building the bridge between them.
          </p>

          {/* HAI Statement */}
          <div className="mb-6">
            <p
              className="font-black uppercase tracking-tight"
              style={{
                fontFamily: "var(--font-outfit)",
                fontSize: "clamp(36px, 7vw, 80px)",
                background: "linear-gradient(135deg, #46CAC0 0%, #2184F9 60%, #5925DC 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                lineHeight: 1.1,
              }}
            >
              Human AI Interaction
            </p>
          </div>

          <p
            className="text-sm italic"
            style={{ color: "rgba(255,255,255,0.3)", fontFamily: "var(--font-inter)" }}
          >
            life is like a box of chocolates.
          </p>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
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
      <section className="py-24 px-6" style={{ backgroundColor: "#F8F9FC" }}>
        <div className="max-w-2xl mx-auto">
          <p
            className="mb-5 text-xs font-semibold tracking-[0.18em] uppercase"
            style={{ color: "#2184F9", fontFamily: "var(--font-inter)" }}
          >
            About
          </p>

          <h2
            className="font-bold mb-8"
            style={{
              fontFamily: "var(--font-outfit)",
              fontSize: "clamp(26px, 4vw, 42px)",
              lineHeight: 1.2,
              color: "#0F172A",
            }}
          >
            Curious. Driven. Always building.
          </h2>

          <p
            className="text-lg leading-relaxed mb-5"
            style={{ color: "#475569", fontFamily: "var(--font-inter)" }}
          >
            I&apos;m a Psychology and Business Management student, a business owner,
            and someone who genuinely can&apos;t stop thinking about the future.
            I&apos;m interested in technology, AI, marketing, and the ways people
            actually think and decide. I love turning ideas into real things.
          </p>

          <p
            className="text-lg leading-relaxed mb-10"
            style={{ color: "#475569", fontFamily: "var(--font-inter)" }}
          >
            I&apos;m passionate about people, art, psychology, and traveling.
            I&apos;m all about growing, trying, building, and finding smarter ways to
            make things better. I truly believe in making the world a better place
            and I&apos;m here to keep learning and doing exactly that.
          </p>

          {/* Photo */}
          <div className="mb-10">
            <img
              src="/images/shani.jpg"
              alt="Shani Koren"
              className="rounded-2xl object-cover"
              style={{ width: "160px", height: "200px", objectPosition: "center top" }}
            />
          </div>

          {/* Role pills */}
          <div className="flex flex-wrap gap-2">
            {[
              "Human-AI Interaction",
              "AI & Innovation · RUEC",
              "AI Optimization · Taboola",
              "Founder · Hastandart",
              "B.A. Psychology & Business",
            ].map((role) => (
              <span
                key={role}
                className="px-3 py-1.5 text-sm rounded-full"
                style={{
                  backgroundColor: "#EEF2FF",
                  color: "#3730A3",
                  fontFamily: "var(--font-inter)",
                  fontWeight: 500,
                }}
              >
                {role}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="py-24 px-6" style={{ backgroundColor: "#041A2A" }}>
        <div className="max-w-2xl mx-auto">
          <p
            className="mb-5 text-xs font-semibold tracking-[0.18em] uppercase"
            style={{ color: "#46CAC0", fontFamily: "var(--font-inter)" }}
          >
            A story that changed how I think
          </p>

          <h2
            className="font-bold text-white mb-8"
            style={{
              fontFamily: "var(--font-outfit)",
              fontSize: "clamp(24px, 4vw, 40px)",
              lineHeight: 1.25,
            }}
          >
            45 days. Then 1 day. That gap is everything.
          </h2>

          <p
            className="text-lg leading-relaxed mb-5"
            style={{ color: "#94A3B8", fontFamily: "var(--font-inter)" }}
          >
            A year and a half ago I built the Hastandart website from scratch on
            Shopify. Designed every detail. Took 45 days. Last week I rebuilt the
            whole thing in one day using Claude Code.
          </p>

          <p
            className="text-lg leading-relaxed mb-5"
            style={{ color: "#94A3B8", fontFamily: "var(--font-inter)" }}
          >
            That shift made something click. These tools are not just about
            speed. They free you from the &quot;how&quot; so you can actually focus on
            the &quot;what.&quot; They give back the attention and energy for the things
            that actually matter: creating, deciding, being present.
          </p>

          <p
            className="text-lg leading-relaxed"
            style={{ color: "#94A3B8", fontFamily: "var(--font-inter)" }}
          >
            That&apos;s the world we are living in. And I can&apos;t stop thinking about
            what we can build inside it.
          </p>

          <a
            href="https://www.linkedin.com/posts/shani-koren-hastandart_%D7%9E%D7%AA%D7%99-%D7%94%D7%91%D7%A0%D7%AA%D7%99-%D7%A9%D7%94%D7%A2%D7%95%D7%9C%D7%9D-%D7%94%D7%A9%D7%AA%D7%A0%D7%94-%D7%9C%D7%A4%D7%A0%D7%99-%D7%97%D7%A6%D7%99-%D7%A9%D7%A0%D7%94-activity-7442960615947685889-o75A"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-8 text-sm font-semibold transition-opacity hover:opacity-70"
            style={{ color: "#46CAC0", fontFamily: "var(--font-inter)" }}
          >
            Read the full article
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </section>

      {/* COMING SOON — very prominent */}
      <section
        className="py-28 px-6 text-center relative overflow-hidden"
        style={{ backgroundColor: "#EEF2FF" }}
      >
        {/* Background text */}
        <p
          className="absolute inset-0 flex items-center justify-center font-black uppercase pointer-events-none select-none"
          style={{
            fontFamily: "var(--font-outfit)",
            fontSize: "clamp(80px, 18vw, 220px)",
            color: "rgba(89,37,220,0.04)",
            letterSpacing: "-0.05em",
            lineHeight: 1,
          }}
          aria-hidden="true"
        >
          SOON
        </p>

        <div className="relative z-10 max-w-xl mx-auto">
          <span
            className="inline-block mb-7 px-5 py-2 text-xs font-bold tracking-[0.25em] uppercase rounded-full"
            style={{
              background: "linear-gradient(135deg, #5925DC, #2184F9)",
              color: "#ffffff",
              fontFamily: "var(--font-inter)",
            }}
          >
            Coming July 2026
          </span>

          <h2
            className="font-black mb-5"
            style={{
              fontFamily: "var(--font-outfit)",
              fontSize: "clamp(36px, 6vw, 72px)",
              color: "#0F172A",
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
            }}
          >
            Something big
            <br />
            is on its way.
          </h2>

          <p
            className="text-lg leading-relaxed mx-auto"
            style={{ color: "#475569", fontFamily: "var(--font-inter)", maxWidth: "420px" }}
          >
            Hastandart is launching a platform for people who want to lead this
            era, not just keep up with it.
          </p>

          <div
            className="mt-10 mx-auto h-1 rounded-full"
            style={{
              width: "60px",
              background: "linear-gradient(90deg, #5925DC, #2184F9)",
            }}
          />
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 px-6 text-center"
        style={{ backgroundColor: "#041A2A" }}
      >
        <div className="max-w-md mx-auto">
          <h2
            className="font-black text-white mb-4"
            style={{
              fontFamily: "var(--font-outfit)",
              fontSize: "clamp(28px, 4vw, 48px)",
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
            className="inline-flex items-center gap-2 px-8 py-4 font-semibold text-white rounded-full transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
            style={{
              background: "linear-gradient(135deg, #5925DC 0%, #2184F9 100%)",
              fontSize: "1rem",
              fontFamily: "var(--font-inter)",
              boxShadow: "0 4px 20px rgba(89,37,220,0.3)",
            }}
          >
            Connect on LinkedIn
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
              <path d="M2 7.5h11M9 3l4.5 4.5L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>

          <p
            className="mt-7 text-sm"
            style={{ color: "#334155", fontFamily: "var(--font-inter)" }}
          >
            hello@hastandart.com
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-6 px-6 text-center" style={{ backgroundColor: "#041A2A", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <p className="text-sm" style={{ color: "#1E293B", fontFamily: "var(--font-inter)" }}>
          2026 Hastandart
        </p>
      </footer>
    </main>
  );
}

"use client";

import { useState, useEffect } from "react";

interface Props {
  onClose: () => void;
}

const QUESTIONS = [
  {
    id: "fear",
    label: "What is your biggest fear regarding AI in your professional field?",
    placeholder: "e.g. Being replaced, losing creative control, not keeping up...",
  },
  {
    id: "automation",
    label: "If you could automate 2 hours of your day, what human activity would you spend that time on?",
    placeholder: "e.g. Being present with family, creating art, deep thinking...",
  },
  {
    id: "parenting",
    label: "Are you a parent? How concerned are you about your child's social skills in an AI world?",
    placeholder: "e.g. Yes — very concerned. I notice my kids prefer screens to people...",
  },
];

export default function SurveyModal({ onClose }: Props) {
  const [step, setStep] = useState<"survey" | "done">("survey");
  const [email, setEmail] = useState("");
  const [answers, setAnswers] = useState({ fear: "", automation: "", parenting: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Trap scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!email || !answers.fear || !answers.automation || !answers.parenting) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/survey", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, ...answers }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Something went wrong.");
      }

      setStep("done");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(4, 26, 42, 0.85)", backdropFilter: "blur(6px)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl"
        style={{ backgroundColor: "#FFFFFF", boxShadow: "0 24px 80px rgba(0,0,0,0.4)" }}
      >
        {/* Header */}
        <div
          className="sticky top-0 z-10 px-8 pt-8 pb-6"
          style={{ background: "linear-gradient(135deg, #5925DC 0%, #2184F9 100%)", borderRadius: "16px 16px 0 0" }}
        >
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-full transition-all hover:bg-white/20"
            style={{ color: "rgba(255,255,255,0.7)" }}
            aria-label="Close"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>

          <span
            className="inline-block mb-3 px-3 py-1 text-xs font-bold tracking-[0.2em] uppercase rounded-full"
            style={{ backgroundColor: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.9)" }}
          >
            Free PDF · 2026 Human Edge Guide
          </span>

          <h2
            className="font-black text-white"
            style={{ fontFamily: "var(--font-outfit)", fontSize: "clamp(22px, 4vw, 28px)", letterSpacing: "-0.03em", lineHeight: 1.15 }}
          >
            {step === "done" ? "You're in. 🎉" : "3 questions. Then your guide."}
          </h2>
          {step !== "done" && (
            <p className="mt-2 text-sm" style={{ color: "rgba(255,255,255,0.65)", fontFamily: "var(--font-inter)" }}>
              Help shape the HAI research — takes 60 seconds.
            </p>
          )}
        </div>

        {/* Body */}
        <div className="px-8 py-7">
          {step === "done" ? (
            <div className="text-center py-4">
              <div
                className="mx-auto mb-6 w-16 h-16 rounded-full flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, rgba(89,37,220,0.1), rgba(33,132,249,0.1))" }}
              >
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <path d="M5 14l7 7L23 7" stroke="#2184F9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3
                className="font-black mb-3"
                style={{ fontFamily: "var(--font-outfit)", fontSize: "22px", color: "#0F172A", letterSpacing: "-0.02em" }}
              >
                Response received.
              </h3>
              <p className="text-base leading-relaxed mb-6" style={{ color: "#475569", fontFamily: "var(--font-inter)" }}>
                The 2026 Human Edge Guide will land in your inbox shortly.
                <br />
                Thank you for being part of the HAI project.
              </p>
              <button
                onClick={onClose}
                className="px-8 py-3 rounded-full font-semibold text-white transition-all hover:-translate-y-0.5"
                style={{
                  background: "linear-gradient(135deg, #5925DC 0%, #2184F9 100%)",
                  fontFamily: "var(--font-inter)",
                  fontSize: "15px",
                  boxShadow: "0 4px 20px rgba(89,37,220,0.3)",
                }}
              >
                Back to site
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {/* Questions */}
              <div className="flex flex-col gap-5">
                {QUESTIONS.map((q, i) => (
                  <div key={q.id}>
                    <label
                      htmlFor={q.id}
                      className="block mb-2 text-sm font-semibold"
                      style={{ color: "#0F172A", fontFamily: "var(--font-inter)" }}
                    >
                      <span
                        className="inline-block mr-2 px-2 py-0.5 text-xs rounded-md font-bold"
                        style={{ backgroundColor: "#EEF2FF", color: "#5925DC" }}
                      >
                        {i + 1}
                      </span>
                      {q.label}
                    </label>
                    <textarea
                      id={q.id}
                      rows={3}
                      placeholder={q.placeholder}
                      value={answers[q.id as keyof typeof answers]}
                      onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                      className="w-full resize-none rounded-xl px-4 py-3 text-sm transition-all outline-none"
                      style={{
                        border: "1.5px solid #E2E8F0",
                        color: "#0F172A",
                        fontFamily: "var(--font-inter)",
                        backgroundColor: "#F8F9FC",
                        lineHeight: 1.6,
                      }}
                      onFocus={(e) => { e.currentTarget.style.borderColor = "#2184F9"; e.currentTarget.style.backgroundColor = "#fff"; }}
                      onBlur={(e) => { e.currentTarget.style.borderColor = "#E2E8F0"; e.currentTarget.style.backgroundColor = "#F8F9FC"; }}
                    />
                  </div>
                ))}

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block mb-2 text-sm font-semibold"
                    style={{ color: "#0F172A", fontFamily: "var(--font-inter)" }}
                  >
                    <span
                      className="inline-block mr-2 px-2 py-0.5 text-xs rounded-md font-bold"
                      style={{ backgroundColor: "#EEF2FF", color: "#5925DC" }}
                    >
                      ✉
                    </span>
                    Your email — we&apos;ll send your guide here.
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl px-4 py-3 text-sm transition-all outline-none"
                    style={{
                      border: "1.5px solid #E2E8F0",
                      color: "#0F172A",
                      fontFamily: "var(--font-inter)",
                      backgroundColor: "#F8F9FC",
                    }}
                    onFocus={(e) => { e.currentTarget.style.borderColor = "#2184F9"; e.currentTarget.style.backgroundColor = "#fff"; }}
                    onBlur={(e) => { e.currentTarget.style.borderColor = "#E2E8F0"; e.currentTarget.style.backgroundColor = "#F8F9FC"; }}
                  />
                </div>
              </div>

              {error && (
                <p className="mt-4 text-sm text-center" style={{ color: "#EF4444", fontFamily: "var(--font-inter)" }}>
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="mt-6 w-full py-4 rounded-xl font-bold text-white transition-all hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed"
                style={{
                  background: "linear-gradient(135deg, #5925DC 0%, #2184F9 100%)",
                  fontFamily: "var(--font-inter)",
                  fontSize: "16px",
                  letterSpacing: "-0.01em",
                  boxShadow: "0 4px 20px rgba(89,37,220,0.3)",
                }}
              >
                {loading ? "Sending..." : "Send me the guide →"}
              </button>

              <p className="mt-3 text-xs text-center" style={{ color: "#94A3B8", fontFamily: "var(--font-inter)" }}>
                No spam. Ever. Unsubscribe anytime.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

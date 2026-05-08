import { Mail, ShieldCheck } from "lucide-react";
import ConsultationForm from "@/components/forms/ConsultationForm";

const NEXT_STEPS = [
  "We review the operating context and identify the highest-friction workflow.",
  "We assess tool dependencies, implementation risk, and the likely commercial scope.",
  "We return with a clear recommendation for the most practical next step.",
];

export default function ContactPage() {
  return (
    <main id="main" tabIndex={-1} className="container py-14 sm:py-20">
      <div
        className="relative overflow-hidden rounded-[2.1rem] border border-white/10 p-5 sm:p-8 lg:p-10"
        style={{
          background:
            "linear-gradient(135deg, #060d14 0%, #081522 45%, #060e1a 75%, #050b12 100%)",
        }}
      >
        {/* CSS-only atmospheric glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[-5%] top-[-10%] h-[22rem] w-[22rem] rounded-full blur-[90px]"
          style={{ background: "rgba(22,224,175,0.07)" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-8%] bottom-[-15%] h-[18rem] w-[28rem] rounded-full blur-[100px]"
          style={{ background: "rgba(80,120,200,0.06)" }}
        />

        <div className="relative grid gap-10 lg:grid-cols-[0.86fr_1.14fr]">
          {/* Left: copy */}
          <div>
            <div
              className="text-[0.72rem] uppercase tracking-[0.28em]"
              style={{ color: "var(--accent-muted)" }}
            >
              Contact
            </div>
            <h1
              className="mt-5 text-[2.1rem] leading-[1.04] text-[#f5efe4] sm:text-[2.6rem]"
              style={{
                fontFamily: "'Outfit', 'DM Sans', sans-serif",
                letterSpacing: "var(--display-xl-tracking, -0.042em)",
                fontWeight: 500,
              }}
            >
              Start with a structured conversation, not a vague request form.
            </h1>
            <p className="mt-6 max-w-xl text-sm leading-8 text-white/68">
              Share the workflow that is consuming time, creating delay, or causing avoidable
              friction. We will review the operating context, identify the most valuable automation
              opportunity, and respond with a practical next step.
            </p>

            <ul className="mt-8 space-y-4 text-sm text-white/70" role="list">
              <li className="flex items-center gap-3">
                <Mail
                  className="h-4 w-4 shrink-0"
                  style={{ color: "var(--accent-muted)" }}
                  aria-hidden="true"
                />
                <a
                  href="mailto:info@unidex.company"
                  className="transition-colors hover:text-white/90"
                  style={{ color: "inherit" }}
                >
                  info@unidex.company
                </a>
              </li>
              <li className="flex items-center gap-3">
                <ShieldCheck
                  className="h-4 w-4 shrink-0"
                  style={{ color: "var(--accent-muted)" }}
                  aria-hidden="true"
                />
                <span>UNIDEX s.r.o. · Prague, Czech Republic</span>
              </li>
            </ul>

            {/* What happens next */}
            <div className="mt-8 rounded-[1.6rem] border border-[#bff8e6]/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-5 text-sm text-white/66">
              <div
                className="text-[0.68rem] uppercase tracking-[0.24em]"
                style={{ color: "var(--accent-muted)" }}
              >
                What happens next
              </div>
              <ol className="mt-4 space-y-3" role="list">
                {NEXT_STEPS.map((step, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ background: "#96f6d9" }}
                      aria-hidden="true"
                    />
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right: consultation form */}
          <ConsultationForm />
        </div>
      </div>
    </main>
  );
}

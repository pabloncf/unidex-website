import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

type Props = {
  heading?: string;
  description?: string;
};

export default function ContactCTA({
  heading = "Start with the workflow that is creating the most friction.",
  description = "Share what is slowing down the team and we will review the operating context, identify the highest-value automation opportunity, and respond with a clear next step.",
}: Props) {
  return (
    <section className="container py-14 sm:py-20" aria-labelledby="cta-heading">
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

        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          {/* Left */}
          <div className="max-w-xl">
            <div
              className="text-[0.72rem] uppercase tracking-[0.28em]"
              style={{ color: "var(--accent-muted)" }}
            >
              Start a consultation
            </div>
            <h2
              id="cta-heading"
              className="mt-5 text-[1.9rem] leading-[1.08] text-[#f5efe4] sm:text-[2.4rem]"
              style={{
                fontFamily: "'Outfit', 'DM Sans', sans-serif",
                letterSpacing: "var(--display-xl-tracking, -0.042em)",
                fontWeight: 500,
              }}
            >
              {heading}
            </h2>
            <p className="mt-5 text-sm leading-8 text-white/60">{description}</p>
          </div>

          {/* Right */}
          <div className="shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#dff6ec] px-6 py-3.5 text-sm font-semibold text-[#071019] transition hover:bg-white hover:-translate-y-px active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16e0af]/40"
            >
              Start a consultation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

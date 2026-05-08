import { Check } from "lucide-react";
import { PRICING_PLANS } from "@/data/home";

export default function Pricing() {
  return (
    <section id="pricing" className="container py-14 sm:py-20" aria-labelledby="pricing-heading">
      <div className="mb-10 max-w-3xl">
        <div
          className="text-[0.72rem] uppercase tracking-[0.28em]"
          style={{ color: "var(--accent-muted)" }}
        >
          Pricing
        </div>
        <h2
          id="pricing-heading"
          className="mt-5 text-[2.1rem] leading-[1.04] text-[#f5efe4] sm:text-[2.6rem]"
          style={{
            fontFamily: "'Outfit', 'DM Sans', sans-serif",
            letterSpacing: "var(--display-xl-tracking)",
            fontWeight: 500,
          }}
        >
          Pricing works best when it reflects the shape of the operating problem, not just hours on
          a task list.
        </h2>
      </div>

      {/* Pricing cards — 3-up grid */}
      <ul className="grid gap-4 lg:grid-cols-3" role="list">
        {PRICING_PLANS.map((plan) => (
          <li key={plan.name}>
            <article
              className={`h-full rounded-[1.8rem] border p-5 transition-transform duration-200 hover:-translate-y-1 sm:p-6 ${
                plan.featured
                  ? "border-[#beffe8]/18 bg-[linear-gradient(180deg,rgba(22,224,176,0.10),rgba(255,255,255,0.04))]"
                  : "border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.02))]"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-2xl text-[#f5efe4]">{plan.name}</h3>
                {plan.featured && (
                  <span className="rounded-full border border-[#bcffe7]/20 bg-[#bcffe7]/10 px-3 py-1 text-[0.72rem] uppercase tracking-[0.22em] text-[#defff5]">
                    Most common
                  </span>
                )}
              </div>
              <div
                className="mt-5 text-3xl text-[#f5efe4]"
                style={{ fontFamily: "'Outfit', 'DM Sans', sans-serif" }}
              >
                {plan.price}
              </div>
              <p className="mt-3 text-sm leading-7 text-white/68">{plan.detail}</p>
              <ul className="mt-6 space-y-3" aria-label={`${plan.name} highlights`} role="list">
                {plan.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-white/72">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: "#bff6e6" }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ul>

      {/* Optional support row */}
      <div className="mt-5 rounded-[1.8rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.02))] p-5 sm:p-6">
        <div
          className="text-[0.72rem] uppercase tracking-[0.24em]"
          style={{ color: "var(--accent-muted)" }}
        >
          Optional support
        </div>
        <div className="mt-3 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h3 className="text-2xl text-[#f5efe4]">Support &amp; Maintenance</h3>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-white/68">
              Positioned as insurance rather than a requirement, this optional layer keeps a
              delivered system stable as APIs change, edge cases appear, or monitoring needs
              increase.
            </p>
          </div>
          <div
            className="shrink-0 text-3xl text-[#f5efe4]"
            style={{ fontFamily: "'Outfit', 'DM Sans', sans-serif" }}
          >
            €100–€300 / month
          </div>
        </div>
        <ul className="mt-6 grid gap-3 sm:grid-cols-3" role="list">
          {["Bug fixes", "API updates", "Monitoring"].map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-white/72"
            >
              <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "#bff6e6" }} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

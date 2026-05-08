import { Check } from "lucide-react";
import { PRICING_PLANS, FAQS } from "@/data/home";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import PageHero from "@/components/shared/PageHero";
import ContactCTA from "@/components/shared/ContactCTA";

export default function PricingPage() {
  return (
    <main id="main" tabIndex={-1}>
      <PageHero
        eyebrow="Pricing"
        title="Priced to reflect the scope of the problem, not a task list."
        description="Three tiers for first automations, multi-system builds, and business-critical workflows. Each is scoped to match the operating complexity of the engagement, not a fixed list of deliverables."
      />

      {/* Pricing cards */}
      <section className="container pb-10 sm:pb-14" aria-labelledby="pricing-heading">
        <h2 className="sr-only" id="pricing-heading">
          Pricing plans
        </h2>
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
      </section>

      {/* Support & Maintenance */}
      <section className="container pb-14 sm:pb-20" aria-labelledby="support-heading">
        <div className="rounded-[1.8rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.02))] p-5 sm:p-6">
          <div
            className="text-[0.72rem] uppercase tracking-[0.24em]"
            style={{ color: "var(--accent-muted)" }}
          >
            Optional support
          </div>
          <div className="mt-3 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 id="support-heading" className="text-2xl text-[#f5efe4]">
                Support &amp; Maintenance
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-white/68">
                Positioned as insurance rather than a requirement, this optional layer keeps a
                delivered system stable as APIs change, edge cases appear, or monitoring needs
                increase. Most systems do not require constant oversight, but having a defined
                support arrangement reduces operational risk when something unexpected happens.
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
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: "#bff6e6" }}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="container pb-14 sm:pb-20" aria-labelledby="faq-heading">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <div
              className="text-[0.72rem] uppercase tracking-[0.28em]"
              style={{ color: "var(--accent-muted)" }}
            >
              FAQ
            </div>
            <h2
              id="faq-heading"
              className="mt-5 text-[1.9rem] leading-[1.04] text-[#f5efe4] sm:text-[2.4rem]"
              style={{
                fontFamily: "'Outfit', 'DM Sans', sans-serif",
                letterSpacing: "var(--display-xl-tracking, -0.042em)",
                fontWeight: 500,
              }}
            >
              Most serious questions are about fit, complexity, and what happens after launch.
            </h2>
          </div>

          <Accordion type="single" collapsible className="space-y-3">
            {FAQS.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`faq-${index}`}
                className="rounded-[1.45rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.02))] px-5 transition-colors duration-200 hover:border-[#c8ffef]/18 hover:bg-[linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.025))]"
              >
                <AccordionTrigger className="text-left text-lg text-[#f5efe4] hover:no-underline focus-visible:outline-none">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-7 text-white/67">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <ContactCTA
        heading="Not sure which tier fits the scope of what you need?"
        description="Most engagements start with a discovery conversation. Share the workflow and we will frame the scope and commercial range before any build commitment is made."
      />
    </main>
  );
}

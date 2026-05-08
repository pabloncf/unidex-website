import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { INDUSTRIES } from "@/data/home";
import PageHero from "@/components/shared/PageHero";
import ContactCTA from "@/components/shared/ContactCTA";

export default function IndustriesPage() {
  return (
    <main id="main" tabIndex={-1}>
      <PageHero
        eyebrow="Industries"
        title="Different industries break in different places."
        description="The automation path should reflect the specific operating pressure of the sector. A hospitality company does not have the same workflow friction as a fintech, and building the same system for both produces the same mediocre result. We map the automation to the problem, not to the category."
      />

      {/* Industry grid */}
      <section className="container pb-14 sm:pb-20" aria-labelledby="industries-heading">
        <h2 className="sr-only" id="industries-heading">
          Industries we work with
        </h2>
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-3" role="list">
          {INDUSTRIES.map((card) => {
            const Icon = card.icon;
            return (
              <li key={card.title}>
                <article className="group h-full rounded-[1.5rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.02))] p-4 transition-transform duration-200 hover:-translate-y-1 hover:border-[#bff8e6]/20 sm:p-5">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/12 bg-white/6"
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5" style={{ color: "#bbffe8" }} />
                  </div>
                  <h3 className="mt-4 text-xl text-[#f5efe4] sm:text-2xl">{card.title}</h3>
                  <p className="mt-3 text-[0.82rem] leading-6 text-white/68 sm:text-sm sm:leading-7">
                    {card.description}
                  </p>
                  <Link
                    href={card.href}
                    className="mt-5 inline-flex items-center gap-2 text-sm transition focus-visible:outline-none"
                    style={{ color: "var(--accent-muted)" }}
                  >
                    Open industry page
                    <ArrowRight
                      className="h-4 w-4 transition group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </article>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Cross-industry capabilities */}
      <section className="container pb-14 sm:pb-20" aria-labelledby="cross-industry-heading">
        <div className="rounded-[1.8rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.02))] p-6 sm:p-8 lg:p-10">
          <div
            className="text-[0.72rem] uppercase tracking-[0.28em]"
            style={{ color: "var(--accent-muted)" }}
          >
            Cross-industry capabilities
          </div>
          <h2
            id="cross-industry-heading"
            className="mt-5 max-w-2xl text-[1.7rem] leading-[1.1] text-[#f5efe4] sm:text-[2rem]"
            style={{
              fontFamily: "'Outfit', 'DM Sans', sans-serif",
              letterSpacing: "var(--display-xl-tracking, -0.042em)",
              fontWeight: 500,
            }}
          >
            The same automation infrastructure applies across sectors.
          </h2>
          <p className="mt-5 max-w-3xl text-sm leading-8 text-white/66">
            While the surface details differ by industry, the underlying automation logic — trigger
            design, data routing, error handling, API integration, and reporting — follows consistent
            principles. A company in hospitality and a company in fintech may have entirely different
            workflows, but both benefit from the same rigour in process design and implementation.
            The industry experience is relevant because it reduces the time needed to understand the
            operating context. The automation capability is what makes the outcome reliable.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              {
                title: "CRM and pipeline operations",
                body: "Lead routing, deal tracking, customer lifecycle management, and CRM hygiene across sales and customer success.",
              },
              {
                title: "Finance and billing workflows",
                body: "Invoice generation, payment reconciliation, dunning sequences, and close reporting connected into a dependable operating layer.",
              },
              {
                title: "Communication and notification systems",
                body: "Multi-channel messaging, automated alerts, structured follow-up, and communication sequencing across all stages of the customer journey.",
              },
            ].map(({ title, body }) => (
              <div
                key={title}
                className="rounded-[1.3rem] border border-white/8 bg-white/[0.03] p-5"
              >
                <h3 className="text-[0.92rem] font-medium text-[#f5efe4]">{title}</h3>
                <p className="mt-2 text-[0.82rem] leading-6 text-white/60">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA
        heading="Not sure which path fits your operating context?"
        description="Share the workflow that is creating the most friction and we will identify where the highest-value automation opportunity is, regardless of industry."
      />
    </main>
  );
}

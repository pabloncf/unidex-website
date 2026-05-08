import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { INDUSTRY_DETAILS } from "@/data/industries";
import PageHero from "@/components/shared/PageHero";
import ContactCTA from "@/components/shared/ContactCTA";

type Props = {
  slug: string;
};

export default function IndustryDetailPage({ slug }: Props) {
  const industry = INDUSTRY_DETAILS.find((d) => d.slug === slug);

  if (!industry) {
    return (
      <main id="main" tabIndex={-1}>
        <div className="container py-20">
          <p className="text-white/60">Industry page not found.</p>
          <Link
            href="/industries"
            className="mt-4 inline-flex items-center gap-2 text-sm transition focus-visible:outline-none"
            style={{ color: "var(--accent-muted)" }}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Industries
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main id="main" tabIndex={-1}>
      <PageHero
        eyebrow={industry.eyebrow}
        title={industry.title}
        description={industry.description}
      />

      {/* What we automate */}
      <section className="container pb-14 sm:pb-20" aria-labelledby="automations-heading">
        <div
          className="text-[0.72rem] uppercase tracking-[0.28em]"
          style={{ color: "var(--accent-muted)" }}
        >
          What we automate
        </div>
        <h2
          id="automations-heading"
          className="mt-5 max-w-2xl text-[1.7rem] leading-[1.1] text-[#f5efe4] sm:text-[2rem]"
          style={{
            fontFamily: "'Outfit', 'DM Sans', sans-serif",
            letterSpacing: "var(--display-xl-tracking, -0.042em)",
            fontWeight: 500,
          }}
        >
          The workflows where automation creates the most operational value
        </h2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" role="list">
          {industry.automations.map((automation) => (
            <li key={automation.title}>
              <article className="h-full rounded-[1.5rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.02))] p-5 transition-transform duration-200 hover:-translate-y-1">
                <div
                  className="h-1.5 w-8 rounded-full"
                  style={{ background: "#16e0af" }}
                  aria-hidden="true"
                />
                <h3 className="mt-4 text-lg text-[#f5efe4]">{automation.title}</h3>
                <p className="mt-3 text-[0.82rem] leading-6 text-white/66 sm:text-sm sm:leading-7">
                  {automation.description}
                </p>
              </article>
            </li>
          ))}
        </ul>
      </section>

      {/* Outcomes */}
      <section className="container pb-14 sm:pb-20" aria-labelledby="outcomes-heading">
        <div className="rounded-[1.8rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.02))] p-6 sm:p-8 lg:p-10">
          <div
            className="text-[0.72rem] uppercase tracking-[0.28em]"
            style={{ color: "var(--accent-muted)" }}
          >
            Outcomes
          </div>
          <h2
            id="outcomes-heading"
            className="mt-5 max-w-xl text-[1.7rem] leading-[1.1] text-[#f5efe4] sm:text-[2rem]"
            style={{
              fontFamily: "'Outfit', 'DM Sans', sans-serif",
              letterSpacing: "var(--display-xl-tracking, -0.042em)",
              fontWeight: 500,
            }}
          >
            What changes after the automation is in place
          </h2>
          <ul className="mt-8 space-y-4" role="list">
            {industry.outcomes.map((outcome) => (
              <li key={outcome} className="flex items-start gap-4 text-sm leading-7 text-white/72">
                <span
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ background: "#16e0af" }}
                  aria-hidden="true"
                />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactCTA
        heading={`Ready to automate your ${industry.eyebrow.toLowerCase()} operations?`}
        description="Share the workflow that is creating the most friction and we will identify the most practical automation path for your operating context."
      />
    </main>
  );
}

import { CASE_STUDIES } from "@/data/home";
import PageHero from "@/components/shared/PageHero";
import ContactCTA from "@/components/shared/ContactCTA";

export default function CaseStudiesPage() {
  return (
    <main id="main" tabIndex={-1}>
      <PageHero
        eyebrow="Case studies"
        title="Proof tied to workflow change and business result."
        description="Six examples covering sales automation, finance, reporting, communication, hospitality, and recruitment operations. Each started with a clearly identified workflow problem and ended with a measurable reduction in operational cost."
      />

      {/* Case studies grid */}
      <section className="container pb-14 sm:pb-20" aria-labelledby="case-studies-heading">
        <h2 className="sr-only" id="case-studies-heading">
          Case studies
        </h2>
        <ul className="grid gap-4 md:grid-cols-2" role="list">
          {CASE_STUDIES.map((study) => (
            <li key={study.title}>
              <article className="group h-full rounded-[1.8rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.02))] p-6 transition-transform duration-200 hover:-translate-y-1 hover:border-[#bff8e6]/20 sm:p-8">
                {/* Industry badge */}
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[0.72rem] uppercase tracking-[0.18em] text-white/54">
                    {study.industry}
                  </span>
                </div>

                {/* Title */}
                <h3
                  className="mt-5 text-[1.25rem] leading-[1.15] text-[#f5efe4] sm:text-[1.4rem]"
                  style={{
                    fontFamily: "'Outfit', 'DM Sans', sans-serif",
                    letterSpacing: "var(--display-xl-tracking, -0.042em)",
                    fontWeight: 500,
                  }}
                >
                  {study.title}
                </h3>

                {/* Summary */}
                <p className="mt-4 text-sm leading-7 text-white/66">{study.summary}</p>

                {/* Result metric */}
                <div className="mt-6 rounded-[1.2rem] border border-[#bff8e6]/14 bg-[linear-gradient(180deg,rgba(22,224,176,0.08),rgba(22,224,176,0.03))] px-4 py-3">
                  <div
                    className="text-[0.68rem] uppercase tracking-[0.22em]"
                    style={{ color: "var(--accent-muted)" }}
                  >
                    Result
                  </div>
                  <div
                    className="mt-1 text-lg text-[#e8fff6]"
                    style={{
                      fontFamily: "'Outfit', 'DM Sans', sans-serif",
                      fontWeight: 500,
                    }}
                  >
                    {study.result}
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <ContactCTA
        heading="Which of these outcomes is closest to what you need?"
        description="Share the workflow and we will map the most practical automation path. Most engagements begin with a single high-friction process and expand from there."
      />
    </main>
  );
}

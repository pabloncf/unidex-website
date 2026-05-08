import PageHero from "@/components/shared/PageHero";
import ContactCTA from "@/components/shared/ContactCTA";

const PRINCIPLES = [
  {
    title: "Start with the workflow",
    body: "Every engagement begins with an audit of the operating process before any build work starts. The problem has to be understood clearly before the solution can be defined correctly. Most automation failures happen because the wrong thing was built with precision.",
  },
  {
    title: "Tie everything to commercial value",
    body: "Automation that does not reduce operational cost, free team capacity, or improve reliability is not worth building. We frame every engagement in terms of what changes in the business after the system is live, not in terms of technical features delivered.",
  },
  {
    title: "Build for the team using it",
    body: "Adoption is part of the delivery, not an afterthought. A system that the team does not trust or does not understand will be worked around rather than relied upon. Documentation, handoff clarity, and operational fit are requirements, not optional extras.",
  },
];

const STATS = [
  { metric: "35%", label: "average sales workload reduction" },
  { metric: "80%+", label: "faster candidate screening" },
  { metric: "40%", label: "lower finance operations cost" },
  { metric: "90%", label: "less manual service handling" },
];

export default function AboutPage() {
  return (
    <main id="main" tabIndex={-1}>
      <PageHero
        eyebrow="About"
        title="An automation agency that starts with the operating problem, not the tool."
        description="UNIDEX builds workflow automation, CRM operations, and data systems for teams where manual execution creates real commercial cost. We are based in Prague and work with companies across hospitality, fintech, SaaS, e-commerce, HR, and reporting operations."
      />

      {/* Approach section */}
      <section className="container pb-14 sm:pb-20" aria-labelledby="approach-heading">
        <div
          className="text-[0.72rem] uppercase tracking-[0.28em]"
          style={{ color: "var(--accent-muted)" }}
        >
          Our approach
        </div>
        <h2
          id="approach-heading"
          className="mt-5 max-w-2xl text-[1.7rem] leading-[1.1] text-[#f5efe4] sm:text-[2rem]"
          style={{
            fontFamily: "'Outfit', 'DM Sans', sans-serif",
            letterSpacing: "var(--display-xl-tracking, -0.042em)",
            fontWeight: 500,
          }}
        >
          Three principles that shape how every engagement is run
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {PRINCIPLES.map(({ title, body }) => (
            <article
              key={title}
              className="rounded-[1.5rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.02))] p-5 transition-transform duration-200 hover:-translate-y-1 sm:p-6"
            >
              <div
                className="h-1.5 w-8 rounded-full"
                style={{ background: "#16e0af" }}
                aria-hidden="true"
              />
              <h3
                className="mt-4 text-lg text-[#f5efe4]"
                style={{
                  fontFamily: "'Outfit', 'DM Sans', sans-serif",
                  fontWeight: 500,
                }}
              >
                {title}
              </h3>
              <p className="mt-3 text-[0.82rem] leading-6 text-white/66 sm:text-sm sm:leading-7">
                {body}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Stats row */}
      <section className="container pb-14 sm:pb-20" aria-labelledby="stats-heading">
        <h2 className="sr-only" id="stats-heading">
          Key outcomes
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map(({ metric, label }) => (
            <div
              key={label}
              className="rounded-[1.5rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.02))] p-5 sm:p-6"
            >
              <div
                className="text-[2.2rem] leading-none text-[#f5efe4]"
                style={{
                  fontFamily: "'Outfit', 'DM Sans', sans-serif",
                  fontWeight: 500,
                  letterSpacing: "var(--display-xl-tracking, -0.042em)",
                }}
              >
                {metric}
              </div>
              <div className="mt-2 text-[0.82rem] leading-6 text-white/60">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Company details */}
      <section className="container pb-14 sm:pb-20" aria-labelledby="company-heading">
        <div className="rounded-[1.8rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.02))] p-6 sm:p-8">
          <div
            className="text-[0.72rem] uppercase tracking-[0.28em]"
            style={{ color: "var(--accent-muted)" }}
          >
            Company information
          </div>
          <h2 id="company-heading" className="mt-4 text-xl text-[#f5efe4]">
            UNIDEX s.r.o.
          </h2>
          <div className="mt-5 grid gap-3 text-sm text-white/66 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Address", value: "Jeremiášova 2722/2bh, Stodůlky, 155 00 Prague 5" },
              { label: "IČO", value: "290 58 350" },
              { label: "Registry", value: "Municipal Court in Prague, Section C, File 163566" },
              { label: "Basic capital", value: "100 000 CZK" },
            ].map(({ label, value }) => (
              <div key={label} className="rounded-[1.1rem] border border-white/8 bg-white/[0.03] p-4">
                <div
                  className="text-[0.68rem] uppercase tracking-[0.22em]"
                  style={{ color: "var(--accent-muted)" }}
                >
                  {label}
                </div>
                <div className="mt-1.5 text-[0.85rem] leading-6 text-white/80">{value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA
        heading="Want to understand how UNIDEX approaches your operating context?"
        description="The discovery conversation takes 30 to 45 minutes and produces a clear view of what the automation path should look like for your business."
      />
    </main>
  );
}

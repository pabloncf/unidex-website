import { ArrowRight } from "lucide-react";
import { CASE_STUDIES } from "@/data/home";

export default function CaseStudies() {
  return (
    <section
      id="case-studies"
      className="container py-14 sm:py-20"
      aria-labelledby="case-studies-heading"
    >
      <div className="grid gap-6 xl:grid-cols-[0.78fr_1.22fr]">
        {/* Intro card — gradient spotlight style */}
        <div className="rounded-[1.8rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.02))] p-6 sm:p-7">
          <div
            className="text-[0.72rem] uppercase tracking-[0.28em]"
            style={{ color: "var(--accent-muted)" }}
          >
            Case studies
          </div>
          <h2
            id="case-studies-heading"
            className="mt-5 text-[2.1rem] leading-[1.04] text-[#f5efe4] sm:text-[2.6rem]"
            style={{
              fontFamily: "'Outfit', 'DM Sans', sans-serif",
              letterSpacing: "var(--display-xl-tracking)",
              fontWeight: 500,
            }}
          >
            Proof is strongest when it is tied to a workflow change and a business result.
          </h2>
          <p className="mt-6 max-w-xl text-sm leading-8 text-white/68">
            These examples show how UNIDEX approaches repeated friction in sales, finance, service,
            reporting, hospitality, and hiring operations.
          </p>
          <a
            href="/case-studies"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#bdf8e7]/14 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.03))] px-5 py-3 text-sm text-white transition hover:border-[#cffff0]/24 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16e0af]/30"
          >
            See the full case study library
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Case study grid */}
        <ul className="grid gap-3 md:grid-cols-2" role="list">
          {CASE_STUDIES.map((study) => (
            <li key={study.title}>
              <article className="group h-full rounded-[1.5rem] border border-white/9 bg-[linear-gradient(180deg,rgba(17,28,28,0.56),rgba(255,255,255,0.022))] p-5 transition-transform duration-200 hover:border-[#bff8e6]/18 hover:bg-[linear-gradient(180deg,rgba(24,42,38,0.64),rgba(255,255,255,0.03))]">
                <div className="flex flex-wrap items-center gap-3">
                  <div
                    className="text-[0.72rem] uppercase tracking-[0.26em]"
                    style={{ color: "var(--accent-muted)" }}
                  >
                    {study.industry}
                  </div>
                  <span className="rounded-full border border-[#bdf8e7]/14 bg-[#bdf8e7]/6 px-3 py-1 text-[0.65rem] uppercase tracking-[0.22em] text-white/58">
                    Workflow proof
                  </span>
                </div>
                <h3 className="mt-3 text-[1.3rem] leading-[1.08] text-[#f5efe4] sm:text-[1.45rem]">
                  {study.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-white/69">{study.summary}</p>
                <div className="mt-5 flex items-end justify-between gap-4">
                  <div>
                    <div className="text-[0.64rem] uppercase tracking-[0.26em] text-white/42">
                      Most visible gain
                    </div>
                    <div className="mt-2 text-[0.96rem] leading-6 text-[#e4fbf2]">
                      {study.result}
                    </div>
                  </div>
                  <a
                    href="/case-studies"
                    className="inline-flex items-center gap-2 text-sm transition hover:opacity-80 focus-visible:outline-none"
                    style={{ color: "#cbf7ea" }}
                    aria-label={`Read more about ${study.title}`}
                  >
                    Read more
                    <ArrowRight
                      className="h-4 w-4 transition group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

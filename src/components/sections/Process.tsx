import { PROCESS_STEPS } from "@/data/home";

export default function Process() {
  return (
    <section id="process" className="container py-14 sm:py-20" aria-labelledby="process-heading">
      <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr]">
        <div>
          <div
            className="text-[0.72rem] uppercase tracking-[0.28em]"
            style={{ color: "var(--accent-muted)" }}
          >
            How it works
          </div>
          <h2
            id="process-heading"
            className="mt-5 text-[2.1rem] leading-[1.04] text-[#f5efe4] sm:text-[2.6rem]"
            style={{
              fontFamily: "'Outfit', 'DM Sans', sans-serif",
              letterSpacing: "var(--display-xl-tracking)",
              fontWeight: 500,
            }}
          >
            A delivery structure designed to reduce uncertainty before anything goes live.
          </h2>
          <p className="mt-6 max-w-xl text-sm leading-8 text-white/68">
            The strongest automation projects begin with the right commercial framing. This
            six-step model turns discovery into implementation and implementation into measurable
            operational change.
          </p>
        </div>

        <ol className="grid grid-cols-2 gap-3 xl:grid-cols-3" role="list">
          {PROCESS_STEPS.map((step) => (
            <li key={step.number}>
              <article className="h-full rounded-[1.45rem] border border-white/10 bg-white/[0.035] p-4 transition-transform duration-200 hover:-translate-y-1 hover:border-[#c8ffef]/18 hover:bg-white/[0.05] sm:p-5">
                <div
                  className="text-[0.74rem] uppercase tracking-[0.26em]"
                  style={{ color: "var(--accent-muted)" }}
                  aria-label={`Step ${step.number}`}
                >
                  {step.number}
                </div>
                <h3 className="mt-4 text-lg text-[#f4ede2] sm:text-xl">{step.title}</h3>
                <p className="mt-3 text-[0.82rem] leading-6 text-white/67 sm:text-sm sm:leading-7">
                  {step.description}
                </p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

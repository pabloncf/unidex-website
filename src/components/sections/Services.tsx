import { ArrowRight } from "lucide-react";
import { SERVICES, SERVICE_TAGS, ASSETS } from "@/data/home";

export default function Services() {
  return (
    <section id="services" className="container py-14 sm:py-20" aria-labelledby="services-heading">
      <div className="mb-10 max-w-3xl">
        <div
          className="text-[0.72rem] uppercase tracking-[0.28em]"
          style={{ color: "var(--accent-muted)" }}
        >
          Services
        </div>
        <h2
          id="services-heading"
          className="mt-5 text-[2.1rem] leading-[1.04] text-[#f5efe4] sm:text-[2.6rem]"
          style={{
            fontFamily: "'Outfit', 'DM Sans', sans-serif",
            letterSpacing: "var(--display-xl-tracking)",
            fontWeight: 500,
          }}
        >
          Built for operators who want less coordination drag and more dependable execution.
        </h2>
      </div>

      {/* Services card — gradient spotlight style per design guide */}
      <div className="relative overflow-hidden rounded-[2rem] border border-[#bafbe7]/10 bg-[#081017] p-5 sm:p-8 lg:p-10">

        <div
          className="absolute inset-0"
          aria-hidden="true"
          style={{
            background: "linear-gradient(180deg, rgba(5,8,11,0.14), rgba(5,8,11,0.88))",
          }}
        />
        <div
          className="absolute left-[5%] top-[-10%] h-48 w-72 rounded-full blur-[80px]"
          aria-hidden="true"
          style={{ background: "rgba(23,220,174,0.14)" }}
        />

        <div className="relative grid gap-5 lg:grid-cols-2">
          {/* Left: context panel */}
          <div className="flex flex-col justify-between gap-8 py-1">
            <div className="space-y-5">
              <p className="text-[1rem] leading-[1.85] text-white/75">
                Every engagement starts with one question: where does repeated work create delay,
                inconsistency, or avoidable cost?
              </p>
              <p className="text-[0.88rem] leading-[1.8] text-white/48">
                UNIDEX designs the right level of automation around that answer — then builds the
                system that delivers it reliably, without making the operating model fragile.
              </p>
            </div>

            <ul className="space-y-3.5" aria-label="How we work">
              {[
                "Process-first — we audit before we build",
                "Stack-agnostic — we work with your existing tools",
                "Scope tied to commercial value, not tool complexity",
                "Built for day-to-day use, not just the demo",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 text-[0.84rem] leading-[1.7] text-white/60">
                  <span
                    className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ background: "rgba(22,224,175,0.55)" }}
                    aria-hidden="true"
                  />
                  {point}
                </li>
              ))}
            </ul>

            <div>
              <div
                className="mb-3 text-[0.67rem] uppercase tracking-[0.26em]"
                style={{ color: "var(--accent-muted)" }}
              >
                Areas we cover
              </div>
              <ul className="flex flex-wrap gap-2" aria-label="Service areas">
                {SERVICE_TAGS.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-[#bafbe7]/14 bg-[#16e0af]/[0.06] px-3.5 py-1.5 text-[0.78rem] text-[#a8f0d8]"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: service cards */}
          <div className="grid gap-3">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.title}
                  className="rounded-[1.45rem] border border-[#bafbe7]/10 bg-[linear-gradient(180deg,rgba(21,36,33,0.56),rgba(255,255,255,0.03))] p-4 transition-transform duration-200 hover:-translate-y-1 hover:border-[#c8ffef]/28 hover:bg-[linear-gradient(180deg,rgba(31,58,49,0.72),rgba(255,255,255,0.04))] sm:p-5"
                >
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/12 bg-white/7"
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5" style={{ color: "var(--accent-muted)" }} />
                  </div>
                  <h3 className="mt-5 text-lg leading-snug text-[#f6f0e4] sm:text-xl">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-[0.82rem] leading-6 text-white/68 sm:text-sm sm:leading-7">
                    {service.description}
                  </p>
                  <a
                    href="/services"
                    className="mt-5 inline-flex items-center gap-2 text-sm transition hover:opacity-80 focus-visible:outline-none"
                    style={{ color: "var(--accent-muted)" }}
                  >
                    Explore service detail
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

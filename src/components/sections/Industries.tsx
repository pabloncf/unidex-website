import { ArrowRight } from "lucide-react";
import { INDUSTRIES } from "@/data/home";

export default function Industries() {
  return (
    <section id="industries" className="container py-14 sm:py-20" aria-labelledby="industries-heading">
      <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
        <div>
          <div
            className="text-[0.72rem] uppercase tracking-[0.28em]"
            style={{ color: "var(--accent-muted)" }}
          >
            Industry paths
          </div>
          <h2
            id="industries-heading"
            className="mt-5 text-[2.1rem] leading-[1.04] text-[#f5efe4] sm:text-[2.6rem]"
            style={{
              fontFamily: "'Outfit', 'DM Sans', sans-serif",
              letterSpacing: "var(--display-xl-tracking)",
              fontWeight: 500,
            }}
          >
            Different industries break in different places, so the automation path should not look
            generic.
          </h2>
        </div>

        <ul className="grid grid-cols-2 gap-3 xl:grid-cols-3" role="list">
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
                  <a
                    href={card.href}
                    className="mt-5 inline-flex items-center gap-2 text-sm transition focus-visible:outline-none"
                    style={{ color: "var(--accent-muted)" }}
                  >
                    Open industry page
                    <ArrowRight
                      className="h-4 w-4 transition group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

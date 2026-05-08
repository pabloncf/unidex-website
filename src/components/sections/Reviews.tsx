import { ChevronRight } from "lucide-react";
import { Link } from "wouter";
import { featuredReviews } from "@/data/reviews";

export default function Reviews() {
  return (
    <section className="container py-14 sm:py-20" aria-labelledby="reviews-heading">
      <div className="mb-10">
        <h2
          id="reviews-heading"
          className="text-[2.1rem] leading-[1.04] text-[#f5efe4] sm:text-[2.6rem]"
          style={{
            fontFamily: "'Outfit', 'DM Sans', sans-serif",
            letterSpacing: "var(--display-xl-tracking)",
            fontWeight: 500,
          }}
        >
          Reviews
        </h2>
      </div>

      <ul className="grid gap-4 lg:grid-cols-3" role="list">
        {featuredReviews.map((item) => (
          <li key={item.company}>
            <article className="h-full rounded-[1.7rem] border border-white/10 bg-[linear-gradient(180deg,rgba(16,28,27,0.42),rgba(255,255,255,0.015))] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] transition-transform duration-200 hover:-translate-y-1 hover:border-[#c8ffef]/18 sm:p-6">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-white/10 px-2 py-2 shadow-[0_10px_30px_rgba(0,0,0,0.22)] ${
                    item.logoTheme === "dark" ? "bg-[#081113]" : "bg-white"
                  }`}
                >
                  <img
                    src={item.logo}
                    alt={`${item.company} logo`}
                    className="max-h-full w-full object-contain"
                    loading="lazy"
                    width={32}
                    height={32}
                  />
                </div>
                <div className="text-sm uppercase tracking-[0.18em] text-white/52">
                  {item.company}
                </div>
              </div>

              <blockquote>
                <p
                  className="mt-6 text-[1.62rem] leading-[1.08] tracking-[-0.04em] text-[#f5efe4] sm:text-[1.78rem]"
                  style={{ fontFamily: "'Outfit', 'DM Sans', sans-serif" }}
                >
                  &ldquo;{item.quote}&rdquo;
                </p>
              </blockquote>
            </article>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex justify-center lg:justify-end">
        <Link
          href="/reviews"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm text-white/82 transition hover:border-[#c8ffef]/20 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16e0af]/30"
        >
          See more reviews
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

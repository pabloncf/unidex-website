import { allReviews } from "@/data/reviews";
import PageHero from "@/components/shared/PageHero";

export default function ReviewsPage() {
  return (
    <main id="main" tabIndex={-1}>
      <PageHero
        eyebrow="Reviews"
        title="What clients say about working with UNIDEX."
        description="Direct feedback from companies that have automated their operations with UNIDEX. Covering fintech, hospitality, e-commerce, SaaS, and recruitment."
      />

      {/* Reviews grid */}
      <section className="container pb-14 sm:pb-20" aria-labelledby="reviews-heading">
        <h2 className="sr-only" id="reviews-heading">
          Client reviews
        </h2>
        <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3" role="list">
          {allReviews.map((review) => (
            <li key={review.company}>
              <article className="h-full rounded-[1.5rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.02))] p-5 transition-transform duration-200 hover:-translate-y-1 hover:border-[#bff8e6]/18 sm:p-6">
                {/* Company logo + name */}
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.06]">
                    <img
                      src={review.logo}
                      alt={review.company}
                      className={`h-8 w-8 object-contain ${review.logoTheme === "dark" ? "invert" : ""}`}
                      loading="lazy"
                    />
                  </div>
                  <span className="text-sm font-medium text-[#f5efe4]">{review.company}</span>
                </div>

                {/* Quote */}
                <blockquote className="mt-4">
                  <p
                    className={`text-[0.82rem] leading-6 text-white/66 sm:text-sm sm:leading-7 ${
                      review.variant === "compact" || review.variant === "standard"
                        ? "line-clamp-3"
                        : ""
                    }`}
                  >
                    "{review.quote}"
                  </p>
                </blockquote>

                {/* Metric badge */}
                {review.metric && (
                  <div className="mt-4 inline-flex items-center rounded-full border border-[#bff8e6]/14 bg-[rgba(22,224,176,0.07)] px-3 py-1.5 text-[0.72rem] text-[#c8fff0]">
                    {review.metric}
                  </div>
                )}
              </article>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

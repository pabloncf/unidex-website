import { useEffect, useRef } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { ASSETS } from "@/data/home";
import { useCookieConsent } from "@/hooks/useCookieConsent";

export default function Hero() {
  const { accepted, accept } = useCookieConsent();
  const videoRef = useRef<HTMLVideoElement>(null);

  // Respect prefers-reduced-motion: pause video when user prefers less motion
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      videoRef.current?.pause();
    }
    const handler = (e: MediaQueryListEvent) => {
      if (e.matches) videoRef.current?.pause();
      else videoRef.current?.play();
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#071019]" aria-label="Hero">
      {/* Background video */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <video
          ref={videoRef}
          className="absolute inset-[-6%] h-[112%] w-[112%] max-w-none object-cover object-center opacity-60"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
        >
          <source src={ASSETS.heroVideo} type="video/mp4" />
        </video>

        {/* Atmospheric glows */}
        <div className="absolute left-[-8%] top-[-14%] h-[24rem] w-[46rem] rounded-full bg-[#16e0af]/16 blur-[110px]" />
        <div className="absolute right-[-10%] top-[8%] h-[20rem] w-[36rem] rounded-full bg-[#6e88ff]/12 blur-[120px]" />
        <div className="absolute left-[12%] bottom-[-20%] h-[22rem] w-[56rem] rounded-full bg-[#d9cdb4]/8 blur-[120px]" />

        {/* Fade to page background */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,5,7,0.16),rgba(3,5,7,0.42)_32%,rgba(3,5,7,0.82)_76%,#030507_100%)]" />
      </div>

      {/* Content */}
      <div className="container relative z-10 flex min-h-[68vh] items-end py-14 sm:py-16 lg:py-18">
        <div className="max-w-[37.5rem] pb-2 lg:max-w-[40rem] lg:pb-2.5">

          <h1
            className="max-w-[16.8ch] text-[2.1rem] leading-[0.96] text-[#f6f0e5] sm:text-[2.6rem] lg:text-[3rem] xl:text-[3.25rem]"
            style={{
              fontFamily: "'Outfit', 'DM Sans', sans-serif",
              letterSpacing: "var(--display-xl-tracking)",
              fontWeight: 500,
            }}
          >
            <span
              className="mr-[0.08em] inline-block"
              style={{ letterSpacing: "0.02em" }}
            >
              UNIDEX
            </span>{" "}
            builds the systems that make complex operations feel controlled.
          </h1>

          <p className="mt-4 max-w-[24rem] text-[0.85rem] leading-[1.76] text-white/50 sm:text-[0.9rem] sm:leading-[1.72]">
            From process audits and workflow design to CRM, finance, reporting, support, and
            AI-enabled operations — we turn repeated execution into an operating layer your team
            can actually trust.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#dff6ec] px-6 py-3.5 text-sm font-semibold text-[#071019] shadow-[0_16px_36px_rgba(0,0,0,0.22)] transition hover:bg-white hover:-translate-y-px active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16e0af]/40"
            >
              Start a consultation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#case-studies"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.038] px-6 py-3.5 text-sm font-medium text-white/92 transition hover:bg-white/8 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20"
            >
              Review case studies
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Cookie notice — only shown until accepted, persisted to localStorage */}
          {!accepted && (
            <div
              className="mt-3 max-w-[15rem] rounded-[0.85rem] border border-white/[0.04] bg-black/[0.055] px-2.5 py-1.5 text-[0.56rem] text-white/24 backdrop-blur-sm"
              role="note"
              aria-label="Cookie notice"
            >
              <p className="leading-[1.3]">Essential cookies and limited analytics only.</p>
              <div className="mt-1 flex items-center gap-2 text-[0.54rem]">
                <a
                  href="/legal"
                  className="text-white/34 underline underline-offset-4 transition hover:text-white/54 focus-visible:text-white/54"
                >
                  Legal
                </a>
                <span className="text-white/14" aria-hidden="true">/</span>
                <button
                  type="button"
                  onClick={accept}
                  className="text-white/38 transition hover:text-white/60 focus-visible:text-white/60 focus-visible:outline-none"
                >
                  OK
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

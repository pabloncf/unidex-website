import { useState, useCallback } from "react";
import { Link } from "wouter";
import { ArrowRight, Menu } from "lucide-react";
import { NAV_ITEMS } from "@/data/navigation";
import { ASSETS } from "@/data/home";
import SiteMap from "./SiteMap";

export default function Header() {
  const [siteMapOpen, setSiteMapOpen] = useState(false);
  const close = useCallback(() => setSiteMapOpen(false), []);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/7 bg-[#040608]/72 backdrop-blur-2xl">
        <div className="container flex items-center justify-between gap-2.5 py-3 lg:grid lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:items-center lg:gap-4 xl:gap-5">

          {/* Left: hamburger + wordmark */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open site map"
              aria-expanded={siteMapOpen}
              aria-controls="site-map-drawer"
              onClick={() => setSiteMapOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/9 bg-white/[0.035] text-white/72 transition hover:border-[#cefff0]/14 hover:bg-white/7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16e0af]/30"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>

            <Link href="/" className="flex items-center gap-3 text-sm text-white/90 hover:opacity-90 transition">
              <img
                src={ASSETS.logoMark}
                alt="UNIDEX"
                width={40}
                height={40}
                className="h-10 w-10 rounded-full border border-[#c9ffe6]/16 bg-[#06211b] object-cover p-1"
              />
              <span
                className="text-[0.95rem] font-semibold uppercase tracking-[0.18em] xl:text-[1rem]"
                style={{ color: "var(--accent-muted)", fontFamily: "'Outfit', 'DM Sans', sans-serif" }}
              >
                UNIDEX
              </span>
            </Link>
          </div>

          {/* Center: primary nav (desktop only) */}
          <nav
            aria-label="Primary navigation"
            className="hidden min-w-0 items-center justify-center gap-2.5 lg:flex xl:gap-3.5 2xl:gap-4"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`${
                  item.label === "Pricing" ? "hidden xl:inline-flex" : "inline-flex"
                } whitespace-nowrap text-[0.77rem] text-white/52 transition hover:text-white/82 xl:text-[0.82rem] focus-visible:text-white/82 focus-visible:outline-none`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right: CTA */}
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.01))] px-3 py-2 text-[0.79rem] font-medium text-white/78 transition hover:border-[#cefff0]/14 hover:bg-white/4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16e0af]/30"
          >
            Start consultation
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </header>

      <SiteMap open={siteMapOpen} onClose={close} />
    </>
  );
}

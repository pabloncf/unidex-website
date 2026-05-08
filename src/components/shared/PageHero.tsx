import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
};

export default function PageHero({ eyebrow, title, description, children }: Props) {
  return (
    <div className="container pt-14 pb-10 sm:pt-20 sm:pb-14">
      <div className="max-w-[44rem]">
        <div
          className="text-[0.72rem] uppercase tracking-[0.28em]"
          style={{ color: "var(--accent-muted)" }}
        >
          {eyebrow}
        </div>
        <h1
          className="mt-5 text-[2.5rem] leading-[1.04] text-[#f5efe4] sm:text-[3rem] lg:text-[3.5rem]"
          style={{
            fontFamily: "'Outfit', 'DM Sans', sans-serif",
            letterSpacing: "var(--display-xl-tracking, -0.042em)",
            fontWeight: 500,
          }}
        >
          {title}
        </h1>
        <p className="mt-6 text-[0.9375rem] leading-8 text-white/60">{description}</p>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </div>
  );
}

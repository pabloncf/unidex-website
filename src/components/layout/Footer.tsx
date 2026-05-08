import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#030507] py-8">
      <div className="container flex flex-col gap-5 text-sm text-white/54 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-lg">
          <div className="text-[0.74rem] uppercase tracking-[0.24em] text-white/62">
            UNIDEX s.r.o.
          </div>
          <p className="mt-3 max-w-3xl text-[0.82rem] leading-7 text-white/44">
            Jeremiášova 2722/2bh, Stodůlky, 155 00 Prague 5. Registered in the company register
            maintained by the Municipal Court in Prague, Section C, File 163566. IČO 290 58 350.
            Basic capital contribution: 100 000 CZK.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-4 text-white/56">
          <Link href="/legal" className="text-[0.82rem] transition hover:text-white focus-visible:text-white focus-visible:outline-none">
            Legal
          </Link>
          <Link href="/about" className="text-[0.82rem] transition hover:text-white focus-visible:text-white focus-visible:outline-none">
            About
          </Link>
          <Link href="/contact" className="text-[0.82rem] transition hover:text-white focus-visible:text-white focus-visible:outline-none">
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
}

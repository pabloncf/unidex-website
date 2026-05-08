/**
 * Home page — composed entirely from extracted section components.
 * All data lives in src/data/home.ts.
 * All layout (header/footer) is injected by the router in App.tsx.
 */

import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Industries from "@/components/sections/Industries";
import Process from "@/components/sections/Process";
import CaseStudies from "@/components/sections/CaseStudies";
import ROICalculator from "@/components/sections/ROICalculator";
import Pricing from "@/components/sections/Pricing";
import Reviews from "@/components/sections/Reviews";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <Hero />
      <Services />
      <ROICalculator />
      <Industries />
      <Process />
      <CaseStudies />
      <Pricing />
      <Reviews />
      <Contact />
      <FAQ />
    </main>
  );
}

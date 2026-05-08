import PageHero from "@/components/shared/PageHero";

const SECTIONS = [
  {
    id: "company-information",
    title: "Company information",
    content: (
      <div className="space-y-3 text-sm leading-7 text-white/66">
        <p>
          <strong className="font-medium text-white/80">Registered name:</strong> UNIDEX s.r.o.
        </p>
        <p>
          <strong className="font-medium text-white/80">Registered address:</strong> Jeremiášova
          2722/2bh, Stodůlky, 155 00 Prague 5, Czech Republic
        </p>
        <p>
          <strong className="font-medium text-white/80">IČO:</strong> 290 58 350
        </p>
        <p>
          <strong className="font-medium text-white/80">Registry:</strong> Registered in the
          company register maintained by the Municipal Court in Prague, Section C, File 163566.
        </p>
        <p>
          <strong className="font-medium text-white/80">Basic capital contribution:</strong> 100 000
          CZK
        </p>
        <p>
          <strong className="font-medium text-white/80">Email:</strong>{" "}
          <a href="mailto:info@unidex.company" className="text-[#8fe6ce] hover:underline">
            info@unidex.company
          </a>
        </p>
      </div>
    ),
  },
  {
    id: "privacy",
    title: "Privacy",
    content: (
      <div className="space-y-4 text-sm leading-7 text-white/66">
        <p>
          This website does not use tracking cookies. We use Umami, a privacy-first analytics tool
          that does not collect personal data, does not use cookies, and does not share any
          information with third parties. Visitor data is aggregated and anonymised.
        </p>
        <p>
          If you submit a consultation request through this website, the information you provide is
          used solely to respond to your enquiry. We do not sell, share, or distribute contact
          information to third parties.
        </p>
        <p>
          To request deletion of any information you have provided, or to ask any question about how
          your data is handled, contact us directly at the address listed in the company information
          section above.
        </p>
      </div>
    ),
  },
  {
    id: "website-terms",
    title: "Website terms",
    content: (
      <div className="space-y-4 text-sm leading-7 text-white/66">
        <p>
          This website is provided for informational purposes only. The content describes UNIDEX
          s.r.o. services, case studies, and operating approach as accurately as possible, but does
          not constitute a contractual offer or guarantee of any specific outcome.
        </p>
        <p>
          Content may be updated or changed at any time without notice. Case study results reflect
          specific client engagements and should not be interpreted as guarantees for future
          engagements.
        </p>
        <p>
          This website and its content are governed by the laws of the Czech Republic. Any disputes
          arising from the use of this website are subject to the jurisdiction of the courts of the
          Czech Republic.
        </p>
      </div>
    ),
  },
];

export default function LegalPage() {
  return (
    <main id="main" tabIndex={-1}>
      <PageHero
        eyebrow="Legal"
        title="Company information, privacy, and terms."
        description="This page covers UNIDEX s.r.o. registration details, our approach to data privacy, and the terms governing use of this website."
      />

      <div className="container pb-14 sm:pb-20">
        <div className="space-y-4 max-w-3xl">
          {SECTIONS.map(({ id, title, content }) => (
            <section
              key={id}
              id={id}
              aria-labelledby={`${id}-heading`}
              className="rounded-[1.5rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.02))] p-6 sm:p-8"
            >
              <h2
                id={`${id}-heading`}
                className="text-xl text-[#f5efe4]"
                style={{
                  fontFamily: "'Outfit', 'DM Sans', sans-serif",
                  fontWeight: 500,
                }}
              >
                {title}
              </h2>
              <div className="mt-5">{content}</div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}

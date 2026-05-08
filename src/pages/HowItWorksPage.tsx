import { PROCESS_STEPS, FAQS } from "@/data/home";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import PageHero from "@/components/shared/PageHero";
import ContactCTA from "@/components/shared/ContactCTA";

const STEP_DETAILS: Record<string, string[]> = {
  "01": [
    "What the current workflow looks like end to end and where the most time is lost",
    "Which systems are involved, how they are connected, and where data is being re-entered manually",
    "The commercial cost of leaving the process unchanged — in time, headcount, or error rate",
    "Output: a shared understanding of the problem scope and a clear decision on whether to proceed",
  ],
  "02": [
    "Every step in the workflow is mapped, including edge cases and exception handling",
    "Failure points are identified — where the process breaks under volume or human error",
    "Decisions are made about what should be automated, what should be AI-assisted, and what should remain human-led",
    "Tool dependencies and integration constraints are documented",
    "Output: a detailed process map that drives the system design phase",
  ],
  "03": [
    "The implementation approach is defined — tools, architecture, integration points, and data flows",
    "Risk is framed clearly: what could break, how it would be detected, and how it would be recovered",
    "Scope is fixed before build begins so there are no surprises about what is and is not included",
    "A scope document is delivered that reflects operating reality rather than an idealised version",
    "Output: an agreed implementation plan with commercial framing and clear acceptance criteria",
  ],
  "04": [
    "The workflow is built against the agreed scope, with edge case handling built in from the start",
    "Testing covers the situations that actually show up in day-to-day use, not just the happy path",
    "Error handling, retry logic, and monitoring are implemented as part of the build, not as afterthoughts",
    "QA is conducted against real data where possible to surface issues before launch",
    "Output: a tested, documented system ready for live deployment",
  ],
  "05": [
    "The system is deployed to the live environment with a structured rollout plan",
    "The team that will use the automation receives a clear explanation of how it works and what to do when something unexpected happens",
    "Handoff documentation covers the workflow logic, monitoring setup, and escalation paths",
    "A short monitoring period follows launch to catch any edge cases that did not appear in testing",
    "Output: a live system with an informed team and a documented operating baseline",
  ],
  "06": [
    "Monitoring data identifies where the automation is working well and where volume or new edge cases are creating friction",
    "Adoption signals show whether the team is trusting the system or working around it, which surfaces hidden issues",
    "New constraints introduced by API changes, business growth, or tool updates are addressed before they cause failures",
    "The next highest-value automation opportunity is identified based on what the data shows after the first system is running",
    "Output: an iteratively improving automation layer that becomes more valuable over time rather than degrading",
  ],
};

export default function HowItWorksPage() {
  return (
    <main id="main" tabIndex={-1}>
      <PageHero
        eyebrow="How it works"
        title="A delivery structure that reduces uncertainty before anything goes live."
        description="Six steps from discovery to optimisation, built around commercial clarity at each stage. The process is designed to ensure the right thing gets built before any development investment is made."
      />

      {/* Process steps */}
      <section className="container pb-14 sm:pb-20" aria-labelledby="process-heading">
        <h2 className="sr-only" id="process-heading">
          Our process
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {PROCESS_STEPS.map((step) => {
            const bullets = STEP_DETAILS[step.number] ?? [];
            return (
              <article
                key={step.number}
                className="rounded-[1.8rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.02))] p-6 sm:p-7"
              >
                <div
                  className="text-[0.72rem] uppercase tracking-[0.28em]"
                  style={{ color: "var(--accent-muted)" }}
                >
                  Step {step.number}
                </div>
                <h3
                  className="mt-3 text-[1.4rem] leading-[1.1] text-[#f5efe4] sm:text-[1.6rem]"
                  style={{
                    fontFamily: "'Outfit', 'DM Sans', sans-serif",
                    letterSpacing: "var(--display-xl-tracking, -0.042em)",
                    fontWeight: 500,
                  }}
                >
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-white/66">{step.description}</p>
                {bullets.length > 0 && (
                  <ul className="mt-5 space-y-3" role="list">
                    {bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-[0.82rem] leading-6 text-white/56">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ background: "#16e0af" }}
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* FAQ */}
      <section className="container pb-14 sm:pb-20" aria-labelledby="faq-heading">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <div
              className="text-[0.72rem] uppercase tracking-[0.28em]"
              style={{ color: "var(--accent-muted)" }}
            >
              FAQ
            </div>
            <h2
              id="faq-heading"
              className="mt-5 text-[1.9rem] leading-[1.04] text-[#f5efe4] sm:text-[2.4rem]"
              style={{
                fontFamily: "'Outfit', 'DM Sans', sans-serif",
                letterSpacing: "var(--display-xl-tracking, -0.042em)",
                fontWeight: 500,
              }}
            >
              Most serious questions are about fit, complexity, and what happens after launch.
            </h2>
          </div>

          <Accordion type="single" collapsible className="space-y-3">
            {FAQS.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`faq-${index}`}
                className="rounded-[1.45rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.02))] px-5 transition-colors duration-200 hover:border-[#c8ffef]/18 hover:bg-[linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.025))]"
              >
                <AccordionTrigger className="text-left text-lg text-[#f5efe4] hover:no-underline focus-visible:outline-none">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-7 text-white/67">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <ContactCTA
        heading="Want to understand how this would apply to your workflow?"
        description="The discovery conversation is the first step. Share the operating context and we will return with a clear view of what the process looks like and where the most practical automation opportunity is."
      />
    </main>
  );
}

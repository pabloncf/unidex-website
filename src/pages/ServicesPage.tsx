import { Workflow, Compass, Database, Check } from "lucide-react";
import { SERVICE_TAGS } from "@/data/home";
import PageHero from "@/components/shared/PageHero";
import ContactCTA from "@/components/shared/ContactCTA";

const SERVICE_DETAILS = [
  {
    id: "workflow-automation",
    icon: Workflow,
    title: "Workflow automation",
    description:
      "Most operational friction lives in the handoffs — the moment when a task needs to move from one system, person, or department to another. These transitions are where information is lost, delays accumulate, and team capacity is consumed by coordination rather than execution. We replace this repetitive coordination with trigger-based systems that route data, send notifications, validate inputs, and log outcomes without requiring a person to manage each step. The result is not just a faster workflow. It is a more reliable one that behaves consistently regardless of who is working that day.",
    included: [
      "Trigger-based process flows",
      "Cross-system data routing",
      "Error handling and retry logic",
      "Monitoring and alerting",
      "Documentation and handoff",
    ],
  },
  {
    id: "process-design",
    icon: Compass,
    title: "Consulting and process design",
    description:
      "Automation built on a poorly understood process will automate the wrong thing at the wrong cost. Before any build work begins, we map the operating workflow in detail — identifying where value is being lost, where tooling dependencies create fragility, and where the highest-leverage intervention lies. This audit produces a practical implementation path with commercial framing, not a list of features to build. Some teams use the process design engagement on its own to gain clarity before committing to implementation. Others use it as the first phase of a larger build. Either way, the output is a scope document that reflects operating reality rather than an idealised version of it.",
    included: [
      "Operating workflow audit",
      "Bottleneck mapping",
      "Tool dependency review",
      "Commercial scope definition",
      "Implementation roadmap",
    ],
  },
  {
    id: "data-ai-systems",
    icon: Database,
    title: "Data and AI systems",
    description:
      "Data work becomes a liability when the pipelines are fragile, the reporting layer is disconnected from source systems, or AI-assisted decisions are not structured enough to be trusted. We build CRM logic, ETL pipelines, and AI-assisted classification and evaluation workflows that are connected to real operating outputs rather than proof-of-concept demos. The architecture is designed to remain stable as volume increases, APIs change, and the business's reporting requirements evolve. We also handle the integration architecture that makes these systems legible to the teams using them, not just the engineers who built them.",
    included: [
      "CRM and data pipeline design",
      "Scheduled ETL workflows",
      "AI-assisted classification and evaluation",
      "Reporting layer automation",
      "API and integration architecture",
    ],
  },
];

export default function ServicesPage() {
  return (
    <main id="main" tabIndex={-1}>
      <PageHero
        eyebrow="Services"
        title="Workflow automation, process design, and data systems built for operational teams."
        description="Every engagement begins with the workflow that is creating the most friction. We audit the process, identify the highest-value opportunity, and build systems that reduce the operational cost of running the business day to day."
      />

      {/* Service detail sections */}
      <div className="container pb-14 sm:pb-20">
        <div className="space-y-10">
          {SERVICE_DETAILS.map(({ id, icon: Icon, title, description, included }) => (
            <article
              key={id}
              id={id}
              className="rounded-[1.8rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.02))] p-6 sm:p-8 lg:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-[1fr_0.38fr]">
                {/* Left: description */}
                <div>
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/12 bg-white/6"
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5" style={{ color: "#bbffe8" }} />
                  </div>
                  <h2
                    className="mt-5 text-[1.7rem] leading-[1.1] text-[#f5efe4] sm:text-[2rem]"
                    style={{
                      fontFamily: "'Outfit', 'DM Sans', sans-serif",
                      letterSpacing: "var(--display-xl-tracking, -0.042em)",
                      fontWeight: 500,
                    }}
                  >
                    {title}
                  </h2>
                  <p className="mt-5 text-sm leading-8 text-white/66">{description}</p>
                </div>

                {/* Right: what's included */}
                <div className="rounded-[1.4rem] border border-white/8 bg-white/[0.03] p-5 sm:p-6 lg:self-start">
                  <div
                    className="text-[0.68rem] uppercase tracking-[0.24em]"
                    style={{ color: "var(--accent-muted)" }}
                  >
                    What's included
                  </div>
                  <ul className="mt-4 space-y-3" role="list">
                    {included.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-white/72">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: "#bff6e6" }}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Service tags */}
      <section className="container pb-14 sm:pb-20" aria-labelledby="tags-heading">
        <div className="rounded-[1.8rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.02))] p-6 sm:p-8">
          <div
            className="text-[0.72rem] uppercase tracking-[0.28em]"
            style={{ color: "var(--accent-muted)" }}
          >
            Operating areas
          </div>
          <h2
            id="tags-heading"
            className="mt-4 text-xl text-[#f5efe4] sm:text-2xl"
            style={{
              fontFamily: "'Outfit', 'DM Sans', sans-serif",
              fontWeight: 500,
            }}
          >
            Automation across the functions where friction compounds fastest
          </h2>
          <div className="mt-6 flex flex-wrap gap-2.5" role="list" aria-label="Service areas">
            {SERVICE_TAGS.map((tag) => (
              <div
                key={tag}
                role="listitem"
                className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-[0.82rem] text-white/72"
              >
                {tag}
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA
        heading="Ready to define the scope of the right automation?"
        description="We start with a structured conversation about the operating problem — not a general enquiry form. Share the workflow and we will return with a clear recommendation."
      />
    </main>
  );
}

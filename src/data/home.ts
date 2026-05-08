import type { LucideIcon } from "lucide-react";
import {
  Workflow,
  Compass,
  Database,
  Building2,
  BriefcaseBusiness,
  ShieldCheck,
  MessageSquareText,
  Bot,
  ChartNoAxesCombined,
} from "lucide-react";

// ── Media assets ────────────────────────────────────────────
export const ASSETS = {
  heroVideo:
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663327022880/6B9mBquhtafM6jyBYNkfen/unidex-hero-background-video_e723308d.mp4",
  logoMark:
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663327022880/6B9mBquhtafM6jyBYNkfen/midlogoicon_469fa1ff.png",
  servicesBackground:
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663327022880/6B9mBquhtafM6jyBYNkfen/automation-services-lightfield-soft-GsqXCqHukcB7PKTym6cigv.webp",
} as const;

// ── Services ─────────────────────────────────────────────────
export type ServiceEntry = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const SERVICES: ServiceEntry[] = [
  {
    icon: Workflow,
    title: "Workflow automation",
    description:
      "We replace repetitive coordination with structured systems across delivery, finance, customer operations, and internal execution.",
  },
  {
    icon: Compass,
    title: "Consulting and process design",
    description:
      "We clarify the operating bottleneck first, then map a build path that is tied to commercial value rather than tooling noise.",
  },
  {
    icon: Database,
    title: "Data and AI systems",
    description:
      "We connect CRM logic, reporting layers, document flows, and AI-assisted decisions without making the operating model fragile.",
  },
];

export const SERVICE_TAGS = [
  "CRM operations",
  "Finance workflows",
  "Reporting automation",
  "Customer communication",
  "Internal delivery",
  "AI-assisted evaluation",
] as const;

// ── Industries ───────────────────────────────────────────────
export type IndustryCard = {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
};

export const INDUSTRIES: IndustryCard[] = [
  {
    icon: Building2,
    title: "Hospitality",
    description:
      "Bookings, staffing, restaurant operations, notifications, and financial visibility for multi-property teams.",
    href: "/industries/hospitality",
  },
  {
    icon: BriefcaseBusiness,
    title: "B2B SaaS",
    description:
      "Lead qualification, CRM hygiene, onboarding flows, pipeline routing, and internal reporting systems.",
    href: "/industries/saas",
  },
  {
    icon: ShieldCheck,
    title: "Fintech",
    description:
      "Billing lifecycles, reconciliation, release workflows, payment routing, and compliance-sensitive operating logic.",
    href: "/industries/fintech",
  },
  {
    icon: MessageSquareText,
    title: "E-commerce",
    description:
      "Messaging automation, order validation, reminders, payment follow-up, and customer communication across channels.",
    href: "/industries/ecommerce",
  },
  {
    icon: Bot,
    title: "HR and recruitment",
    description:
      "Candidate screening, structured evaluation, document analysis, and recruiter-ready comparison workflows.",
    href: "/industries/hr",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Agencies and reporting teams",
    description:
      "Recurring client reporting, campaign operations, dashboard delivery, and QA-heavy data workflows that need cleaner coordination.",
    href: "/industries/agencies-reporting",
  },
];

// ── Process steps ─────────────────────────────────────────────
export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We clarify the workflow, the current friction, the systems involved, and the commercial cost of leaving the process manual.",
  },
  {
    number: "02",
    title: "Process audit",
    description:
      "We map the flow in detail, identify failure points, and decide what should be automated, assisted, or intentionally remain human-led.",
  },
  {
    number: "03",
    title: "System design",
    description:
      "You receive a practical implementation path, risk framing, and a scope that matches the operating reality of the business.",
  },
  {
    number: "04",
    title: "Build and QA",
    description:
      "We implement the workflow, handle edge cases, and test for the situations that actually show up in day-to-day use.",
  },
  {
    number: "05",
    title: "Launch",
    description:
      "The system is introduced with operational clarity so the team understands how it works and where it fits.",
  },
  {
    number: "06",
    title: "Optimization",
    description:
      "We refine the automation based on adoption, new constraints, and the next highest-value opportunity.",
  },
];

// ── Case studies ──────────────────────────────────────────────
export type CaseStudy = {
  title: string;
  industry: string;
  result: string;
  summary: string;
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    title: "AI-powered CRM sales automation",
    industry: "B2B SaaS / Sales Operations",
    result: "35% lower sales workload",
    summary:
      "Lead review, qualification, routing, CRM enrichment, and immediate alerts were unified into one dependable revenue-ops workflow.",
  },
  {
    title: "Multi-channel communication bot suite",
    industry: "E-commerce / Retail",
    result: "90% less service handling",
    summary:
      "Telegram, WhatsApp, order validation, reminders, and lead detection were coordinated across a single automation layer.",
  },
  {
    title: "Enterprise reporting pipeline",
    industry: "AdTech / Digital Marketing",
    result: "Manual reporting eliminated",
    summary:
      "Data warehouse pipelines, scheduled processing, and automated dashboards replaced repetitive analyst reporting work.",
  },
  {
    title: "Billing and payment automation",
    industry: "Fintech / B2B",
    result: "40% lower finance ops cost",
    summary:
      "Invoice generation, reconciliation, payment processing, and compliance reporting moved into a more resilient lifecycle.",
  },
  {
    title: "Hotel and restaurant operations platform",
    industry: "Hospitality / Operations",
    result: "Spreadsheet coordination removed",
    summary:
      "Bookings, staffing, restaurant workflows, financial tracking, and notifications were brought into one operating system.",
  },
  {
    title: "AI candidate screening platform",
    industry: "HR / Recruitment",
    result: "80%+ faster screening",
    summary:
      "First-round interviews, structured evaluation, and recruiter-ready summaries accelerated hiring without adding headcount.",
  },
];

// ── FAQ ───────────────────────────────────────────────────────
export type FAQ = {
  question: string;
  answer: string;
};

export const FAQS: FAQ[] = [
  {
    question: "What kind of company is the strongest fit?",
    answer:
      "The strongest fit is usually a business already carrying repeated operational work across sales, service, finance, recruitment, or reporting. If your team keeps retyping information, validating the same inputs, or chasing follow-ups every week, there is likely a meaningful automation opportunity.",
  },
  {
    question: "Do you start with strategy or implementation?",
    answer:
      "Either can work, but strategy is often the better starting point when the workflow is still unclear. In those situations we audit the process first, define the highest-value opportunity, and then decide what should actually be built.",
  },
  {
    question: "What does support look like after launch?",
    answer:
      "Support usually covers monitoring, platform changes, bug fixing, API maintenance, and iterative expansion. The strongest results come when automation is treated as an operating layer that improves over time.",
  },
  {
    question: "Can UNIDEX work with existing tools?",
    answer:
      "Yes. Most engagements begin with the current stack, whether that means CRM software, billing tools, spreadsheets, communication platforms, or internal systems. The objective is not to replace everything. It is to make the operating flow more dependable.",
  },
];

// ── Pricing ───────────────────────────────────────────────────
export type PricingPlan = {
  name: string;
  price: string;
  detail: string;
  highlights: string[];
  featured?: boolean;
};

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Starter System",
    price: "€1,000–€2,000",
    detail:
      "A clearly defined first automation for a team that needs one system delivered cleanly and without ambiguity.",
    highlights: ["One clearly defined automation", "Delivered, tested, documented"],
  },
  {
    name: "Business System",
    price: "€2,000–€5,000",
    detail:
      "A more substantial workflow build for teams that need multiple steps, integrations, and stronger reliability in day-to-day operations.",
    highlights: ["Multi-step automation", "Integrations (APIs, CRM, etc.)", "Error handling + reliability"],
    featured: true,
  },
  {
    name: "Advanced / Custom Systems",
    price: "€5,000+",
    detail:
      "Business-critical systems work for companies connecting several workflows where responsibility, resilience, and scalability matter from the start.",
    highlights: ["Business-critical workflows", "Multiple systems connected", "High responsibility + scalability"],
  },
];

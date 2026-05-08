export type IndustryAutomation = {
  title: string;
  description: string;
};

export type IndustryDetail = {
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  automations: IndustryAutomation[];
  outcomes: string[];
};

export const INDUSTRY_DETAILS: IndustryDetail[] = [
  {
    slug: "hospitality",
    eyebrow: "Hospitality",
    title: "Operations that run without constant coordination overhead.",
    description:
      "Hospitality operations carry a high volume of time-sensitive coordination — bookings, staffing, restaurant workflows, financial tracking, and guest communication. When these are managed manually across spreadsheets, messaging apps, and disconnected systems, the operational cost is real. UNIDEX builds the automation layer that connects these flows so property teams spend less time chasing status updates and more time running the business.",
    automations: [
      {
        title: "Booking and reservation management",
        description:
          "Automated confirmation, modification, and cancellation flows across booking channels. Availability updates, deposit triggers, and pre-arrival communication are handled without manual intervention at each step.",
      },
      {
        title: "Staffing and scheduling workflows",
        description:
          "Shift coordination, availability collection, and schedule distribution automated across the team. Notifications go out on time, changes are tracked, and the operational log is maintained without coordinator overhead.",
      },
      {
        title: "Restaurant and F&B operations",
        description:
          "Table reservation flows, pre-order collection, dietary flag routing, and end-of-service reporting connected into a single operating system. Kitchen and front-of-house coordination becomes structured rather than reactive.",
      },
      {
        title: "Financial tracking and reconciliation",
        description:
          "Revenue consolidation across accommodation, dining, and ancillary services. Daily close reporting, variance tracking, and end-of-period reconciliation handled automatically rather than assembled by hand each morning.",
      },
      {
        title: "Guest communication and notifications",
        description:
          "Pre-arrival instructions, check-in details, upsell sequences, and post-stay follow-up delivered through the right channel at the right time. Personalisation at scale without adding service staff.",
      },
      {
        title: "Multi-property operational visibility",
        description:
          "Consolidated dashboards pulling live data across properties. Management has a single view of occupancy, revenue, staffing, and guest satisfaction rather than chasing reports from each location separately.",
      },
    ],
    outcomes: [
      "Spreadsheet coordination replaced with a connected operating system",
      "Booking confirmation time reduced from hours to seconds",
      "Staffing communication overhead removed from the operations team",
      "Financial reporting consolidated across properties without manual assembly",
      "Guest communication delivered at the right moment without manual triggers",
      "Management visibility improved across all operational areas simultaneously",
    ],
  },
  {
    slug: "saas",
    eyebrow: "B2B SaaS",
    title: "Revenue operations that move at the pace of the pipeline.",
    description:
      "B2B SaaS companies generate a high volume of repetitive sales, onboarding, and reporting work that compounds as the business scales. Lead qualification, CRM hygiene, onboarding sequences, and pipeline reporting are all areas where manual execution creates avoidable lag and inconsistency. UNIDEX builds the operational infrastructure that keeps revenue workflows running cleanly without adding headcount to manage them.",
    automations: [
      {
        title: "Lead qualification and routing",
        description:
          "Inbound leads scored, classified, and routed to the right owner based on company size, industry, intent signal, and fit criteria. Sales reps receive enriched leads with context rather than raw form submissions.",
      },
      {
        title: "CRM hygiene and enrichment",
        description:
          "Contact and company records kept accurate and complete through automated enrichment, deduplication, and field normalisation. The CRM reflects current pipeline reality without requiring manual cleanup cycles.",
      },
      {
        title: "Onboarding workflow automation",
        description:
          "Customer onboarding sequences triggered at the right moment — provisioning, welcome communication, setup guides, check-in messages, and success milestones delivered without project-managing each new account.",
      },
      {
        title: "Pipeline reporting and alerts",
        description:
          "Weekly pipeline summaries, stage movement alerts, and churn risk signals delivered to the right person automatically. Leadership and sales management have the data they need without running manual reports.",
      },
      {
        title: "Renewal and expansion tracking",
        description:
          "Renewal windows tracked, outreach triggered at the right point in the contract cycle, and expansion signals surfaced from product usage data. Revenue retention becomes a structured workflow rather than a calendar reminder.",
      },
      {
        title: "Internal delivery and handoff workflows",
        description:
          "Handoffs between sales, implementation, and success teams structured through automated task creation, notification, and document routing. Context travels with the customer rather than being reconstructed at each transition.",
      },
    ],
    outcomes: [
      "35% reduction in sales team coordination workload",
      "Lead response time reduced from hours to minutes through automated routing",
      "CRM accuracy maintained without manual hygiene cycles",
      "Onboarding completion rate improved through structured sequencing",
      "Renewal risk identified earlier through automated usage signal monitoring",
      "Pipeline reporting delivered without analyst involvement",
    ],
  },
  {
    slug: "fintech",
    eyebrow: "Fintech",
    title: "Billing, compliance, and payment operations built for reliability.",
    description:
      "Fintech operations carry precision requirements that most industries do not. Billing lifecycle management, payment reconciliation, compliance reporting, and API-connected transaction flows all need to work correctly the first time and every time. UNIDEX builds automation that handles this execution layer with the error handling, audit logging, and resilience that financial operations demand.",
    automations: [
      {
        title: "Billing lifecycle automation",
        description:
          "Invoice generation, delivery, payment tracking, and follow-up structured into a dependable lifecycle. Late payment triggers, dunning sequences, and payment confirmation all handled without manual intervention at each stage.",
      },
      {
        title: "Reconciliation and close workflows",
        description:
          "Transaction matching, variance flagging, and end-of-period close reporting automated across payment channels. Finance teams spend time reviewing exceptions rather than assembling the data to find them.",
      },
      {
        title: "Compliance and audit reporting",
        description:
          "Regulatory reporting requirements met through structured data collection, transformation, and scheduled delivery. Audit trails maintained automatically so compliance review does not require reconstructing history.",
      },
      {
        title: "Payment channel consolidation",
        description:
          "Multiple payment methods, e-wallet integrations, and terminal routes unified into a single operational layer. Reporting, monitoring, and exception handling managed from one place regardless of channel.",
      },
      {
        title: "Loan and credit workflow automation",
        description:
          "Application intake, scoring signal aggregation, approval routing, and disbursement confirmation handled through structured workflows. Processing time reduced from days to minutes without removing human decision points where they matter.",
      },
      {
        title: "API integration and transaction architecture",
        description:
          "External service connections, transaction history aggregation, and cross-system data flows designed for reliability at volume. The integration layer performs consistently under load rather than degrading as transaction count grows.",
      },
    ],
    outcomes: [
      "40% reduction in finance operations cost through lifecycle automation",
      "Reconciliation time reduced from hours to minutes",
      "Compliance reporting delivered on schedule without manual assembly",
      "Loan processing time reduced from days to minutes",
      "Payment channel complexity consolidated into a single operating view",
      "Finance team capacity freed for analysis rather than data assembly",
    ],
  },
  {
    slug: "ecommerce",
    eyebrow: "E-commerce",
    title: "Customer communication and order operations that scale with volume.",
    description:
      "E-commerce operations generate customer communication volume that compounds quickly — order confirmations, payment follow-up, shipping updates, returns, and service queries across multiple channels. When these are handled manually or through disconnected tools, quality drops and team capacity becomes the constraint. UNIDEX builds the automation layer that handles this communication at scale without requiring proportional headcount growth.",
    automations: [
      {
        title: "Multi-channel messaging automation",
        description:
          "Customer communication across Telegram, WhatsApp, email, and SMS structured through a single automation layer. Message routing, response sequencing, and escalation paths managed without manual coordination between channels.",
      },
      {
        title: "Order validation and confirmation",
        description:
          "Order intake, inventory validation, payment confirmation, and dispatch notification handled through connected workflows. The customer journey from order to delivery is managed without manual checkpoints at each stage.",
      },
      {
        title: "Payment follow-up and recovery",
        description:
          "Abandoned cart sequences, failed payment recovery, and outstanding balance reminders delivered at the right time through the right channel. Revenue recovery becomes a structured process rather than a manual follow-up task.",
      },
      {
        title: "Returns and service query handling",
        description:
          "Return requests, exchange workflows, and common service queries handled through structured automation. Resolution time reduced and team capacity preserved for complex cases that require genuine human judgment.",
      },
      {
        title: "Lead detection and qualification",
        description:
          "High-intent signals identified from browsing, messaging, and purchase behaviour. Qualified leads routed to the sales team with context rather than being lost in undifferentiated inbound volume.",
      },
      {
        title: "Customer reactivation and retention",
        description:
          "Lapsed customer reactivation sequences, loyalty programme triggers, and post-purchase follow-up delivered automatically. Retention workflows run without requiring the team to manually identify and contact each customer segment.",
      },
    ],
    outcomes: [
      "90% reduction in manual service handling through message automation",
      "Order confirmation and dispatch communication handled without team input",
      "Payment recovery rate improved through structured follow-up sequencing",
      "Returns processing time reduced through automated intake and routing",
      "Customer communication quality maintained at scale without additional headcount",
      "Lead detection improved through automated signal monitoring across channels",
    ],
  },
  {
    slug: "hr",
    eyebrow: "HR and Recruitment",
    title: "Screening and evaluation that keeps pace with hiring volume.",
    description:
      "Recruitment operations carry a significant administrative burden — CV review, candidate screening, interview coordination, evaluation consolidation, and communication management across dozens or hundreds of applications per role. When this work is done manually, hiring timelines stretch and recruiter capacity becomes the bottleneck. UNIDEX builds the automation layer that handles first-round evaluation, structured assessment, and recruiter-ready output without removing human judgment from the decisions that matter.",
    automations: [
      {
        title: "CV parsing and initial screening",
        description:
          "Application intake, CV parsing, and initial screening criteria applied automatically across all applications. Recruiters receive a filtered shortlist with relevant data extracted rather than reviewing every application from scratch.",
      },
      {
        title: "AI-assisted candidate evaluation",
        description:
          "First-round evaluation structured through AI-assisted analysis of application materials, video interviews, and assessment responses. Evaluation criteria applied consistently across all candidates with structured output delivered to the recruiter.",
      },
      {
        title: "Interview scheduling and coordination",
        description:
          "Interview slots offered, confirmed, and calendar-updated without back-and-forth coordination. Reminders sent automatically, no-show follow-up handled, and reschedule requests managed through structured workflows.",
      },
      {
        title: "Structured evaluation and comparison",
        description:
          "Candidate evaluation consolidated into recruiter-ready comparison views. Strengths, weaknesses, and fit signals summarised against role criteria so hiring decisions are made with complete information rather than fragmented notes.",
      },
      {
        title: "Candidate communication management",
        description:
          "Status updates, rejection communications, offer letters, and onboarding preparation delivered through automated sequences. Every candidate receives a professional experience regardless of volume, without requiring individual recruiter attention at each step.",
      },
      {
        title: "Hiring data and pipeline reporting",
        description:
          "Time-to-hire, source quality, pipeline conversion, and offer acceptance tracked automatically. Recruiting leadership has the operational data to identify where the process slows down and what is driving the best outcomes.",
      },
    ],
    outcomes: [
      "80%+ faster first-round screening through structured AI-assisted evaluation",
      "Recruiter capacity freed from administrative tasks to focus on candidate relationships",
      "Evaluation consistency improved across all applications",
      "Interview coordination overhead removed through automated scheduling",
      "Candidate communication delivered professionally at scale",
      "Hiring pipeline visibility improved through automated reporting",
    ],
  },
  {
    slug: "agencies-reporting",
    eyebrow: "Agencies and Reporting Teams",
    title: "Reporting operations that run without analyst bottlenecks.",
    description:
      "Agencies and reporting teams produce recurring client deliverables at high volume — dashboard updates, performance reports, campaign summaries, and data quality reviews. When these are assembled manually from multiple data sources, the time cost is significant and error risk is high. UNIDEX builds the automation layer that handles data collection, transformation, and delivery so the team's time is spent on analysis and client relationships rather than data assembly.",
    automations: [
      {
        title: "Scheduled reporting pipelines",
        description:
          "Weekly, monthly, and quarterly reports assembled and delivered automatically from connected data sources. The reporting cycle runs on schedule without requiring an analyst to pull, clean, and format data for each client each time.",
      },
      {
        title: "Data warehouse and ETL workflows",
        description:
          "Data extracted from multiple sources, transformed to a consistent structure, and loaded into the reporting layer on a reliable schedule. The data foundation remains current without manual pipeline management.",
      },
      {
        title: "Dashboard automation and delivery",
        description:
          "Client dashboards populated from live data sources and delivered through the right channel at the right cadence. Dashboard maintenance becomes a monitoring task rather than a recurring manual rebuild.",
      },
      {
        title: "Campaign performance reporting",
        description:
          "Ad platform, analytics, and CRM data consolidated into campaign performance views. Cross-channel attribution, spend efficiency, and outcome metrics assembled automatically so the team focuses on the story rather than the data.",
      },
      {
        title: "Data quality and QA workflows",
        description:
          "Automated checks for missing data, anomalous values, and consistency failures across reporting inputs. Quality issues flagged before they reach the client rather than discovered after delivery.",
      },
      {
        title: "Client communication and delivery workflows",
        description:
          "Report delivery, approval requests, revision tracking, and client communication structured through automated workflows. Account management overhead reduced so the team handles more clients without adding coordination capacity.",
      },
    ],
    outcomes: [
      "Manual reporting work eliminated through scheduled pipeline automation",
      "Data assembly time reduced from hours to minutes per reporting cycle",
      "Report delivery reliability improved — deadlines met without last-minute effort",
      "Data quality issues identified before delivery rather than after",
      "Agency capacity to handle additional clients increased without adding headcount",
      "Client communication structured and delivered on schedule automatically",
    ],
  },
];

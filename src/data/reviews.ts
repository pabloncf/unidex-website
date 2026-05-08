export type ReviewVariant = "compact" | "standard" | "detailed";
export type LogoTheme = "light" | "dark";

export type ReviewEntry = {
  company: string;
  logo: string;
  quote: string;
  metric?: string;
  variant: ReviewVariant;
  logoTheme?: LogoTheme;
};

export const allReviews: ReviewEntry[] = [
  {
    company: "FEConnect",
    logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663327022880/6B9mBquhtafM6jyBYNkfen/FEConnect_ae24fd40.png",
    metric: "40% lower finance operations cost",
    variant: "detailed",
    quote:
      "The billing module brought real structure to our payments operation. Automating the client lifecycle from invoicing through compliance reduced finance operations costs by 40%. Just as importantly, the system became stable enough for the team to trust it day to day instead of checking every edge case manually.",
  },
  {
    company: "BTB Bank",
    logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663327022880/6B9mBquhtafM6jyBYNkfen/BTB_Bank_5a673f5a.jpg",
    metric: "Loan handling reduced from days to minutes",
    variant: "detailed",
    quote:
      "The microlending backend changed the pace of the process for us. Loan application handling moved from a workflow that took days to one measured in minutes, and the API layer made transaction history, scoring signals, and external services much easier to connect into one operational flow.",
  },
  {
    company: "Bakai Bank",
    logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663327022880/6B9mBquhtafM6jyBYNkfen/Bakai_Bank_c58f740d.png",
    metric: "High-load payment workflows made easier to manage",
    variant: "standard",
    quote:
      "The payment microservices work gave us a more dependable core for mobile banking payments and transfers.",
  },
  {
    company: "Baylik Finance",
    logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663327022880/6B9mBquhtafM6jyBYNkfen/VLMV3c47h5Hr_f7fb1c5d.jpg",
    metric: "10+ repayment channels unified",
    variant: "standard",
    quote:
      "They removed a lot of channel complexity for us. More than 10 e-wallet and payment-terminal routes were consolidated into one repayment flow with a shared dashboard, so monitoring became much easier to follow.",
  },
  {
    company: "Mashina.kg",
    logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663327022880/6B9mBquhtafM6jyBYNkfen/Mashina.kg_83046564.jpg",
    metric: "4× advertising revenue growth",
    variant: "detailed",
    quote:
      "The refactor was not just technical cleanup. It supported a classifieds platform inside an ecosystem serving more than 1 million combined users, and the rebuilt advertising engine helped push ad revenue up by 4× while also creating room for auto-loan issuance tied directly to the marketplace.",
  },
  {
    company: "House.kg",
    logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663327022880/6B9mBquhtafM6jyBYNkfen/House.kg_c8f10cd6.png",
    metric: "Property discovery linked with lending workflows",
    variant: "standard",
    quote:
      "The work modernized the platform without forcing a complete operational reset. Property discovery and lending workflows could finally work together instead of behaving like two separate products.",
  },
  {
    company: "Bazar.kg",
    logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663327022880/6B9mBquhtafM6jyBYNkfen/Bazar.kg_6fb85529.png",
    metric: "4× ad revenue across the portfolio",
    variant: "compact",
    quote:
      "The refactor gave the platform a cleaner base, and the advertising improvements translated into a 4× revenue lift across the portfolio.",
  },
  {
    company: "O! Telecom",
    logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663327022880/6B9mBquhtafM6jyBYNkfen/O__Telecom_ef484719.png",
    metric: "Support search became more useful for real queries",
    variant: "standard",
    quote:
      "The semantic search and chatbot work made self-service more practical. Customers could search with natural language, imperfect wording, and typo-heavy inputs, and still get useful support answers instead of dead ends.",
  },
  {
    company: "meiman.kg",
    logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663327022880/6B9mBquhtafM6jyBYNkfen/gZoOjK3bSpdV_c3e237e8.jpg",
    metric: "8-language operations managed in one system",
    variant: "detailed",
    quote:
      "The admin and CRM work covered much more than a back office refresh. Booking workflows, financial tracking, real-time chat, reporting, and an eight-language interface were brought into one system, which made the platform far easier to operate across multiple teams and daily tasks.",
  },
  {
    company: "Mad Devs",
    logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663327022880/6B9mBquhtafM6jyBYNkfen/Mad_Devs_3d92b9e3.png",
    metric: "Scheduled reporting replaced recurring manual work",
    variant: "compact",
    quote:
      "The ETL setup tightened reporting discipline quickly. Scheduled pipelines replaced recurring manual reporting work, and the surrounding integrations made weekly delivery much more reliable.",
  },
  {
    company: "Enji.ai",
    logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663327022880/6B9mBquhtafM6jyBYNkfen/Enji_ai_d86e37e9.png",
    metric: "4 client companies connected through scheduled ETL",
    variant: "standard",
    quote:
      "Connecting four client companies into scheduled ETL pipelines gave us a dependable data foundation. Manual reporting overhead dropped, and automated data exchange stopped being an exception.",
  },
  {
    company: "SkynetAI",
    logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663327022880/6B9mBquhtafM6jyBYNkfen/SkynetAI_0f30084c.png",
    metric: "40% faster calculations across 100K+ monthly transactions",
    variant: "detailed",
    quote:
      "The architecture was designed for volume rather than presentation. Handling more than 100,000 financial transactions per month while cutting calculation time by around 40% gave the platform enough breathing room to scale its bonus and turnover logic without becoming fragile.",
  },
  {
    company: "Loyo & Bondar",
    logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663327022880/6B9mBquhtafM6jyBYNkfen/Loyo___Bondar_c1f52edd.webp",
    metric: "3× faster primary request processing",
    variant: "detailed",
    quote:
      "The automation system improved both speed and clarity. Primary request processing became 3× faster, management recovered about five hours per week through meeting summarization, and moving the logic from no-code into FastAPI and PostgreSQL removed the data-loss issues we had been dealing with.",
  },
  {
    company: "Kyrgyz Temir Zholu",
    logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663327022880/6B9mBquhtafM6jyBYNkfen/Kyrgyz_Temir_Zholu_220f3bf0.png",
    metric: "Legacy passenger services modernized on a more stable production base",
    variant: "standard",
    quote:
      "This was strong infrastructure work. The modernization of legacy digital services for the Bishkek–Balykchy passenger direction gave the team a more stable production foundation, which is exactly the part passengers feel later even if they never see it directly.",
  },
  {
    company: "UpTrade",
    logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663327022880/6B9mBquhtafM6jyBYNkfen/UpTrade_deea1eec.png",
    metric: "200+ spiders maintained in one resilient scraping operation",
    variant: "compact",
    logoTheme: "dark",
    quote:
      "The scraping setup was unusually resilient. Supporting 200+ spiders, dynamic rendering, and protected sources gave us a collection pipeline that kept operating at scale instead of breaking every time a source toughened its defenses. That consistency mattered more than any headline metric because the system was expected to keep collecting even when targets changed their behavior.",
  },
];

export const featuredReviews: ReviewEntry[] = allReviews.filter((review) =>
  ["FEConnect", "Mashina.kg", "Loyo & Bondar"].includes(review.company),
);

export type NavItem = {
  label: string;
  href: string;
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Reviews", href: "/reviews" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
];

export type SiteMapNode = {
  label: string;
  href: string;
  children?: SiteMapNode[];
};

export const SITE_MAP: SiteMapNode[] = [
  {
    label: "Home",
    href: "/",
    children: [
      { label: "Services", href: "/services" },
      {
        label: "Industries",
        href: "/industries",
        children: [
          { label: "Hospitality", href: "/industries/hospitality" },
          { label: "B2B SaaS", href: "/industries/saas" },
          { label: "Fintech", href: "/industries/fintech" },
          { label: "E-commerce", href: "/industries/ecommerce" },
          { label: "HR & Recruitment", href: "/industries/hr" },
          { label: "Agencies & Reporting", href: "/industries/agencies-reporting" },
        ],
      },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Reviews", href: "/reviews" },
      { label: "How It Works", href: "/how-it-works" },
      { label: "Pricing", href: "/pricing" },
      { label: "About", href: "/about" },
      { label: "Resources", href: "/resources" },
      { label: "Contact", href: "/contact" },
      { label: "Blog", href: "/blog" },
      { label: "Legal", href: "/legal" },
    ],
  },
];

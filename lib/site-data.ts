import {
  Boxes,
  BriefcaseBusiness,
  Calculator,
  CheckCircle2,
  Code2,
  FileCheck2,
  FileText,
  Headphones,
  LifeBuoy,
  LockKeyhole,
  MessageCircle,
  Network,
  PhoneCall,
  Rocket,
  ShieldCheck,
  Users2,
  Zap,
} from "lucide-react";

export const navItems = [
  { label: "Home", href: "/#home" },
  { label: "Software", href: "/#software" },
  { label: "Tax Filing", href: "/#tax" },
  { label: "Accounting", href: "/#accounting" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export const landingSections = [
  {
    id: "software",
    eyebrow: "Software",
    title: "Custom software built around your business workflow.",
    description:
      "We design and develop secure web apps, dashboards, portals, integrations, and automation tools that help teams work faster with cleaner systems.",
    href: "/software",
    linkLabel: "View Software Details",
    icon: Code2,
    highlights: ["Business web apps", "Dashboards and portals", "API integrations"],
  },
  {
    id: "tax",
    eyebrow: "Tax Filing",
    title: "Tax filing services for individuals and businesses.",
    description:
      "Our tax support helps clients prepare, organize, and file returns with clear documentation, practical guidance, and reliable follow-through.",
    href: "/tax",
    linkLabel: "View Tax Services",
    icon: FileCheck2,
    highlights: ["Return preparation", "Document review", "Filing support"],
  },
  {
    id: "accounting",
    eyebrow: "Accounting",
    title: "Accounting services that keep your records clear.",
    description:
      "We support bookkeeping, reconciliations, reports, payroll coordination, and monthly accounting so business owners can make better financial decisions.",
    href: "/accounting",
    linkLabel: "View Accounting Services",
    icon: Calculator,
    highlights: ["Bookkeeping", "Monthly reports", "Account reconciliation"],
  },
];

export const serviceDetails = {
  software: {
    eyebrow: "Software Solutions",
    title: "Software development services for modern business operations.",
    summary:
      "Kaixen builds practical software that removes manual work, connects departments, and gives leadership reliable visibility into daily operations.",
    icon: Code2,
    heroImage: "/images/kaizen-global-tech.svg",
    overview:
      "From customer portals and internal dashboards to SaaS platforms and integrations, our team plans, designs, develops, tests, and supports systems that match real business workflows.",
    services: [
      "Custom web application development",
      "Business dashboards and admin panels",
      "CRM, ERP, and workflow automation",
      "API integrations and third-party system connections",
      "Database design, reporting, and analytics modules",
      "Maintenance, upgrades, and long-term technical support",
    ],
    process: [
      "Requirement discovery and workflow mapping",
      "UI planning, development, and quality testing",
      "Deployment, training support, and continuous improvement",
    ],
    cta: "Discuss a Software Project",
  },
  tax: {
    eyebrow: "Tax Filing Services",
    title: "Tax filing support with organized documents and clear guidance.",
    summary:
      "We help individuals, freelancers, and businesses prepare their tax information, review documents, and complete filing steps with dependable support.",
    icon: FileText,
    heroImage: "/images/kaizen-global-tech.svg",
    overview:
      "Our tax service is designed for clients who want their records reviewed carefully, filing requirements handled on time, and communication kept simple throughout the process.",
    services: [
      "Individual tax return preparation support",
      "Business tax filing coordination",
      "Freelancer and contractor income organization",
      "Expense review and document preparation",
      "Tax record cleanup and filing checklists",
      "Year-end filing support and follow-up",
    ],
    process: [
      "Collect income, expense, and identity documents",
      "Review records and prepare filing information",
      "Submit, confirm, and support post-filing questions",
    ],
    cta: "Start Tax Filing",
  },
  accounting: {
    eyebrow: "Accounting Services",
    title: "Accounting and bookkeeping services for cleaner business control.",
    summary:
      "We help businesses maintain accurate records, reconcile accounts, prepare reports, and stay financially organized month after month.",
    icon: BriefcaseBusiness,
    heroImage: "/images/kaizen-global-tech.svg",
    overview:
      "Our accounting support gives companies a reliable back-office finance function, from daily transaction recording to management reports and year-end preparation.",
    services: [
      "Bookkeeping and transaction categorization",
      "Bank and account reconciliation",
      "Monthly financial reporting",
      "Accounts payable and receivable support",
      "Payroll coordination and expense tracking",
      "Year-end accounting preparation",
    ],
    process: [
      "Set up account structure and reporting needs",
      "Maintain books, reconcile balances, and review records",
      "Deliver reports with practical finance visibility",
    ],
    cta: "Talk to an Accountant",
  },
};

export const services = [
  {
    title: "Software Development",
    description:
      "Custom business systems, integrations, dashboards, portals, and secure product engineering.",
    icon: Code2,
  },
  {
    title: "Tax Filing Services",
    description:
      "Tax return preparation support, document organization, review, and filing coordination.",
    icon: FileCheck2,
  },
  {
    title: "Accounting Services",
    description:
      "Bookkeeping, reconciliation, monthly reporting, payroll coordination, and finance records.",
    icon: Calculator,
  },
  {
    title: "Bookkeeping",
    description:
      "Clean transaction recording, expense categorization, ledgers, and monthly books.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Business Reports",
    description:
      "Clear financial and operational reports that help owners understand business performance.",
    icon: FileText,
  },
  {
    title: "Business Support",
    description:
      "Practical coordination and communication support for software, tax, and accounting work.",
    icon: Headphones,
  },
];

export const strengths = [
  { title: "Clear Communication", icon: MessageCircle },
  { title: "Experienced Team", icon: Users2 },
  { title: "Reliable Documentation", icon: FileCheck2 },
  { title: "Fast Response", icon: Zap },
  { title: "Secure Client Records", icon: ShieldCheck },
  { title: "Practical Systems", icon: Boxes },
  { title: "Client Satisfaction", icon: CheckCircle2 },
  { title: "Ongoing Assistance", icon: LifeBuoy },
  { title: "Confidential Delivery", icon: LockKeyhole },
];

export const projects = [
  {
    title: "Software Projects",
    category: "Custom development",
    description:
      "Workflow automation, secure portals, internal business systems, and reporting products.",
    metrics: "Cleaner daily workflows",
  },
  {
    title: "Tax Filing",
    category: "Filing support",
    description:
      "Document preparation, return support, filing coordination, and practical client guidance.",
    metrics: "Organized filing process",
  },
  {
    title: "Accounting Records",
    category: "Bookkeeping",
    description:
      "Monthly books, reconciliations, expense tracking, and finance record cleanup.",
    metrics: "Clearer financial records",
  },
  {
    title: "Business Reports",
    category: "Management support",
    description:
      "Simple reports that help clients review income, expenses, and business performance.",
    metrics: "Better decision visibility",
  },
];

export const testimonials = [
  {
    quote:
      "Kaixen gave us a clean software platform and kept communication simple from planning to launch.",
    name: "Maya Chen",
    role: "Operations Director",
  },
  {
    quote:
      "Their accounting support made our monthly records easier to understand and much easier to manage.",
    name: "Daniel Reeves",
    role: "Business Owner",
  },
  {
    quote:
      "The tax filing process was organized, clear, and handled with professional follow-up.",
    name: "Amara Ndlovu",
    role: "Independent Consultant",
  },
];

export const stats = [
  { value: "3", label: "Core service areas" },
  { value: "24/7", label: "Inquiry access" },
  { value: "100%", label: "Confidential handling" },
  { value: "10+", label: "Business support tasks" },
];

export const aboutCapabilities = [
  "Software Development",
  "Tax Filing Services",
  "Accounting Support",
  "Mobile & Web Solutions",
  "Business Consulting",
];

export const contactDetails = {
  email: "info@kaixenoutsourcing.com",
  whatsapp: "https://wa.me/4407508032131",
  office: "24 Forge Park, Oakpark, Tralee, Kerry, Ireland",
  phoneLabel: "+44 075 08032131",
  phoneIcon: PhoneCall,
  launchIcon: Rocket,
  networkIcon: Network,
};

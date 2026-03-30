import { Rocket, TrendingUp, Shield, Cpu, FileText, Users, HeartCrack } from "lucide-react";

export interface ServiceOffering {
  title: string;
  description: string;
}

export interface ServiceData {
  slug: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  shortDesc: string;
  longDesc: string;
  approach: {
    heading: string;
    points: string[];
  };
  whyChooseUs: string[];
  offerings: ServiceOffering[];
  relatedSlugs: string[];
}

export const servicesData: ServiceData[] = [
  {
    slug: "startup-advisory",
    title: "Startup Advisory",
    subtitle: "From ideation to scale",
    icon: Rocket,
    shortDesc: "End-to-end legal infrastructure for founders — entity setup, governance design, cap table structuring, and growth-stage readiness.",
    longDesc: "Building a company demands more than a great product — it requires a legal foundation that scales with you. Our Startup Advisory practice embeds into your founding journey, ensuring every corporate decision — from entity formation to equity splits — is structured to attract investment, protect founders, and support long-term growth.",
    approach: {
      heading: "A Founder-First Framework for Legal Infrastructure",
      points: [
        "Mastering the intricacies of complex capital structures, investment terms, and equity arrangements in early-stage ventures.",
        "Tailored advice on regulatory compliance ensures your startup operates within the legal frameworks of your jurisdiction.",
        "We utilize innovative legal strategies to safeguard your intellectual property, manage risks, and foster a conducive environment for growth.",
        "Proactive legal counsel that anticipates challenges before they arise, keeping your runway clear.",
      ],
    },
    whyChooseUs: [
      "Unrivaled expertise in the African startup scene, grounded in local insights and a global perspective.",
      "A robust network of investors, industry experts, and startup ecosystems enables us to offer holistic advisory services.",
      "Our long-term partnership approach, underscored by proactive service and competitive pricing, aims to be part of your success story.",
      "Flexible fee structures designed with the startup ecosystem in mind, ensuring premier legal services remain accessible.",
    ],
    offerings: [
      { title: "Company Incorporation & Structuring", description: "CAC registration, multi-jurisdiction setup, and optimal entity selection for tax and investment efficiency." },
      { title: "Founders' Agreements", description: "Equity splits, vesting schedules, IP assignments, and co-founder departure terms." },
      { title: "Corporate Governance", description: "Board formation, shareholder agreements, resolutions, and compliance frameworks." },
      { title: "Employee Stock Option Plans (ESOPs)", description: "Design, documentation, and administration of equity incentive programs." },
    ],
    relatedSlugs: ["venture-capital", "tech-ip-law"],
  },
  {
    slug: "venture-capital",
    title: "Venture Capital & Fundraising",
    subtitle: "From pre-seed to IPO",
    icon: TrendingUp,
    shortDesc: "Full-cycle capital raise support — from pre-seed instruments to growth equity, including deal structuring, due diligence, and closing.",
    longDesc: "Capital raises define a company's trajectory. Our Venture Capital & Fundraising team has advised on over ₦5B in transactions, working on both sides of the table to engineer deal structures that balance founder protection with investor confidence — across SAFEs, convertible notes, priced rounds, and secondary transactions.",
    approach: {
      heading: "Engineering Capital Structures That Align Stakeholders",
      points: [
        "Deep expertise in term sheet negotiation, ensuring founder-friendly terms without alienating investors.",
        "Comprehensive due diligence management that accelerates closing timelines.",
        "Cross-border fundraising advisory for companies raising from international investors.",
        "Post-investment governance setup including board composition, information rights, and anti-dilution protections.",
      ],
    },
    whyChooseUs: [
      "Over 100 funding rounds supported across pre-seed, seed, Series A, and growth stages.",
      "Relationships with leading VC firms, angel networks, and accelerators across Africa and globally.",
      "Practical, deal-oriented advice that balances legal protection with commercial reality.",
      "Fast turnaround on transaction documents — we understand that timing kills deals.",
    ],
    offerings: [
      { title: "Term Sheet Negotiation", description: "Reviewing, drafting, and negotiating investor term sheets with founder interests front and center." },
      { title: "SAFE & Convertible Notes", description: "Structuring and documenting pre-priced instruments for early-stage raises." },
      { title: "Equity Round Documentation", description: "Share subscription agreements, shareholders' agreements, and board resolutions." },
      { title: "Investor Due Diligence", description: "Preparing and managing data rooms, legal audits, and compliance checks." },
    ],
    relatedSlugs: ["startup-advisory", "commercial-contracts"],
  },
  {
    slug: "tech-ip-law",
    title: "Tech & IP Law",
    subtitle: "Protecting innovation",
    icon: Cpu,
    shortDesc: "IP portfolio management, software licensing, data governance, and technology transfer for companies building defensible moats.",
    longDesc: "Your code, brand, and data are competitive advantages — but only if they're properly protected. Our Tech & IP practice builds layered intellectual property strategies that cover registration, licensing, enforcement, and monetization across jurisdictions.",
    approach: {
      heading: "Building Defensible IP Portfolios for Tech-Driven Businesses",
      points: [
        "Comprehensive IP audits to identify, categorize, and protect all forms of intellectual property.",
        "Technology licensing strategies that maximize revenue while minimizing risk exposure.",
        "Data privacy compliance frameworks tailored to NDPR, GDPR, and sector-specific regulations.",
        "Proactive monitoring and enforcement strategies to defend your IP portfolio.",
      ],
    },
    whyChooseUs: [
      "Deep understanding of technology business models and how IP intersects with product strategy.",
      "Experience advising SaaS, FinTech, HealthTech, and AI companies on IP protection.",
      "Cross-border IP filing and enforcement capabilities through our international network.",
      "Practical advice that balances protection with speed-to-market realities.",
    ],
    offerings: [
      { title: "Trademark & Patent Filing", description: "Registration and prosecution of trademarks, patents, and industrial designs in Nigeria and internationally." },
      { title: "Software Licensing", description: "SaaS agreements, open-source compliance, API terms, and white-label licensing." },
      { title: "Data Privacy & Protection", description: "NDPR/GDPR compliance programs, privacy policies, DPIAs, and breach response plans." },
      { title: "Technology Transfer", description: "Agreements for IP assignment, joint development, and technology collaboration." },
    ],
    relatedSlugs: ["regulatory-compliance", "startup-advisory"],
  },
  {
    slug: "regulatory-compliance",
    title: "Regulatory Compliance",
    subtitle: "Navigating complex regulations",
    icon: Shield,
    shortDesc: "Licensing applications, compliance program design, and regulatory risk management for FinTech, HealthTech, and emerging sectors.",
    longDesc: "Regulation shouldn't slow you down — it should give you a competitive edge. We help innovation-driven businesses obtain licenses, design proportionate compliance frameworks, and maintain ongoing relationships with regulators across CBN, SEC, NITDA, and beyond.",
    approach: {
      heading: "Turning Regulatory Requirements into Competitive Advantages",
      points: [
        "Proactive regulatory intelligence — we track and interpret regulatory changes before they impact your business.",
        "Structured licensing applications with high approval rates across CBN, SEC, NITDA, and other regulators.",
        "Risk-based compliance programs that are proportionate and practical, not burdensome.",
        "Regulatory advocacy and engagement on behalf of clients navigating ambiguous or emerging frameworks.",
      ],
    },
    whyChooseUs: [
      "Guided multiple companies through CBN licensing for payment services, mobile money, and digital banking.",
      "Deep relationships with key regulatory bodies across financial services, data protection, and telecommunications.",
      "Track record of helping clients achieve compliance without disrupting business operations.",
      "Ongoing regulatory advisory retainers to keep you ahead of changes.",
    ],
    offerings: [
      { title: "FinTech Licensing", description: "PSB, PSSP, PSP, MMO, and other CBN license applications and maintenance." },
      { title: "Data Protection Compliance", description: "NDPR/GDPR compliance audits, DPIA, registration, and ongoing advisory." },
      { title: "Securities & Investment Regulation", description: "SEC compliance for crowdfunding, fund management, and digital assets." },
      { title: "Sector-Specific Advisory", description: "Regulatory guidance for HealthTech, EdTech, InsurTech, and other regulated sectors." },
    ],
    relatedSlugs: ["tech-ip-law", "venture-capital"],
  },
  {
    slug: "commercial-contracts",
    title: "Commercial Contracts & Drafting",
    subtitle: "Protecting every deal",
    icon: FileText,
    shortDesc: "Airtight agreements for SaaS, partnerships, vendor deals, and employment — drafted for clarity and negotiated for leverage.",
    longDesc: "Contracts are the architecture of every business relationship. Our Commercial Contracts team delivers agreements that are commercially practical, legally robust, and designed to scale — whether it's a one-off vendor deal or a high-volume template library for your sales team.",
    approach: {
      heading: "Drafting Agreements That Move as Fast as Your Business",
      points: [
        "Plain-language drafting that reduces ambiguity and makes contracts actionable for business teams.",
        "Risk allocation strategies that protect your interests without creating adversarial relationships.",
        "Scalable contract templates and playbooks for companies with high deal volume.",
        "Rapid turnaround on reviews and negotiations — we don't let legal slow down your deals.",
      ],
    },
    whyChooseUs: [
      "Thousands of contracts drafted and reviewed across dozens of industries and deal types.",
      "Deep understanding of SaaS, marketplace, and platform business models and their unique contractual needs.",
      "Ability to handle both bespoke negotiations and high-volume standardized agreements.",
      "Proactive approach to identifying hidden risks and liability exposure in third-party contracts.",
    ],
    offerings: [
      { title: "Service & SaaS Agreements", description: "SLAs, subscription agreements, and platform terms of service." },
      { title: "Partnership & JV Agreements", description: "Joint ventures, channel partnerships, and strategic alliance documentation." },
      { title: "Vendor & Procurement Contracts", description: "Supply agreements, outsourcing contracts, and vendor management frameworks." },
      { title: "Employment & Contractor Agreements", description: "Offer letters, NDAs, non-competes, and independent contractor agreements." },
    ],
    relatedSlugs: ["startup-advisory", "regulatory-compliance"],
  },
  {
    slug: "company-secretarial",
    title: "Company Secretarial",
    subtitle: "Governance made simple",
    icon: Users,
    shortDesc: "Ongoing governance, annual filings, board support, and statutory compliance — handled seamlessly so you stay focused on growth.",
    longDesc: "Compliance isn't optional, but it shouldn't consume your bandwidth. Our Company Secretarial practice manages your corporate housekeeping end-to-end — annual returns, board resolutions, register maintenance, and statutory filings — with proactive calendars and digitized records.",
    approach: {
      heading: "Governance on Autopilot — Organized, Current, and Audit-Ready",
      points: [
        "Proactive compliance calendars that ensure you never miss a filing deadline.",
        "Digitized record-keeping and document management for easy access and audit readiness.",
        "Board meeting support including agenda preparation, minute-taking, and resolution drafting.",
        "Regular compliance health checks to identify and address gaps before they become issues.",
      ],
    },
    whyChooseUs: [
      "Currently managing company secretarial services for multiple active companies.",
      "Deep expertise in CAC processes, annual returns, and post-incorporation compliance.",
      "Technology-enabled service delivery that keeps clients informed and organized.",
      "Competitive, fixed-fee pricing for ongoing retainer arrangements.",
    ],
    offerings: [
      { title: "Annual Returns & Filings", description: "Preparation and filing of annual returns, financial statements, and statutory documents." },
      { title: "Board & Shareholder Support", description: "Meeting coordination, minutes, resolutions, and governance documentation." },
      { title: "Statutory Compliance", description: "Register maintenance, share allotments, director changes, and address updates." },
      { title: "Nominee Director Services", description: "Experienced professionals to represent your company and ensure local compliance." },
    ],
    relatedSlugs: ["startup-advisory", "commercial-contracts"],
  },
  {
    slug: "divorce-family-law",
    title: "Divorce & Family Law",
    subtitle: "Protecting what matters most",
    icon: HeartCrack,
    shortDesc: "Compassionate, discreet legal representation in divorce proceedings, child custody disputes, and marital property matters.",
    longDesc: "Divorce and family law matters require sensitivity, discretion, and a firm understanding of both the legal and emotional dimensions involved. At Acutus Law, we provide empathetic yet assertive representation to protect your rights, your children, and your assets. Whether you're navigating an amicable separation or a contested divorce, we guide you through every step with clarity and care.",
    approach: {
      heading: "Navigating Sensitive Family Matters with Expertise and Compassion",
      points: [
        "A client-first approach that prioritizes the wellbeing of children and the emotional health of all parties involved.",
        "Thorough analysis of marital assets, liabilities, and entitlements to ensure equitable property division.",
        "Strategic negotiation and mediation to minimize conflict and reach fair settlements where possible.",
        "Robust courtroom advocacy when amicable resolution is not achievable, protecting your interests at every stage.",
      ],
    },
    whyChooseUs: [
      "Experienced family law practitioners who handle matters with the utmost confidentiality and discretion.",
      "A track record of securing favorable custody arrangements that prioritize the best interests of the child.",
      "Deep understanding of Nigerian matrimonial law, customary law, and Islamic personal law as applicable.",
      "Holistic advisory that considers financial planning, emotional support resources, and post-divorce structuring.",
    ],
    offerings: [
      { title: "Custody of Minors", description: "Legal representation in custody and guardianship disputes, including sole custody, joint custody, visitation rights, and child maintenance orders — always prioritizing the child's best interest." },
      { title: "Securing Marital Property", description: "Identification, valuation, and equitable division of marital assets including real estate, investments, business interests, and jointly held property." },
      { title: "Divorce Proceedings", description: "End-to-end representation in contested and uncontested divorce petitions, including filing, mediation, and court appearances." },
      { title: "Prenuptial & Postnuptial Agreements", description: "Drafting and reviewing marital agreements to protect assets and define financial arrangements before or during marriage." },
    ],
    relatedSlugs: ["commercial-contracts", "regulatory-compliance"],
  },
];

export const getServiceBySlug = (slug: string) => servicesData.find((s) => s.slug === slug);

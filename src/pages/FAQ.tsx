import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedBackground from "@/components/AnimatedBackground";
import SEO from "@/components/SEO";

const categories = ["All", "Getting Started", "Services", "Pricing", "Process", "Legal", "Tech & Startups", "Family Law"];

const faqs = [
  // Getting Started
  { q: "What types of businesses do you work with?", a: "We primarily serve startups, scale-ups, tech companies, investors, and SMEs. Our clients range from pre-seed founders to growth-stage companies across FinTech, HealthTech, EdTech, and more.", category: "Getting Started" },
  { q: "How do I get started with Acutus Law?", a: "Simply book a consultation through our website or send us an email. We'll schedule an introductory call to understand your needs, then provide a tailored scope of work and fee estimate within 48 hours.", category: "Getting Started" },
  { q: "Do I need to be based in Lagos to work with you?", a: "Not at all. While our office is in Lagos, we work with clients across Nigeria and internationally. Most of our engagements are conducted remotely via video calls and secure document sharing.", category: "Getting Started" },

  // Services
  { q: "Can you help with fundraising and investor negotiations?", a: "Absolutely. We advise on term sheets, SAFEs, convertible notes, equity rounds, and due diligence. We've supported over 80 funding rounds across Africa and work on both the founder and investor side.", category: "Services" },
  { q: "Do you handle company incorporation?", a: "Yes. We handle CAC registrations, post-incorporation compliance, governance documents, and multi-jurisdictional structuring for companies expanding beyond Nigeria.", category: "Services" },
  { q: "Can you help with intellectual property protection?", a: "Yes. We handle trademark registrations, patent filings, software licensing agreements, IP audits, and enforcement strategies. We also advise on data protection compliance under NDPR and GDPR.", category: "Services" },
  { q: "Do you support cross-border transactions?", a: "We do. Our team has experience structuring deals across Nigeria, the UK, and the US. We advise on multi-jurisdiction entity setup, international investment structures, and cross-border regulatory requirements.", category: "Services" },

  // Pricing
  { q: "What does a typical engagement cost?", a: "Our fees vary based on scope and complexity. We offer project-based pricing with clear estimates upfront — no hidden charges. For ongoing needs, we offer competitive monthly retainers. Book a consultation for a tailored quote.", category: "Pricing" },
  { q: "Do you offer ongoing retainer services?", a: "Yes. Many of our clients retain us on a monthly or quarterly basis for ongoing advisory, contract reviews, and regulatory guidance. Retainer clients get priority response times and discounted hourly rates.", category: "Pricing" },
  { q: "Do you offer startup-friendly pricing?", a: "We understand budget constraints at the early stage. We offer flexible fee structures, deferred payment arrangements for qualifying startups, and fixed-fee packages for common startup legal needs like incorporation and founder agreements.", category: "Pricing" },

  // Process
  { q: "What does a typical engagement look like?", a: "We start with a consultation to understand your needs, then scope the work and provide a clear fee estimate. Once engaged, you get a dedicated point of contact, regular updates, and transparent billing.", category: "Process" },
  { q: "How quickly can you turn around documents?", a: "Standard turnaround is 3–5 business days for most documents. For urgent matters, we offer expedited timelines. During active transactions like funding rounds, we operate on deal-speed timelines.", category: "Process" },
  { q: "Will I have a dedicated lawyer on my matter?", a: "Yes. Every client is assigned a lead lawyer who manages your matter end-to-end. For larger engagements, you'll have a small team with a clear point of contact at all times.", category: "Process" },

  // Legal
  { q: "Is my information kept confidential?", a: "Absolutely. Attorney-client privilege applies to all our engagements. We maintain strict confidentiality protocols and use encrypted communication channels for sensitive matters.", category: "Legal" },
  { q: "Can you represent me in court?", a: "While our primary focus is transactional and advisory work, we have litigation capabilities for commercial disputes, IP enforcement, and regulatory proceedings. For specialized litigation, we work with trusted partners.", category: "Legal" },
  { q: "Do you provide legal opinions and compliance certificates?", a: "Yes. We regularly issue legal opinions for fundraising, regulatory applications, and corporate transactions. We also provide compliance certificates and audit-readiness assessments.", category: "Legal" },

  // Tech & Startups
  { q: "What's the best entity structure for a Nigerian tech startup?", a: "Most tech startups incorporate as a private limited company (Ltd) with the CAC. If you plan to raise foreign investment, we often recommend a Delaware parent with a Nigerian subsidiary — but the right structure depends on your fundraising plans, tax considerations, and operational model.", category: "Tech & Startups" },
  { q: "How long does CAC incorporation take?", a: "Standard CAC registration takes 7–14 business days. We offer an expedited service that can complete incorporation in as little as 3–5 business days, including name reservation, filing of MEMART, and issuance of the certificate of incorporation.", category: "Tech & Startups" },
  { q: "Do I need a founders' agreement if it's just me and my co-founder?", a: "Absolutely — especially then. A founders' agreement defines equity splits, vesting schedules, roles, IP assignment, and what happens if a co-founder leaves. It's far easier (and cheaper) to agree on these terms at the start than to dispute them later.", category: "Tech & Startups" },
  { q: "What's the difference between a SAFE and a convertible note?", a: "A SAFE (Simple Agreement for Future Equity) is not a loan — it converts to equity at a future priced round. A convertible note is debt that converts to equity, typically with interest and a maturity date. SAFEs are simpler and more founder-friendly; notes give investors more protection. We advise on which fits your raise.", category: "Tech & Startups" },
  { q: "How do I set up an Employee Stock Option Plan (ESOP)?", a: "We design ESOP frameworks tailored to Nigerian and cross-border structures — covering option pool size, vesting schedules (typically 4-year with 1-year cliff), exercise pricing, and tax implications. A well-structured ESOP is critical for attracting and retaining talent.", category: "Tech & Startups" },
  { q: "How do I register a trademark in Nigeria?", a: "We file your trademark application with the Trademarks Registry, conduct prior-art searches to avoid conflicts, and manage the entire process through to registration — typically 12–18 months. We also handle oppositions and renewals.", category: "Tech & Startups" },
  { q: "Can I trademark my app name and logo?", a: "Yes. App names, logos, taglines, and even distinctive UI elements can be trademarked. We recommend filing in the relevant classes (usually Class 9 for software and Class 42 for SaaS) and securing protection early — before competitors or squatters file first.", category: "Tech & Startups" },
  { q: "What IP protections should a SaaS company have?", a: "At minimum: trademark registration for your brand, copyright protection for your codebase, confidentiality agreements with employees and contractors, and well-drafted licensing terms. We also advise on patent strategy where applicable and trade secret protocols.", category: "Tech & Startups" },
  { q: "Do I need a privacy policy for my app or website?", a: "Yes — it's legally required under the Nigeria Data Protection Regulation (NDPR) and the newer Nigeria Data Protection Act. We draft NDPR/GDPR-compliant privacy policies, terms of service, and cookie policies tailored to your product and data flows.", category: "Tech & Startups" },
  { q: "What licences does a FinTech startup need in Nigeria?", a: "It depends on your model. Payment processors need a PSSP licence, mobile money operators need an MMO licence, and lending platforms need state-level money lender licences. We map your business model to the right regulatory framework and handle the full application process.", category: "Tech & Startups" },
  { q: "Can you help with due diligence when investors are reviewing my startup?", a: "Yes. We prepare investor-ready data rooms, conduct internal legal audits, clean up governance gaps, and manage the due diligence process to ensure a smooth and fast close. Proper preparation can shave weeks off your fundraising timeline.", category: "Tech & Startups" },

  // Family Law
  { q: "How do I file for divorce in Nigeria?", a: "Divorce in Nigeria is governed by the Matrimonial Causes Act. You'll need to file a petition at the High Court, citing grounds such as adultery, unreasonable behaviour, desertion, or separation. We handle the entire process — from filing to final decree.", category: "Family Law" },
  { q: "How long does a divorce proceeding typically take?", a: "Uncontested divorces can be resolved in 3–6 months. Contested divorces involving disputes over custody or property may take 12–24 months depending on court schedules and complexity. We work to expedite proceedings wherever possible.", category: "Family Law" },
  { q: "Can I get a divorce if my spouse doesn't agree?", a: "Yes. Nigerian law permits contested divorce on specific grounds. Even if your spouse opposes the petition, the court can grant a decree if the legal grounds are established. We represent petitioners and respondents in contested proceedings.", category: "Family Law" },
  { q: "How is child custody determined in Nigeria?", a: "Courts prioritize the best interest of the child. Factors include the child's age, emotional attachment, parental fitness, financial capacity, and the child's own wishes (if old enough). We advocate for custody arrangements that protect your parental rights.", category: "Family Law" },
  { q: "Can fathers get custody of their children?", a: "Absolutely. While courts historically favoured mothers for very young children, Nigerian law does not automatically prefer either parent. We've successfully secured custody for fathers where it's in the child's best interest.", category: "Family Law" },
  { q: "What are my rights regarding visitation and access?", a: "Even if you don't have primary custody, you're entitled to reasonable access and visitation. We help negotiate or litigate access schedules that maintain your relationship with your child while respecting court guidelines.", category: "Family Law" },
  { q: "How is marital property divided during divorce?", a: "Nigeria doesn't have automatic 50/50 property splitting. The court considers each party's financial contributions, non-financial contributions (homemaking, childcare), and the needs of any children. We ensure your assets and contributions are properly accounted for.", category: "Family Law" },
  { q: "Can I protect property I owned before the marriage?", a: "Pre-marital assets generally remain yours, but disputes arise when they've been commingled or improved during the marriage. We help trace ownership and present evidence to protect your pre-marital property.", category: "Family Law" },
  { q: "What if my spouse is hiding assets during divorce proceedings?", a: "Asset concealment is taken seriously by Nigerian courts. We conduct forensic investigations, subpoena financial records, and work with forensic accountants to uncover hidden assets and ensure equitable division.", category: "Family Law" },
  { q: "Do you offer prenuptial or postnuptial agreements?", a: "Yes. We draft prenuptial and postnuptial agreements that clearly define asset ownership, financial responsibilities, and property division terms — providing clarity and protection for both parties.", category: "Family Law" },
];

const FAQ = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = faqs.filter((f) => {
    const matchCategory = activeCategory === "All" || f.category === activeCategory;
    const matchSearch =
      f.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.a.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <>
      <SEO title="FAQ" description="Find answers to common legal questions about startups, fundraising, corporate governance, data privacy, and working with Acutus Law." path="/faq" />
      <Navbar />
      <main className="pt-24 pb-24">
        {/* Hero */}
        <section className="py-16 gradient-navy relative overflow-hidden">
          <AnimatedBackground />
          <div className="container mx-auto px-4 lg:px-8 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <span className="text-sage text-sm font-semibold uppercase tracking-wide">FAQ</span>
              <h1 className="text-4xl md:text-5xl font-heading text-primary-foreground mt-3 mb-5">
                Answers Before You Ask
              </h1>
              <p className="text-primary-foreground/60 max-w-2xl mx-auto">
                Everything founders, investors, and business leaders want to know before working with us.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Search & Filters */}
        <section className="py-10">
          <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
            {/* Search */}
            <div className="relative mb-8">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search questions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-sage/40"
              />
            </div>

            {/* Category filters */}
            <div className="flex flex-wrap gap-2 mb-10">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    activeCategory === cat
                      ? "bg-sage text-accent-foreground"
                      : "bg-card border border-border text-foreground hover:border-sage/40"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* FAQ List */}
            <Accordion type="single" collapsible className="space-y-3">
              {filtered.map((f, i) => (
                <motion.div
                  key={`${f.category}-${i}`}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.03 }}
                >
                  <AccordionItem value={`faq-${i}`} className="border border-border rounded-xl px-6 bg-card">
                    <AccordionTrigger className="text-left font-medium text-navy hover:no-underline">
                      <div className="flex items-start gap-3">
                        <span className="text-xs font-semibold text-sage uppercase tracking-wide bg-sage-light px-2 py-0.5 rounded mt-0.5 shrink-0">
                          {f.category}
                        </span>
                        <span>{f.q}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed pl-0 md:pl-[calc(theme(spacing.3)+theme(spacing.2)+4ch)]">
                      {f.a}
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>

            {filtered.length === 0 && (
              <div className="text-center py-16">
                <p className="text-muted-foreground">No questions found matching your search.</p>
              </div>
            )}
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="gradient-navy rounded-2xl p-10 md:p-16 text-center">
              <h2 className="text-3xl font-heading text-primary-foreground mb-4">
                Still Have Questions?
              </h2>
              <p className="text-primary-foreground/60 max-w-lg mx-auto mb-8">
                We're happy to chat. Book a free consultation and get direct answers from our team.
              </p>
              <Link
                to="/consultation"
                className="inline-block px-8 py-3 rounded-lg bg-sage text-accent-foreground font-semibold hover:opacity-90 transition-opacity"
              >
                Book a Consultation
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default FAQ;

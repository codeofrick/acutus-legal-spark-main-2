import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Linkedin, Mail } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedBackground from "@/components/AnimatedBackground";
import SEO from "@/components/SEO";
import {
  subscribeToTeamMembers,
  type TeamMember,
} from "@/services/peopleService";

// Static fallback images
import partner1 from "@/assets/team/partner-1.jpg";
import partner2 from "@/assets/team/partner-2.jpg";
import partner3 from "@/assets/team/partner-3.jpg";
import associate1 from "@/assets/team/associate-1.jpg";
import associate2 from "@/assets/team/associate-2.jpg";
import associate3 from "@/assets/team/associate-3.jpg";

const fallbackPartners = [
  {
    name: "Chukwuemeka Adeyemi",
    title: "Managing Partner",
    image: partner1,
    bio: "Chukwuemeka leads Acutus Law with over 15 years of experience in corporate law, venture capital, and cross-border transactions. He has advised on over ₦5B in funding rounds across Africa.",
    areas: ["Venture Capital", "M&A", "Corporate Governance"],
    linkedin: "#",
    email: "chukwuemeka@acutuslaw.com",
  },
  {
    name: "Folake Ogundimu",
    title: "Partner — Tech & IP",
    image: partner2,
    bio: "Folake specializes in technology law, intellectual property, and data protection. She advises leading FinTech and SaaS companies on compliance, licensing, and IP strategy.",
    areas: ["Tech Law", "IP Protection", "Data Privacy"],
    linkedin: "#",
    email: "folake@acutuslaw.com",
  },
  {
    name: "Olumide Bankole",
    title: "Partner — Regulatory & Compliance",
    image: partner3,
    bio: "Olumide brings deep expertise in regulatory compliance, banking law, and FinTech licensing. He has guided multiple digital banking platforms through CBN licensing.",
    areas: ["Regulatory Compliance", "FinTech", "Banking Law"],
    linkedin: "#",
    email: "olumide@acutuslaw.com",
  },
];

const fallbackAssociates = [
  {
    name: "Tunde Okafor",
    title: "Senior Associate",
    image: associate1,
    bio: "Tunde focuses on startup incorporation, shareholder agreements, and commercial contracts. He works closely with early-stage founders.",
    areas: ["Startup Law", "Commercial Contracts"],
    linkedin: "#",
    email: "tunde@acutuslaw.com",
  },
  {
    name: "Amara Eze",
    title: "Associate",
    image: associate2,
    bio: "Amara advises on fundraising documentation, due diligence, and corporate restructuring for growth-stage companies.",
    areas: ["Fundraising", "Due Diligence"],
    linkedin: "#",
    email: "amara@acutuslaw.com",
  },
  {
    name: "Ngozi Uche",
    title: "Associate",
    image: associate3,
    bio: "Ngozi specializes in data protection law (NDPR/GDPR), technology contracts, and regulatory advisory for tech companies.",
    areas: ["Data Protection", "Tech Contracts"],
    linkedin: "#",
    email: "ngozi@acutuslaw.com",
  },
];

interface TeamMemberCardProps {
  name: string;
  title: string;
  image: string;
  bio: string;
  areas: string[];
  linkedin: string;
  email: string;
  index: number;
}

const TeamMemberCard = ({ name, title, image, bio, areas, linkedin, email, index }: TeamMemberCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all"
  >
    <div className="overflow-hidden">
      <img
        src={image}
        alt={name}
        loading="lazy"
        width={640}
        height={640}
        className="w-full h-auto object-contain group-hover:scale-105 transition-transform duration-500"
      />
    </div>
    <div className="p-6">
      <h3 className="font-heading text-xl text-navy">{name}</h3>
      <p className="text-sage text-sm font-semibold mt-1 mb-3">{title}</p>
      <p className="text-sm text-muted-foreground leading-relaxed mb-4">{bio}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {areas.map((area) => (
          <span key={area} className="px-2.5 py-1 rounded-full bg-sage-light text-sage text-xs font-medium">
            {area}
          </span>
        ))}
      </div>
      <div className="flex gap-3">
        <a href={linkedin} className="p-2 rounded-lg border border-border hover:bg-muted transition-colors" aria-label={`${name} LinkedIn`}>
          <Linkedin className="w-4 h-4 text-muted-foreground" />
        </a>
        <a href={`mailto:${email}`} className="p-2 rounded-lg border border-border hover:bg-muted transition-colors" aria-label={`Email ${name}`}>
          <Mail className="w-4 h-4 text-muted-foreground" />
        </a>
      </div>
    </div>
  </motion.div>
);

const People = () => {
  const [firestoreMembers, setFirestoreMembers] = useState<TeamMember[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const unsub = subscribeToTeamMembers((members) => {
      setFirestoreMembers(members);
      setLoaded(true);
    });
    return unsub;
  }, []);

  // Use Firestore data if available, otherwise fall back to hardcoded
  const hasFirestoreData = loaded && firestoreMembers.length > 0;

  const partners = hasFirestoreData
    ? firestoreMembers
        .filter((m) => m.role === "partner")
        .map((m) => ({ name: m.name, title: m.title, image: m.imageUrl, bio: m.bio, areas: m.areas, linkedin: m.linkedin, email: m.email }))
    : fallbackPartners;

  const associates = hasFirestoreData
    ? firestoreMembers
        .filter((m) => m.role === "associate")
        .map((m) => ({ name: m.name, title: m.title, image: m.imageUrl, bio: m.bio, areas: m.areas, linkedin: m.linkedin, email: m.email }))
    : fallbackAssociates;

  const consultingCounsel = hasFirestoreData
    ? firestoreMembers
        .filter((m) => m.role === "consulting counsel")
        .map((m) => ({ name: m.name, title: m.title, image: m.imageUrl, bio: m.bio, areas: m.areas, linkedin: m.linkedin, email: m.email }))
    : [];

  return (
    <>
      <SEO title="Our People" description="Meet the Acutus Law team — experienced legal professionals advising startups, tech companies, and investors across Nigeria and globally." path="/people" />
      <Navbar />
      <main className="pt-24 pb-24">
        {/* Hero */}
        <section className="py-16 gradient-navy relative overflow-hidden">
          <AnimatedBackground />
          <div className="container mx-auto px-4 lg:px-8 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <span className="text-sage text-sm font-semibold uppercase tracking-wide">Our Team</span>
              <h1 className="text-4xl md:text-5xl font-heading text-primary-foreground mt-3 mb-5">
                Meet the Acutus Team
              </h1>
              <p className="text-primary-foreground/60 max-w-2xl mx-auto">
                Experienced practitioners who speak both legal and business. We embed into your operations — not just your inbox.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Partners */}
        <section className="py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
              <span className="text-sage text-sm font-semibold uppercase tracking-wide">Leadership</span>
              <h2 className="text-3xl font-heading text-navy mt-2">Partners</h2>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {partners.map((p, i) => (
                <TeamMemberCard key={p.name} {...p} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* Associates */}
        <section className="py-20 bg-card">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
              <span className="text-sage text-sm font-semibold uppercase tracking-wide">Team</span>
              <h2 className="text-3xl font-heading text-navy mt-2">Associates</h2>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {associates.map((a, i) => (
                <TeamMemberCard key={a.name} {...a} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* Consulting Counsel */}
        {consultingCounsel.length > 0 && (
          <section className="py-20">
            <div className="container mx-auto px-4 lg:px-8">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
                <span className="text-sage text-sm font-semibold uppercase tracking-wide">Counsel</span>
                <h2 className="text-3xl font-heading text-navy mt-2">Consulting Counsel</h2>
              </motion.div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {consultingCounsel.map((c, i) => (
                  <TeamMemberCard key={c.name} {...c} index={i} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Join CTA */}
        <section className="py-20">
          <div className="container mx-auto px-4 lg:px-8 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl font-heading text-navy mb-4">Build With Us</h2>
              <p className="text-muted-foreground max-w-lg mx-auto mb-8">
                We hire lawyers who think like operators. If that's you, we'd love to talk.
              </p>
              <a
                href="mailto:careers@acutuslaw.com"
                className="inline-block px-8 py-3 rounded-lg bg-sage text-accent-foreground font-semibold hover:opacity-90 transition-opacity"
              >
                View Open Positions
              </a>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default People;

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, ArrowRight, Sparkles, Loader2 } from "lucide-react";
import { submitConsultation } from "@/services/consultationService";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedBackground from "@/components/AnimatedBackground";
import { servicesData } from "@/data/services";
import SEO from "@/components/SEO";

const contactInfo = [
  { icon: Mail, label: "Email Us", value: "hello@acutuslaw.com", href: "mailto:hello@acutuslaw.com" },
  { icon: Phone, label: "Call Us", value: "08163781720", href: "tel:08163781720" },
  { icon: MapPin, label: "Visit Us", value: "20, Raufu Odebiyi Street, Lagos" },
  { icon: Clock, label: "Business Hours", value: "Mon – Fri: 9:00 AM – 6:00 PM WAT" },
];

const Consultation = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  const { toast } = useToast();

  return (
    <>
      <SEO title="Book a Consultation" description="Schedule a no-obligation consultation with Acutus Law. Get tailored legal advice for your startup, tech company, or innovation-driven business." path="/consultation" />
      <Navbar />

      {/* Dark Hero */}
      <section className="relative pt-32 pb-20 bg-navy overflow-hidden">
        <AnimatedBackground />
        {/* Animated stars */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-sage/40"
            style={{
              top: `${10 + Math.random() * 70}%`,
              left: `${5 + Math.random() * 90}%`,
            }}
            animate={{
              opacity: [0.2, 0.8, 0.2],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            <Sparkles className="w-3 h-3" />
          </motion.div>
        ))}

        {/* Gradient overlay lines */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-sage to-transparent" />
          <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-sage/50 to-transparent" />
          <div className="absolute top-0 left-3/4 w-px h-full bg-gradient-to-b from-transparent via-sage to-transparent" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block text-sage text-sm font-semibold uppercase tracking-widest mb-4"
          >
            Book a Consultation
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-heading text-primary-foreground mb-5"
          >
            Let's Talk{" "}
            <span className="text-sage">Strategy</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-primary-foreground/60 max-w-xl mx-auto text-lg"
          >
            Describe your situation and we'll match you with the right counsel — clear pricing, zero pressure.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-16 max-w-6xl mx-auto">
            {/* Form Column */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3"
            >
              <h2 className="text-2xl font-heading text-navy mb-2">
                Send Us a Message
              </h2>
              <p className="text-muted-foreground text-sm mb-8">
                Fill out the form below and a member of our team will reach out
                within 24 hours.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-10 rounded-2xl bg-sage-light text-center border border-sage/20"
                >
                  <div className="w-16 h-16 rounded-full bg-sage/20 flex items-center justify-center mx-auto mb-4">
                    <Mail className="w-7 h-7 text-sage" />
                  </div>
                  <p className="text-sage font-heading text-2xl mb-2">
                    Message Received!
                  </p>
                  <p className="text-muted-foreground text-sm max-w-sm mx-auto">
                    Thank you for reaching out. A member of our team will contact
                    you shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-sage text-sm font-semibold underline underline-offset-4 hover:opacity-80"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form
                  className="space-y-5"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    setLoading(true);
                    const form = e.currentTarget;
                    const formData = new FormData(form);
                    try {
                      await submitConsultation({
                        fullName: formData.get("fullName") as string,
                        email: formData.get("email") as string,
                        phone: (formData.get("phone") as string) || undefined,
                        company: (formData.get("company") as string) || undefined,
                        service: selectedService || undefined,
                        message: formData.get("message") as string,
                      });
                      setSubmitted(true);
                    } catch (error) {
                      toast({
                        title: "Something went wrong",
                        description: "Please try again or contact us directly.",
                        variant: "destructive",
                      });
                    } finally {
                      setLoading(false);
                    }
                  }}
                >
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-navy mb-1.5">
                        Full Name *
                      </label>
                      <input
                        required
                        name="fullName"
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-sage/40 transition-shadow"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy mb-1.5">
                        Email Address *
                      </label>
                      <input
                        required
                        name="email"
                        type="email"
                        placeholder="john@company.com"
                        className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-sage/40 transition-shadow"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-navy mb-1.5">
                        Phone Number
                      </label>
                      <input
                        name="phone"
                        className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-sage/40 transition-shadow"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy mb-1.5">
                        Company / Organization
                      </label>
                      <input
                        name="company"
                        className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-sage/40 transition-shadow"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-navy mb-1.5">
                      Service of Interest
                    </label>
                    <select
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-sage/40 transition-shadow appearance-none"
                    >
                      <option value="">Select a service area...</option>
                      {servicesData.map((s) => (
                        <option key={s.slug} value={s.slug}>
                          {s.title}
                        </option>
                      ))}
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-navy mb-1.5">
                      Tell Us About Your Needs *
                    </label>
                    <textarea
                      required
                      name="message"
                      rows={5}
                      placeholder="Briefly describe your legal matter or questions..."
                      className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-sage/40 resize-none transition-shadow"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="group w-full sm:w-auto px-8 py-3.5 rounded-lg bg-sage text-accent-foreground font-semibold hover:opacity-90 transition-all flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        Book Consultation
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 space-y-8"
            >
              {/* Contact Info Cards */}
              <div>
                <h3 className="text-lg font-heading text-navy mb-5">
                  Contact Information
                </h3>
                <div className="space-y-4">
                  {contactInfo.map((item) => {
                    const Icon = item.icon;
                    const content = (
                      <div className="flex gap-4 p-4 rounded-xl border border-border bg-card hover:border-sage/30 hover:shadow-sm transition-all">
                        <div className="w-10 h-10 rounded-lg bg-sage-light flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5 text-sage" />
                        </div>
                        <div>
                          <p className="font-semibold text-navy text-sm">
                            {item.label}
                          </p>
                          <p className="text-muted-foreground text-sm">
                            {item.value}
                          </p>
                        </div>
                      </div>
                    );
                    return item.href ? (
                      <a
                        key={item.label}
                        href={item.href}
                        className="block"
                      >
                        {content}
                      </a>
                    ) : (
                      <div key={item.label}>{content}</div>
                    );
                  })}
                </div>
              </div>

              {/* Quick Links */}
              <div className="p-6 rounded-2xl border border-dashed border-sage/30 bg-sage-light/30">
                <h4 className="font-heading text-navy text-base mb-3">
                  Explore Our Services
                </h4>
                <p className="text-muted-foreground text-xs mb-4">
                  Not sure which service fits? Browse our practice areas.
                </p>
                <div className="flex flex-wrap gap-2">
                  {servicesData.slice(0, 4).map((s) => (
                    <Link
                      key={s.slug}
                      to={`/services/${s.slug}`}
                      className="text-xs px-3 py-1.5 rounded-full border border-sage/30 text-sage font-medium hover:bg-sage hover:text-accent-foreground transition-colors"
                    >
                      {s.title}
                    </Link>
                  ))}
                </div>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1 mt-4 text-sage text-sm font-semibold hover:underline"
                >
                  View all services
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Client Portal */}
              <div className="p-6 rounded-2xl bg-navy text-center">
                <p className="text-primary-foreground font-heading text-base mb-1">
                  Client Portal
                </p>
                <p className="text-primary-foreground/50 text-xs mb-4">
                  Access your documents and case updates
                </p>
                <button className="px-6 py-2.5 rounded-lg border border-sage text-sage text-sm font-semibold hover:bg-sage hover:text-accent-foreground transition-colors">
                  Login (Coming Soon)
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Banner — Vazi-style dark section with stars */}
      <section className="relative py-20 bg-navy overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-sage/30"
            style={{
              top: `${15 + Math.random() * 70}%`,
              left: `${5 + Math.random() * 90}%`,
            }}
            animate={{ opacity: [0.15, 0.6, 0.15], scale: [0.9, 1.1, 0.9] }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          >
            <Sparkles className="w-2.5 h-2.5" />
          </motion.div>
        ))}
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-heading text-primary-foreground mb-6">
            Don't Navigate It Alone
          </h2>
          <p className="text-primary-foreground/50 max-w-md mx-auto mb-8">
            Whether you're raising capital, entering a new market, or resolving a dispute — having the right counsel changes everything.
          </p>
          <a
            href="tel:08163781720"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-sage to-sage/80 text-accent-foreground font-semibold text-lg hover:opacity-90 transition-opacity shadow-lg shadow-sage/20"
          >
            <Phone className="w-5 h-5" />
            Call Us Now
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Consultation;

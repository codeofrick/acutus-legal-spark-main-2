import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedBackground from "@/components/AnimatedBackground";
import { servicesData } from "@/data/services";
import SEO from "@/components/SEO";

const Services = () => (
  <>
    <SEO
      title="Services"
      description="Explore Acutus Law's precision-built legal solutions for startups, tech companies, and innovation-driven businesses at every growth stage."
      path="/services"
    />
    <Navbar />
    <main className="pt-24">
      {/* Hero */}
      <section className="py-20 gradient-navy relative overflow-hidden">
        <AnimatedBackground />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-1/4 w-96 h-96 rounded-full bg-sage/5 blur-3xl" />
          <div className="absolute bottom-10 right-1/4 w-72 h-72 rounded-full bg-primary-foreground/5 blur-3xl" />
        </div>
        <div className="container mx-auto px-4 lg:px-8 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading text-primary-foreground leading-tight">
              Precision-Built <span className="text-sage italic">Legal Solutions</span>
              <br className="hidden md:block" /> for Every Growth Stage
            </h1>
            <p className="text-primary-foreground/50 mt-6 max-w-2xl mx-auto text-lg">
              Whether you're launching, scaling, or restructuring — our practice areas are designed to match the pace and complexity of modern business.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service, i) => (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <Link
                  to={`/services/${service.slug}`}
                  className="group block h-full p-8 rounded-2xl bg-card border border-border hover:border-sage/40 hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-xl gradient-sage flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="w-7 h-7 text-accent-foreground" />
                  </div>
                  <h3 className="font-heading text-xl text-navy mb-1">{service.title}</h3>
                  <p className="text-sage text-xs font-semibold uppercase tracking-wide mb-4">{service.subtitle}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">{service.shortDesc}</p>
                  <span className="inline-flex items-center gap-1.5 text-sage text-sm font-semibold group-hover:gap-3 transition-all">
                    View More <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-heading text-navy mb-4">Let's Map Out Your Legal Strategy</h2>
            <p className="text-muted-foreground max-w-lg mx-auto mb-8">
              Not sure where to start? Schedule a no-obligation consultation and we'll pinpoint exactly what your business needs.
            </p>
            <Link
              to="/consultation"
              className="inline-block px-8 py-3 rounded-lg bg-sage text-accent-foreground font-semibold hover:opacity-90 transition-opacity"
            >
              Book a Consultation
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
    <Footer />
  </>
);

export default Services;

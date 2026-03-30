import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedBackground from "@/components/AnimatedBackground";
import { getServiceBySlug, servicesData } from "@/data/services";
import SEO from "@/components/SEO";

const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = getServiceBySlug(slug || "");

  if (!service) return <Navigate to="/services" replace />;

  const relatedServices = service.relatedSlugs
    .map((s) => servicesData.find((d) => d.slug === s))
    .filter(Boolean);

  return (
    <>
      <SEO
        title={service.title}
        description={service.shortDesc}
        path={`/services/${service.slug}`}
      />
      <Navbar />
      <main className="pt-24">
        {/* Hero Header */}
        <section className="py-16 bg-card relative overflow-hidden">
          <AnimatedBackground />
          <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Link to="/services" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-sage transition-colors mb-8">
                <ArrowLeft className="w-4 h-4" /> Back to Services
              </Link>
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-xl gradient-sage flex items-center justify-center shrink-0">
                  <service.icon className="w-8 h-8 text-accent-foreground" />
                </div>
                <div>
                  <h1 className="text-3xl md:text-4xl font-heading text-navy">{service.title}</h1>
                  <p className="text-sage text-sm font-semibold uppercase tracking-wide mt-1">{service.subtitle}</p>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed mt-8 text-lg">{service.longDesc}</p>
            </motion.div>
          </div>
        </section>

        {/* How We Approach */}
        <section className="py-20">
          <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-heading text-sage mb-8">{service.approach.heading}</h2>
              <ul className="space-y-5">
                {service.approach.points.map((point, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-4"
                  >
                    <CheckCircle2 className="w-5 h-5 text-sage shrink-0 mt-0.5" />
                    <p className="text-foreground leading-relaxed">{point}</p>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-card">
          <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-heading text-sage mb-8">Why Choose Acutus?</h2>
              <div className="grid sm:grid-cols-2 gap-5">
                {service.whyChooseUs.map((reason, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="p-5 rounded-xl bg-background border border-border"
                  >
                    <p className="text-sm text-foreground leading-relaxed">{reason}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Key Offerings */}
        <section className="py-20">
          <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-heading text-sage mb-8">Key Services</h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {service.offerings.map((offering, i) => (
                  <motion.div
                    key={offering.title}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="p-6 rounded-xl bg-card border border-border hover:border-sage/40 hover:shadow-md transition-all"
                  >
                    <h3 className="font-heading text-lg text-navy mb-2">{offering.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{offering.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 gradient-navy">
          <div className="container mx-auto px-4 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-heading text-primary-foreground mb-4">
                Put This Expertise to Work
              </h2>
              <p className="text-primary-foreground/50 max-w-md mx-auto mb-8">
                Let's explore how our {service.title.toLowerCase()} team can accelerate your next milestone.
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

        {/* Related Services */}
        {relatedServices.length > 0 && (
          <section className="py-20 bg-card">
            <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
              <h2 className="text-2xl font-heading text-navy mb-8">Related Services</h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {relatedServices.map((rs) =>
                  rs ? (
                    <Link
                      key={rs.slug}
                      to={`/services/${rs.slug}`}
                      className="group flex items-start gap-4 p-6 rounded-xl bg-background border border-border hover:border-sage/40 hover:shadow-md transition-all"
                    >
                      <div className="w-10 h-10 rounded-lg gradient-sage flex items-center justify-center shrink-0">
                        <rs.icon className="w-5 h-5 text-accent-foreground" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-heading text-lg text-navy group-hover:text-sage transition-colors">
                          {rs.title}
                        </h3>
                        <p className="text-xs text-muted-foreground mt-1">{rs.subtitle}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-sage transition-colors mt-1" />
                    </Link>
                  ) : null
                )}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
};

export default ServiceDetail;

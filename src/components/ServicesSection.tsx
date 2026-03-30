import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { servicesData } from "@/data/services";

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

const ServicesSection = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const headingY = useTransform(scrollYProgress, [0, 1], [40, -30]);
  const gridY = useTransform(scrollYProgress, [0, 1], [60, -20]);

  return (
    <section ref={ref} id="services" className="py-24 overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          style={{ y: headingY }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <span className="text-sage text-sm font-semibold uppercase tracking-wide">Practice Areas</span>
          <h2 className="text-3xl md:text-4xl font-heading text-navy mt-3 mb-5">
            What We Do Best
          </h2>
          <p className="text-muted-foreground">
            Targeted legal services for companies that move fast and think big.
          </p>
        </motion.div>

        <motion.div style={{ y: gridY }} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((s, i) => (
            <motion.div
              key={s.slug}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
            >
              <Link
                to={`/services/${s.slug}`}
                className="group block p-7 rounded-xl bg-card border border-border
                  hover:border-sage/40 hover:shadow-xl hover:shadow-sage/5 transition-all duration-300
                  relative overflow-hidden"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-sage/5 via-transparent to-transparent pointer-events-none" />
                <div className="relative z-10">
                  <motion.div
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="w-12 h-12 rounded-lg gradient-sage flex items-center justify-center mb-5"
                  >
                    <s.icon className="w-6 h-6 text-accent-foreground" />
                  </motion.div>
                  <h3 className="font-heading text-xl text-navy mb-1">{s.title}</h3>
                  <p className="text-sage text-xs font-semibold uppercase tracking-wide mb-3">{s.subtitle}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{s.shortDesc}</p>
                  <span className="text-sage text-sm font-semibold inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    Learn more
                    <motion.span className="inline-block" initial={{ x: 0 }} whileHover={{ x: 4 }}>→</motion.span>
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            to="/services"
            className="inline-block px-6 py-3 rounded-lg border border-border text-foreground font-semibold hover:bg-muted hover:border-sage/40 transition-all duration-300"
          >
            View All Services
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
